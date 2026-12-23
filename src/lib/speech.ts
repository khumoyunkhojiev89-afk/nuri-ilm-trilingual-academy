import { onSilence, stopAll } from './audio';
import { cancelRecord } from './recorder';
import type { SpeechLang } from './heard';

// The phone's own speech recognition. It may send the sound to Google or Apple, so nothing here runs until the setting is on.
interface Result { isFinal: boolean; length: number; [i: number]: { transcript: string } }
interface Recognizer {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onresult: ((e: { results: { length: number; [i: number]: Result } }) => void) | null;
  onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
}
type Maker = new () => Recognizer;
const Speech = () => { const w = window as unknown as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker }; return w.SpeechRecognition ?? w.webkitSpeechRecognition; };
export const canListen = () => !!Speech();

// Allowed for this device only: not in the saved progress, so that no backup or other device switches it on.
const KEY = 'nuri-ilm-hear';
export const allowed = () => localStorage.getItem(KEY) === '1';
export const allow = (on: boolean) => localStorage.setItem(KEY, on ? '1' : '0');

export type Trouble = 'cancelled' | 'denied' | 'off' | 'offline' | 'lang' | 'silent';
const TROUBLE: Record<string, Trouble> = { 'not-allowed': 'denied', 'audio-capture': 'denied', 'service-not-allowed': 'off', network: 'offline', 'language-not-supported': 'lang' };
const WAIT = 10000; // some iPhones start listening and then never answer or end

let cancel: (() => void) | undefined;
/** Any sound of the app ends the listening, or the app would hear its own voice and call it right. */
onSilence(() => cancel?.());

/** Listens to one sentence. `heard` gives the versions of what was understood, or rejects with a Trouble. */
export function listen(lang: SpeechLang): { heard: Promise<string[]>; stop: () => void; drop: () => void } {
  stopAll(); cancelRecord();
  const r = new (Speech()!)(); // a new one each time: iPhones go deaf on a used one
  let stop = () => {}, drop = () => {};
  const heard = new Promise<string[]>((ok, no) => {
    let got: string[] = [], timer = 0, over = false;
    const end = (why?: Trouble) => {
      if (over) return;
      over = true; clearTimeout(timer); if (cancel === drop) cancel = undefined;
      r.onresult = r.onerror = r.onend = null;
      if (why !== 'cancelled' && got.length) ok(got); else no(why ?? 'silent');
    };
    drop = () => { if (!over) { end('cancelled'); r.abort(); } };
    const wait = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => { end('silent'); r.abort(); }, ms); };
    cancel = drop;
    stop = () => { if (!over) { wait(2500); r.stop(); } };
    r.lang = lang === 'en' ? 'en-US' : 'ru-RU'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 4;
    r.onresult = (e) => {
      const parts = Array.from({ length: e.results.length }, (_, i) => e.results[i]), last = parts[parts.length - 1];
      const before = parts.slice(0, -1).map((p) => p[0].transcript).join(' ');
      got = Array.from({ length: last.length }, (_, i) => `${before} ${last[i].transcript}`.trim()).filter(Boolean);
      wait(4000);
    };
    r.onerror = (e) => end(TROUBLE[e.error] ?? 'silent');
    r.onend = () => end();
    wait(WAIT);
    try { r.start(); } catch { end('silent'); }
  });
  return { heard, stop: () => stop(), drop: () => drop() };
}
