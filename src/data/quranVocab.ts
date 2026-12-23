import type { Deck, QuranWord } from '../types';

// Ayah meanings: Shayx Muhammad Sodiq Muhammad Yusuf, commentary removed, Cyrillic converted to Latin.
export const quranDecks: Deck[] = [
 {
  "id": "names",
  "title": "Allohning ismlari",
  "emoji": "☪️"
 },
 {
  "id": "prayer",
  "title": "Namoz va Duo",
  "emoji": "🕌"
 },
 {
  "id": "nature",
  "title": "Tabiat va Oxirat",
  "emoji": "🌿"
 },
 {
  "id": "verbs",
  "title": "Fe'llar va Olmoshlar",
  "emoji": "📖"
 }
];

export const quranWords: QuranWord[] = [
 {
  "id": "qw-001",
  "deck": "names",
  "ar": "اللَّهُ",
  "uz": "Alloh (yagona Xudo)",
  "translit": "Allohu",
  "root": "أ ل ه",
  "verse": {
   "surah": 1,
   "ayah": 1,
   "ar": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
   "uz": "Mehribon va rahmli Allohning nomi bilan boshlayman."
  }
 },
 {
  "id": "qw-002",
  "deck": "names",
  "ar": "رَبّ",
  "uz": "Parvardigor, Tarbiyachi",
  "translit": "Rabb",
  "root": "ر ب ب",
  "verse": {
   "surah": 1,
   "ayah": 2,
   "ar": "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
   "uz": "Barcha maqtov, shukrlar olamlarning tarbiyachisi Allohga bo'lsin."
  }
 },
 {
  "id": "qw-003",
  "deck": "names",
  "ar": "الرَّحْمَٰنُ",
  "uz": "Mehribon (cheksiz mehr egasi)",
  "translit": "ar-Rohman",
  "root": "ر ح م",
  "verse": {
   "surah": 1,
   "ayah": 1,
   "ar": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
   "uz": "Mehribon va rahmli Allohning nomi bilan boshlayman."
  }
 },
 {
  "id": "qw-004",
  "deck": "names",
  "ar": "الرَّحِيمُ",
  "uz": "Rahmli (rahm qiluvchi)",
  "translit": "ar-Rohim",
  "root": "ر ح م",
  "verse": {
   "surah": 1,
   "ayah": 1,
   "ar": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
   "uz": "Mehribon va rahmli Allohning nomi bilan boshlayman."
  }
 },
 {
  "id": "qw-005",
  "deck": "names",
  "ar": "مَالِكِ",
  "uz": "(ning) egasi, mulkdor",
  "translit": "Molik",
  "root": "م ل ك",
  "verse": {
   "surah": 1,
   "ayah": 4,
   "ar": "مَٰلِكِ يَوْمِ ٱلدِّينِ",
   "uz": "U qiyomat kunining podshohi, egasi."
  }
 },
 {
  "id": "qw-006",
  "deck": "names",
  "ar": "الدِّينِ",
  "uz": "Din; jazo, hisob-kitob",
  "translit": "ad-Din",
  "root": "د ي ن",
  "verse": {
   "surah": 1,
   "ayah": 4,
   "ar": "مَٰلِكِ يَوْمِ ٱلدِّينِ",
   "uz": "U qiyomat kunining podshohi, egasi."
  }
 },
 {
  "id": "qw-007",
  "deck": "names",
  "ar": "إِلَٰهِ",
  "uz": "Iloh, ma'bud",
  "translit": "Ilah",
  "root": "أ ل ه",
  "verse": {
   "surah": 114,
   "ayah": 3,
   "ar": "إِلَٰهِ ٱلنَّاسِ",
   "uz": "Odamlar Ilohidan panoh so'rayman"
  }
 },
 {
  "id": "qw-008",
  "deck": "names",
  "ar": "أَحَدٌ",
  "uz": "Yagona, bir",
  "translit": "Ahad",
  "root": "أ ح د",
  "verse": {
   "surah": 112,
   "ayah": 1,
   "ar": "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
   "uz": "Ayt: «U Alloh yagonadir»"
  }
 },
 {
  "id": "qw-009",
  "deck": "names",
  "ar": "الصَّمَدُ",
  "uz": "Somad (hamma muhtoj bo'lgan Zot)",
  "translit": "as-Somad",
  "root": "ص م د",
  "verse": {
   "surah": 112,
   "ayah": 2,
   "ar": "ٱللَّهُ ٱلصَّمَدُ",
   "uz": "Alloh somaddir."
  }
 },
 {
  "id": "qw-010",
  "deck": "names",
  "ar": "الْحَيُّ",
  "uz": "Tirik, Hayot egasi",
  "translit": "al-Hayy",
  "root": "ح ي ي",
  "verse": {
   "surah": 3,
   "ayah": 2,
   "ar": "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ",
   "uz": "Alloh–Undan o'zga ibodatga loyiq iloh yo'q, tirik va qayyum zotdir."
  }
 },
 {
  "id": "qw-011",
  "deck": "names",
  "ar": "الْقَيُّومُ",
  "uz": "Qayyum (har narsani tutib turuvchi)",
  "translit": "al-Qoyyum",
  "root": "ق و م",
  "verse": {
   "surah": 3,
   "ayah": 2,
   "ar": "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ",
   "uz": "Alloh–Undan o'zga ibodatga loyiq iloh yo'q, tirik va qayyum zotdir."
  }
 },
 {
  "id": "qw-012",
  "deck": "names",
  "ar": "الْمَلِكِ",
  "uz": "Podshoh",
  "translit": "al-Malik",
  "root": "م ل ك",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-013",
  "deck": "names",
  "ar": "الْقُدُّوسِ",
  "uz": "Muqaddas, har kamchilikdan pok",
  "translit": "al-Quddus",
  "root": "ق د س",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-014",
  "deck": "names",
  "ar": "الْعَزِيزِ",
  "uz": "Aziz, qudratli",
  "translit": "al-Aziz",
  "root": "ع ز ز",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-015",
  "deck": "names",
  "ar": "الْحَكِيمِ",
  "uz": "Hakim, hikmat egasi",
  "translit": "al-Hakim",
  "root": "ح ك م",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-016",
  "deck": "names",
  "ar": "الْعَلِيمُ",
  "uz": "Biluvchi, hamma narsadan xabardor",
  "translit": "al-Alim",
  "root": "ع ل م",
  "verse": {
   "surah": 2,
   "ayah": 32,
   "ar": "قَالُوا۟ سُبْحَٰنَكَ لَا عِلْمَ لَنَآ إِلَّا مَا عَلَّمْتَنَآ ۖ إِنَّكَ أَنتَ ٱلْعَلِيمُ ٱلْحَكِيمُ",
   "uz": "Ular:\"Ey pok Parvardigor! Bizda Sen bildirgandan boshqa ilm yo'q. Albatta, Sening O'zing biluvchisan va hikmatli zotsan\", dedilar"
  }
 },
 {
  "id": "qw-017",
  "deck": "names",
  "ar": "الْغَفُورُ",
  "uz": "O'ta mag'firat qiluvchi",
  "translit": "al-G'afur",
  "root": "غ ف ر",
  "verse": {
   "surah": 85,
   "ayah": 14,
   "ar": "وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ",
   "uz": "Va U mag'firat qiluvchi, muhabbati zo'r zotdir"
  }
 },
 {
  "id": "qw-018",
  "deck": "names",
  "ar": "الْوَدُودُ",
  "uz": "Do'st tutuvchi, mehr-muhabbatli",
  "translit": "al-Vadud",
  "root": "و د د",
  "verse": {
   "surah": 85,
   "ayah": 14,
   "ar": "وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ",
   "uz": "Va U mag'firat qiluvchi, muhabbati zo'r zotdir"
  }
 },
 {
  "id": "qw-019",
  "deck": "names",
  "ar": "الرَّزَّاقُ",
  "uz": "Rizq beruvchi",
  "translit": "ar-Razzoq",
  "root": "ر ز ق",
  "verse": {
   "surah": 51,
   "ayah": 58,
   "ar": "إِنَّ ٱللَّهَ هُوَ ٱلرَّزَّاقُ ذُو ٱلْقُوَّةِ ٱلْمَتِينُ",
   "uz": "Albatta, Alloh O'zi rizq beruvchi, quvvat egasi, shiddatlidir."
  }
 },
 {
  "id": "qw-020",
  "deck": "names",
  "ar": "سَمِيعٌ",
  "uz": "Eshituvchi",
  "translit": "Samiy'",
  "root": "س م ع",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-021",
  "deck": "names",
  "ar": "الْبَصِيرُ",
  "uz": "Ko'ruvchi",
  "translit": "al-Basir",
  "root": "ب ص ر",
  "verse": {
   "surah": 40,
   "ayah": 20,
   "ar": "وَٱللَّهُ يَقْضِى بِٱلْحَقِّ ۖ وَٱلَّذِينَ يَدْعُونَ مِن دُونِهِۦ لَا يَقْضُونَ بِشَىْءٍ ۗ إِنَّ ٱللَّهَ هُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ",
   "uz": "Alloh haq ila hukm qilur. Undan o'zga iltijo qilayotganlari esa, hech narsa bilan hukm qilmaslar. Albatta, Allohning O'zi o'ta eshitguvchi va o'ta ko'rguvchi zotdir"
  }
 },
 {
  "id": "qw-022",
  "deck": "names",
  "ar": "خَبِيرٌ",
  "uz": "Xabardor",
  "translit": "Xobir",
  "root": "خ ب ر",
  "verse": {
   "surah": 64,
   "ayah": 8,
   "ar": "فَـَٔامِنُوا۟ بِٱللَّهِ وَرَسُولِهِۦ وَٱلنُّورِ ٱلَّذِىٓ أَنزَلْنَا ۚ وَٱللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌۭ",
   "uz": "Bas, Allohga, Uning Rasuliga va Biz tushirgan nurga iymon keltiringlar. Alloh nima qilayotganingizdan xabardordir"
  }
 },
 {
  "id": "qw-023",
  "deck": "names",
  "ar": "قَدِيرٌ",
  "uz": "Qodir, qudrat egasi",
  "translit": "Qodir",
  "root": "ق د ر",
  "verse": {
   "surah": 5,
   "ayah": 120,
   "ar": "لِلَّهِ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا فِيهِنَّ ۚ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۢ",
   "uz": "Osmonlaru yer va ulardagi narsalar Allohning mulkidir. Va U zot har bir narsaga qodirdir"
  }
 },
 {
  "id": "qw-024",
  "deck": "names",
  "ar": "وَاحِدٌ",
  "uz": "Yagona, bir",
  "translit": "Vohid",
  "root": "و ح د",
  "verse": {
   "surah": 2,
   "ayah": 163,
   "ar": "وَإِلَٰهُكُمْ إِلَٰهٌۭ وَٰحِدٌۭ ۖ لَّآ إِلَٰهَ إِلَّا هُوَ ٱلرَّحْمَٰنُ ٱلرَّحِيمُ",
   "uz": "Va ilohingiz bir ilohdir. Rohman va Rahiym bo'lmish Undan o'zga ibodatga sazovor zot yo'qdir"
  }
 },
 {
  "id": "qw-025",
  "deck": "names",
  "ar": "التَّوَّابُ",
  "uz": "Tavbalarni qabul qiluvchi",
  "translit": "at-Tavvob",
  "root": "ت و ب",
  "verse": {
   "surah": 2,
   "ayah": 37,
   "ar": "فَتَلَقَّىٰٓ ءَادَمُ مِن رَّبِّهِۦ كَلِمَٰتٍۢ فَتَابَ عَلَيْهِ ۚ إِنَّهُۥ هُوَ ٱلتَّوَّابُ ٱلرَّحِيمُ",
   "uz": "Bas, Odam o'z Robbisidan so'zlarni qabul qilib oldi, keyin U zot uning tavbasini qabul qildi. Albatta, U tavbani qabul qiluvchi va rahmli zotdir"
  }
 },
 {
  "id": "qw-026",
  "deck": "names",
  "ar": "الْكَرِيمِ",
  "uz": "Karamli, saxovatli",
  "translit": "al-Karim",
  "root": "ك ر م",
  "verse": {
   "surah": 82,
   "ayah": 6,
   "ar": "يَٰٓأَيُّهَا ٱلْإِنسَٰنُ مَا غَرَّكَ بِرَبِّكَ ٱلْكَرِيمِ",
   "uz": "Ey Inson! Seni karamli Robbing haqida nima g'ururga ketkazdi"
  }
 },
 {
  "id": "qw-027",
  "deck": "names",
  "ar": "الْحَمِيدُ",
  "uz": "Maqtovga loyiq",
  "translit": "al-Hamid",
  "root": "ح م د",
  "verse": {
   "surah": 31,
   "ayah": 26,
   "ar": "لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ ۚ إِنَّ ٱللَّهَ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ",
   "uz": "Osmonlaru yerdagi narsalar Allohnikidir. Albatta, Alloh O'zi behojat va maqtalgan zotdir"
  }
 },
 {
  "id": "qw-028",
  "deck": "names",
  "ar": "الْغَنِيُّ",
  "uz": "Behojat, boy",
  "translit": "al-G'oniy",
  "root": "غ ن ي",
  "verse": {
   "surah": 31,
   "ayah": 26,
   "ar": "لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ ۚ إِنَّ ٱللَّهَ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ",
   "uz": "Osmonlaru yerdagi narsalar Allohnikidir. Albatta, Alloh O'zi behojat va maqtalgan zotdir"
  }
 },
 {
  "id": "qw-029",
  "deck": "names",
  "ar": "اللَّطِيفُ",
  "uz": "Nozik, lutf qiluvchi",
  "translit": "al-Latif",
  "root": "ل ط ف",
  "verse": {
   "surah": 67,
   "ayah": 14,
   "ar": "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ ٱللَّطِيفُ ٱلْخَبِيرُ",
   "uz": "Yaratgan zot O'zi bilmasmidi? Va U daqiqlargacha biluvchi va xabardor zotdir"
  }
 },
 {
  "id": "qw-030",
  "deck": "names",
  "ar": "السَّلَامِ",
  "uz": "Salomatlik, tinchlik",
  "translit": "as-Salam",
  "root": "س ل م",
  "verse": {
   "surah": 10,
   "ayah": 25,
   "ar": "وَٱللَّهُ يَدْعُوٓا۟ إِلَىٰ دَارِ ٱلسَّلَٰمِ وَيَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ",
   "uz": "Alloh tinchlik diyoriga da'vat qiladir va O'zi xohlaganlarni siroti mustaqimga hidoyat qiladir."
  }
 },
 {
  "id": "qw-031",
  "deck": "names",
  "ar": "الْعَلِيُّ",
  "uz": "Oliy, yuksak",
  "translit": "al-Aliyy",
  "root": "ع ل و",
  "verse": {
   "surah": 31,
   "ayah": 30,
   "ar": "ذَٰلِكَ بِأَنَّ ٱللَّهَ هُوَ ٱلْحَقُّ وَأَنَّ مَا يَدْعُونَ مِن دُونِهِ ٱلْبَٰطِلُ وَأَنَّ ٱللَّهَ هُوَ ٱلْعَلِىُّ ٱلْكَبِيرُ",
   "uz": "Bu, albatta, Allohning O'zi haq, albatta, Undan o'zga iltijo qilayotganlari botil va, albatta, Allohning O'zi eng yuksak va eng buyuk zot ekanidandir"
  }
 },
 {
  "id": "qw-032",
  "deck": "names",
  "ar": "الْكَبِيرُ",
  "uz": "Ulug'",
  "translit": "al-Kabir",
  "root": "ك ب ر",
  "verse": {
   "surah": 31,
   "ayah": 30,
   "ar": "ذَٰلِكَ بِأَنَّ ٱللَّهَ هُوَ ٱلْحَقُّ وَأَنَّ مَا يَدْعُونَ مِن دُونِهِ ٱلْبَٰطِلُ وَأَنَّ ٱللَّهَ هُوَ ٱلْعَلِىُّ ٱلْكَبِيرُ",
   "uz": "Bu, albatta, Allohning O'zi haq, albatta, Undan o'zga iltijo qilayotganlari botil va, albatta, Allohning O'zi eng yuksak va eng buyuk zot ekanidandir"
  }
 },
 {
  "id": "qw-033",
  "deck": "names",
  "ar": "الْحَقُّ",
  "uz": "Haq, haqiqat",
  "translit": "al-Haqq",
  "root": "ح ق ق",
  "verse": {
   "surah": 31,
   "ayah": 30,
   "ar": "ذَٰلِكَ بِأَنَّ ٱللَّهَ هُوَ ٱلْحَقُّ وَأَنَّ مَا يَدْعُونَ مِن دُونِهِ ٱلْبَٰطِلُ وَأَنَّ ٱللَّهَ هُوَ ٱلْعَلِىُّ ٱلْكَبِيرُ",
   "uz": "Bu, albatta, Allohning O'zi haq, albatta, Undan o'zga iltijo qilayotganlari botil va, albatta, Allohning O'zi eng yuksak va eng buyuk zot ekanidandir"
  }
 },
 {
  "id": "qw-034",
  "deck": "names",
  "ar": "وَكِيلًا",
  "uz": "Himoyachi, vakil",
  "translit": "Vakilan",
  "root": "و ك ل",
  "verse": {
   "surah": 33,
   "ayah": 3,
   "ar": "وَتَوَكَّلْ عَلَى ٱللَّهِ ۚ وَكَفَىٰ بِٱللَّهِ وَكِيلًۭا",
   "uz": "Va faqat Allohga tavakkal qil. Vakillikka Alloh kofiydir"
  }
 },
 {
  "id": "qw-035",
  "deck": "names",
  "ar": "شَهِيدًا",
  "uz": "Guvoh",
  "translit": "Shahidan",
  "root": "ش ه د",
  "verse": {
   "surah": 4,
   "ayah": 79,
   "ar": "مَّآ أَصَابَكَ مِنْ حَسَنَةٍۢ فَمِنَ ٱللَّهِ ۖ وَمَآ أَصَابَكَ مِن سَيِّئَةٍۢ فَمِن نَّفْسِكَ ۚ وَأَرْسَلْنَٰكَ لِلنَّاسِ رَسُولًۭا ۚ وَكَفَىٰ بِٱللَّهِ شَهِيدًۭا",
   "uz": "Senga yetgan yaxshilik Allohdandir. Va senga yetgan yomonlik o'zingdandir. Biz seni odamlarga Payg'ambar qilib yubordik. Shohidlikka Allohning O'zi kifoya qilur."
  }
 },
 {
  "id": "qw-036",
  "deck": "prayer",
  "ar": "الصَّلَاةَ",
  "uz": "Namoz",
  "translit": "as-Solah",
  "root": "ص ل و",
  "verse": {
   "surah": 2,
   "ayah": 43,
   "ar": "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ",
   "uz": "Namozni to'kis ado qiling, zakot bering va ruku' qiluvchilar bilan ruku' qiling"
  }
 },
 {
  "id": "qw-037",
  "deck": "prayer",
  "ar": "الزَّكَاةَ",
  "uz": "Zakot",
  "translit": "az-Zakah",
  "root": "ز ك و",
  "verse": {
   "surah": 2,
   "ayah": 43,
   "ar": "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ",
   "uz": "Namozni to'kis ado qiling, zakot bering va ruku' qiluvchilar bilan ruku' qiling"
  }
 },
 {
  "id": "qw-038",
  "deck": "prayer",
  "ar": "الرَّاكِعِينَ",
  "uz": "Ruku qiluvchilar",
  "translit": "ar-Rokiin",
  "root": "ر ك ع",
  "verse": {
   "surah": 2,
   "ayah": 43,
   "ar": "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ",
   "uz": "Namozni to'kis ado qiling, zakot bering va ruku' qiluvchilar bilan ruku' qiling"
  }
 },
 {
  "id": "qw-039",
  "deck": "prayer",
  "ar": "أَقِيمُوا",
  "uz": "Ado eting, to'kis qiling",
  "translit": "Aqimu",
  "root": "ق و م",
  "verse": {
   "surah": 2,
   "ayah": 43,
   "ar": "وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَٱرْكَعُوا۟ مَعَ ٱلرَّٰكِعِينَ",
   "uz": "Namozni to'kis ado qiling, zakot bering va ruku' qiluvchilar bilan ruku' qiling"
  }
 },
 {
  "id": "qw-040",
  "deck": "prayer",
  "ar": "اسْجُدْ",
  "uz": "Sajda qil",
  "translit": "Usjud",
  "root": "س ج د",
  "verse": {
   "surah": 96,
   "ayah": 19,
   "ar": "كَلَّا لَا تُطِعْهُ وَٱسْجُدْ وَٱقْتَرِب ۩",
   "uz": "Yo'q! Sen unga itoat qilma! Sajda qil va qurbat hosil qil."
  }
 },
 {
  "id": "qw-041",
  "deck": "prayer",
  "ar": "ادْعُونِي",
  "uz": "Menga duo qilinglar",
  "translit": "Ud'uni",
  "root": "د ع و",
  "verse": {
   "surah": 40,
   "ayah": 60,
   "ar": "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
   "uz": "Robbingiz: «Menga duo qiling, sizga ijobat qilurman. Albatta, Mening ibodatimdan kibr qilganlar jahannamga xoru zor hollarida kirurlar», dedi."
  }
 },
 {
  "id": "qw-042",
  "deck": "prayer",
  "ar": "أَسْتَجِبْ",
  "uz": "Ijobat qilaman",
  "translit": "Astajib",
  "root": "ج و ب",
  "verse": {
   "surah": 40,
   "ayah": 60,
   "ar": "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
   "uz": "Robbingiz: «Menga duo qiling, sizga ijobat qilurman. Albatta, Mening ibodatimdan kibr qilganlar jahannamga xoru zor hollarida kirurlar», dedi."
  }
 },
 {
  "id": "qw-043",
  "deck": "prayer",
  "ar": "عِبَادَتِي",
  "uz": "Mening ibodatim",
  "translit": "Ibadati",
  "root": "ع ب د",
  "verse": {
   "surah": 40,
   "ayah": 60,
   "ar": "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
   "uz": "Robbingiz: «Menga duo qiling, sizga ijobat qilurman. Albatta, Mening ibodatimdan kibr qilganlar jahannamga xoru zor hollarida kirurlar», dedi."
  }
 },
 {
  "id": "qw-044",
  "deck": "prayer",
  "ar": "نَعْبُدُ",
  "uz": "Ibodat qilamiz",
  "translit": "Na'budu",
  "root": "ع ب د",
  "verse": {
   "surah": 1,
   "ayah": 5,
   "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
   "uz": "Faqat sengagina ibodat qilamiz va faqat sendangina yordam so'raymiz."
  }
 },
 {
  "id": "qw-045",
  "deck": "prayer",
  "ar": "نَسْتَعِينُ",
  "uz": "Yordam so'raymiz",
  "translit": "Nasta'in",
  "root": "ع و ن",
  "verse": {
   "surah": 1,
   "ayah": 5,
   "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
   "uz": "Faqat sengagina ibodat qilamiz va faqat sendangina yordam so'raymiz."
  }
 },
 {
  "id": "qw-046",
  "deck": "prayer",
  "ar": "اهْدِنَا",
  "uz": "Bizni hidoyat qil",
  "translit": "Ihdina",
  "root": "ه د ي",
  "verse": {
   "surah": 1,
   "ayah": 6,
   "ar": "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
   "uz": "Bizni to'g'ri yo'lga boshlagin."
  }
 },
 {
  "id": "qw-047",
  "deck": "prayer",
  "ar": "الصِّرَاطَ",
  "uz": "Yo'l",
  "translit": "as-Sirot",
  "root": "ص ر ط",
  "verse": {
   "surah": 1,
   "ayah": 6,
   "ar": "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
   "uz": "Bizni to'g'ri yo'lga boshlagin."
  }
 },
 {
  "id": "qw-048",
  "deck": "prayer",
  "ar": "الْمُسْتَقِيمَ",
  "uz": "To'g'ri",
  "translit": "al-Mustaqim",
  "root": "ق و م",
  "verse": {
   "surah": 1,
   "ayah": 6,
   "ar": "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
   "uz": "Bizni to'g'ri yo'lga boshlagin."
  }
 },
 {
  "id": "qw-049",
  "deck": "prayer",
  "ar": "الْحَمْدُ",
  "uz": "Hamd, maqtov",
  "translit": "al-Hamd",
  "root": "ح م د",
  "verse": {
   "surah": 1,
   "ayah": 2,
   "ar": "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
   "uz": "Barcha maqtov, shukrlar olamlarning tarbiyachisi Allohga bo'lsin."
  }
 },
 {
  "id": "qw-050",
  "deck": "prayer",
  "ar": "سَبِّحِ",
  "uz": "Tasbeh ayt, poklab yod et",
  "translit": "Sabbih",
  "root": "س ب ح",
  "verse": {
   "surah": 87,
   "ayah": 1,
   "ar": "سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى",
   "uz": "Oliy qadar bo'lgan Robbing ismini poklab yod et"
  }
 },
 {
  "id": "qw-051",
  "deck": "prayer",
  "ar": "اسْمَ",
  "uz": "Ism, nom",
  "translit": "Isma",
  "root": "س م و",
  "verse": {
   "surah": 87,
   "ayah": 1,
   "ar": "سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى",
   "uz": "Oliy qadar bo'lgan Robbing ismini poklab yod et"
  }
 },
 {
  "id": "qw-052",
  "deck": "prayer",
  "ar": "اسْتَغْفِرُوا",
  "uz": "Mag'firat so'ranglar",
  "translit": "Istag'firu",
  "root": "غ ف ر",
  "verse": {
   "surah": 71,
   "ayah": 10,
   "ar": "فَقُلْتُ ٱسْتَغْفِرُوا۟ رَبَّكُمْ إِنَّهُۥ كَانَ غَفَّارًۭا",
   "uz": "Bas, o'z Robbingizga istig'for ayting, albatta u gunohlarni ko'plab mag'firat qiluvchidir, dedim"
  }
 },
 {
  "id": "qw-053",
  "deck": "prayer",
  "ar": "اذْكُرُوا",
  "uz": "Zikr qilinglar, eslanglar",
  "translit": "Uzkuru",
  "root": "ذ ك ر",
  "verse": {
   "surah": 33,
   "ayah": 41,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱذْكُرُوا۟ ٱللَّهَ ذِكْرًۭا كَثِيرًۭا",
   "uz": "Ey iymon keltirganlar! Allohni ko'p zikr qilinglar"
  }
 },
 {
  "id": "qw-054",
  "deck": "prayer",
  "ar": "اتَّقُوا",
  "uz": "Taqvo qilinglar, qo'rqinglar",
  "translit": "Ittaqu",
  "root": "و ق ي",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-055",
  "deck": "prayer",
  "ar": "بِالصَّبْرِ",
  "uz": "Sabr bilan",
  "translit": "bis-Sabr",
  "root": "ص ب ر",
  "verse": {
   "surah": 2,
   "ayah": 153,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ",
   "uz": "Ey iymon keltirganlar! Sabr va namoz ila madad so'ranglar. Albatta, Alloh sabrlilar bilandir."
  }
 },
 {
  "id": "qw-056",
  "deck": "prayer",
  "ar": "اشْكُرُوا",
  "uz": "Shukr qilinglar",
  "translit": "Ushkuru",
  "root": "ش ك ر",
  "verse": {
   "surah": 2,
   "ayah": 152,
   "ar": "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ",
   "uz": "Bas, Meni eslangiz, sizni eslayman. Va Menga shukr qilingiz, kufr qilmangiz"
  }
 },
 {
  "id": "qw-057",
  "deck": "prayer",
  "ar": "رَتِّلِ",
  "uz": "Tartil bilan o'qi",
  "translit": "Rattil",
  "root": "ر ت ل",
  "verse": {
   "surah": 73,
   "ayah": 4,
   "ar": "أَوْ زِدْ عَلَيْهِ وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا",
   "uz": "Yoki uga yana qo'sh va Qur'onni tartil bilan tilovat qil."
  }
 },
 {
  "id": "qw-058",
  "deck": "prayer",
  "ar": "الْقُرْآنَ",
  "uz": "Qur'on",
  "translit": "al-Qur'an",
  "root": "ق ر أ",
  "verse": {
   "surah": 73,
   "ayah": 4,
   "ar": "أَوْ زِدْ عَلَيْهِ وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا",
   "uz": "Yoki uga yana qo'sh va Qur'onni tartil bilan tilovat qil."
  }
 },
 {
  "id": "qw-059",
  "deck": "prayer",
  "ar": "اقْرَأْ",
  "uz": "O'qi",
  "translit": "Iqro'",
  "root": "ق ر أ",
  "verse": {
   "surah": 96,
   "ayah": 1,
   "ar": "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ",
   "uz": "Yaratgan Robbing nomi bilan o'qi"
  }
 },
 {
  "id": "qw-060",
  "deck": "prayer",
  "ar": "الْكِتَابُ",
  "uz": "Kitob",
  "translit": "al-Kitab",
  "root": "ك ت ب",
  "verse": {
   "surah": 2,
   "ayah": 2,
   "ar": "ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًۭى لِّلْمُتَّقِينَ",
   "uz": "Bu kitobda shak-shubha yo'q, u taqvodorlarga hidoyatdir."
  }
 },
 {
  "id": "qw-061",
  "deck": "prayer",
  "ar": "وَجْهُ",
  "uz": "Yuz",
  "translit": "Vajhu",
  "root": "و ج ه",
  "verse": {
   "surah": 2,
   "ayah": 115,
   "ar": "وَلِلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا۟ فَثَمَّ وَجْهُ ٱللَّهِ ۚ إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمٌۭ",
   "uz": "Mashriqu mag'rib Allohnikidir, qayoqqa qarasangiz, Allohning yuzi bor. Albatta, Alloh keng qamrovli, biluvchi zotdir."
  }
 },
 {
  "id": "qw-062",
  "deck": "prayer",
  "ar": "الْمَشْرِقُ",
  "uz": "Sharq",
  "translit": "al-Mashriq",
  "root": "ش ر ق",
  "verse": {
   "surah": 2,
   "ayah": 115,
   "ar": "وَلِلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا۟ فَثَمَّ وَجْهُ ٱللَّهِ ۚ إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمٌۭ",
   "uz": "Mashriqu mag'rib Allohnikidir, qayoqqa qarasangiz, Allohning yuzi bor. Albatta, Alloh keng qamrovli, biluvchi zotdir."
  }
 },
 {
  "id": "qw-063",
  "deck": "prayer",
  "ar": "الْمَغْرِبُ",
  "uz": "G'arb",
  "translit": "al-Mag'rib",
  "root": "غ ر ب",
  "verse": {
   "surah": 2,
   "ayah": 115,
   "ar": "وَلِلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا۟ فَثَمَّ وَجْهُ ٱللَّهِ ۚ إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمٌۭ",
   "uz": "Mashriqu mag'rib Allohnikidir, qayoqqa qarasangiz, Allohning yuzi bor. Albatta, Alloh keng qamrovli, biluvchi zotdir."
  }
 },
 {
  "id": "qw-064",
  "deck": "prayer",
  "ar": "الْبَيْتِ",
  "uz": "Uy (Ka'ba)",
  "translit": "al-Bayt",
  "root": "ب ي ت",
  "verse": {
   "surah": 106,
   "ayah": 3,
   "ar": "فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ",
   "uz": "Bas, ular mana shu Baytning Robbisiga ibodat qilsinlar"
  }
 },
 {
  "id": "qw-065",
  "deck": "prayer",
  "ar": "الصِّيَامُ",
  "uz": "Ro'za",
  "translit": "as-Siyam",
  "root": "ص و م",
  "verse": {
   "surah": 2,
   "ayah": 183,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "uz": "Ey iymon keltirganlar! Sizlardan avvalgilarga farz qilganidek, sizlarga ham ro'za farz qilindi. Shoyadki taqvodor bo'lsangiz"
  }
 },
 {
  "id": "qw-066",
  "deck": "prayer",
  "ar": "الْمَسَاجِدَ",
  "uz": "Masjidlar",
  "translit": "al-Masajid",
  "root": "س ج د",
  "verse": {
   "surah": 72,
   "ayah": 18,
   "ar": "وَأَنَّ ٱلْمَسَٰجِدَ لِلَّهِ فَلَا تَدْعُوا۟ مَعَ ٱللَّهِ أَحَدًۭا",
   "uz": "Va, alabatta, masjidlar Allohnikidir. Bas, Allohdan boshqaga duo qilmang."
  }
 },
 {
  "id": "qw-067",
  "deck": "prayer",
  "ar": "الدُّنْيَا",
  "uz": "Dunyo",
  "translit": "ad-Dunya",
  "root": "د ن و",
  "verse": {
   "surah": 2,
   "ayah": 201,
   "ar": "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
   "uz": "Va ulardan ba'zilari: «Robbimiz, bizga bu dunyoda ham yaxshilikni, oxiratda ham yaxshilikni bergin va bizni do'zax olovi azobidan saqlagin», deydi"
  }
 },
 {
  "id": "qw-068",
  "deck": "prayer",
  "ar": "الْآخِرَةِ",
  "uz": "Oxirat",
  "translit": "al-Axira",
  "root": "أ خ ر",
  "verse": {
   "surah": 2,
   "ayah": 201,
   "ar": "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
   "uz": "Va ulardan ba'zilari: «Robbimiz, bizga bu dunyoda ham yaxshilikni, oxiratda ham yaxshilikni bergin va bizni do'zax olovi azobidan saqlagin», deydi"
  }
 },
 {
  "id": "qw-069",
  "deck": "prayer",
  "ar": "حَسَنَةً",
  "uz": "Yaxshilik",
  "translit": "Hasanatan",
  "root": "ح س ن",
  "verse": {
   "surah": 2,
   "ayah": 201,
   "ar": "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
   "uz": "Va ulardan ba'zilari: «Robbimiz, bizga bu dunyoda ham yaxshilikni, oxiratda ham yaxshilikni bergin va bizni do'zax olovi azobidan saqlagin», deydi"
  }
 },
 {
  "id": "qw-070",
  "deck": "prayer",
  "ar": "النَّبِيُّ",
  "uz": "Payg'ambar",
  "translit": "an-Nabiyy",
  "root": "ن ب أ",
  "verse": {
   "surah": 33,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلنَّبِىُّ ٱتَّقِ ٱللَّهَ وَلَا تُطِعِ ٱلْكَٰفِرِينَ وَٱلْمُنَٰفِقِينَ ۗ إِنَّ ٱللَّهَ كَانَ عَلِيمًا حَكِيمًۭا",
   "uz": "Ey Nabiy! Allohga taqvo qil va kofiru munofiqlarga itoat etma! Albatta, Alloh o'ta olim va o'ta hikmatli zotdir"
  }
 },
 {
  "id": "qw-071",
  "deck": "nature",
  "ar": "السَّمَاوَاتِ",
  "uz": "Osmonlar",
  "translit": "as-Samavat",
  "root": "س م و",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-072",
  "deck": "nature",
  "ar": "الْأَرْضِ",
  "uz": "Yer",
  "translit": "al-Ard",
  "root": "أ ر ض",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-073",
  "deck": "nature",
  "ar": "الشَّمْسِ",
  "uz": "Quyosh",
  "translit": "ash-Shams",
  "root": "ش م س",
  "verse": {
   "surah": 91,
   "ayah": 1,
   "ar": "وَٱلشَّمْسِ وَضُحَىٰهَا",
   "uz": "Quyosh bilan va uning ziyosi bilan qasam"
  }
 },
 {
  "id": "qw-074",
  "deck": "nature",
  "ar": "الْقَمَرِ",
  "uz": "Oy",
  "translit": "al-Qamar",
  "root": "ق م ر",
  "verse": {
   "surah": 91,
   "ayah": 2,
   "ar": "وَٱلْقَمَرِ إِذَا تَلَىٰهَا",
   "uz": "Uning ortidan keladigan Oy bilan qasam"
  }
 },
 {
  "id": "qw-075",
  "deck": "nature",
  "ar": "اللَّيْلِ",
  "uz": "Tun",
  "translit": "al-Layl",
  "root": "ل ي ل",
  "verse": {
   "surah": 92,
   "ayah": 1,
   "ar": "وَٱلَّيْلِ إِذَا يَغْشَىٰ",
   "uz": "Tunning qoplab kelayotgan payti bilan qasam"
  }
 },
 {
  "id": "qw-076",
  "deck": "nature",
  "ar": "النَّهَارِ",
  "uz": "Kunduz",
  "translit": "an-Nahar",
  "root": "ن ه ر",
  "verse": {
   "surah": 92,
   "ayah": 2,
   "ar": "وَٱلنَّهَارِ إِذَا تَجَلَّىٰ",
   "uz": "Nahorning tajalli payti bilan qasam"
  }
 },
 {
  "id": "qw-077",
  "deck": "nature",
  "ar": "مَاءٍ",
  "uz": "Suv",
  "translit": "Ma'in",
  "root": "م و ه",
  "verse": {
   "surah": 86,
   "ayah": 6,
   "ar": "خُلِقَ مِن مَّآءٍۢ دَافِقٍۢ",
   "uz": "U otilib chiquvchi suvdan yaratilgandir"
  }
 },
 {
  "id": "qw-078",
  "deck": "nature",
  "ar": "النَّجْمِ",
  "uz": "Yulduz",
  "translit": "an-Najm",
  "root": "ن ج م",
  "verse": {
   "surah": 53,
   "ayah": 1,
   "ar": "وَٱلنَّجْمِ إِذَا هَوَىٰ",
   "uz": "Botayotgan yulduz bilan qasam"
  }
 },
 {
  "id": "qw-079",
  "deck": "nature",
  "ar": "الْجِبَالِ",
  "uz": "Tog'lar",
  "translit": "al-Jibal",
  "root": "ج ب ل",
  "verse": {
   "surah": 88,
   "ayah": 19,
   "ar": "وَإِلَى ٱلْجِبَالِ كَيْفَ نُصِبَتْ",
   "uz": "Va tog'larning qandoq o'rnashtirilganiga"
  }
 },
 {
  "id": "qw-080",
  "deck": "nature",
  "ar": "الْبَحْرِ",
  "uz": "Dengiz",
  "translit": "al-Bahr",
  "root": "ب ح ر",
  "verse": {
   "surah": 52,
   "ayah": 6,
   "ar": "وَٱلْبَحْرِ ٱلْمَسْجُورِ",
   "uz": "Va to'lgan dengiz bilan qasam"
  }
 },
 {
  "id": "qw-081",
  "deck": "nature",
  "ar": "الشَّجَرُ",
  "uz": "Daraxt",
  "translit": "ash-Shajar",
  "root": "ش ج ر",
  "verse": {
   "surah": 55,
   "ayah": 6,
   "ar": "وَٱلنَّجْمُ وَٱلشَّجَرُ يَسْجُدَانِ",
   "uz": "O't-o'lan ham, daraxtlar ham sajda qilurlar."
  }
 },
 {
  "id": "qw-082",
  "deck": "nature",
  "ar": "النُّورَ",
  "uz": "Nur, yorug'lik",
  "translit": "an-Nur",
  "root": "ن و ر",
  "verse": {
   "surah": 6,
   "ayah": 1,
   "ar": "ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ",
   "uz": "Osmonlaru yerni yaratgan, zulmatlaru nurni taratgan Allohga hamd bo'lsin. So'ngra kufr keltirganlar o'z Robbilariga tenglashtiradilar"
  }
 },
 {
  "id": "qw-083",
  "deck": "nature",
  "ar": "الظُّلُمَاتِ",
  "uz": "Zulmatlar, qorong'ulik",
  "translit": "az-Zulumat",
  "root": "ظ ل م",
  "verse": {
   "surah": 6,
   "ayah": 1,
   "ar": "ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ",
   "uz": "Osmonlaru yerni yaratgan, zulmatlaru nurni taratgan Allohga hamd bo'lsin. So'ngra kufr keltirganlar o'z Robbilariga tenglashtiradilar"
  }
 },
 {
  "id": "qw-084",
  "deck": "nature",
  "ar": "يَوْمِ",
  "uz": "Kun",
  "translit": "Yavm",
  "root": "ي و م",
  "verse": {
   "surah": 1,
   "ayah": 4,
   "ar": "مَٰلِكِ يَوْمِ ٱلدِّينِ",
   "uz": "U qiyomat kunining podshohi, egasi."
  }
 },
 {
  "id": "qw-085",
  "deck": "nature",
  "ar": "الْقِيَامَةِ",
  "uz": "Qiyomat",
  "translit": "al-Qiyamah",
  "root": "ق و م",
  "verse": {
   "surah": 75,
   "ayah": 1,
   "ar": "لَآ أُقْسِمُ بِيَوْمِ ٱلْقِيَٰمَةِ",
   "uz": "Qiyomat kuni bilan qasam"
  }
 },
 {
  "id": "qw-086",
  "deck": "nature",
  "ar": "السَّاعَةُ",
  "uz": "Soat; qiyomat soati",
  "translit": "as-Sa'ah",
  "root": "س و ع",
  "verse": {
   "surah": 54,
   "ayah": 1,
   "ar": "ٱقْتَرَبَتِ ٱلسَّاعَةُ وَٱنشَقَّ ٱلْقَمَرُ",
   "uz": "Soat yaqinlashdi va oy bo'lindi"
  }
 },
 {
  "id": "qw-087",
  "deck": "nature",
  "ar": "الْجَنَّةِ",
  "uz": "Jannat",
  "translit": "al-Jannah",
  "root": "ج ن ن",
  "verse": {
   "surah": 2,
   "ayah": 82,
   "ar": "وَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلْجَنَّةِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va iymon keltirib, yaxshi amallarni qilganlar, ana o'shalar jannat egalaridir. Ular unda abadiy qolurlar"
  }
 },
 {
  "id": "qw-088",
  "deck": "nature",
  "ar": "النَّارِ",
  "uz": "Do'zax, olov",
  "translit": "an-Nar",
  "root": "ن و ر",
  "verse": {
   "surah": 2,
   "ayah": 39,
   "ar": "وَٱلَّذِينَ كَفَرُوا۟ وَكَذَّبُوا۟ بِـَٔايَٰتِنَآ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va kufr keltirgan hamda oyatlarimizni yolg'onga chiqarganlar esa, ular do'zax egalaridir, ular unda abadiy qolurlar."
  }
 },
 {
  "id": "qw-089",
  "deck": "nature",
  "ar": "الْمَوْتِ",
  "uz": "O'lim",
  "translit": "al-Mavt",
  "root": "م و ت",
  "verse": {
   "surah": 21,
   "ayah": 35,
   "ar": "كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ ۗ وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ ۖ وَإِلَيْنَا تُرْجَعُونَ",
   "uz": "Har bir jon o'limni tatib ko'rguvchidir. Biz sizlarni yomonlik va yaxshilik ila imtihon uchun sinaymiz hamda bizgagina qaytarilursiz"
  }
 },
 {
  "id": "qw-090",
  "deck": "nature",
  "ar": "الْحَيَاةَ",
  "uz": "Hayot",
  "translit": "al-Hayah",
  "root": "ح ي ي",
  "verse": {
   "surah": 87,
   "ayah": 16,
   "ar": "بَلْ تُؤْثِرُونَ ٱلْحَيَوٰةَ ٱلدُّنْيَا",
   "uz": "Lekin, sizlar dunyo hayotini ustun qo'yasizlar"
  }
 },
 {
  "id": "qw-091",
  "deck": "nature",
  "ar": "أَجْرٌ",
  "uz": "Ajr, mukofot",
  "translit": "Ajrun",
  "root": "أ ج ر",
  "verse": {
   "surah": 95,
   "ayah": 6,
   "ar": "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍۢ",
   "uz": "Magar iymon keltirganlar va yaxshi amallar qilganlarga minnatsiz va uzluksiz ajrlar bordir"
  }
 },
 {
  "id": "qw-092",
  "deck": "nature",
  "ar": "رَحْمَةً",
  "uz": "Rahmat",
  "translit": "Rohmatan",
  "root": "ر ح م",
  "verse": {
   "surah": 21,
   "ayah": 107,
   "ar": "وَمَآ أَرْسَلْنَٰكَ إِلَّا رَحْمَةًۭ لِّلْعَٰلَمِينَ",
   "uz": "Biz seni faqat olamlarga rahmat qilib yubordik"
  }
 },
 {
  "id": "qw-093",
  "deck": "nature",
  "ar": "الْإِنْسَانَ",
  "uz": "Inson",
  "translit": "al-Insan",
  "root": "أ ن س",
  "verse": {
   "surah": 96,
   "ayah": 2,
   "ar": "خَلَقَ ٱلْإِنسَٰنَ مِنْ عَلَقٍ",
   "uz": "U insonni alaqdan yaratdi"
  }
 },
 {
  "id": "qw-094",
  "deck": "nature",
  "ar": "قَلْبٍ",
  "uz": "Qalb, yurak",
  "translit": "Qalb",
  "root": "ق ل ب",
  "verse": {
   "surah": 26,
   "ayah": 89,
   "ar": "إِلَّا مَنْ أَتَى ٱللَّهَ بِقَلْبٍۢ سَلِيمٍۢ",
   "uz": "Magar kim Alloh huzuriga toza qalb ila kelar,"
  }
 },
 {
  "id": "qw-095",
  "deck": "nature",
  "ar": "نَفْسٍ",
  "uz": "Jon, nafs",
  "translit": "Nafs",
  "root": "ن ف س",
  "verse": {
   "surah": 21,
   "ayah": 35,
   "ar": "كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ ۗ وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ ۖ وَإِلَيْنَا تُرْجَعُونَ",
   "uz": "Har bir jon o'limni tatib ko'rguvchidir. Biz sizlarni yomonlik va yaxshilik ila imtihon uchun sinaymiz hamda bizgagina qaytarilursiz"
  }
 },
 {
  "id": "qw-096",
  "deck": "nature",
  "ar": "عَيْنَيْنِ",
  "uz": "Ikki ko'z",
  "translit": "Aynayn",
  "root": "ع ي ن",
  "verse": {
   "surah": 90,
   "ayah": 8,
   "ar": "أَلَمْ نَجْعَل لَّهُۥ عَيْنَيْنِ",
   "uz": "Biz unga ikki ko'zni bermadikmi"
  }
 },
 {
  "id": "qw-097",
  "deck": "nature",
  "ar": "لِسَانًا",
  "uz": "Til",
  "translit": "Lisanan",
  "root": "ل س ن",
  "verse": {
   "surah": 90,
   "ayah": 9,
   "ar": "وَلِسَانًۭا وَشَفَتَيْنِ",
   "uz": "Va tilni va ikki labni"
  }
 },
 {
  "id": "qw-098",
  "deck": "nature",
  "ar": "يَدَا",
  "uz": "Ikki qo'l",
  "translit": "Yada",
  "root": "ي د ي",
  "verse": {
   "surah": 111,
   "ayah": 1,
   "ar": "تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ",
   "uz": "Abu Lahabning ikki qo'li halok bo'lsin, halok"
  }
 },
 {
  "id": "qw-099",
  "deck": "nature",
  "ar": "السَّمَاءِ",
  "uz": "Osmon, samo",
  "translit": "as-Sama'",
  "root": "س م و",
  "verse": {
   "surah": 88,
   "ayah": 18,
   "ar": "وَإِلَى ٱلسَّمَآءِ كَيْفَ رُفِعَتْ",
   "uz": "Va osmonni qandoq ko'tarilganiga"
  }
 },
 {
  "id": "qw-100",
  "deck": "nature",
  "ar": "عَذَابَ",
  "uz": "Azob",
  "translit": "Azab",
  "root": "ع ذ ب",
  "verse": {
   "surah": 2,
   "ayah": 201,
   "ar": "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةًۭ وَفِى ٱلْءَاخِرَةِ حَسَنَةًۭ وَقِنَا عَذَابَ ٱلنَّارِ",
   "uz": "Va ulardan ba'zilari: «Robbimiz, bizga bu dunyoda ham yaxshilikni, oxiratda ham yaxshilikni bergin va bizni do'zax olovi azobidan saqlagin», deydi"
  }
 },
 {
  "id": "qw-101",
  "deck": "nature",
  "ar": "الْخَيْرِ",
  "uz": "Yaxshilik",
  "translit": "al-Xayr",
  "root": "خ ي ر",
  "verse": {
   "surah": 21,
   "ayah": 35,
   "ar": "كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ ۗ وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ ۖ وَإِلَيْنَا تُرْجَعُونَ",
   "uz": "Har bir jon o'limni tatib ko'rguvchidir. Biz sizlarni yomonlik va yaxshilik ila imtihon uchun sinaymiz hamda bizgagina qaytarilursiz"
  }
 },
 {
  "id": "qw-102",
  "deck": "nature",
  "ar": "بِالشَّرِّ",
  "uz": "Yomonlik (bilan)",
  "translit": "bish-Sharr",
  "root": "ش ر ر",
  "verse": {
   "surah": 21,
   "ayah": 35,
   "ar": "كُلُّ نَفْسٍۢ ذَآئِقَةُ ٱلْمَوْتِ ۗ وَنَبْلُوكُم بِٱلشَّرِّ وَٱلْخَيْرِ فِتْنَةًۭ ۖ وَإِلَيْنَا تُرْجَعُونَ",
   "uz": "Har bir jon o'limni tatib ko'rguvchidir. Biz sizlarni yomonlik va yaxshilik ila imtihon uchun sinaymiz hamda bizgagina qaytarilursiz"
  }
 },
 {
  "id": "qw-103",
  "deck": "nature",
  "ar": "لِلْمَلَائِكَةِ",
  "uz": "Farishtalarga",
  "translit": "lil-Malaika",
  "root": "م ل ك",
  "verse": {
   "surah": 2,
   "ayah": 34,
   "ar": "وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ ٱسْجُدُوا۟ لِءَادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ أَبَىٰ وَٱسْتَكْبَرَ وَكَانَ مِنَ ٱلْكَٰفِرِينَ",
   "uz": "Esla, farishtalarga: \"Odamga sajda qilinglar!\" deganimizni. Bas, sajda qildilar, magar Iblis bosh tortdi, mutakabbirlik qildi va kofirlardan bo'ldi."
  }
 },
 {
  "id": "qw-104",
  "deck": "nature",
  "ar": "بِالْغَيْبِ",
  "uz": "G'aybga",
  "translit": "bil-G'ayb",
  "root": "غ ي ب",
  "verse": {
   "surah": 2,
   "ayah": 3,
   "ar": "ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ",
   "uz": "Ular G'aybga iymon keltirurlar, namoz o'qirlar va Biz ularga bergan rizqdan nafaqa qilurlar."
  }
 },
 {
  "id": "qw-105",
  "deck": "nature",
  "ar": "حِسَابَهُمْ",
  "uz": "Ularning hisob-kitobi",
  "translit": "Hisabahum",
  "root": "ح س ب",
  "verse": {
   "surah": 88,
   "ayah": 26,
   "ar": "ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُم",
   "uz": "So'ngra, albatta, ularning hisob-kitobi ham Bizdadir"
  }
 },
 {
  "id": "qw-106",
  "deck": "nature",
  "ar": "الْإِبِلِ",
  "uz": "Tuyalar",
  "translit": "al-Ibil",
  "root": "أ ب ل",
  "verse": {
   "surah": 88,
   "ayah": 17,
   "ar": "أَفَلَا يَنظُرُونَ إِلَى ٱلْإِبِلِ كَيْفَ خُلِقَتْ",
   "uz": "Ular nazar solmaslarmi; Tuyaning qanday yaratilganiga"
  }
 },
 {
  "id": "qw-107",
  "deck": "nature",
  "ar": "الْفَلَقِ",
  "uz": "Tong (yorishish)",
  "translit": "al-Falaq",
  "root": "ف ل ق",
  "verse": {
   "surah": 113,
   "ayah": 1,
   "ar": "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
   "uz": "Tong Robbisidan panoh so'rayman"
  }
 },
 {
  "id": "qw-108",
  "deck": "nature",
  "ar": "لِلْعَالَمِينَ",
  "uz": "Olamlar uchun",
  "translit": "lil-Alamin",
  "root": "ع ل م",
  "verse": {
   "surah": 21,
   "ayah": 107,
   "ar": "وَمَآ أَرْسَلْنَٰكَ إِلَّا رَحْمَةًۭ لِّلْعَٰلَمِينَ",
   "uz": "Biz seni faqat olamlarga rahmat qilib yubordik"
  }
 },
 {
  "id": "qw-109",
  "deck": "nature",
  "ar": "بِآيَاتِنَا",
  "uz": "Oyatlarimiz bilan",
  "translit": "bi-Ayatina",
  "root": "أ ي ي",
  "verse": {
   "surah": 2,
   "ayah": 39,
   "ar": "وَٱلَّذِينَ كَفَرُوا۟ وَكَذَّبُوا۟ بِـَٔايَٰتِنَآ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va kufr keltirgan hamda oyatlarimizni yolg'onga chiqarganlar esa, ular do'zax egalaridir, ular unda abadiy qolurlar."
  }
 },
 {
  "id": "qw-110",
  "deck": "nature",
  "ar": "جَهَنَّمَ",
  "uz": "Jahannam",
  "translit": "Jahannam",
  "root": "ج ه ن م",
  "verse": {
   "surah": 40,
   "ayah": 60,
   "ar": "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
   "uz": "Robbingiz: «Menga duo qiling, sizga ijobat qilurman. Albatta, Mening ibodatimdan kibr qilganlar jahannamga xoru zor hollarida kirurlar», dedi."
  }
 },
 {
  "id": "qw-111",
  "deck": "verbs",
  "ar": "قُلْ",
  "uz": "Ayt",
  "translit": "Qul",
  "root": "ق و ل",
  "verse": {
   "surah": 112,
   "ayah": 1,
   "ar": "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
   "uz": "Ayt: «U Alloh yagonadir»"
  }
 },
 {
  "id": "qw-112",
  "deck": "verbs",
  "ar": "كَانَ",
  "uz": "Edi, bo'ldi",
  "translit": "Kana",
  "root": "ك و ن",
  "verse": {
   "surah": 71,
   "ayah": 10,
   "ar": "فَقُلْتُ ٱسْتَغْفِرُوا۟ رَبَّكُمْ إِنَّهُۥ كَانَ غَفَّارًۭا",
   "uz": "Bas, o'z Robbingizga istig'for ayting, albatta u gunohlarni ko'plab mag'firat qiluvchidir, dedim"
  }
 },
 {
  "id": "qw-113",
  "deck": "verbs",
  "ar": "هُوَ",
  "uz": "U (erkak)",
  "translit": "Huva",
  "root": "—",
  "verse": {
   "surah": 112,
   "ayah": 1,
   "ar": "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
   "uz": "Ayt: «U Alloh yagonadir»"
  }
 },
 {
  "id": "qw-114",
  "deck": "verbs",
  "ar": "أَنَا",
  "uz": "Men",
  "translit": "Ana",
  "root": "—",
  "verse": {
   "surah": 20,
   "ayah": 14,
   "ar": "إِنَّنِىٓ أَنَا ٱللَّهُ لَآ إِلَٰهَ إِلَّآ أَنَا۠ فَٱعْبُدْنِى وَأَقِمِ ٱلصَّلَوٰةَ لِذِكْرِىٓ",
   "uz": "Albatta, Men, O'zim, Allohdirman. Mendan o'zga iloh yo'q. Bas, Menga ibodat qil va meni zikr etish uchun namozni to'kis ado et"
  }
 },
 {
  "id": "qw-115",
  "deck": "verbs",
  "ar": "أَنْتَ",
  "uz": "Sen",
  "translit": "Anta",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 32,
   "ar": "قَالُوا۟ سُبْحَٰنَكَ لَا عِلْمَ لَنَآ إِلَّا مَا عَلَّمْتَنَآ ۖ إِنَّكَ أَنتَ ٱلْعَلِيمُ ٱلْحَكِيمُ",
   "uz": "Ular:\"Ey pok Parvardigor! Bizda Sen bildirgandan boshqa ilm yo'q. Albatta, Sening O'zing biluvchisan va hikmatli zotsan\", dedilar"
  }
 },
 {
  "id": "qw-116",
  "deck": "verbs",
  "ar": "نَحْنُ",
  "uz": "Biz",
  "translit": "Nahnu",
  "root": "—",
  "verse": {
   "surah": 15,
   "ayah": 9,
   "ar": "إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ",
   "uz": "Albatta, zikrni Biz nozil qildik va, albatta, uni Biz muhofaza qilurmiz."
  }
 },
 {
  "id": "qw-117",
  "deck": "verbs",
  "ar": "هُمْ",
  "uz": "Ular",
  "translit": "Hum",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 82,
   "ar": "وَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلْجَنَّةِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va iymon keltirib, yaxshi amallarni qilganlar, ana o'shalar jannat egalaridir. Ular unda abadiy qolurlar"
  }
 },
 {
  "id": "qw-118",
  "deck": "verbs",
  "ar": "أَأَنْتُمْ",
  "uz": "Sizlarmi",
  "translit": "A-antum",
  "root": "—",
  "verse": {
   "surah": 56,
   "ayah": 59,
   "ar": "ءَأَنتُمْ تَخْلُقُونَهُۥٓ أَمْ نَحْنُ ٱلْخَٰلِقُونَ",
   "uz": "Uni sizlar yaratasizmi yoki Biz yaratuvchimizmi"
  }
 },
 {
  "id": "qw-119",
  "deck": "verbs",
  "ar": "الَّذِينَ",
  "uz": "Ular ki (ko'plik)",
  "translit": "allazina",
  "root": "—",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-120",
  "deck": "verbs",
  "ar": "الَّذِي",
  "uz": "U ki (birlik)",
  "translit": "allazi",
  "root": "—",
  "verse": {
   "surah": 96,
   "ayah": 1,
   "ar": "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ",
   "uz": "Yaratgan Robbing nomi bilan o'qi"
  }
 },
 {
  "id": "qw-121",
  "deck": "verbs",
  "ar": "مَا",
  "uz": "Nima; ...gan narsa",
  "translit": "Ma",
  "root": "—",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-122",
  "deck": "verbs",
  "ar": "لَا",
  "uz": "Yo'q; ...ma",
  "translit": "La",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 2,
   "ar": "ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًۭى لِّلْمُتَّقِينَ",
   "uz": "Bu kitobda shak-shubha yo'q, u taqvodorlarga hidoyatdir."
  }
 },
 {
  "id": "qw-123",
  "deck": "verbs",
  "ar": "فِي",
  "uz": "...da, ichida",
  "translit": "Fi",
  "root": "—",
  "verse": {
   "surah": 62,
   "ayah": 1,
   "ar": "يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ",
   "uz": "Osmonlaru yerdagi barcha narsalar Xoja, Benuqson, Aziz, Hakim Allohga tasbih aytadir"
  }
 },
 {
  "id": "qw-124",
  "deck": "verbs",
  "ar": "مِنَ",
  "uz": "...dan",
  "translit": "Min",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 34,
   "ar": "وَإِذْ قُلْنَا لِلْمَلَٰٓئِكَةِ ٱسْجُدُوا۟ لِءَادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ أَبَىٰ وَٱسْتَكْبَرَ وَكَانَ مِنَ ٱلْكَٰفِرِينَ",
   "uz": "Esla, farishtalarga: \"Odamga sajda qilinglar!\" deganimizni. Bas, sajda qildilar, magar Iblis bosh tortdi, mutakabbirlik qildi va kofirlardan bo'ldi."
  }
 },
 {
  "id": "qw-125",
  "deck": "verbs",
  "ar": "إِلَى",
  "uz": "...ga, tomon",
  "translit": "Ila",
  "root": "—",
  "verse": {
   "surah": 88,
   "ayah": 17,
   "ar": "أَفَلَا يَنظُرُونَ إِلَى ٱلْإِبِلِ كَيْفَ خُلِقَتْ",
   "uz": "Ular nazar solmaslarmi; Tuyaning qanday yaratilganiga"
  }
 },
 {
  "id": "qw-126",
  "deck": "verbs",
  "ar": "عَلَى",
  "uz": "...ning ustida; ...ga",
  "translit": "Ala",
  "root": "—",
  "verse": {
   "surah": 5,
   "ayah": 120,
   "ar": "لِلَّهِ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا فِيهِنَّ ۚ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۢ",
   "uz": "Osmonlaru yer va ulardagi narsalar Allohning mulkidir. Va U zot har bir narsaga qodirdir"
  }
 },
 {
  "id": "qw-127",
  "deck": "verbs",
  "ar": "عَنْ",
  "uz": "...dan (haqida)",
  "translit": "An",
  "root": "—",
  "verse": {
   "surah": 40,
   "ayah": 60,
   "ar": "وَقَالَ رَبُّكُمُ ٱدْعُونِىٓ أَسْتَجِبْ لَكُمْ ۚ إِنَّ ٱلَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِى سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ",
   "uz": "Robbingiz: «Menga duo qiling, sizga ijobat qilurman. Albatta, Mening ibodatimdan kibr qilganlar jahannamga xoru zor hollarida kirurlar», dedi."
  }
 },
 {
  "id": "qw-128",
  "deck": "verbs",
  "ar": "إِنَّ",
  "uz": "Albatta",
  "translit": "Inna",
  "root": "—",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-129",
  "deck": "verbs",
  "ar": "لَمْ",
  "uz": "...madi (o'tgan inkor)",
  "translit": "Lam",
  "root": "—",
  "verse": {
   "surah": 112,
   "ayah": 3,
   "ar": "لَمْ يَلِدْ وَلَمْ يُولَدْ",
   "uz": "U tug'magan va tug'ilmagan"
  }
 },
 {
  "id": "qw-130",
  "deck": "verbs",
  "ar": "قَدْ",
  "uz": "Albatta; allaqachon",
  "translit": "Qad",
  "root": "—",
  "verse": {
   "surah": 91,
   "ayah": 9,
   "ar": "قَدْ أَفْلَحَ مَن زَكَّىٰهَا",
   "uz": "Batahqiq, kim uni poklasa, yutuqqa erishadi"
  }
 },
 {
  "id": "qw-131",
  "deck": "verbs",
  "ar": "كُلِّ",
  "uz": "Har bir, hamma",
  "translit": "Kull",
  "root": "ك ل ل",
  "verse": {
   "surah": 5,
   "ayah": 120,
   "ar": "لِلَّهِ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا فِيهِنَّ ۚ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۢ",
   "uz": "Osmonlaru yer va ulardagi narsalar Allohning mulkidir. Va U zot har bir narsaga qodirdir"
  }
 },
 {
  "id": "qw-132",
  "deck": "verbs",
  "ar": "شَيْءٍ",
  "uz": "Narsa",
  "translit": "Shay'",
  "root": "ش ي أ",
  "verse": {
   "surah": 5,
   "ayah": 120,
   "ar": "لِلَّهِ مُلْكُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا فِيهِنَّ ۚ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۢ",
   "uz": "Osmonlaru yer va ulardagi narsalar Allohning mulkidir. Va U zot har bir narsaga qodirdir"
  }
 },
 {
  "id": "qw-133",
  "deck": "verbs",
  "ar": "يَا",
  "uz": "Ey! (chaqiriq)",
  "translit": "Ya",
  "root": "—",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-134",
  "deck": "verbs",
  "ar": "ذَٰلِكَ",
  "uz": "Anavi, o'sha",
  "translit": "Zalika",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 2,
   "ar": "ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًۭى لِّلْمُتَّقِينَ",
   "uz": "Bu kitobda shak-shubha yo'q, u taqvodorlarga hidoyatdir."
  }
 },
 {
  "id": "qw-135",
  "deck": "verbs",
  "ar": "أُولَٰئِكَ",
  "uz": "Mana o'shalar",
  "translit": "Ulaika",
  "root": "—",
  "verse": {
   "surah": 2,
   "ayah": 82,
   "ar": "وَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلْجَنَّةِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va iymon keltirib, yaxshi amallarni qilganlar, ana o'shalar jannat egalaridir. Ular unda abadiy qolurlar"
  }
 },
 {
  "id": "qw-136",
  "deck": "verbs",
  "ar": "هَٰذَا",
  "uz": "Bu",
  "translit": "Haza",
  "root": "—",
  "verse": {
   "surah": 106,
   "ayah": 3,
   "ar": "فَلْيَعْبُدُوا۟ رَبَّ هَٰذَا ٱلْبَيْتِ",
   "uz": "Bas, ular mana shu Baytning Robbisiga ibodat qilsinlar"
  }
 },
 {
  "id": "qw-137",
  "deck": "verbs",
  "ar": "إِذَا",
  "uz": "Qachonki, -ganda",
  "translit": "Iza",
  "root": "—",
  "verse": {
   "surah": 91,
   "ayah": 2,
   "ar": "وَٱلْقَمَرِ إِذَا تَلَىٰهَا",
   "uz": "Uning ortidan keladigan Oy bilan qasam"
  }
 },
 {
  "id": "qw-138",
  "deck": "verbs",
  "ar": "ثُمَّ",
  "uz": "Keyin, so'ng",
  "translit": "Summa",
  "root": "—",
  "verse": {
   "surah": 6,
   "ayah": 1,
   "ar": "ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ",
   "uz": "Osmonlaru yerni yaratgan, zulmatlaru nurni taratgan Allohga hamd bo'lsin. So'ngra kufr keltirganlar o'z Robbilariga tenglashtiradilar"
  }
 },
 {
  "id": "qw-139",
  "deck": "verbs",
  "ar": "هَلْ",
  "uz": "...mi? (so'roq)",
  "translit": "Hal",
  "root": "—",
  "verse": {
   "surah": 88,
   "ayah": 1,
   "ar": "هَلْ أَتَىٰكَ حَدِيثُ ٱلْغَٰشِيَةِ",
   "uz": "Batahqiq senga g'oshiya xabari keldi"
  }
 },
 {
  "id": "qw-140",
  "deck": "verbs",
  "ar": "آمَنُوا",
  "uz": "Iymon keltirdilar",
  "translit": "Amanu",
  "root": "أ م ن",
  "verse": {
   "surah": 49,
   "ayah": 1,
   "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ",
   "uz": "Ey iymon keltirganlar! Allohdan va Uning Rasuldan oldin shoshilmanglar. Va Allohga taqvo qilinglar. Albatta Alloh eshituvchi va biluvchi zotdir."
  }
 },
 {
  "id": "qw-141",
  "deck": "verbs",
  "ar": "عَمِلُوا",
  "uz": "Amal qildilar",
  "translit": "Amilu",
  "root": "ع م ل",
  "verse": {
   "surah": 2,
   "ayah": 82,
   "ar": "وَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ أُو۟لَٰٓئِكَ أَصْحَٰبُ ٱلْجَنَّةِ ۖ هُمْ فِيهَا خَٰلِدُونَ",
   "uz": "Va iymon keltirib, yaxshi amallarni qilganlar, ana o'shalar jannat egalaridir. Ular unda abadiy qolurlar"
  }
 },
 {
  "id": "qw-142",
  "deck": "verbs",
  "ar": "جَاءَ",
  "uz": "Keldi",
  "translit": "Ja'a",
  "root": "ج ي أ",
  "verse": {
   "surah": 110,
   "ayah": 1,
   "ar": "إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ",
   "uz": "Vaqtiki, Allohning nusrati va fath kelsa"
  }
 },
 {
  "id": "qw-143",
  "deck": "verbs",
  "ar": "خَلَقَ",
  "uz": "Yaratdi",
  "translit": "Xalaqa",
  "root": "خ ل ق",
  "verse": {
   "surah": 96,
   "ayah": 1,
   "ar": "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ",
   "uz": "Yaratgan Robbing nomi bilan o'qi"
  }
 },
 {
  "id": "qw-144",
  "deck": "verbs",
  "ar": "جَعَلَ",
  "uz": "Qildi, paydo qildi",
  "translit": "Ja'ala",
  "root": "ج ع ل",
  "verse": {
   "surah": 6,
   "ayah": 1,
   "ar": "ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ",
   "uz": "Osmonlaru yerni yaratgan, zulmatlaru nurni taratgan Allohga hamd bo'lsin. So'ngra kufr keltirganlar o'z Robbilariga tenglashtiradilar"
  }
 },
 {
  "id": "qw-145",
  "deck": "verbs",
  "ar": "أَنْزَلْنَاهُ",
  "uz": "Biz uni nozil qildik",
  "translit": "Anzalnahu",
  "root": "ن ز ل",
  "verse": {
   "surah": 97,
   "ayah": 1,
   "ar": "إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ",
   "uz": "Albatta, Biz uni Laylatul Qadr da tushirdik"
  }
 },
 {
  "id": "qw-146",
  "deck": "verbs",
  "ar": "أَرْسَلْنَاكَ",
  "uz": "Seni yubordik",
  "translit": "Arsalnaka",
  "root": "ر س ل",
  "verse": {
   "surah": 21,
   "ayah": 107,
   "ar": "وَمَآ أَرْسَلْنَٰكَ إِلَّا رَحْمَةًۭ لِّلْعَٰلَمِينَ",
   "uz": "Biz seni faqat olamlarga rahmat qilib yubordik"
  }
 },
 {
  "id": "qw-147",
  "deck": "verbs",
  "ar": "كَفَرُوا",
  "uz": "Kofir bo'ldilar",
  "translit": "Kafaru",
  "root": "ك ف ر",
  "verse": {
   "surah": 6,
   "ayah": 1,
   "ar": "ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ",
   "uz": "Osmonlaru yerni yaratgan, zulmatlaru nurni taratgan Allohga hamd bo'lsin. So'ngra kufr keltirganlar o'z Robbilariga tenglashtiradilar"
  }
 },
 {
  "id": "qw-148",
  "deck": "verbs",
  "ar": "رَزَقْنَاهُمْ",
  "uz": "Ularga rizq berdik",
  "translit": "Razaqnahum",
  "root": "ر ز ق",
  "verse": {
   "surah": 2,
   "ayah": 3,
   "ar": "ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ",
   "uz": "Ular G'aybga iymon keltirurlar, namoz o'qirlar va Biz ularga bergan rizqdan nafaqa qilurlar."
  }
 },
 {
  "id": "qw-149",
  "deck": "verbs",
  "ar": "يُنْفِقُونَ",
  "uz": "Infoq qiladilar (sarflaydilar)",
  "translit": "Yunfiqun",
  "root": "ن ف ق",
  "verse": {
   "surah": 2,
   "ayah": 3,
   "ar": "ٱلَّذِينَ يُؤْمِنُونَ بِٱلْغَيْبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقْنَٰهُمْ يُنفِقُونَ",
   "uz": "Ular G'aybga iymon keltirurlar, namoz o'qirlar va Biz ularga bergan rizqdan nafaqa qilurlar."
  }
 },
 {
  "id": "qw-150",
  "deck": "verbs",
  "ar": "أَرَادَ",
  "uz": "Xohladi",
  "translit": "Arada",
  "root": "ر و د",
  "verse": {
   "surah": 36,
   "ayah": 82,
   "ar": "إِنَّمَآ أَمْرُهُۥٓ إِذَآ أَرَادَ شَيْـًٔا أَن يَقُولَ لَهُۥ كُن فَيَكُونُ",
   "uz": "Qachon biron narsani iroda qilsa, Uning ishi «Bo'l» demoqlikdir, xolos. Bas, u narsa bo'lur"
  }
 }
];
