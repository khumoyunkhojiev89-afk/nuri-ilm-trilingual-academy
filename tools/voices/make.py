"""Voices every line in clips.json with Supertonic 3 (free, runs on CPU) and checks it by listening back with a speech recognizer.
Usage: python make.py MODELS_DIR SHARD SHARDS      then: python make.py --map
"""
import sys, os, re, json, glob, hashlib, subprocess, unicodedata
from difflib import SequenceMatcher
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HERE, '..', '..'); OUT = os.path.join(APP, 'public/audio/v')
VOICES = {'emma': (0, 1.0), 'sara': (4, 1.0), 'james': (7, 1.0), 'lily': (1, .92), 'anna': (3, 1.0), 'olga': (1, 1.0), 'dmitriy': (8, 1.0), 'misha': (6, .95), 'nora': (3, 1.0), 'helen': (2, 1.0), 'amina': (2, 1.0)}
clips = json.load(open(os.path.join(HERE, 'clips.json')))
name = lambda c: hashlib.sha1(f"{c['voice']}|{c['text']}".encode()).hexdigest()[:12]

if sys.argv[1] == '--map':
    scores = {}
    for f in glob.glob(os.path.join(HERE, 'scores-*.jsonl')):
        for l in open(f): d = json.loads(l); scores[d['id']] = d
    missing = [c['key'] for c in clips if not os.path.exists(f'{OUT}/{name(c)}.mp3')]
    if missing: sys.exit(f'{len(missing)} clips missing, e.g. {missing[:5]}')
    json.dump({c['key']: name(c) for c in clips}, open(os.path.join(APP, 'src/data/voiceMap.json'), 'w'), ensure_ascii=False, indent=0)
    low = {}
    for c in clips:
        s = scores.get(name(c))
        if s and s['score'] < .9: low[name(c)] = (s['score'], c['voice'], c['text'], s['heard'])
    print(len(clips), 'keys mapped;', len(low), 'clips to check by ear'); [print(*x, sep=' | ') for x in sorted(low.values())]
    sys.exit()

import numpy as np, sherpa_onnx as so
M, shard, shards = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
d = lambda p: glob.glob(f'{M}/{p}*/*/')[0]
b = d('sherpa-onnx-supertonic')
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
    **{k: f'{b}{k}.int8.onnx' for k in ('duration_predictor', 'text_encoder', 'vector_estimator', 'vocoder')},
    tts_json=b + 'tts.json', unicode_indexer=b + 'unicode_indexer.bin', voice_style=b + 'voice.bin'), num_threads=1)))
a = d('sherpa-onnx-nemo')
asr = so.OfflineRecognizer.from_transducer(encoder=a + 'encoder.int8.onnx', decoder=a + 'decoder.int8.onnx', joiner=a + 'joiner.int8.onnx', tokens=a + 'tokens.txt', model_type='nemo_transducer', num_threads=1)

LAT = dict(zip('abvgdezijklmnoprstufhcy', 'абвгдезийклмнопрстуфхцы'))
NUM = {'en': 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(),
       'ru': 'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать двадцать'.split()}
def norm(s, lang):
    s = re.sub(r'\d+', lambda m: NUM[lang][int(m[0])] if int(m[0]) < 21 else ' '.join(NUM[lang][int(c)] for c in m[0]), s)  # the recognizer writes "3" for "three"
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c not in '\u0301\u0308').replace('\u0306', '')  # stress, ё, й
    if lang == 'ru': s = ''.join(LAT.get(c, c) for c in s)  # short Russian words are sometimes written in Latin letters
    return re.sub(r'[^\w]', '', s)
def recognize(x, sr):
    p = np.zeros(int(sr * .4), np.float32); s = asr.create_stream(); s.accept_waveform(sr, np.concatenate([p, x, p])); asr.decode_stream(s); return s.result.text
INTRO = {'ru': 'Сейчас я говорю по-русски.', 'en': 'Now I am speaking English.'}; intro = {}
def hear(x, sr, voice, lang):  # a lone short word is often taken for another language, so a sentence in the right one goes first
    if (voice, lang) not in intro: intro[voice, lang] = speak(INTRO[lang], voice, lang, 14)[0]
    h = recognize(np.concatenate([intro[voice, lang], np.zeros(int(sr * .3), np.float32), x]), sr); m = re.match(r'.*?(рус+ки|english)\W*', h, re.I | re.S)
    return h[m.end():] if m else h
# spoken as written here, because the voice slurs the real spelling
SPELL = {'въезд': 'вье́зд', 'подъе́зд': 'подье́зд', 'и́щет': 'и́щщет', 'свёкор': 'свё́кор', 'ё': 'йо', 'е': 'йэ', 'ы': 'ы-ы', 'ща': 'щя', 'измене́ние': 'изменение', 'comb': 'kohm', 'pear': 'pair'}
def speak(text, voice, lang, steps):
    g = so.GenerationConfig(); g.sid, g.speed = VOICES[voice]; g.num_steps = steps; g.extra['lang'] = lang
    r = tts.generate(text, g); x = np.array(r.samples, np.float32); on = np.where(np.abs(x) > .01)[0]
    if not len(on): return None, r.sample_rate
    pad = int(r.sample_rate * .08); x = x[max(0, on[0] - pad):on[-1] + pad]
    loud = x[np.abs(x) > .02]; x = x * min(.1 / np.sqrt((loud ** 2).mean()) if len(loud) else 1, .89 / np.abs(x).max())  # same loudness for every voice
    return x, r.sample_rate

todo = list({name(c): c for c in clips}.items()); log = open(os.path.join(HERE, f'scores-{shard}.jsonl'), 'a')
for n, c in todo[shard::shards]:
    if os.path.exists(f'{OUT}/{n}.mp3'): continue
    text = SPELL.get(c['text'], c['text']); text = text if re.search(r'[.!?»]$', text) else text + '.'
    best = (-1, None, '', 0)
    for i in range(8):
        x, sr = speak(text if i < 6 else text.replace('\u0301', ''), c['voice'], c['lang'], 12 + 2 * (i % 5))
        if x is None: continue
        h = hear(x, sr, c['voice'], c['lang']); s = SequenceMatcher(None, norm(c['text'], c['lang']), norm(h, c['lang'])).ratio()
        if s > best[0]: best = (s, x, h, sr)
        if s >= .97: break
    s, x, h, sr = best
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', '24000', '-b:a', '32k', f'{OUT}/{n}.mp3'], input=x.astype(np.float32).tobytes(), check=True)
    log.write(json.dumps({'id': n, 'score': round(s, 3), 'heard': h, 'tries': i + 1}, ensure_ascii=False) + '\n'); log.flush()
