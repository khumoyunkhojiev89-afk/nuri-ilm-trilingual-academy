export const UA = 'NuriIlmBuild/1.0 (free educational app for Uzbek learners; github.com/khumoyunkhojiev89-afk/nuri-ilm-trilingual-academy)';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function getJson(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.status === 429 || r.status >= 500) { await sleep(2000 * (i + 1)); continue; }
      const j = await r.json();
      if (j.error && /busy|ratelimit/i.test(j.error.code)) { await sleep(3000 * (i + 1)); continue; }
      return j;
    } catch { await sleep(1500 * (i + 1)); }
  }
  return null;
}
export const norm = (s) => s.replace(/́/g, '').toLowerCase().trim();
const API = 'https://commons.wikimedia.org/w/api.php';
const strip = (h) => (h ?? '').replace(/<[^>]*>/g, '').trim();
/** titles -> {title:{url,artist,license}} for those that exist */
export async function imageInfo(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 40) {
    const chunk = titles.slice(i, i + 40);
    const u = `${API}?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiextmetadatafilter=Artist|LicenseShortName&titles=${encodeURIComponent(chunk.join('|'))}`;
    const j = await getJson(u);
    const norms = {};
    for (const n of j?.query?.normalized ?? []) norms[n.to] = n.from;
    for (const p of Object.values(j?.query?.pages ?? {})) {
      const ii = p.imageinfo?.[0];
      if (!ii) continue;
      const from = norms[p.title] ?? p.title;
      out[from] = { title: p.title, url: ii.url.split('?')[0], artist: strip(ii.extmetadata?.Artist?.value), license: ii.extmetadata?.LicenseShortName?.value ?? '' };
    }
    await sleep(300);
  }
  return out;
}
export async function llSearch(q, code, lang, term) {
  const sr = `intitle:"LL-${code} (${lang})" intitle:"${term}"`;
  const j = await getJson(`${API}?action=query&format=json&list=search&srnamespace=6&srlimit=15&srsearch=${encodeURIComponent(sr)}`);
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^File:LL-${code} \\(${lang}\\)-.+-${esc}\\.(wav|ogg|flac|mp3)$`, 'i');
  return (j?.query?.search ?? []).map((s) => s.title).filter((t) => re.test(t.replace(/_/g, ' ')));
}
export async function tatoeba(from, query, exact = false) {
  const q = (exact ? '=' : '') + query;
  const j = await getJson(`https://tatoeba.org/en/api_v0/search?from=${from}&query=${encodeURIComponent(q)}&has_audio=yes&orphans=no&unapproved=no`);
  return (j?.results ?? []).filter((r) => r.audios?.length).map((r) => ({
    id: r.id, text: r.text, audio: r.audios[0].id, author: r.audios[0].author,
    uz: r.translations.flat().filter((t) => t.lang === 'uzb').map((t) => t.text),
    other: r.translations.flat().filter((t) => t.lang === (from === 'eng' ? 'rus' : 'eng')).map((t) => t.text).slice(0, 2),
  }));
}
export const wordsOf = (s) => s.replace(/́/g, '').toLowerCase().match(/[\p{L}']+/gu) ?? [];
