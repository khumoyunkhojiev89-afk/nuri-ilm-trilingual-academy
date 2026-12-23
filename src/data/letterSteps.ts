/** Reading from zero. Arabic: letters by shape, then vowels, joining and real words of the Qur'an. Russian: letters by how familiar they look. */
export interface ArStep { id: string; title: string; body: string[]; letters?: string; marks?: string[]; forms?: string; words?: [number, number, number][] }
export const arSteps: ArStep[] = [
  { id: '1', title: 'Alif, Ba, Ta, Sa', letters: 'ابتث', body: ["Arabcha o'ngdan chapga o'qiladi.", "Ba, Ta va Sa bir xil qayiqqa o'xshaydi, ularni nuqtasi ajratadi: Ba — tagida bitta, Ta — ustida ikkita, Sa — ustida uchta nuqta."] },
  { id: '2', title: 'Jim, Ha, Xo', letters: 'جحخ', body: ["Uchalasining shakli bir xil. Jim — ichida bitta nuqta, Ha (ح) — nuqtasiz, Xo — ustida bitta nuqta.", "Ha (ح) tomoq o'rtasidan, nafas bilan chiqadi. Uning tovushini qoridan eshiting."] },
  { id: '3', title: 'Dal, Zal, Ro, Zay', letters: 'دذرز', body: ["Dal va Zal burchakka, Ro va Zay esa pastga tushgan yoyga o'xshaydi. Nuqtasi borlari: Zal va Zay.", "Bu to'rt harf o'zidan keyingi harfga ulanmaydi."] },
  { id: '4', title: 'Sin, Shin, Sod, Dod', letters: 'سشصض', body: ["Sin va Shinda uchta tishcha bor, Shinning ustida uchta nuqta.", "Sod va Dod cho'zinchoq halqa bilan yoziladi. Ular qalin aytiladi, Dodda bitta nuqta bor."] },
  { id: '5', title: "To, Zo, Ayn, Gayn", letters: 'طظعغ', body: ["To va Zo — halqa ustida tik chiziq. Zoda bitta nuqta bor. Ikkalasi ham qalin.", "Ayn va Gaynning shakli bir xil, Gaynda bitta nuqta bor. Ayn o'zbekchada yo'q, uni qoridan eshitib o'rganing."] },
  { id: '6', title: 'Fa, Qof, Kof, Lom', letters: 'فقكل', body: ["Fa — ustida bitta nuqta, Qof — ikkita nuqta va dumi pastga tushadi.", "Kof ichida kichik belgi bor. Lom uzun ilgakka o'xshaydi."] },
  { id: '7', title: 'Mim, Nun, Ho, Vov, Ya', letters: 'منهوي', body: ["Mim — kichik halqa, Nun — chuqur kosa ustida bitta nuqta.", "Ho (ه) yengil nafas bilan aytiladi. Vov keyingi harfga ulanmaydi. Yaning tagida ikkita nuqta bor."] },
  { id: '8', title: 'Fatha: «a»', marks: ['fatha'], body: ["Harf ustidagi qiya chiziq — fatha. U «a» tovushini beradi: بَ — ba, تَ — ta, مَ — ma."] },
  { id: '9', title: 'Kasra «i» va damma «u»', marks: ['fatha', 'kasra', 'damma'], body: ["Harf tagidagi chiziq — kasra, «i» deb o'qiladi: بِ — bi.", "Harf ustidagi kichik vov — damma, «u» deb o'qiladi: بُ — bu."] },
  { id: '10', title: 'Harflar ulanganda', forms: 'بجسعفكلمنهي', words: [[113, 2, 3], [1, 7, 8], [112, 1, 2], [113, 2, 4], [114, 2, 1], [2, 255, 41], [2, 255, 39]], body: ["So'z ichida harflar bir-biriga ulanadi va shakli qisqaradi. Harfning asosiy belgisi va nuqtasi qoladi.", "Avval shaklni tanib oling, keyin birinchi Qur'on so'zlarini o'qing."] },
  { id: '11', title: 'Sukun va tanvin', words: [[112, 1, 1], [112, 3, 1], [112, 3, 3], [1, 7, 5], [2, 255, 29], [112, 4, 4], [113, 5, 3], [103, 2, 4]], body: ["Harf ustidagi kichik doira — sukun. U harfda unli yo'q: قُلْ — qul.", "Ikkita belgi yonma-yon tursa, bu tanvin: oxiriga «n» qo'shiladi (an, in, un).", "So'z oxirida to'xtalganda oxirgi qisqa unli o'qilmaydi. O'qilishi yozilganidan qisqaroq bo'lsa, sababi shu."] },
  { id: '12', title: "Cho'ziq unlilar", words: [[2, 255, 17], [112, 3, 4], [1, 5, 4], [114, 5, 4], [113, 4, 4], [1, 4, 1], [1, 7, 1], [2, 255, 34]], body: ["Fathadan keyin alif, dammadan keyin vov, kasradan keyin ya kelsa, unli ikki barobar cho'ziladi.", "Harf ustidagi kichik tik alif ham «a»ni cho'zadi: مَٰلِكِ."] },
  { id: '13', title: 'Shadda va «al»', words: [[1, 1, 2], [1, 1, 3], [1, 1, 4], [1, 2, 1], [1, 2, 4], [1, 5, 1], [114, 1, 3], [103, 1, 1]], body: ["Shadda — harf ustidagi «w»ga o'xshash belgi. Harf ikki marta aytiladi.", "So'z boshidagi «al» aniqlik belgisidir. Undan keyingi harfda shadda bo'lsa, «l» o'qilmaydi: ٱلرَّحِيمِ — ar-rahim."] },
  { id: '14', title: 'Fotihani o\'qiymiz', words: [[1, 1, 1], [1, 2, 2], [1, 2, 3], [1, 4, 2], [1, 4, 3], [1, 5, 2], [1, 6, 1], [1, 6, 2], [1, 7, 4]], body: ["Siz barcha harf va belgilarni bilasiz. Endi Fotiha surasining so'zlarini o'zingiz o'qing, keyin qorini eshitib tekshiring."] },
];
export const ruSteps: { id: string; title: string; letters: string; body: string }[] = [
  { id: '1', title: "Tanish harflar", letters: 'АОКМТЕ', body: "Bu harflar lotin harflariga o'xshaydi va deyarli shunday o'qiladi. Е so'z boshida «ye» bo'ladi." },
  { id: '2', title: "Aldamchi harflar", letters: 'ВНРСУХ', body: "Ko'rinishi tanish, o'qilishi boshqa: В — v, Н — n, Р — r, С — s, У — u, Х — x." },
  { id: '3', title: 'Yangi harflar 1', letters: 'БГДЖЗИ', body: "Ж — «j» kabi (jo'ja so'zidagi emas, «jurnal» so'zidagi)." },
  { id: '4', title: 'Yangi harflar 2', letters: 'ЙЛПФЦЧ', body: "Ц — «ts» bir tovush, Ч — «ch», Й — «y»." },
  { id: '5', title: 'Shovqinli harflar va belgilar', letters: 'ШЩЫЪЬ', body: "Ш qalin, Щ yumshoq va cho'ziqroq. Ы — tilni orqaga tortib aytiladigan «i». Ь oldingi harfni yumshatadi, Ъ ajratadi." },
  { id: '6', title: 'Unlilar', letters: 'ЁЭЮЯ', body: "Ё — yo, Ю — yu, Я — ya, Э — e." },
];
