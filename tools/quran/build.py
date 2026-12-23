"""Builds src/data/quran/{words,read}.ts and public/quran/*.json from open Qur'an data. The Uzbek word meanings are ours: gloss.txt, in the order of SEL.
Usage: python build.py DATA_DIR     DATA_DIR holds
  morph.txt   github.com/mustafa0x/quran-morphology  quran-morphology.txt (from the Quranic Arabic Corpus, corpus.quran.com)
  uzb-muhammadsodikmu.json, ara-quranuthmanienc.json   github.com/fawazahmed0/quran-api  editions/
"""
import sys, os, re, json, collections
D = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../src/data/quran')
READ = [1] + list(range(114, 77, -1)) + [67, 36, 55, 56, 12, 18]  # the reader, in the order she reads
W = collections.OrderedDict()
for l in open(f'{D}/morph.txt'):
    loc, f, p, t = l.rstrip('\n').split('\t'); s, a, w, _ = map(int, loc.split(':')); W.setdefault((s, a, w), []).append((f, p, t.split('|')))
val = lambda t, k: next((x[len(k) + 1:] for x in t if x.startswith(k + ':')), '')
def lemma(x):
    f, p, t = x
    return None if 'PREF' in t or ('SUFF' in t and 'PRON' in t) or not val(t, 'LEM') else p + ' ' + val(t, 'LEM')
fr = collections.Counter(q for s in W.values() for x in s if (q := lemma(x))); order = [k for k, _ in fr.most_common()]
need = {lemma(x) for k, s in W.items() if k[0] in READ for x in s}; top = set(order[:1000])
SEL = [k for k in order if k in top or k in need]; CORE = len(SEL); SEL += [k for k in order if k not in {*SEL}]  # the rarer words go last, so that the numbers of the others never change
gloss = [g for l in open(f'{HERE}/gloss.txt') for g in l.rstrip('\n').split(': ', 1)[1].split('|')]
assert len(gloss) == len(SEL), (len(gloss), len(SEL)); G = dict(zip(SEL, gloss))

CYR = dict(zip('абвгдзийклмнопрстуфхқғҳўэъыь', "a b v g d z i y k l m n o p r s t u f x q g' h o' e ' i".split(' ') + [''])); CYR.update({'ж': 'j', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh', 'ц': 'ts', 'ю': 'yu', 'я': 'ya', 'ё': 'yo'})
def latin(s):
    out = ''
    for i, c in enumerate(s):
        l = c.lower(); r = ('ye' if i == 0 or not s[i - 1].isalpha() or s[i - 1].lower() in 'аеёиоуўэюяъь' else 'e') if l == 'е' else CYR.get(l, l)
        out += r if c == l else r.upper() if i + 1 < len(s) and s[i + 1].isupper() else r[:1].upper() + r[1:]
    return out
def clean(s):
    while (n := re.sub(r'\s*\([^()]*\)', '', s)) != s: s = n
    s = re.sub(r'\s*\(.*$', '', s).replace(')', '')  # a note that was never closed runs to the end
    return re.sub(r'\s+([.,!?;:])', r'\1', re.sub(r'\s+', ' ', latin(s))).strip()
ed = lambda f: {(v['chapter'], v['verse']): v['text'] for v in json.load(open(f'{D}/{f}.json'))['quran']}
UZ = {k: clean(v) for k, v in ed('uzb-muhammadsodikmu').items()}
# Six ayahs carry a piece of the commentary after the translation; it starts at these words.
for k, w in {(10, 27): 'Oldingi manzaraning', (27, 66): 'Kofirlar oxirat ilmidan', (29, 60): 'Darhaqiqat', (45, 33): 'Ularga kufr va', (45, 35): 'Jahanam azobida', (105, 5): 'Muhammad alayhissalom'}.items():
    assert w in UZ[k], k
    UZ[k] = UZ[k].split(w)[0].replace('?.', '?').strip()
ayah = collections.OrderedDict()
for (s, a, w), x in W.items(): ayah.setdefault((s, a), []).append(''.join(f for f, _, _ in x))
# The words joined from the corpus must be the same letters as the Uthmani text of another source.
bones = lambda s: re.sub(r'[^\u0621-\u063a\u0641-\u064a]', '', s.replace('ی', 'ي').replace('ک', 'ك')).replace('ى', 'ي')
UTH = ed('ara-quranuthmanienc'); bad = [k for k, ws in ayah.items() if bones(''.join(ws)) != bones(UTH[k])]
hamza = lambda s: re.sub(r'[ءأإؤئآاي]', '', bones(s))
worse = [k for k in bad if hamza(''.join(ayah[k])) != hamza(UTH[k])]

PRE = {'P|ب': "بِ bilan, -da", 'P|ل': "لِ uchun, -ga", 'P|ك': "كَ kabi", 'P|ت': "تَ qasam", 'P|و': "وَ qasam", 'CONJ|و': "وَ va", 'REM|و': "وَ va", 'CIRC|و': "وَ holbuki", 'COM|و': "وَ bilan birga", 'SUP|و': "وَ (qo'shimcha)", 'DET|ال': "ٱلْ aniqlik", 'FUT|س': "سَ kelajak", 'EMPH|ل': "لَ albatta", 'INTG|أ': "أَ -mi?", 'EQ|أ': "أَ -mi", 'VOC|ي': "يَا ey", 'PRP|ل': "لِ uchun, -sin deb", 'IMPV|ل': "لْ -sin", 'ATT|ه': 'هَا mana'}
OWN = {'1S': "mening/meni", '1P': "bizning/bizni", '2MS': "sening/seni", '2FS': "sening/seni (ayol)", '2MP': "sizlarning/sizlarni", '2FP': "sizlarning/sizlarni (ayollar)", '2D': "ikkingizning/ikkingizni", '3MS': "uning/uni", '3FS': "uning/uni (muannas)", '3MP': "ularning/ularni", '3FP': "ularning/ularni (ayollar)", '3D': "ikkisining/ikkisini"}
WHO = {'1S': 'men', '1P': 'biz', '2MS': 'sen', '2FS': 'sen (ayol)', '2MP': 'sizlar', '2FP': 'sizlar (ayollar)', '2D': 'ikkingiz', '2MD': 'ikkingiz', '2FD': 'ikkingiz', '3MS': 'u', '3FS': 'u (muannas)', '3MP': 'ular', '3FP': 'ular (ayollar)', '3MD': 'ikkisi', '3FD': 'ikkisi', '3D': 'ikkisi'}
BOB = 'I II III IV V VI VII VIII IX X XI XII'.split()
def note(segs):
    out, verb, subj, last = [], None, False, ''
    for f, p, t in segs:
        who = next((x for x in t if x in WHO), '')
        if 'PREF' in t:
            k = next((PRE[f'{x}|{val(t, "LEM")}'] for x in t if f'{x}|{val(t, "LEM")}' in PRE), None)
            if not k and val(t, 'LEM') == 'ف': k = 'فَ bas, shunda'
            if k: out.append(k)
        elif 'PRON' in t and 'SUFF' in t:
            if verb and subj: subj = False; continue  # the ending of the verb itself, already told
            own, me = OWN[who].split(' (')[0].split('/'); extra = OWN[who][len(own + me) + 1:]
            out.append(f"{f or 'ِي'} {(own if last == 'N' else me if last == 'V' else WHO[who].split(' (')[0]) + extra}")
        elif p == 'V':
            verb = who; subj = not (who in ('3MS', '3FS') or ('PERF' not in t and who in ('1S', '1P', '2MS')))
            time = "o'tgan zamon" if 'PERF' in t else 'buyruq' if 'IMPV' in t else 'hozirgi-kelasi zamon'
            mood = {'JUS': ', jazm', 'SUBJ': ', nasb'}.get(val(t, 'MOOD'), '')
            last = 'V'
            out.append(f"fe'l: {time}, {WHO[who]}, {BOB[int(val(t, 'VF')) - 1]} bob{', majhul' if 'PASS' in t else ''}{mood}")
        elif p == 'N':
            kind = next((v for k, v in (('PN', 'atoqli ot'), ('PRON', 'olmosh'), ('DEM', "ko'rsatish olmoshi"), ('REL', "bog'lovchi olmosh"), ('ACT_PCPL', "ismi foil (qiluvchi)"), ('PASS_PCPL', "ismi maf'ul (qilingan)"), ('VN', 'masdar (harakat nomi)'), ('ADJ', 'sifat'), ('INTG', "so'roq so'zi"), ('COND', "shart so'zi"), ('T', 'payt'), ('LOC', "o'rin")) if k in t), 'ot')
            num = next((v for k, v in (('MP', "ko'plik"), ('FP', "ko'plik, muannas"), ('MD', 'ikkilik'), ('FD', 'ikkilik'), ('F', 'muannas'), ('FS', 'muannas')) if k in t), '')
            case = next((v for k, v in (('NOM', "raf' (kim?)"), ('ACC', 'nasb (kimni?)'), ('GEN', 'jarr (kimning?)')) if k in t), '')
            last = 'N'
            out.append(', '.join(x for x in (kind if kind != 'olmosh' or not who else f'olmosh: {WHO[who]}', num, 'noaniq' if 'INDEF' in t else '', case) if x))
        elif 'ACC' in t and any('PREV' in z[2] for z in segs): out.append('faqat (ergash مَا ta\'sirini to\'xtatgan)')
        elif 'SUFF' not in t and 'PREV' not in t: out.append(next((v for k, v in (('NEG', 'inkor'), ('P', "ko'makchi: keyingi ot jarrda"), ('ACC', "undan keyingi ot nasbda"), ('COND', 'shart'), ('INTG', "so'roq"), ('CONJ', "bog'lovchi"), ('CERT', 'tasdiq'), ('EXP', 'istisno'), ('RES', 'cheklash'), ('INL', "alohida harflar: ma'nosi Allohga ayon"), ('SUB', "bog'lovchi"), ('PRO', 'taqiq')) if k in t), "yordamchi so'z"))
    return ' + '.join(out)

J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
where = {SEL[10]: (-1, (106, 3, 3))}  # هَٰذَا, not a bare ذَا
for k, s in W.items():
    n = len(ayah[k[:2]])
    for x in s:
        q = lemma(x)
        if q in G:
            t = x[2]; far = (0 if {'PERF', '3MS'} <= set(t) else 5) + 5 * ('PASS' in t) if x[1] == 'V' else 2 * any(z in t for z in ('MP', 'FP', 'MD', 'FD'))
            c = (far + len([y for y in s if 'DET' not in y[2]]) * 3 + (0 if 3 <= n <= 9 else abs(n - 6) / 2) + (0 if k[0] in READ else 1.5), k)
            if q not in where or c < where[q]: where[q] = c
assert ''.join(f for f, _, _ in W[106, 3, 3]) == 'هَٰذَا', W[106, 3, 3]
root = {lemma(x): val(x[2], 'ROOT') for s in W.values() for x in s if val(x[2], 'ROOT')}
rows = [] 
for i, q in enumerate(SEL):
    k = where[q][1]; v = next(x for x in W[k] if lemma(x) == q); rows.append([''.join(f for f, _, _ in W[k]) if G[q] != '-' else '', G[q], ' '.join(root.get(q, '')), fr[q], *k, '' if v[1] != 'V' else note([v])])
used = sorted({tuple(r[4:6]) for r in rows[:CORE] if r[0] and r[4] not in READ})
notes, idx = [], {}
def nid(n):
    if n not in idx: idx[n] = len(notes); notes.append(n)
    return idx[n]
at = {q: i for i, q in enumerate(SEL)}
# The 150 older cards stay as they are; the same lemma is not taught twice.
old = json.loads(re.search(r'quranWords: QuranWord\[\] = (\[.*\]);', open(f'{HERE}/../../src/data/quranVocab.ts').read(), re.S)[1])
flat = lambda x: re.sub(r'[^\u0621-\u063a\u0641-\u064a]', '', re.sub('[أإآٱء]', 'ا', x.replace('ٰ', 'ا'))).replace('ى', 'ا')
strip = lambda x: re.sub('^ال(?=..)', '', flat(x))
same = {f'qw-{k:03}': v for k, v in {34: 432, 35: 201, 55: 599, 58: 166, 66: 373, 68: 71, 71: 35, 79: 294, 83: 434, 96: 199, 97: 419, 98: 95, 102: 358, 103: 119, 104: 229, 105: 293, 108: 152, 109: 27, 119: 7, 132: 39, 134: 10, 135: 10, 136: 10}.items()}  # written there in another form
# Verbs taught there in one form ("Ayt") are taught again here as the plain verb, on purpose.
for o in old:
    if o['id'] in same: continue
    c = [i for i, q in enumerate(SEL) if strip(q[2:]) == strip(o['ar']) and (not root.get(q) or not o['root'] or strip(root[q]) == strip(o['root'].replace(' ', '')))]
    if c: same[o['id']] = c[0]
    elif __name__ == '__main__' and '-v' in sys.argv: print('no lemma:', o['id'], o['ar'], o['uz'], o['root'])
def surah(s, nid):
    return [[UZ[c, a], [[w, nid(note(W[c, a, i + 1])), *[at[q] for x in W[c, a, i + 1] if (q := lemma(x)) and G[q] != '-']] for i, w in enumerate(ws)]] for (c, a), ws in ayah.items() if c == s]
read = [[s, surah(s, nid)] for s in READ]
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    ex = {f'{s}:{a}': [' '.join(ayah[s, a]), UZ[s, a]] for s, a in used}
    head = '// Made by tools/quran/build.py. Do not edit: change tools/quran/gloss.txt and build again.\n'
    open(f'{OUT}/words.ts', 'w').write(f"{head}/** Lemmas by frequency: [word as recited there, meaning, root, times in the Qur'an, surah, ayah, position, form of a verb]. An empty word is only a suffix. */\nexport type Lemma = [string, string, string, number, number, number, number, string];\n/** Older card -> the same word here. */\nexport const same: Record<string, number> = {J(same)};\nexport const total = {sum(fr.values())};\nexport const lemmas = {J(rows)} as Lemma[];\n/** Example ayahs outside the reader: surah:ayah -> [text, meaning]. */\nexport const ayahs: Record<string, [string, string]> = {J(ex)};\n")
    open(f'{OUT}/read.ts', 'w').write(f"{head}/** [word, note number, ...lemma numbers] */\nexport type RWord = [string, number, ...number[]];\nexport const notes: string[] = {J(notes)};\n/** Surahs in the order she reads them: [number, [meaning, words][]] */\nexport const read = {J(read)} as [number, [string, RWord[]][]][];\n")
    print(len(rows), 'lemmas,', len(notes), 'notes,', len(used), 'extra ayahs; letters differ from the second source in', len(bad), 'ayahs, beyond hamza/alif in', len(worse), worse[:10], [k for k in worse if k[0] in READ])
    # The other surahs are fetched one by one when she opens them: {ayahs, notes}, note numbers are local to the file.
    far = os.path.join(HERE, '../../public/quran'); os.makedirs(far, exist_ok=True)
    for s in range(1, 115):
        if s in READ: continue
        mine = {}; a = surah(s, lambda n: mine.setdefault(n, len(mine)))
        open(f'{far}/{s}.json', 'w').write(J({'ayahs': a, 'notes': list(mine)}))
