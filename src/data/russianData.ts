import type { PathStep, GrammarLesson, Dialogue, CyrLetter, SoundDrill } from '../types';

export const ruPath: PathStep[] = [
 {
  "level": "A0",
  "title": "Kirill alifbosi va birinchi so'zlar",
  "goals": [
   "Rus alifbosining 33 harfini o'qish va yozishni o'rganish",
   "Ы, Щ, Ц, Ж, Ш, Ь, Ъ kabi qiyin tovushlarni to'g'ri talaffuz qilish",
   "Urg'u (udarenie) nima ekanini va so'zlarda urg'uni belgilashni bilish",
   "Salomlashish, xayrlashish va o'zini tanishtirish iboralarini aytish",
   "Birdan o'ngacha (1-10) sanash va \"men, sen, u\" olmoshlarini bilish",
   "Taxminan 80 ta eng zarur so'zni yod olish"
  ]
 },
 {
  "level": "A1",
  "title": "Kundalik hayot: oddiy gaplar",
  "goals": [
   "Ot jinsi (muzhskoy, jenskiy, sredniy) va ko'plik shaklini farqlash",
   "Hozirgi zamonda \"bo'lmoq\" fe'li tushib qolishini bilish (Я врач)",
   "Birinchi va ikkinchi tuslanishdagi fe'llarni hozirgi zamonda tuslash",
   "Bozor, transport va poliklinikada oddiy savol berish va javob olish",
   "Savol so'zlari (кто, что, где, куда, когда, сколько) bilan gap tuzish",
   "Inkor gaplar (не, нет) va \"Siz/sen\" (Вы/ты) odobini ishlatish",
   "Taxminan 250 ta so'z va 5 ta qisqa dialogni o'zlashtirish"
  ]
 },
 {
  "level": "A2",
  "title": "Hayotiy vaziyatlar va kelishiklar",
  "goals": [
   "O'tgan va kelasi zamonni (был/была, буду делать) ishlatish",
   "Qaratqich, tushum, o'rin-payt, jo'nalish va vosita kelishiklarini amaliy iboralarda qo'llash",
   "Harakat fe'llari идти / ехать va ходить / ездить farqini tushunish",
   "Shifokorga o'z holatini tushuntirish va dori retseptini tushunish",
   "Mehmonga taklif qilish, taklifni qabul qilish va rad etish",
   "Telefonda suhbat yuritish va xabar qoldirish",
   "Taxminan 600 ta so'zni faol yoki passiv bilish"
  ]
 },
 {
  "level": "B1",
  "title": "Erkin muloqot va mustaqil o'qish",
  "goals": [
   "Kundalik mavzularda 5-10 gapdan iborat bog'langan nutq tuzish",
   "Sifat va otni jins, son, kelishik bo'yicha moslashtirish",
   "Murakkab gaplar (потому что, поэтому, если, когда, чтобы) bilan fikr bildirish",
   "Qisqa matn, e'lon va yo'riqnomalarni tushunib o'qish",
   "Ish, ta'lim, sog'liq va oila haqida o'z fikrini ayta olish",
   "Rus tilida telefon va rasmiy joylarda ishonchli muomala qilish",
   "Taxminan 1200 ta so'z bilan ishlash"
  ]
 }
];

export const ruAlphabet: CyrLetter[] = [
 {
  "upper": "А",
  "lower": "а",
  "name": "a",
  "sound": "a (o'zbekcha \"a\" kabi, urg'usiz o'rinda \"o\" ga yaqin)",
  "example": "арбу́з",
  "exampleUz": "tarvuz"
 },
 {
  "upper": "Б",
  "lower": "б",
  "name": "be",
  "sound": "b (o'zbekcha \"b\")",
  "example": "бана́н",
  "exampleUz": "banan"
 },
 {
  "upper": "В",
  "lower": "в",
  "name": "ve",
  "sound": "v (o'zbekcha \"v\")",
  "example": "вода́",
  "exampleUz": "suv"
 },
 {
  "upper": "Г",
  "lower": "г",
  "name": "ge",
  "sound": "g (o'zbekcha \"g\" kabi, \"g'\" emas)",
  "example": "газе́та",
  "exampleUz": "gazeta"
 },
 {
  "upper": "Д",
  "lower": "д",
  "name": "de",
  "sound": "d (o'zbekcha \"d\")",
  "example": "доро́га",
  "exampleUz": "yo'l"
 },
 {
  "upper": "Е",
  "lower": "е",
  "name": "ye",
  "sound": "ye (so'z boshida va unlidan keyin), yumshoq undoshdan keyin \"e\"",
  "example": "е́да",
  "exampleUz": "ovqat"
 },
 {
  "upper": "Ё",
  "lower": "ё",
  "name": "yo",
  "sound": "yo (doim urg'uli; ustidagi nuqta urg'u o'rnini bosadi)",
  "example": "ёлка",
  "exampleUz": "archa"
 },
 {
  "upper": "Ж",
  "lower": "ж",
  "name": "je",
  "sound": "j (o'zbekcha \"j\" emas, qalinroq \"zh\", frantsuzcha \"jour\" kabi)",
  "example": "жена́",
  "exampleUz": "xotin"
 },
 {
  "upper": "З",
  "lower": "з",
  "name": "ze",
  "sound": "z (o'zbekcha \"z\")",
  "example": "зима́",
  "exampleUz": "qish"
 },
 {
  "upper": "И",
  "lower": "и",
  "name": "i",
  "sound": "i (cho'ziqroq, o'zbekcha \"i\" ga yaqin)",
  "example": "игра́",
  "exampleUz": "o'yin"
 },
 {
  "upper": "Й",
  "lower": "й",
  "name": "i kratkoye (qisqa i)",
  "sound": "y (o'zbekcha \"y\" kabi, unlidan keyin)",
  "example": "йо́гурт",
  "exampleUz": "yogurt"
 },
 {
  "upper": "К",
  "lower": "к",
  "name": "ka",
  "sound": "k (o'zbekcha \"k\", nafassiz)",
  "example": "кни́га",
  "exampleUz": "kitob"
 },
 {
  "upper": "Л",
  "lower": "л",
  "name": "el",
  "sound": "l (qalin \"l\", til uchi tishga tegadi)",
  "example": "луна́",
  "exampleUz": "oy"
 },
 {
  "upper": "М",
  "lower": "м",
  "name": "em",
  "sound": "m (o'zbekcha \"m\")",
  "example": "молоко́",
  "exampleUz": "sut"
 },
 {
  "upper": "Н",
  "lower": "н",
  "name": "en",
  "sound": "n (o'zbekcha \"n\")",
  "example": "не́бо",
  "exampleUz": "osmon"
 },
 {
  "upper": "О",
  "lower": "о",
  "name": "o",
  "sound": "o (urg'uli \"o\", urg'usizda \"a\" ga o'tadi)",
  "example": "окно́",
  "exampleUz": "deraza"
 },
 {
  "upper": "П",
  "lower": "п",
  "name": "pe",
  "sound": "p (o'zbekcha \"p\")",
  "example": "па́па",
  "exampleUz": "dada"
 },
 {
  "upper": "Р",
  "lower": "р",
  "name": "er",
  "sound": "r (tilni titratib, o'zbekcha \"r\" kabi, lekin kuchliroq)",
  "example": "река́",
  "exampleUz": "daryo"
 },
 {
  "upper": "С",
  "lower": "с",
  "name": "es",
  "sound": "s (o'zbekcha \"s\")",
  "example": "сестра́",
  "exampleUz": "opa / singil"
 },
 {
  "upper": "Т",
  "lower": "т",
  "name": "te",
  "sound": "t (o'zbekcha \"t\")",
  "example": "тетра́дь",
  "exampleUz": "daftar"
 },
 {
  "upper": "У",
  "lower": "у",
  "name": "u",
  "sound": "u (o'zbekcha \"u\")",
  "example": "у́тро",
  "exampleUz": "ertalab"
 },
 {
  "upper": "Ф",
  "lower": "ф",
  "name": "ef",
  "sound": "f (o'zbekcha \"f\")",
  "example": "фру́кты",
  "exampleUz": "mevalar"
 },
 {
  "upper": "Х",
  "lower": "х",
  "name": "xa",
  "sound": "x (o'zbekcha \"x\" kabi, \"xona\" dagi tovush)",
  "example": "хорошо́",
  "exampleUz": "yaxshi"
 },
 {
  "upper": "Ц",
  "lower": "ц",
  "name": "se (tse)",
  "sound": "ts (bitta tovush, o'zbekcha \"s\" + \"t\" qo'shilgan; \"tsex\")",
  "example": "цена́",
  "exampleUz": "narx"
 },
 {
  "upper": "Ч",
  "lower": "ч",
  "name": "che",
  "sound": "ch (o'zbekcha \"ch\" ga o'xshash, doim yumshoq)",
  "example": "часы́",
  "exampleUz": "soat"
 },
 {
  "upper": "Ш",
  "lower": "ш",
  "name": "sha",
  "sound": "sh (qalin \"sh\", til orqaga tortiladi)",
  "example": "шко́ла",
  "exampleUz": "maktab"
 },
 {
  "upper": "Щ",
  "lower": "щ",
  "name": "shcha",
  "sound": "shch (uzun yumshoq \"sh\", \"sh\"+\"ch\")",
  "example": "щётка",
  "exampleUz": "cho'tka"
 },
 {
  "upper": "Ъ",
  "lower": "ъ",
  "name": "qattiq belgi (tvyordiy znak)",
  "sound": "tovush yo'q: undosh bilan unli orasida kichik uzilish",
  "example": "подъе́зд",
  "exampleUz": "kirish yo'lagi (podyezd)"
 },
 {
  "upper": "Ы",
  "lower": "ы",
  "name": "ы",
  "sound": "qalin \"i\" (til orqaga, lablar cho'zilmaydi)",
  "example": "ры́ба",
  "exampleUz": "baliq"
 },
 {
  "upper": "Ь",
  "lower": "ь",
  "name": "yumshoq belgi (myagkiy znak)",
  "sound": "tovush yo'q: oldingi undoshni yumshatadi",
  "example": "семья́",
  "exampleUz": "oila"
 },
 {
  "upper": "Э",
  "lower": "э",
  "name": "e",
  "sound": "e (ochiq, o'zbekcha \"e\" kabi)",
  "example": "э́то",
  "exampleUz": "bu"
 },
 {
  "upper": "Ю",
  "lower": "ю",
  "name": "yu",
  "sound": "yu (so'z boshida), undoshdan keyin yumshoq \"yu\"",
  "example": "ю́бка",
  "exampleUz": "yubka"
 },
 {
  "upper": "Я",
  "lower": "я",
  "name": "ya",
  "sound": "ya (so'z boshida), undoshdan keyin yumshoq \"ya\"",
  "example": "я́блоко",
  "exampleUz": "olma"
 }
];

export const ruSoundDrills: SoundDrill[] = [
 {
  "letter": "ы",
  "title": "Ы harfi: qalin \"i\"",
  "tip": "Ы o'zbek tilida alohida harf emas, lekin \"qiz\", \"qish\" so'zlaridagi \"i\" unga juda yaqin. Tilni orqaga torting, lablarni tabassum qilmasdan, tinch qoldiring va \"i\" deng. Ы hech qachon so'z boshida kelmaydi. Ы dan oldin yumshoq undosh turmaydi: \"мы\" (biz) va \"ми\" (mi) turlicha eshitiladi.",
  "words": [
   {
    "ru": "мы",
    "uz": "biz",
    "phon": "my"
   },
   {
    "ru": "ры́ба",
    "uz": "baliq",
    "phon": "RY-ba"
   },
   {
    "ru": "сын",
    "uz": "o'g'il",
    "phon": "syn"
   },
   {
    "ru": "дым",
    "uz": "tutun",
    "phon": "dym"
   },
   {
    "ru": "сы́р",
    "uz": "pishloq",
    "phon": "syr"
   },
   {
    "ru": "вы",
    "uz": "siz",
    "phon": "vy"
   }
  ]
 },
 {
  "letter": "щ",
  "title": "Щ harfi: uzun yumshoq \"sh\"",
  "tip": "Щ - uzun, yumshoq \"sh\" (\"shch\" ga o'xshaydi). Tilning o'rta qismini tanglayga yaqinlashtirib, \"shsh\" deb cho'zing, ohirida ozgina \"ch\" eshitilishi mumkin. O'zbekcha \"sh\" dan farqi: Щ ancha yumshoq va uzunroq. Щ dan keyin doim \"а\", \"у\", \"е\", \"и\" yoziladi (я, ю emas).",
  "words": [
   {
    "ru": "борщ",
    "uz": "borsh (sho'rva)",
    "phon": "borshsh"
   },
   {
    "ru": "щётка",
    "uz": "cho'tka",
    "phon": "SHSHYOT-ka"
   },
   {
    "ru": "щу́ка",
    "uz": "cho'rtanbaliq",
    "phon": "SHSHU-ka"
   },
   {
    "ru": "и́щет",
    "uz": "qidiryapti",
    "phon": "I-shshit"
   },
   {
    "ru": "овощи́",
    "uz": "sabzavotlar",
    "phon": "o-va-SHSHI"
   }
  ]
 },
 {
  "letter": "ц",
  "title": "Ц harfi: bitta \"ts\" tovushi",
  "tip": "Ц ikki tovush emas, bitta qisqa \"ts\". Tilni \"t\" holatiga qo'yib, darrov \"s\" ga o'ting: o'zbekcha \"sirk\" so'zidagi kabi, lekin boshida \"t\" bor. \"ц\" doim qalin hisoblanadi: \"цирк\" so'zida ham \"и\" ga qaramay \"ts\" qalin eshitiladi.",
  "words": [
   {
    "ru": "цена́",
    "uz": "narx",
    "phon": "tse-NA"
   },
   {
    "ru": "цвето́к",
    "uz": "gul",
    "phon": "tsvi-TOK"
   },
   {
    "ru": "ку́рица",
    "uz": "tovuq",
    "phon": "KU-ri-tsa"
   },
   {
    "ru": "пти́ца",
    "uz": "qush",
    "phon": "PTI-tsa"
   },
   {
    "ru": "цирк",
    "uz": "sirk",
    "phon": "tsirk"
   },
   {
    "ru": "у́лица",
    "uz": "ko'cha",
    "phon": "U-li-tsa"
   }
  ]
 },
 {
  "letter": "ж",
  "title": "Ж harfi: qalin \"j\"",
  "tip": "Ж - o'zbekcha \"j\" (jahon) emas. Tilning uchini tanglay tomon buring (qalin \"sh\" holati), ovoz bilan \"zh\" deng. \"ш\" ning jarangli juftligi: ш (sh) jarangsiz, ж (zh) jarangli. So'z oxirida ж jarangsiz \"sh\" bo'lib eshitiladi: \"нож\" - \"nosh\".",
  "words": [
   {
    "ru": "жена́",
    "uz": "xotin",
    "phon": "zhe-NA"
   },
   {
    "ru": "жить",
    "uz": "yashamoq",
    "phon": "zhit"
   },
   {
    "ru": "жа́рко",
    "uz": "issiq (havo)",
    "phon": "ZHAR-ka"
   },
   {
    "ru": "нож",
    "uz": "pichoq",
    "phon": "nosh"
   },
   {
    "ru": "ра́ньше",
    "uz": "ilgari",
    "phon": "RAN-she"
   },
   {
    "ru": "о́чень",
    "uz": "juda",
    "phon": "O-chin"
   }
  ]
 },
 {
  "letter": "ш",
  "title": "Ш harfi: qalin \"sh\"",
  "tip": "Ш o'zbekcha \"sh\" ga o'xshaydi, lekin qalinroq: til orqaga tortiladi, lablar oldinga ozgina cho'ziladi. \"Ш\" dan keyingi \"и\" aslida \"ы\" kabi eshitiladi: \"ши́на\" - \"shyna\". \"Ш\" doim qalin, yumshatilmaydi.",
  "words": [
   {
    "ru": "шко́ла",
    "uz": "maktab",
    "phon": "SHKO-la"
   },
   {
    "ru": "ша́пка",
    "uz": "bosh kiyim",
    "phon": "SHAP-ka"
   },
   {
    "ru": "шесть",
    "uz": "olti",
    "phon": "shest"
   },
   {
    "ru": "хорошо́",
    "uz": "yaxshi",
    "phon": "xa-ra-SHO"
   },
   {
    "ru": "маши́на",
    "uz": "mashina",
    "phon": "ma-SHY-na"
   },
   {
    "ru": "ну́жен",
    "uz": "kerak",
    "phon": "NU-zhen"
   }
  ]
 },
 {
  "letter": "ь",
  "title": "Ь (yumshoq belgi): yumshoq undosh",
  "tip": "Yumshoq belgi o'zi tovush bermaydi, oldingi undoshni yumshatadi: til o'rta qismi tanglayga ko'tariladi, xuddi \"t\" dan keyin \"y\" ni yengil aytganday. O'zbek tilida bunday farq yo'q, shuning uchun \"мат\" (mat) va \"мать\" (mat') ni solishtirib mashq qiling. \"Ь\" so'z oxirida, so'z o'rtasida (\"пальто\") va \"ь+я/е/ё/ю\" birikmasida (\"семья\") uchraydi.",
  "words": [
   {
    "ru": "мать",
    "uz": "ona",
    "phon": "mat'"
   },
   {
    "ru": "день",
    "uz": "kun",
    "phon": "den'"
   },
   {
    "ru": "соль",
    "uz": "tuz",
    "phon": "sol'"
   },
   {
    "ru": "пальто́",
    "uz": "palto",
    "phon": "pal'-TO"
   },
   {
    "ru": "семья́",
    "uz": "oila",
    "phon": "sim'-YA"
   },
   {
    "ru": "учи́тель",
    "uz": "o'qituvchi",
    "phon": "u-CHI-til'"
   }
  ]
 },
 {
  "letter": "ъ",
  "title": "Ъ (qattiq belgi): kichik pauza",
  "tip": "Qattiq belgi juda kam uchraydi. U undosh bilan \"е, ё, ю, я\" orasida turib, ularni \"ye, yo, yu, ya\" deb alohida aytishga undaydi: oldingi undoshdan keyin juda qisqa uzilish bo'ladi. O'zbek tilidagi \"ma'no\", \"sa'y\" so'zlaridagi tutuq belgisi (') ga o'xshaydi.",
  "words": [
   {
    "ru": "подъе́зд",
    "uz": "kirish yo'lagi",
    "phon": "pad-YEST"
   },
   {
    "ru": "объясни́ть",
    "uz": "tushuntirmoq",
    "phon": "ab-yis-NIT'"
   },
   {
    "ru": "объе́м",
    "uz": "hajm",
    "phon": "ab-YOM"
   },
   {
    "ru": "съесть",
    "uz": "yeb bitirmoq",
    "phon": "s-YEST'"
   },
   {
    "ru": "въезд",
    "uz": "kirish (transport)",
    "phon": "v-YEST"
   }
  ]
 },
 {
  "letter": "р",
  "title": "Р harfi: titroq \"r\"",
  "tip": "Rus \"р\" - til uchi titraydigan \"r\", o'zbekcha \"r\" ga o'xshaydi, lekin kuchliroq va uzoqroq. Tilning uchini yuqori tishlar orqasidagi do'nglikka qo'ying va havo bilan 2-3 marta titrating. Avval \"dr-dr-dr\" deb mashq qiling, keyin \"r\" ni yolg'iz ayting.",
  "words": [
   {
    "ru": "река́",
    "uz": "daryo",
    "phon": "ri-KA"
   },
   {
    "ru": "ры́нок",
    "uz": "bozor",
    "phon": "RY-nak"
   },
   {
    "ru": "рабо́та",
    "uz": "ish",
    "phon": "ra-BO-ta"
   },
   {
    "ru": "тру́дный",
    "uz": "qiyin",
    "phon": "TRUD-nyy"
   },
   {
    "ru": "хорошо́",
    "uz": "yaxshi",
    "phon": "xa-ra-SHO"
   },
   {
    "ru": "спаси́бо",
    "uz": "rahmat",
    "phon": "spa-SI-ba"
   }
  ]
 },
 {
  "letter": "х",
  "title": "Х harfi: o'zbekcha \"x\"",
  "tip": "Rus \"х\" o'zbekcha \"x\" (\"xona\", \"xalq\") bilan deyarli bir xil: tilning orqasi bilan yumshoq tanglay orasidan havo sirg'alib o'tadi. Uni \"h\" (havo) yoki \"q\" deb aytmang. \"Х\" so'z oxirida ham aniq eshitilishi kerak.",
  "words": [
   {
    "ru": "хлеб",
    "uz": "non",
    "phon": "xleb"
   },
   {
    "ru": "хорошо́",
    "uz": "yaxshi",
    "phon": "xa-ra-SHO"
   },
   {
    "ru": "ходи́ть",
    "uz": "yurmoq",
    "phon": "xa-DIT'"
   },
   {
    "ru": "у́хо",
    "uz": "quloq",
    "phon": "U-xa"
   },
   {
    "ru": "ти́хо",
    "uz": "sekin / jim",
    "phon": "TI-xa"
   },
   {
    "ru": "му́ха",
    "uz": "pashsha",
    "phon": "MU-xa"
   }
  ]
 },
 {
  "letter": "ч",
  "title": "Ч harfi: doim yumshoq \"ch\"",
  "tip": "Ч o'zbekcha \"ch\" ga o'xshaydi, lekin doim yumshoq: tilning o'rta qismi tanglayga ko'tarilgan bo'ladi. \"Ч\" dan keyin \"ы\", \"я\", \"ю\" yozilmaydi: faqat \"а\", \"у\", \"и\". \"Что\" so'zi \"shto\", \"конечно\" so'zi \"kaneshna\" deb o'qiladi (istisno).",
  "words": [
   {
    "ru": "чай",
    "uz": "choy",
    "phon": "chay"
   },
   {
    "ru": "час",
    "uz": "soat",
    "phon": "chas"
   },
   {
    "ru": "челове́к",
    "uz": "odam",
    "phon": "chi-la-VEK"
   },
   {
    "ru": "о́чень",
    "uz": "juda",
    "phon": "O-chin"
   },
   {
    "ru": "учи́тель",
    "uz": "o'qituvchi",
    "phon": "u-CHI-til'"
   },
   {
    "ru": "коне́чно",
    "uz": "albatta",
    "phon": "ka-NESH-na"
   }
  ]
 },
 {
  "letter": "urg'u",
  "title": "Urg'u (udarenie): rus tilining yuragi",
  "tip": "Rus tilida urg'u erkin: har so'zda boshqa bo'g'inga tushishi mumkin, o'zbek tilidagidek odatda oxirgi bo'g'inga emas. Urg'uli unli cho'ziq, kuchli va baland aytiladi, urg'usizlari qisqa va zaif. Har yangi so'zni urg'u bilan yodlang: \"за́мок\" (qasr) va \"замо́к\" (qulf) turli so'zlar! Ё harfi doim urg'uli.",
  "words": [
   {
    "ru": "молоко́",
    "uz": "sut (urg'u oxirida)",
    "phon": "ma-la-KO"
   },
   {
    "ru": "во́да",
    "uz": "suv (urg'u boshida)",
    "phon": "va-DA"
   },
   {
    "ru": "за́мок",
    "uz": "qasr",
    "phon": "ZA-mak"
   },
   {
    "ru": "замо́к",
    "uz": "qulf",
    "phon": "za-MOK"
   },
   {
    "ru": "ру́ки",
    "uz": "qo'llar",
    "phon": "RU-ki"
   },
   {
    "ru": "руки́",
    "uz": "qo'lning (egalik)",
    "phon": "ru-KI"
   }
  ]
 },
 {
  "letter": "akanye",
  "title": "Unlilarning qisqarishi (akanye)",
  "tip": "Urg'usiz \"о\" va \"а\" qisqa \"a\" kabi o'qiladi: \"молоко́\" - \"malaKO\", \"вода́\" - \"vaDA\". Urg'usiz \"е\" va \"я\" \"i\" ga o'xshash eshitiladi: \"река́\" - \"riKA\". O'zbek tilida unli o'qilgandek yozilganidan farqli, rus tilida yozuv va o'qilish farqlanadi. Urg'uga tayaning: urg'uli bo'g'inni kuchli ayting, qolganlarini tez-tez o'qing.",
  "words": [
   {
    "ru": "молоко́",
    "uz": "sut",
    "phon": "ma-la-KO"
   },
   {
    "ru": "голова́",
    "uz": "bosh",
    "phon": "ga-la-VA"
   },
   {
    "ru": "хорошо́",
    "uz": "yaxshi",
    "phon": "xa-ra-SHO"
   },
   {
    "ru": "соба́ка",
    "uz": "it",
    "phon": "sa-BA-ka"
   },
   {
    "ru": "спаси́бо",
    "uz": "rahmat",
    "phon": "spa-SI-ba"
   },
   {
    "ru": "до́ма",
    "uz": "uyda",
    "phon": "DO-ma"
   }
  ]
 }
];

export const ruGrammar: GrammarLesson[] = [
 {
  "id": "ru-gr-gender",
  "title": "Ot jinsi: мужско́й, же́нский, сре́дний род",
  "level": "A1",
  "body": [
   "O'zbek tilida otlarning jinsi yo'q, rus tilida esa har bir ot uchta jinsdan biriga mansub: erkak jinsi (мужско́й род), ayol jinsi (же́нский род) va o'rta jins (сре́дний род). Jinsni ot oxiriga qarab bilish mumkin.",
   "Erkak jinsi: undoshga tugaydigan so'zlar (дом, стол, брат, го́род) va ba'zan -й, -ь ga tugaydi (музе́й, день). Ayol jinsi: -а yoki -я ga tugaydigan so'zlar (ма́ма, кни́га, семья́) va ba'zi -ь ga tugaydigan so'zlar (дочь, ночь). O'rta jins: -о, -е ga tugaydigan so'zlar (окно́, мо́ре, молоко́).",
   "Jins muhim, chunki egalik olmoshlari, sifatlar va o'tgan zamon fe'llari otga moslashadi: мой дом (erkak), моя́ кварти́ра (ayol), моё окно́ (o'rta jins). Har yangi so'zni jinsi bilan birga yodlang."
  ],
  "examples": [
   {
    "src": "Э́тот дом большо́й.",
    "uz": "Bu uy katta. (erkak jinsi)"
   },
   {
    "src": "Э́та кни́га но́вая.",
    "uz": "Bu kitob yangi. (ayol jinsi)"
   },
   {
    "src": "Э́то окно́ откры́то.",
    "uz": "Bu deraza ochiq. (o'rta jins)"
   },
   {
    "src": "Моя́ ма́ма — врач.",
    "uz": "Mening onam shifokor."
   },
   {
    "src": "Мой брат до́ма.",
    "uz": "Akam uyda."
   }
  ],
  "builders": [
   {
    "uz": "Bu mening akam.",
    "answer": [
     "Э́то",
     "мой",
     "брат"
    ],
    "extra": [
     "моя́",
     "моё"
    ]
   },
   {
    "uz": "Bu mening onam.",
    "answer": [
     "Э́то",
     "моя́",
     "ма́ма"
    ],
    "extra": [
     "мой",
     "моё"
    ]
   },
   {
    "uz": "Mening derazam ochiq.",
    "answer": [
     "Моё",
     "окно́",
     "откры́то"
    ],
    "extra": [
     "Мой",
     "Моя́"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-plural",
  "title": "Ko'plik shakli",
  "level": "A1",
  "body": [
   "Ko'plik hosil qilish uchun otning oxiriga qo'shimcha qo'shiladi. Erkak va ayol jinsidagi ko'p otlar -ы yoki -и qabul qiladi: стол - столы́, кни́га - кни́ги, ма́льчик - ма́льчики. -г, -к, -х, -ж, -ш, -ч, -щ dan keyin doim -и yoziladi.",
   "O'rta jinsdagi otlar -а yoki -я oladi: окно́ - о́кна, мо́ре - моря́. Ba'zi so'zlar o'zgacha ko'plik hosil qiladi va ularni yodlash kerak: ребёнок - де́ти, челове́к - лю́ди, друг - друзья́, брат - бра́тья, мать - ма́тери.",
   "Egalik olmoshlari va ko'rsatish olmoshlari ham ko'plikda o'zgaradi: мой - мои́, моя́ - мои́, э́тот - э́ти. Jinsning ahamiyati ko'plikda yo'qoladi: hamma jinsda ko'plik shakli bir xil bo'ladi."
  ],
  "examples": [
   {
    "src": "Э́то мои́ кни́ги.",
    "uz": "Bu mening kitoblarim."
   },
   {
    "src": "Де́ти игра́ют во дворе́.",
    "uz": "Bolalar hovlida o'ynayapti."
   },
   {
    "src": "На столе́ лежа́т ключи́.",
    "uz": "Stol ustida kalitlar yotibdi."
   },
   {
    "src": "В магази́не мно́го проду́ктов.",
    "uz": "Do'konda mahsulotlar ko'p."
   },
   {
    "src": "Мои́ друзья́ живу́т в Москве́.",
    "uz": "Do'stlarim Moskvada yashaydi."
   }
  ],
  "builders": [
   {
    "uz": "Bu mening kitoblarim.",
    "answer": [
     "Э́то",
     "мои́",
     "кни́ги"
    ],
    "extra": [
     "моя́",
     "кни́га"
    ]
   },
   {
    "uz": "Bolalar uyda.",
    "answer": [
     "Де́ти",
     "до́ма"
    ],
    "extra": [
     "ребёнок",
     "дом"
    ]
   },
   {
    "uz": "Stollar yangi.",
    "answer": [
     "Столы́",
     "но́вые"
    ],
    "extra": [
     "стол",
     "но́вый"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-pronouns",
  "title": "Shaxs olmoshlari",
  "level": "A0",
  "body": [
   "Rus tilida sakkizta asosiy shaxs olmoshi bor: я (men), ты (sen), он (u, erkak), она́ (u, ayol), оно́ (u, narsa), мы (biz), вы (siz / sizlar), они́ (ular). O'zbek tilidagi \"u\" rus tilida jinsga qarab uch xil: он, она́, оно́.",
   "O'zbek tilida fe'l tuslovchi qo'shimcha olmoshning o'rnini bosadi (\"boraman\"), rus tilida esa olmosh odatda aytiladi: Я иду́ - \"men boraman\". Olmosh tushib qolsa, gap g'alati eshitiladi.",
   "Kimdir haqida \"u\" deganda uning jinsini kuzating: erkak - он, ayol - она́, narsa - jinsiga qarab (дом - он, кни́га - она́, окно́ - оно́). \"Вы\" bir kishiga hurmat bilan ham, ko'pchilikka ham aytiladi."
  ],
  "examples": [
   {
    "src": "Я живу́ в Ташке́нте.",
    "uz": "Men Toshkentda yashayman."
   },
   {
    "src": "Ты зна́ешь э́того челове́ка?",
    "uz": "Sen bu odamni taniysanmi?"
   },
   {
    "src": "Она́ рабо́тает в больни́це.",
    "uz": "U kasalxonada ishlaydi."
   },
   {
    "src": "Мы лю́бим чай.",
    "uz": "Biz choyni yaxshi ko'ramiz."
   },
   {
    "src": "Они́ сейча́с до́ма.",
    "uz": "Ular hozir uyda."
   }
  ],
  "builders": [
   {
    "uz": "Men Toshkentda yashayman.",
    "answer": [
     "Я",
     "живу́",
     "в",
     "Ташке́нте"
    ],
    "extra": [
     "живёшь",
     "живёт"
    ]
   },
   {
    "uz": "Biz uydamiz.",
    "answer": [
     "Мы",
     "до́ма"
    ],
    "extra": [
     "Вы",
     "Они́"
    ]
   },
   {
    "uz": "U (ayol) ishlaydi.",
    "answer": [
     "Она́",
     "рабо́тает"
    ],
    "extra": [
     "Он",
     "рабо́таю"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-be",
  "title": "Hozirgi zamonda \"bo'lmoq\" tushib qoladi",
  "level": "A1",
  "body": [
   "O'zbek tilida \"men shifokorman\" deymiz. Rus tilida hozirgi zamonda \"быть\" (bo'lmoq) fe'li ishlatilmaydi: faqat \"Я врач\" (Men shifokor) deyiladi. Orada chiziq (тире) faqat yozuvda ba'zan qo'yiladi: Моя́ ма́ма — врач.",
   "Joylashuvni aytganda ham fe'l kerak emas: Я до́ма (Men uydaman), Она́ на рабо́те (U ishda). \"Это\" (\"bu\") so'zi ko'rsatish uchun ishlatiladi: Э́то мой дом.",
   "Egalikni bildirish uchun \"bor\" ma'nosida \"У меня́ есть ...\" qurilmasi bor: У меня́ есть брат - menda aka bor. \"Есть\" nutqda ko'pincha tushib qoladi: У меня́ ма́шина."
  ],
  "examples": [
   {
    "src": "Я врач.",
    "uz": "Men shifokorman."
   },
   {
    "src": "Он студе́нт.",
    "uz": "U talaba."
   },
   {
    "src": "Мы до́ма.",
    "uz": "Biz uydamiz."
   },
   {
    "src": "Э́то мой дом.",
    "uz": "Bu mening uyim."
   },
   {
    "src": "У меня́ есть ма́льчик.",
    "uz": "Mening o'g'il bolam bor."
   }
  ],
  "builders": [
   {
    "uz": "U (ayol) shifokor.",
    "answer": [
     "Она́",
     "врач"
    ],
    "extra": [
     "есть",
     "была́"
    ]
   },
   {
    "uz": "Bu mening uyim.",
    "answer": [
     "Э́то",
     "мой",
     "дом"
    ],
    "extra": [
     "есть",
     "моя́"
    ]
   },
   {
    "uz": "Menda aka bor.",
    "answer": [
     "У",
     "меня́",
     "есть",
     "брат"
    ],
    "extra": [
     "я",
     "мне"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-present",
  "title": "Hozirgi zamon: 1- va 2-tuslanish",
  "level": "A1",
  "body": [
   "Rus fe'llari ikki tuslanishga bo'linadi. 1-tuslanish (-ать, -ять, -еть ... ga tugaydigan ko'p fe'llar): чита́ть - я чита́ю, ты чита́ешь, он чита́ет, мы чита́ем, вы чита́ете, они́ чита́ют. Qo'shimchalar: -ю, -ешь, -ет, -ем, -ете, -ют.",
   "2-tuslanish (-ить ga tugaydigan ko'p fe'llar): говори́ть - я говорю́, ты говори́шь, он говори́т, мы говори́м, вы говори́те, они́ говоря́т. Qo'shimchalar: -ю, -ишь, -ит, -им, -ите, -ят. Fe'lning \"men\" va \"ular\" shakllarini yodlash eng muhimi.",
   "Ba'zi fe'llar o'zgacha tuslanadi: хоте́ть - я хочу́, ты хо́чешь, мы хоти́м; есть - я ем, ты ешь; пить - я пью, ты пьёшь. Ularni alohida yodlang. Bitta shakl ham \"men o'qiyman\", ham \"men hozir o'qiyapman\" ma'nosini beradi."
  ],
  "examples": [
   {
    "src": "Я чита́ю кни́гу.",
    "uz": "Men kitob o'qiyapman."
   },
   {
    "src": "Ты рабо́таешь в больни́це?",
    "uz": "Sen kasalxonada ishlaysanmi?"
   },
   {
    "src": "Мы говори́м по-ру́сски.",
    "uz": "Biz ruscha gapiramiz."
   },
   {
    "src": "Они́ живу́т в Самарка́нде.",
    "uz": "Ular Samarqandda yashaydi."
   },
   {
    "src": "Я хочу́ чай.",
    "uz": "Men choy xohlayman."
   }
  ],
  "builders": [
   {
    "uz": "Men kitob o'qiyman.",
    "answer": [
     "Я",
     "чита́ю",
     "кни́гу"
    ],
    "extra": [
     "чита́ет",
     "чита́ешь"
    ]
   },
   {
    "uz": "Biz ruscha gapiramiz.",
    "answer": [
     "Мы",
     "говори́м",
     "по-ру́сски"
    ],
    "extra": [
     "говори́шь",
     "говоря́т"
    ]
   },
   {
    "uz": "Ular ishlaydi.",
    "answer": [
     "Они́",
     "рабо́тают"
    ],
    "extra": [
     "рабо́тает",
     "рабо́таем"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-past",
  "title": "O'tgan zamon: jinsga qarab",
  "level": "A1",
  "body": [
   "O'tgan zamonda fe'l shaxsga emas, jinsga moslashadi. Infinitivdan -ть ni olib, quyidagilar qo'shiladi: erkak jinsi -л, ayol jinsi -ла, o'rta jins -ло, ko'plik -ли. Misol: чита́ть - он чита́л, она́ чита́ла, оно́ чита́ло, они́ чита́ли.",
   "Shuning uchun \"я\" olmoshi bilan ayol \"я чита́ла\", erkak \"я чита́л\" deydi. \"Вы\" ga nisbatan o'tgan zamon doim ko'plikda: вы чита́ли, hatto bitta odamga murojaat qilganda ham.",
   "\"Быть\" fe'li o'tgan zamonda ko'rinadi: он был, она́ была́, оно́ бы́ло, они́ бы́ли. Kecha, o'tgan hafta kabi so'zlar o'tgan zamonga ishora qiladi: вчера́, неде́лю наза́д."
  ],
  "examples": [
   {
    "src": "Вчера́ я была́ до́ма.",
    "uz": "Kecha men uyda edim. (ayol aytadi)"
   },
   {
    "src": "Он чита́л кни́гу.",
    "uz": "U kitob o'qidi."
   },
   {
    "src": "Мы бы́ли на ры́нке.",
    "uz": "Biz bozorda edik."
   },
   {
    "src": "Она́ рабо́тала в больни́це.",
    "uz": "U kasalxonada ishlagan."
   },
   {
    "src": "Вы звони́ли мне?",
    "uz": "Siz menga qo'ng'iroq qildingizmi?"
   }
  ],
  "builders": [
   {
    "uz": "Kecha men (ayol) uyda edim.",
    "answer": [
     "Вчера́",
     "я",
     "была́",
     "до́ма"
    ],
    "extra": [
     "был",
     "бы́ли"
    ]
   },
   {
    "uz": "U (ayol) kitob o'qidi.",
    "answer": [
     "Она́",
     "чита́ла",
     "кни́гу"
    ],
    "extra": [
     "чита́л",
     "чита́ли"
    ]
   },
   {
    "uz": "Biz bozorda edik.",
    "answer": [
     "Мы",
     "бы́ли",
     "на",
     "ры́нке"
    ],
    "extra": [
     "была́",
     "бы́ло"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-future",
  "title": "Kelasi zamon",
  "level": "A2",
  "body": [
   "Kelasi zamonning ikki yo'li bor. Birinchisi: \"быть\" fe'lining kelasi zamon shakli + infinitiv: я бу́ду рабо́тать, ты бу́дешь, он бу́дет, мы бу́дем, вы бу́дете, они́ бу́дут. Bu davomli yoki takroriy harakat uchun.",
   "Ikkinchisi: bir marta tugaydigan harakat (tugallangan fe'l, сове́ршенный вид). Bunday fe'l tuslanishi hozirgi zamon shakliga o'xshaydi, lekin kelasi zamonni bildiradi: я куплю́ хлеб (men non sotib olaman), я позвоню́ (men qo'ng'iroq qilaman), я сде́лаю (men qilib qo'yaman).",
   "Ish-harakatning natijasi muhim bo'lsa - tugallangan fe'lni, jarayon yoki odat muhim bo'lsa - \"бу́ду + infinitiv\" ni tanlang. A2 darajasida asosan \"бу́ду + infinitiv\" va bir nechta tayyor fe'l (куплю́, позвоню́, приду́) yetarli."
  ],
  "examples": [
   {
    "src": "За́втра я бу́ду до́ма.",
    "uz": "Ertaga men uyda bo'laman."
   },
   {
    "src": "Мы бу́дем гото́вить плов.",
    "uz": "Biz palov pishiramiz."
   },
   {
    "src": "Я куплю́ хлеб и молоко́.",
    "uz": "Men non va sut sotib olaman."
   },
   {
    "src": "Я позвоню́ вам ве́чером.",
    "uz": "Men sizga kechqurun qo'ng'iroq qilaman."
   },
   {
    "src": "Они́ приду́т в пя́тницу.",
    "uz": "Ular juma kuni keladi."
   }
  ],
  "builders": [
   {
    "uz": "Ertaga men ishlayman.",
    "answer": [
     "За́втра",
     "я",
     "бу́ду",
     "рабо́тать"
    ],
    "extra": [
     "рабо́таю",
     "бу́дем"
    ]
   },
   {
    "uz": "Biz choy ichamiz.",
    "answer": [
     "Мы",
     "бу́дем",
     "пить",
     "чай"
    ],
    "extra": [
     "бу́дет",
     "пьём"
    ]
   },
   {
    "uz": "Men non sotib olaman.",
    "answer": [
     "Я",
     "куплю́",
     "хлеб"
    ],
    "extra": [
     "купи́л",
     "бу́ду"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-vy-ty",
  "title": "«Вы» va «ты»: odob qoidalari",
  "level": "A1",
  "body": [
   "Rus tilida \"siz\" va \"sen\" ni farqlash o'zbek tilidagi kabi muhim. \"Ты\" - yaqin do'st, oila a'zosi, bola va tengdoshga; \"вы\" - notanish, o'zingizdan katta, ish joyidagi hamkasb, shifokor va do'kondagi sotuvchiga.",
   "Notanish kishiga \"ты\" deyish qo'pollik hisoblanadi. Shubha bo'lsa, \"вы\" deng: ko'cha, transport, poliklinika, telefon suhbatida doim \"вы\" ishlating. Birov \"Дава́йте на «ты»\" desa, endi \"ты\" deyishingiz mumkin.",
   "Hurmat uchun yana ismni va ota ismini aytish (Мари́я Ива́новна) ishlatiladi. Murojaat: Извини́те, Прости́те, Пожа́луйста, Спаси́бо вам - bular suhbatni yumshatadi. \"Вы\" yozuvda ba'zan bosh harf bilan yoziladi (Вы), hurmat uchun."
  ],
  "examples": [
   {
    "src": "Как вас зову́т?",
    "uz": "Ismingiz nima? (hurmat bilan)"
   },
   {
    "src": "Как тебя́ зову́т?",
    "uz": "Isming nima? (do'stona)"
   },
   {
    "src": "Извини́те, вы не зна́ете, где апте́ка?",
    "uz": "Kechirasiz, dorixona qayerdaligini bilmaysizmi?"
   },
   {
    "src": "Ты что де́лаешь сего́дня?",
    "uz": "Sen bugun nima qilasan?"
   },
   {
    "src": "Спаси́бо вам большо́е!",
    "uz": "Sizga katta rahmat!"
   }
  ],
  "builders": [
   {
    "uz": "Ismingiz nima? (Siz)",
    "answer": [
     "Как",
     "вас",
     "зову́т"
    ],
    "extra": [
     "тебя́",
     "ты"
    ]
   },
   {
    "uz": "Siz qayerdansiz?",
    "answer": [
     "Отку́да",
     "вы"
    ],
    "extra": [
     "ты",
     "тебя́"
    ]
   },
   {
    "uz": "Kechirasiz, siz ruscha gapirasizmi?",
    "answer": [
     "Извини́те",
     "вы",
     "говори́те",
     "по-ру́сски"
    ],
    "extra": [
     "говори́шь",
     "ты"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-questions",
  "title": "Savol so'zlari",
  "level": "A1",
  "body": [
   "Rus tilida \"ha/yo'q\" savollari faqat ohang bilan tuziladi: Вы до́ма? (Siz uydamisiz?) - gap oxirida ovoz ko'tariladi. Boshqa savollar uchun savol so'zi ishlatiladi: кто (kim), что (nima), где (qayerda), куда́ (qayerga), отку́да (qayerdan), когда́ (qachon), почему́ (nega), заче́м (nima uchun), как (qanday), како́й (qanday/qaysi), ско́лько (qancha), чей (kimning).",
   "Savol so'zi odatda gap boshida turadi: Где апте́ка? Когда́ при́ём? Ско́лько э́то сто́ит? \"Где\" - joylashuv uchun, \"куда́\" - yo'nalish uchun: Где вы? (Siz qayerdasiz?) - Куда́ вы идёте? (Siz qayerga ketyapsiz?).",
   "\"Како́й\" otning jinsiga moslashadi: како́й дом, кака́я кварти́ра, како́е окно́, каки́е кни́ги. Shu so'zlarni yod olsangiz, har qanday vaziyatda savol bera olasiz."
  ],
  "examples": [
   {
    "src": "Где апте́ка?",
    "uz": "Dorixona qayerda?"
   },
   {
    "src": "Куда́ вы идёте?",
    "uz": "Siz qayerga ketyapsiz?"
   },
   {
    "src": "Ско́лько э́то сто́ит?",
    "uz": "Bu qancha turadi?"
   },
   {
    "src": "Когда́ приём врача́?",
    "uz": "Shifokor qachon qabul qiladi?"
   },
   {
    "src": "Почему́ вы не пришли́?",
    "uz": "Nega kelmadingiz?"
   }
  ],
  "builders": [
   {
    "uz": "Dorixona qayerda?",
    "answer": [
     "Где",
     "апте́ка"
    ],
    "extra": [
     "куда́",
     "когда́"
    ]
   },
   {
    "uz": "Bu qancha turadi?",
    "answer": [
     "Ско́лько",
     "э́то",
     "сто́ит"
    ],
    "extra": [
     "что",
     "где"
    ]
   },
   {
    "uz": "Siz qayerga ketyapsiz?",
    "answer": [
     "Куда́",
     "вы",
     "идёте"
    ],
    "extra": [
     "Где",
     "отку́да"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-negation",
  "title": "Inkor: не va нет",
  "level": "A1",
  "body": [
   "\"Не\" fe'l yoki sifat oldidan qo'yiladi va inkor ma'nosini beradi: Я не понима́ю (Men tushunmayman), Э́то не до́рого (Bu qimmat emas). \"Не\" so'z bilan birga o'qiladi, tez aytiladi.",
   "\"Нет\" ikki ma'noda keladi. Birinchisi: javob sifatida \"yo'q\": Нет, спаси́бо. Ikkinchisi: biror narsa yo'qligini bildiradi, otni qaratqich kelishigida talab qiladi: У меня́ нет вре́мени (Menda vaqt yo'q), Его́ нет до́ма (U uyda emas).",
   "Qo'sh inkor rus tilida to'g'ri: Я никогда́ ничего́ не зна́ю (Men hech qachon hech narsani bilmayman). Bu yerda \"не\" ham, \"ни-\" so'zlari ham inkor. O'zbek tilidagidek, qo'sh inkor qoidaga mos."
  ],
  "examples": [
   {
    "src": "Я не понима́ю.",
    "uz": "Men tushunmayman."
   },
   {
    "src": "У меня́ нет вре́мени.",
    "uz": "Menda vaqt yo'q."
   },
   {
    "src": "Его́ нет до́ма.",
    "uz": "U uyda yo'q."
   },
   {
    "src": "Нет, спаси́бо, я не хочу́.",
    "uz": "Yo'q, rahmat, men xohlamayman."
   },
   {
    "src": "Э́то не до́рого.",
    "uz": "Bu qimmat emas."
   }
  ],
  "builders": [
   {
    "uz": "Men tushunmayman.",
    "answer": [
     "Я",
     "не",
     "понима́ю"
    ],
    "extra": [
     "нет",
     "ни"
    ]
   },
   {
    "uz": "Menda vaqt yo'q.",
    "answer": [
     "У",
     "меня́",
     "нет",
     "вре́мени"
    ],
    "extra": [
     "не",
     "есть"
    ]
   },
   {
    "uz": "U uyda yo'q.",
    "answer": [
     "Его́",
     "нет",
     "до́ма"
    ],
    "extra": [
     "не",
     "Её"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-cases-1",
  "title": "Kelishiklar I: bosh, tushum, o'rin-payt",
  "level": "A2",
  "body": [
   "Rus tilida 6 ta kelishik bor. Dastlabki uchtasi kundalik nutqda eng ko'p kerak. Bosh kelishik (имени́тельный) - ot lug'atdagi shaklida, \"kim? nima?\": Э́то кни́га.",
   "Tushum kelishigi (вини́тельный) - harakat qaratilgan narsa, \"kimni? nimani?\". Ayol jinsidagi -а ga tugaydigan so'zlar -у bo'ladi: кни́га - кни́гу, во́да - во́ду. -я - -ю: семья́ - семью́. Erkak jinsidagi jonsiz otlar o'zgarmaydi: Я ви́жу дом. Jonli erkak jinsida qaratqich kelishigi shakli ishlatiladi: Я ви́жу бра́та.",
   "O'rin-payt kelishigi (предло́жный) doim predlog (в, на, о) bilan keladi: \"qayerda? nimada?\". Odatda -е qo'shiladi: в шко́ле, на рабо́те, в Ташке́нте; -ия, -ие ga tugasa -ии: в больни́це. \"В\" - yopiq joylarda, \"на\" - ochiq joy, tadbir va transportda: на ры́нке, на авто́бусе."
  ],
  "examples": [
   {
    "src": "Я чита́ю кни́гу.",
    "uz": "Men kitob o'qiyapman. (tushum)"
   },
   {
    "src": "Мы пьём чай и во́ду.",
    "uz": "Biz choy va suv ichamiz. (tushum)"
   },
   {
    "src": "Я в шко́ле.",
    "uz": "Men maktabdaman. (o'rin-payt)"
   },
   {
    "src": "Они́ на ры́нке.",
    "uz": "Ular bozorda. (o'rin-payt)"
   },
   {
    "src": "Мы живём в Ташке́нте.",
    "uz": "Biz Toshkentda yashaymiz."
   }
  ],
  "builders": [
   {
    "uz": "Men maktabdaman.",
    "answer": [
     "Я",
     "в",
     "шко́ле"
    ],
    "extra": [
     "шко́лу",
     "шко́ла"
    ]
   },
   {
    "uz": "Men kitob o'qiyapman.",
    "answer": [
     "Я",
     "чита́ю",
     "кни́гу"
    ],
    "extra": [
     "кни́га",
     "кни́ге"
    ]
   },
   {
    "uz": "Biz bozordamiz.",
    "answer": [
     "Мы",
     "на",
     "ры́нке"
    ],
    "extra": [
     "в",
     "ры́нок"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-cases-2",
  "title": "Kelishiklar II: qaratqich, jo'nalish, vosita",
  "level": "A2",
  "body": [
   "Qaratqich kelishigi (роди́тельный) - \"kimning? nimaning?\" va \"yo'q\" (нет) bilan: нет вре́мени, стака́н воды́, из Ташке́нта, у меня́ (menda). Ayol jinsida -а - -ы: ма́ма - ма́мы, во́да - воды́; erkak jinsida -а: бра́та, Ташке́нта; -ь, -й da -я.",
   "Jo'nalish kelishigi (да́тельный) - \"kimga? nimaga?\": Я звоню́ ма́ме (Men onamga qo'ng'iroq qilyapman). Ayol jinsida -е, erkak jinsida -у: ма́ма - ма́ме, брат - бра́ту. Foydali qurilma: Мне ну́жно (Menga kerak), Мне хо́лодно (Menga sovuq), Мне жа́рко.",
   "Vosita kelishigi (твори́тельный) - \"kim bilan? nima bilan?\" va kasb nomi: чай с лимо́ном, с ма́мой, Я рабо́таю врачо́м. Erkak va o'rta jinsda -ом/-ем, ayol jinsida -ой/-ей: брат - с бра́том, ма́ма - с ма́мой, окно́ - перед окно́м. \"С\" (\"bilan\") predlogini unutmang."
  ],
  "examples": [
   {
    "src": "У меня́ нет бра́та.",
    "uz": "Mening akam yo'q. (qaratqich)"
   },
   {
    "src": "Да́йте, пожа́луйста, стака́н воды́.",
    "uz": "Bir stakan suv bering, iltimos. (qaratqich)"
   },
   {
    "src": "Я звоню́ ма́ме.",
    "uz": "Men onamga qo'ng'iroq qilyapman. (jo'nalish)"
   },
   {
    "src": "Мне ну́жно к врачу́.",
    "uz": "Menga shifokorga borish kerak. (jo'nalish)"
   },
   {
    "src": "Я пью чай с лимо́ном.",
    "uz": "Men choyni limon bilan ichaman. (vosita)"
   }
  ],
  "builders": [
   {
    "uz": "Menda aka bor.",
    "answer": [
     "У",
     "меня́",
     "есть",
     "брат"
    ],
    "extra": [
     "мне",
     "бра́та"
    ]
   },
   {
    "uz": "Limonli choy (choy limon bilan).",
    "answer": [
     "Чай",
     "с",
     "лимо́ном"
    ],
    "extra": [
     "лимо́н",
     "лимо́ну"
    ]
   },
   {
    "uz": "Men onamga qo'ng'iroq qilyapman.",
    "answer": [
     "Я",
     "звоню́",
     "ма́ме"
    ],
    "extra": [
     "ма́му",
     "ма́мы"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-motion",
  "title": "Harakat fe'llari: идти́ va е́хать",
  "level": "A2",
  "body": [
   "\"Bormoq\" ning rus tilida kamida ikki asosiy fe'li bor: идти́ - piyoda bormoq, е́хать - transportda bormoq. Идти́: я иду́, ты идёшь, он идёт, мы идём, вы идёте, они́ иду́т. Е́хать: я е́ду, ты е́дешь, он е́дет, мы е́дем, вы е́дете, они́ е́дут.",
   "Yo'nalishni \"куда́?\" savoli so'raydi va в / на + tushum kelishigi bilan javob beriladi: Я иду́ в шко́лу, Мы е́дем на ры́нок, Он идёт домо́й (uyga). \"Домо́й\" - uyga, \"до́ма\" - uyda. Transport nomi ko'pincha \"на\" bilan: на авто́бусе, на метро́, на такси́.",
   "Muntazam, odatiy harakat uchun ходи́ть va е́здить ishlatiladi: Я хожу́ на ры́нок ка́ждую суббо́ту (Men har shanba bozorga boraman). Ular \"qayerga, bir yo'nalishda ketyapman\" emas, \"tez-tez qatnayman\" degan ma'noda."
  ],
  "examples": [
   {
    "src": "Я иду́ в апте́ку.",
    "uz": "Men dorixonaga ketyapman."
   },
   {
    "src": "Мы е́дем на авто́бусе.",
    "uz": "Biz avtobusda ketyapmiz."
   },
   {
    "src": "Куда́ вы идёте?",
    "uz": "Siz qayerga ketyapsiz?"
   },
   {
    "src": "Он идёт домо́й.",
    "uz": "U uyga ketyapti."
   },
   {
    "src": "Я хожу́ на ры́нок ка́ждую суббо́ту.",
    "uz": "Men har shanba bozorga boraman."
   }
  ],
  "builders": [
   {
    "uz": "Men bozorga ketyapman (piyoda).",
    "answer": [
     "Я",
     "иду́",
     "на",
     "ры́нок"
    ],
    "extra": [
     "е́ду",
     "в"
    ]
   },
   {
    "uz": "Biz avtobusda ketyapmiz.",
    "answer": [
     "Мы",
     "е́дем",
     "на",
     "авто́бусе"
    ],
    "extra": [
     "идём",
     "в"
    ]
   },
   {
    "uz": "U uyga ketyapti.",
    "answer": [
     "Он",
     "идёт",
     "домо́й"
    ],
    "extra": [
     "е́дет",
     "до́ма"
    ]
   }
  ]
 },
 {
  "id": "ru-gr-adjectives",
  "title": "Sifatning ot bilan moslashuvi",
  "level": "B1",
  "body": [
   "Rus tilida sifat otning jinsi, soni va kelishigiga moslashadi. Bosh kelishikda: erkak jinsi -ый/-ой/-ий (но́вый дом), ayol jinsi -ая/-яя (но́вая кварти́ра), o'rta jins -ое/-ее (но́вое окно́), ko'plik -ые/-ие (но́вые кни́ги).",
   "Urg'u oxirgi bo'g'inga tushsa, erkak jinsi -ой bo'ladi: большо́й, молодо́й. \"-г, -к, -х, -ж, -ш, -ч, -щ\" dan keyin -ий yoziladi: хоро́ший, ру́сский. Jins va sonni to'g'ri tanlash uchun avval otning jinsini bilib oling.",
   "Sifatni bosh kelishikda yodlab, undan keyin boshqa kelishiklarga o'ting. Dastlab \"sifat + ot\" ni birgalikda yodlang: но́вый дом, вку́сный плов, больша́я семья́, хоро́шее настрое́ние, краси́вые цветы́."
  ],
  "examples": [
   {
    "src": "Э́то но́вый дом.",
    "uz": "Bu yangi uy."
   },
   {
    "src": "У нас больша́я семья́.",
    "uz": "Bizning oilamiz katta."
   },
   {
    "src": "Э́то вку́сное я́блоко.",
    "uz": "Bu mazali olma."
   },
   {
    "src": "Мои́ друзья́ — до́брые лю́ди.",
    "uz": "Mening do'stlarim mehribon odamlar."
   },
   {
    "src": "Я люблю́ горя́чий чай.",
    "uz": "Men issiq choyni yaxshi ko'raman."
   }
  ],
  "builders": [
   {
    "uz": "Yangi kvartira.",
    "answer": [
     "Но́вая",
     "кварти́ра"
    ],
    "extra": [
     "но́вый",
     "но́вое"
    ]
   },
   {
    "uz": "Katta uy.",
    "answer": [
     "Большо́й",
     "дом"
    ],
    "extra": [
     "Больша́я",
     "Больши́е"
    ]
   },
   {
    "uz": "Mazali palov.",
    "answer": [
     "Вку́сный",
     "плов"
    ],
    "extra": [
     "Вку́сная",
     "Вку́сное"
    ]
   }
  ]
 }
];

export const ruDialogues: Dialogue[] = [
 {
  "id": "ru-d-clinic",
  "title": "Poliklinikada",
  "emoji": "🏥",
  "lines": [
   {
    "speaker": "Регистра́тор",
    "text": "Здра́вствуйте! Чем могу́ помо́чь?",
    "uz": "Assalomu alaykum! Qanday yordam bera olaman?",
    "phon": "ZDRAST-vuy-te! chem ma-GU pa-MOCH?"
   },
   {
    "speaker": "Пацие́нтка",
    "text": "Здра́вствуйте. Мне ну́жно к врачу́, у меня́ боли́т го́рло.",
    "uz": "Assalomu alaykum. Menga shifokorga kerak, tomog'im og'riyapti.",
    "phon": "ZDRAST-vuy-te. mne NUJ-na k vra-CHU, u mi-NYA ba-LIT GOR-la."
   },
   {
    "speaker": "Регистра́тор",
    "text": "Да́йте, пожа́луйста, ваш па́спорт.",
    "uz": "Pasportingizni bering, iltimos.",
    "phon": "DAY-te, pa-JA-lu-sta, vash PAS-part."
   },
   {
    "speaker": "Пацие́нтка",
    "text": "Вот па́спорт. Ско́лько на́до ждать?",
    "uz": "Mana pasport. Qancha kutish kerak?",
    "phon": "vot PAS-part. SKOL-ka NA-da jdat'?"
   },
   {
    "speaker": "Регистра́тор",
    "text": "Мину́т два́дцать. Кабине́т пя́тый, второ́й эта́ж.",
    "uz": "Yigirma daqiqacha. Beshinchi xona, ikkinchi qavat.",
    "phon": "mi-NUT DVAT-tsat'. ka-bi-NET PYA-tyy, fta-ROY e-TASH."
   },
   {
    "speaker": "Врач",
    "text": "Входи́те. Что вас беспоко́ит?",
    "uz": "Kiring. Sizni nima bezovta qilyapti?",
    "phon": "fxa-DI-te. shto vas bis-pa-KO-it?"
   },
   {
    "speaker": "Пацие́нтка",
    "text": "Я ка́шляю три дня, и у меня́ температу́ра.",
    "uz": "Uch kundan beri yo'talyapman, isitmam ham bor.",
    "phon": "ya KASH-lya-yu tri dnya, i u mi-NYA tim-pi-ra-TU-ra."
   },
   {
    "speaker": "Врач",
    "text": "Ничего́ стра́шного. Вот реце́пт, принима́йте табле́тки три ра́за в день.",
    "uz": "Qo'rqinchli joyi yo'q. Mana retsept, tabletkalarni kuniga uch marta iching.",
    "phon": "ni-chi-VO STRASH-na-va. vot ri-TSEPT, pri-ni-MAY-te tab-LET-ki tri RA-za v den'."
   }
  ]
 },
 {
  "id": "ru-d-market",
  "title": "Bozorda va supermarketda",
  "emoji": "🛒",
  "lines": [
   {
    "speaker": "Продаве́ц",
    "text": "До́брый день! Что вы жела́ете?",
    "uz": "Xayrli kun! Nima xohlaysiz?",
    "phon": "DO-bryy den'! shto vy zhi-LA-i-te?"
   },
   {
    "speaker": "Покупа́тельница",
    "text": "Здра́вствуйте. Ско́лько сто́ят помидо́ры?",
    "uz": "Assalomu alaykum. Pomidorlar qancha turadi?",
    "phon": "ZDRAST-vuy-te. SKOL-ka STO-yat pa-mi-DO-ry?"
   },
   {
    "speaker": "Продаве́ц",
    "text": "Пятна́дцать ты́сяч сум за килогра́мм.",
    "uz": "Bir kilogrammi o'n besh ming so'm.",
    "phon": "pit-NAT-tsat' TY-syach sum za ki-la-GRAMM."
   },
   {
    "speaker": "Покупа́тельница",
    "text": "Да́йте, пожа́луйста, два кило́ и пучо́к зе́лени.",
    "uz": "Menga ikki kilo va bir bog' ko'kat bering, iltimos.",
    "phon": "DAY-te, pa-JA-lu-sta, dva ki-LO i pu-CHOK ZE-li-ni."
   },
   {
    "speaker": "Продаве́ц",
    "text": "Пожа́луйста. Что ещё?",
    "uz": "Marhamat. Yana nima?",
    "phon": "pa-JA-lu-sta. shto ye-SHCHYO?"
   },
   {
    "speaker": "Покупа́тельница",
    "text": "Ещё полкило́ сы́ра и бу́лку хле́ба.",
    "uz": "Yana yarim kilo pishloq va bitta non.",
    "phon": "ye-SHCHYO pal-ki-LO SY-ra i BUL-ku XLE-ba."
   },
   {
    "speaker": "Продаве́ц",
    "text": "С вас со́рок две ты́сячи сум. Вот ваш чек.",
    "uz": "Sizdan qirq ikki ming so'm. Mana chekingiz.",
    "phon": "s vas SO-rak dve TY-sya-chi sum. vot vash chek."
   },
   {
    "speaker": "Покупа́тельница",
    "text": "Вот, пожа́луйста. Спаси́бо, до свида́ния!",
    "uz": "Mana, marhamat. Rahmat, xayr!",
    "phon": "vot, pa-JA-lu-sta. spa-SI-ba, da svi-DA-ni-ya!"
   }
  ]
 },
 {
  "id": "ru-d-transport",
  "title": "Transportda",
  "emoji": "🚌",
  "lines": [
   {
    "speaker": "Пассажи́р",
    "text": "Извини́те, э́тот авто́бус идёт в центр?",
    "uz": "Kechirasiz, bu avtobus markazga boradimi?",
    "phon": "iz-vi-NI-te, E-tat af-TO-bus i-DYOT f TSENTR?"
   },
   {
    "speaker": "Води́тель",
    "text": "Нет, в центр идёт пятна́дцатый.",
    "uz": "Yo'q, markazga o'n beshinchi avtobus boradi.",
    "phon": "net, f tsentr i-DYOT pit-NAT-tsa-tyy."
   },
   {
    "speaker": "Пассажи́р",
    "text": "А где остано́вка пятна́дцатого?",
    "uz": "O'n beshinchining bekati qayerda?",
    "phon": "a gde as-ta-NOV-ka pit-NAT-tsa-ta-va?"
   },
   {
    "speaker": "Води́тель",
    "text": "Напро́тив, ря́дом с апте́кой.",
    "uz": "Qarshisida, dorixona yonida.",
    "phon": "nap-RO-tif, RYA-dam s ap-TE-koy."
   },
   {
    "speaker": "Пассажи́р",
    "text": "Спаси́бо. Ско́лько сто́ит прое́зд?",
    "uz": "Rahmat. Yo'l haqi qancha?",
    "phon": "spa-SI-ba. SKOL-ka STO-it pra-YEST?"
   },
   {
    "speaker": "Конду́ктор",
    "text": "Две ты́сячи сум. Мо́жно ка́ртой и́ли нали́чными.",
    "uz": "Ikki ming so'm. Karta bilan yoki naqd mumkin.",
    "phon": "dve TY-sya-chi sum. MOJ-na KAR-toy I-li na-LICH-ny-mi."
   },
   {
    "speaker": "Пассажи́р",
    "text": "Мне до пло́щади. Ско́лько остано́вок?",
    "uz": "Menga maydongacha. Necha bekat?",
    "phon": "mne da PLO-shchi-di. SKOL-ka as-ta-NO-vak?"
   },
   {
    "speaker": "Конду́ктор",
    "text": "Четы́ре остано́вки. Я вам ска́жу.",
    "uz": "To'rt bekat. Men sizga aytaman.",
    "phon": "chi-TY-ri as-ta-NOV-ki. ya vam SKA-zhu."
   }
  ]
 },
 {
  "id": "ru-d-guests",
  "title": "Mehmondorchilik",
  "emoji": "🍵",
  "lines": [
   {
    "speaker": "Хозя́йка",
    "text": "Здра́вствуйте! Проходи́те, пожа́луйста, мы вас ждём.",
    "uz": "Assalomu alaykum! Kiring, iltimos, biz sizni kutyapmiz.",
    "phon": "ZDRAST-vuy-te! pra-xa-DI-te, pa-JA-lu-sta, my vas zhdyom."
   },
   {
    "speaker": "Гость",
    "text": "Здра́вствуйте! Э́то вам: торт и цветы́.",
    "uz": "Assalomu alaykum! Bu sizga: tort va gullar.",
    "phon": "ZDRAST-vuy-te! E-ta vam: tort i tsvi-TY."
   },
   {
    "speaker": "Хозя́йка",
    "text": "Большо́е спаси́бо! Раздева́йтесь и сади́тесь за стол.",
    "uz": "Katta rahmat! Yechining va dasturxonga o'tiring.",
    "phon": "bal-SHO-ye spa-SI-ba! raz-di-VAY-tis' i sa-DI-tis' za stol."
   },
   {
    "speaker": "Гость",
    "text": "Как у вас краси́во и ую́тно!",
    "uz": "Sizda qanday chiroyli va shinam!",
    "phon": "kak u vas kra-SI-va i u-YUT-na!"
   },
   {
    "speaker": "Хозя́йка",
    "text": "Угоща́йтесь, пожа́луйста. Э́то плов, а э́то сала́т.",
    "uz": "Marhamat, tortinmang. Bu palov, bu esa salat.",
    "phon": "u-ga-SHCHAY-tis', pa-JA-lu-sta. E-ta plof, a E-ta sa-LAT."
   },
   {
    "speaker": "Гость",
    "text": "Како́й вку́сный плов! Да́йте реце́пт, пожа́луйста.",
    "uz": "Qanday mazali palov! Retseptini bering, iltimos.",
    "phon": "ka-KOY FKUS-nyy plof! DAY-te ri-TSEPT, pa-JA-lu-sta."
   },
   {
    "speaker": "Хозя́йка",
    "text": "Коне́чно! Вам ча́ю и́ли ко́фе?",
    "uz": "Albatta! Sizga choy yoki qahva?",
    "phon": "ka-NESH-na! vam CHA-yu I-li KO-fe?"
   },
   {
    "speaker": "Гость",
    "text": "Ча́ю, пожа́луйста. Спаси́бо за гостеприи́мство.",
    "uz": "Choy, iltimos. Mehmondo'stligingiz uchun rahmat.",
    "phon": "CHA-yu, pa-JA-lu-sta. spa-SI-ba za gas-ti-pri-IM-stva."
   }
  ]
 },
 {
  "id": "ru-d-phone",
  "title": "Telefon suhbati",
  "emoji": "📞",
  "lines": [
   {
    "speaker": "Дилно́за",
    "text": "Алло́, здра́вствуйте! Э́то поликли́ника?",
    "uz": "Allo, assalomu alaykum! Bu poliklinikami?",
    "phon": "al-LO, ZDRAST-vuy-te! E-ta pa-li-KLI-ni-ka?"
   },
   {
    "speaker": "Регистра́тор",
    "text": "Да, слу́шаю вас.",
    "uz": "Ha, eshitaman sizni.",
    "phon": "da, SLU-sha-yu vas."
   },
   {
    "speaker": "Дилно́за",
    "text": "Я хочу́ записа́ться к терапе́вту на за́втра.",
    "uz": "Men ertaga terapevtga yozilmoqchiman.",
    "phon": "ya xa-CHU za-pi-SAT-sya k ti-ra-PEF-tu na ZAF-tra."
   },
   {
    "speaker": "Регистра́тор",
    "text": "На за́втра есть вре́мя в де́сять и в двена́дцать.",
    "uz": "Ertaga soat o'nda va o'n ikkida vaqt bor.",
    "phon": "na ZAF-tra yest VRE-mya v DE-sit' i v dvi-NAT-tsat'."
   },
   {
    "speaker": "Дилно́за",
    "text": "Запиши́те меня́ на де́сять, пожа́луйста.",
    "uz": "Meni o'nga yozib qo'ying, iltimos.",
    "phon": "za-pi-SHI-te mi-NYA na DE-sit', pa-JA-lu-sta."
   },
   {
    "speaker": "Регистра́тор",
    "text": "Как ва́ша фами́лия?",
    "uz": "Familiyangiz nima?",
    "phon": "kak VA-sha fa-MI-li-ya?"
   },
   {
    "speaker": "Дилно́за",
    "text": "Каримо́ва. Мой но́мер телефо́на у вас в ка́рточке.",
    "uz": "Karimova. Telefon raqamim sizda kartochkada bor.",
    "phon": "ka-ri-MO-va. moy NO-mir ti-li-FO-na u vas f KAR-tach-ke."
   },
   {
    "speaker": "Регистра́тор",
    "text": "Хорошо́. Ждём вас за́втра в де́сять. До свида́ния!",
    "uz": "Yaxshi. Ertaga soat o'nda kutamiz. Xayr!",
    "phon": "xa-ra-SHO. zhdyom vas ZAF-tra v DE-sit'. da svi-DA-ni-ya!"
   }
  ]
 },
 {
  "id": "ru-d-intro",
  "title": "Salomlashish va tanishuv",
  "emoji": "👋",
  "lines": [
   {
    "speaker": "Мари́я",
    "text": "Здра́вствуйте! Меня́ зову́т Мари́я. А вас?",
    "uz": "Assalomu alaykum! Mening ismim Mariya. Sizniki-chi?",
    "phon": "ZDRAST-vuy-te! mi-NYA za-VUT ma-RI-ya. a vas?"
   },
   {
    "speaker": "Дилно́за",
    "text": "Здра́вствуйте! Меня́ зову́т Дилно́за. О́чень прия́тно.",
    "uz": "Assalomu alaykum! Mening ismim Dilnoza. Juda xursandman.",
    "phon": "ZDRAST-vuy-te! mi-NYA za-VUT dil-NO-za. O-chin' pri-YAT-na."
   },
   {
    "speaker": "Мари́я",
    "text": "И мне прия́тно. Отку́да вы?",
    "uz": "Men ham xursandman. Siz qayerdansiz?",
    "phon": "i mne pri-YAT-na. at-KU-da vy?"
   },
   {
    "speaker": "Дилно́за",
    "text": "Я из Ташке́нта. Я живу́ здесь с про́шлого го́да.",
    "uz": "Men Toshkentdanman. Bu yerda o'tgan yildan beri yashayman.",
    "phon": "ya iz tash-KEN-ta. ya zhi-VU zdes' s PROSH-la-va GO-da."
   },
   {
    "speaker": "Мари́я",
    "text": "А кем вы рабо́таете?",
    "uz": "Kim bo'lib ishlaysiz?",
    "phon": "a kem vy ra-BO-ta-i-te?"
   },
   {
    "speaker": "Дилно́за",
    "text": "Я учи́тельница. Я учу́ дете́й. А вы?",
    "uz": "Men o'qituvchiman. Bolalarga dars beraman. Siz-chi?",
    "phon": "ya u-CHI-til'-ni-tsa. ya u-CHU di-TEY. a vy?"
   },
   {
    "speaker": "Мари́я",
    "text": "Я врач. Вот мой телефо́н. Звони́те, е́сли ну́жна по́мощь.",
    "uz": "Men shifokorman. Mana telefonim. Yordam kerak bo'lsa, qo'ng'iroq qiling.",
    "phon": "ya vrach. vot moy ti-li-FON. zva-NI-te, YES-li NUJ-na PO-mashch."
   },
   {
    "speaker": "Дилно́за",
    "text": "Большо́е спаси́бо! Всего́ до́брого!",
    "uz": "Katta rahmat! Omad tilayman!",
    "phon": "bal-SHO-ye spa-SI-ba! fsi-VO DO-bra-va!"
   }
  ]
 }
];
