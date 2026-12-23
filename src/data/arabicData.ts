import type { ArabicLetter, Harakat, TajweedRule } from '../types';

export const letters: ArabicLetter[] = [
  {
    "char": "ا",
    "name": "Alif",
    "isolated": "ا",
    "initial": "ا",
    "medial": "ـا",
    "final": "ـا",
    "joinsNext": false,
    "sound": "a / (cho'zish)",
    "makhrajGroup": "Jawf",
    "makhraj": "Og'iz va tomoq bo'shlig'idan (havo yo'li) chiqadi, aniq nuqtasi yo'q; cho'ziq \"o\"/\"a\" kabi. Alif o'zi harakat olmaydi, u faqat cho'zuvchi harf."
  },
  {
    "char": "ب",
    "name": "Ba",
    "isolated": "ب",
    "initial": "بـ",
    "medial": "ـبـ",
    "final": "ـب",
    "joinsNext": true,
    "sound": "b",
    "makhrajGroup": "Lab",
    "makhraj": "Ikki lab to'liq jipslashib ochiladi, o'zbekcha \"b\" kabi."
  },
  {
    "char": "ت",
    "name": "Ta",
    "isolated": "ت",
    "initial": "تـ",
    "medial": "ـتـ",
    "final": "ـت",
    "joinsNext": true,
    "sound": "t",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi yuqori old tishlar ildiziga tegadi; o'zbekcha \"t\"dan yengilroq va tishga yaqinroq."
  },
  {
    "char": "ث",
    "name": "Sa",
    "isolated": "ث",
    "initial": "ثـ",
    "medial": "ـثـ",
    "final": "ـث",
    "joinsNext": true,
    "sound": "s (tilni tishlar orasiga qo'yib)",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi yuqori va pastki old tishlar orasiga sal chiqadi va havo sirg'alib o'tadi; inglizcha \"th\" (think) kabi. O'zbek tilida bunday tovush yo'q."
  },
  {
    "char": "ج",
    "name": "Jim",
    "isolated": "ج",
    "initial": "جـ",
    "medial": "ـجـ",
    "final": "ـج",
    "joinsNext": true,
    "sound": "j",
    "makhrajGroup": "Til",
    "makhraj": "Til o'rtasi tanglayga tegib ochiladi, o'zbekcha \"j\" (jon) kabi."
  },
  {
    "char": "ح",
    "name": "Ha",
    "isolated": "ح",
    "initial": "حـ",
    "medial": "ـحـ",
    "final": "ـح",
    "joinsNext": true,
    "sound": "h (tomoqdan, kuchli)",
    "makhrajGroup": "Halq",
    "makhraj": "Tomoqning o'rtasidan, nafas bilan yupqa va kuchli \"h\" chiqadi, go'yo qo'lni sovuq qilish uchun puflayotgandek. O'zbekcha \"h\"dan ancha qattiq va chuqur."
  },
  {
    "char": "خ",
    "name": "Xo",
    "isolated": "خ",
    "initial": "خـ",
    "medial": "ـخـ",
    "final": "ـخ",
    "joinsNext": true,
    "sound": "x",
    "makhrajGroup": "Halq",
    "makhraj": "Tomoqning eng yuqori qismidan chiqadi; o'zbekcha \"x\" (xat) ga juda yaqin, lekin sal qalinroq."
  },
  {
    "char": "د",
    "name": "Dal",
    "isolated": "د",
    "initial": "د",
    "medial": "ـد",
    "final": "ـد",
    "joinsNext": false,
    "sound": "d",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha \"d\" kabi."
  },
  {
    "char": "ذ",
    "name": "Zal",
    "isolated": "ذ",
    "initial": "ذ",
    "medial": "ـذ",
    "final": "ـذ",
    "joinsNext": false,
    "sound": "z (tilni tishlar orasiga qo'yib)",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi old tishlar orasiga chiqib, titroq bilan \"z\" aytiladi; inglizcha \"the\"dagi \"th\" kabi. O'zbekcha \"z\"dan farqi: til tishlar orasida."
  },
  {
    "char": "ر",
    "name": "Ro",
    "isolated": "ر",
    "initial": "ر",
    "medial": "ـر",
    "final": "ـر",
    "joinsNext": false,
    "sound": "r",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi tanglayga tegib sal titraydi, o'zbekcha \"r\" kabi."
  },
  {
    "char": "ز",
    "name": "Zay",
    "isolated": "ز",
    "initial": "ز",
    "medial": "ـز",
    "final": "ـز",
    "joinsNext": false,
    "sound": "z",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi pastki old tishlarga yaqin, havo sirg'alib chiqadi, o'zbekcha \"z\" kabi."
  },
  {
    "char": "س",
    "name": "Sin",
    "isolated": "س",
    "initial": "سـ",
    "medial": "ـسـ",
    "final": "ـس",
    "joinsNext": true,
    "sound": "s",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi pastki old tishlarga yaqin, o'zbekcha \"s\" kabi."
  },
  {
    "char": "ش",
    "name": "Shin",
    "isolated": "ش",
    "initial": "شـ",
    "medial": "ـشـ",
    "final": "ـش",
    "joinsNext": true,
    "sound": "sh",
    "makhrajGroup": "Til",
    "makhraj": "Til o'rtasi tanglayga yaqinlashadi, o'zbekcha \"sh\" kabi."
  },
  {
    "char": "ص",
    "name": "Sod",
    "isolated": "ص",
    "initial": "صـ",
    "medial": "ـصـ",
    "final": "ـص",
    "joinsNext": true,
    "sound": "s (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": "Xuddi \"s\", lekin til orqasi ko'tarilib, og'iz to'lib qalin (emphatic) aytiladi. Tovush \"so\" ga yaqin bo'lib chiqadi."
  },
  {
    "char": "ض",
    "name": "Dod",
    "isolated": "ض",
    "initial": "ضـ",
    "medial": "ـضـ",
    "final": "ـض",
    "joinsNext": true,
    "sound": "d (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": "Til yon tomoni yuqori jag' oxirgi tishlariga tegib, qalin \"d\" chiqadi. Arab tilining eng o'ziga xos harfi; \"do\" ga yaqin."
  },
  {
    "char": "ط",
    "name": "To",
    "isolated": "ط",
    "initial": "طـ",
    "medial": "ـطـ",
    "final": "ـط",
    "joinsNext": true,
    "sound": "t (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": "Xuddi \"t\", lekin til orqasi ko'tarilib, qalin (emphatic) aytiladi, \"to\" kabi. O'zbekcha \"t\"dan qalinroq."
  },
  {
    "char": "ظ",
    "name": "Zo",
    "isolated": "ظ",
    "initial": "ظـ",
    "medial": "ـظـ",
    "final": "ـظ",
    "joinsNext": true,
    "sound": "z (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi old tishlar orasida, til orqasi ko'tarilgan holda qalin \"z\" (\"zo\") aytiladi. Zal (ذ)ning qalin varianti."
  },
  {
    "char": "ع",
    "name": "Ayn",
    "isolated": "ع",
    "initial": "عـ",
    "medial": "ـعـ",
    "final": "ـع",
    "joinsNext": true,
    "sound": "' (tomoqdan, bo'g'iq)",
    "makhrajGroup": "Halq",
    "makhraj": "Tomoqning o'rtasi siqilib, bo'g'iq ovoz bilan chiqadi, o'zbekcha \"a\"ni tomoqni siqib aytgandek. O'zbek tilida o'xshashi yo'q; \"ma'no\"dagi ayirish belgisiga ozgina yaqin."
  },
  {
    "char": "غ",
    "name": "Gayn",
    "isolated": "غ",
    "initial": "غـ",
    "medial": "ـغـ",
    "final": "ـغ",
    "joinsNext": true,
    "sound": "g' (tomoqdan)",
    "makhrajGroup": "Halq",
    "makhraj": "Tomoqning yuqori qismidan chiqadi; o'zbekcha \"g'\" (g'isht) ga yaqin, lekin sal ko'proq g'arg'ara bilan."
  },
  {
    "char": "ف",
    "name": "Fa",
    "isolated": "ف",
    "initial": "فـ",
    "medial": "ـفـ",
    "final": "ـف",
    "joinsNext": true,
    "sound": "f",
    "makhrajGroup": "Lab",
    "makhraj": "Yuqori old tishlar pastki labning ichki qismiga tegadi, o'zbekcha \"f\" kabi."
  },
  {
    "char": "ق",
    "name": "Qof",
    "isolated": "ق",
    "initial": "قـ",
    "medial": "ـقـ",
    "final": "ـق",
    "joinsNext": true,
    "sound": "q (chuqur)",
    "makhrajGroup": "Til",
    "makhraj": "Til orqasi tomoqqa yaqin tanglayga tegib chiqadi; o'zbekcha \"q\" (qo'y) ga yaqin, lekin chuqurroq va qalinroq."
  },
  {
    "char": "ك",
    "name": "Kof",
    "isolated": "ك",
    "initial": "كـ",
    "medial": "ـكـ",
    "final": "ـك",
    "joinsNext": true,
    "sound": "k",
    "makhrajGroup": "Til",
    "makhraj": "Til orqasi qofdan sal oldinroq tanglayga tegadi, o'zbekcha \"k\" kabi."
  },
  {
    "char": "ل",
    "name": "Lom",
    "isolated": "ل",
    "initial": "لـ",
    "medial": "ـلـ",
    "final": "ـل",
    "joinsNext": true,
    "sound": "l",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha \"l\" kabi."
  },
  {
    "char": "م",
    "name": "Mim",
    "isolated": "م",
    "initial": "مـ",
    "medial": "ـمـ",
    "final": "ـم",
    "joinsNext": true,
    "sound": "m",
    "makhrajGroup": "Lab",
    "makhraj": "Ikki lab jipslashadi, havo burundan ham o'tadi, o'zbekcha \"m\" kabi."
  },
  {
    "char": "ن",
    "name": "Nun",
    "isolated": "ن",
    "initial": "نـ",
    "medial": "ـنـ",
    "final": "ـن",
    "joinsNext": true,
    "sound": "n",
    "makhrajGroup": "Til",
    "makhraj": "Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha \"n\" kabi. G'unna (burun tovushi) xaysumdan, ya'ni burun bo'shlig'idan chiqadi."
  },
  {
    "char": "ه",
    "name": "Ho",
    "isolated": "ه",
    "initial": "هـ",
    "medial": "ـهـ",
    "final": "ـه",
    "joinsNext": true,
    "sound": "h",
    "makhrajGroup": "Halq",
    "makhraj": "Tomoqning eng pastki qismidan yengil nafas bilan chiqadi, o'zbekcha \"h\" (hovli) kabi."
  },
  {
    "char": "و",
    "name": "Vov",
    "isolated": "و",
    "initial": "و",
    "medial": "ـو",
    "final": "ـو",
    "joinsNext": false,
    "sound": "v / u (cho'zish)",
    "makhrajGroup": "Lab",
    "makhraj": "Lablar yumaloqlanib \"v\" yoki \"w\" kabi aytiladi. Damma + sukunli vov esa \"u\" deb cho'ziladi (jawf)."
  },
  {
    "char": "ي",
    "name": "Ya",
    "isolated": "ي",
    "initial": "يـ",
    "medial": "ـيـ",
    "final": "ـي",
    "joinsNext": true,
    "sound": "y / i (cho'zish)",
    "makhrajGroup": "Til",
    "makhraj": "Til o'rtasi tanglayga ko'tariladi, o'zbekcha \"y\" (yo'l) kabi. Kasra + sukunli ya esa \"i\" deb cho'ziladi (jawf)."
  }
];

export const harakat: Harakat[] = [
  {
    "id": "fatha",
    "name": "Fatha",
    "mark": "َ",
    "sound": "\"a\" (yuqoridagi chiziq)",
    "explain": "Harfning ustiga qo'yiladigan kichik qiya chiziq. Harfni \"a\" yoki \"o\" kabi ochiq ovoz bilan o'qiysiz: بَ = ba."
  },
  {
    "id": "kasra",
    "name": "Kasra",
    "mark": "ِ",
    "sound": "\"i\" (pastdagi chiziq)",
    "explain": "Harfning tagiga qo'yiladigan kichik qiya chiziq. Harfni \"i\" bilan o'qiysiz: بِ = bi."
  },
  {
    "id": "damma",
    "name": "Damma",
    "mark": "ُ",
    "sound": "\"u\" (ustidagi kichik vov)",
    "explain": "Harfning ustiga qo'yiladigan kichik vovga o'xshash belgi. Harfni \"u\" bilan o'qiysiz: بُ = bu."
  },
  {
    "id": "sukun",
    "name": "Sukun",
    "mark": "ْ",
    "sound": "unlisiz (to'xtash)",
    "explain": "Harf ustidagi kichik doira. U harfda unli yo'q, harf oldingi harfga ulanib, qisqa va to'xtab aytiladi: أَبْ = ab."
  },
  {
    "id": "shadda",
    "name": "Shadda",
    "mark": "ّ",
    "sound": "harfni ikki marta o'qish",
    "explain": "Harf ustidagi kichik \"w\" shaklidagi belgi. Harf ikki marta o'qiladi: birinchisi oldingi harfga ulanib sukunli, ikkinchisi harakatli: رَبَّ = rab-ba."
  },
  {
    "id": "tanwin-fath",
    "name": "Tanvin fatha",
    "mark": "ً",
    "sound": "\"-an\"",
    "explain": "Ikkita fatha so'z oxirida bo'ladi va \"an\" tovushini beradi: كِتَابًا = kitaaban. Odatda alif bilan yoziladi."
  },
  {
    "id": "tanwin-kasr",
    "name": "Tanvin kasra",
    "mark": "ٍ",
    "sound": "\"-in\"",
    "explain": "Ikkita kasra so'z oxirida bo'ladi va \"in\" tovushini beradi: كِتَابٍ = kitaabin."
  },
  {
    "id": "tanwin-damm",
    "name": "Tanvin damma",
    "mark": "ٌ",
    "sound": "\"-un\"",
    "explain": "Ikkita damma so'z oxirida bo'ladi va \"un\" tovushini beradi: كِتَابٌ = kitaabun."
  },
  {
    "id": "madd",
    "name": "Madd",
    "mark": "ٓ",
    "sound": "cho'zish",
    "explain": "Harf ustidagi to'lqinsimon belgi: shu harf cho'ziladi. Madd harflari uchta: alif (ا) fatha dan keyin \"aa\", vov (و) damma dan keyin sukunli bo'lsa \"uu\", ya (ي) kasra dan keyin sukunli bo'lsa \"ii\" deb cho'ziladi: قَالَ = qaala, يَقُولُ = yaquulu, قِيلَ = qiila. Odatda 2 harakat (ikki barmoq yumib-ochish vaqti) cho'ziladi."
  }
];

export const tajweedRules: TajweedRule[] = [
  {
    "id": "qalqala",
    "name": "Qalqala",
    "arName": "قَلْقَلَة",
    "color": "#2980b9",
    "summary": "Besh harf (ق ط ب ج د) sukunli bo'lganda yoki to'xtaganda ularning ovozi yengil \"tebranib\" chiqadi.",
    "letters": "قطب جد",
    "howTo": [
      "Qalqala \"qimirlatish, tebratish\" degani. Arab alifbosida beshta harf bor: ق ط ب ج د. Eslab qolish oson: \"qutbu jad\".",
      "Bu harflardan biri sukunli bo'lsa (masalan أَبْ), yoki so'z oxirida to'xtasangiz (masalan أَحَدٌ deb to'xtaganda \"ahad\" dagi د), tovushingiz to'liq yopilib qolmasligi kerak. Harf aytilgach og'izdan yengil, qisqa \"akslanish\" chiqadi, xuddi toshni suvga tashlagandagi kichik shapillash kabi.",
      "Muhim: bu harakat (fatha, kasra yoki damma) emas. Siz harfga unli qo'shmaysiz, faqat tovushni yengil tebratasiz. Juda ko'p cho'zib yubormang, aks holda \"ba\" yoki \"bi\" bo'lib qoladi.",
      "So'z o'rtasidagi qalqala (masalan يَقْطَعُونَ dagi ق) kichik, so'z oxirida to'xtash holatidagi qalqala esa kuchliroq va aniqroq eshitiladi."
    ],
    "examples": [
      {
        "surah": 112,
        "ayah": 1,
        "segments": [
          {
            "t": "قُلْ هُوَ ٱللَّهُ "
          },
          {
            "t": "أَحَدٌ",
            "rule": "qalqala"
          }
        ],
        "uz": "\"أَحَدٌ\" so'zida to'xtaganda (waqf) oxirgi د sukunli bo'ladi, shuning uchun \"ahad\" deb d tovushi yengil tebranib tugaydi."
      },
      {
        "surah": 112,
        "ayah": 2,
        "segments": [
          {
            "t": "ٱللَّهُ "
          },
          {
            "t": "ٱلصَّمَدُ",
            "rule": "qalqala"
          }
        ],
        "uz": "\"ٱلصَّمَدُ\" da to'xtaganda د sukunga o'tadi va qalqala bilan o'qiladi: \"as-somad\"."
      },
      {
        "surah": 113,
        "ayah": 3,
        "segments": [
          {
            "t": "وَمِن شَرِّ غَاسِقٍ إِذَا "
          },
          {
            "t": "وَقَبَ",
            "rule": "qalqala"
          }
        ],
        "uz": "\"وَقَبَ\" da to'xtaganda ب sukunli bo'ladi. Oxirgi ب qalqala harfi: to'xtash joyida yengil tebranish bilan tugaydi."
      },
      {
        "surah": 111,
        "ayah": 1,
        "segments": [
          {
            "t": "تَبَّتْ يَدَآ أَبِى لَهَبٍۢ "
          },
          {
            "t": "وَتَبَّ",
            "rule": "qalqala"
          }
        ],
        "uz": "\"وَتَبَّ\" da to'xtaganda shaddali ب sukunga o'tadi va kuchli qalqala beradi: \"va tabb\" va oxirida yengil tebranish."
      }
    ]
  },
  {
    "id": "idgham",
    "name": "Idg'om",
    "arName": "إِدْغَام",
    "color": "#27ae60",
    "summary": "Sukunli nun yoki tanvindan keyin ي ر م ل و ن harflaridan biri kelsa, nun keyingi harfga qo'shib yuboriladi.",
    "letters": "يرملون",
    "howTo": [
      "Idg'om \"qo'shib yuborish\" degani. Sukunli نْ yoki tanvin (ـً ـٍ ـٌ) dan keyin so'zning boshida (keyingi so'zda) ي ر م ل و ن harflaridan biri kelsa, nun alohida eshitilmaydi, uning o'rniga keyingi harf shaddali bo'lib o'qiladi.",
      "Idg'om ikki xil: g'unnali (burunga ovoz bilan) ي ن م و harflari bilan, g'unnasiz ل ر harflari bilan. Masalan \"مِن يَقُولُ\" yaqulu-ga qo'shiladi va burundan 2 harakat g'unna chiqadi; \"مِن رَّبِّهِمْ\" da esa nun yo'qolib, ر shaddali bo'ladi, g'unnasiz.",
      "Hafs rivoyatida ham shunday: ل va ر da g'unna yo'q, qolgan to'rt harfda g'unna bor. Eslang, nun va keyingi harf bitta so'z ichida bo'lsa (masalan دُنْيَا، صِنْوَانٌ) idg'om bo'lmaydi, u izhar bo'ladi.",
      "Mashq qilish uchun: avval nunni aniq aytib ko'ring, keyin uni \"yutib\" yuboring va keyingi harfni kuchaytirib (shadda bilan) o'qing."
    ],
    "examples": [
      {
        "surah": 107,
        "ayah": 4,
        "segments": [
          {
            "t": "فَوَيْلٌۭ لِّلْمُصَلِّينَ",
            "rule": "idgham"
          }
        ],
        "uz": "\"وَيْلٌ لِّلْمُصَلِّينَ\" da tanvin damma (ـٌ) dan keyin ل keladi: tanvin g'unnasiz idg'om bo'ladi, \"vaylul-lilmusolliyn\" deb o'qiladi."
      },
      {
        "surah": 104,
        "ayah": 1,
        "segments": [
          {
            "t": "وَيْلٌۭ لِّكُلِّ",
            "rule": "idgham"
          },
          {
            "t": " "
          },
          {
            "t": "هُمَزَةٍۢ لُّمَزَةٍ",
            "rule": "idgham"
          }
        ],
        "uz": "Bu oyatda ikki joy bor: \"وَيْلٌ لِّكُلِّ\" va \"هُمَزَةٍ لُّمَزَةٍ\". Ikkalasida ham tanvin ل ga idg'om bo'ladi (g'unnasiz)."
      },
      {
        "surah": 99,
        "ayah": 7,
        "segments": [
          {
            "t": "فَمَن يَعْمَلْ",
            "rule": "idgham"
          },
          {
            "t": " مِثْقَالَ ذَرَّةٍ خَيْرًۭا يَرَهُۥ"
          }
        ],
        "uz": "\"فَمَن يَعْمَلْ\" da sukunli ن dan keyin ي keladi: nun g'unna bilan yo'-ga qo'shiladi (ikki harakat), \"famay-ya'mal\" deb o'qiladi."
      },
      {
        "surah": 83,
        "ayah": 1,
        "segments": [
          {
            "t": "وَيْلٌۭ لِّلْمُطَفِّفِينَ",
            "rule": "idgham"
          }
        ],
        "uz": "\"وَيْلٌ لِّلْمُطَفِّفِينَ\" da tanvin ل ga g'unnasiz idg'om bo'ladi: \"vaylul-lilmutoffifiyn\"."
      }
    ]
  },
  {
    "id": "iqlab",
    "name": "Iqlob",
    "arName": "إِقْلَاب",
    "color": "#8e44ad",
    "summary": "Sukunli nun yoki tanvindan keyin ب kelsa, nun mim tovushiga aylanib, g'unna bilan o'qiladi.",
    "letters": "ب",
    "howTo": [
      "Iqlob \"almashtirish\" degani. Sukunli نْ yoki tanvindan keyin faqat bitta harf, ب kelsa, nun tovushi mimga aylanadi. Shuning uchun Mushafda bunday joyda kichik \"م\" belgisi (ۢ) yoziladi.",
      "O'qishda lablaringizni yengil yoping (mim kabi, lekin to'liq siqmasdan), ovozni 2 harakat burundan g'unna bilan chiqaring va keyin ب ni aniq ayting. Masalan \"مِنۢ بَعْدِ\" aslida \"mim-ba'di\" kabi eshitiladi.",
      "Nunni aniq \"n\" deb aytmang, uni mimga aylantiring, lekin lablar to'liq jipslashib qolmasin: yengil tegib turadi va g'unna burundan o'tadi.",
      "Bu qoida faqat bitta harf uchun, shuning uchun eng oson eslab qolinadi: nun + ب = mim + g'unna."
    ],
    "examples": [
      {
        "surah": 104,
        "ayah": 4,
        "segments": [
          {
            "t": "كَلَّا ۖ "
          },
          {
            "t": "لَيُنۢبَذَنَّ",
            "rule": "iqlab"
          },
          {
            "t": " فِى ٱلْحُطَمَةِ"
          }
        ],
        "uz": "\"لَيُنۢبَذَنَّ\" da ن dan keyin ب keladi: nun mimga aylanadi, g'unna bilan \"layumbazanna\" deb o'qiladi."
      },
      {
        "surah": 8,
        "ayah": 43,
        "segments": [
          {
            "t": "إِذْ يُرِيكَهُمُ ٱللَّهُ فِى مَنَامِكَ قَلِيلًۭا ۖ وَلَوْ أَرَىٰكَهُمْ كَثِيرًۭا لَّفَشِلْتُمْ وَلَتَنَٰزَعْتُمْ فِى ٱلْأَمْرِ وَلَٰكِنَّ ٱللَّهَ سَلَّمَ ۗ إِنَّهُۥ "
          },
          {
            "t": "عَلِيمٌۢ بِذَاتِ",
            "rule": "iqlab"
          },
          {
            "t": " ٱلصُّدُورِ"
          }
        ],
        "uz": "\"عَلِيمٌۢ بِذَاتِ\" da tanvin damma dan keyin ب: tanvin mimga aylanadi, \"alimum bizati\" deb o'qiladi."
      },
      {
        "surah": 4,
        "ayah": 134,
        "segments": [
          {
            "t": "مَّن كَانَ يُرِيدُ ثَوَابَ ٱلدُّنْيَا فَعِندَ ٱللَّهِ ثَوَابُ ٱلدُّنْيَا وَٱلْءَاخِرَةِ ۚ وَكَانَ ٱللَّهُ "
          },
          {
            "t": "سَمِيعًۢا بَصِيرًۭا",
            "rule": "iqlab"
          }
        ],
        "uz": "\"سَمِيعًۢا بَصِيرًۭا\" da tanvin fatha dan keyin ب keladi: tanvin mim tovushiga aylanib g'unna bilan o'qiladi: \"samiy'am basiyro\"."
      },
      {
        "surah": 2,
        "ayah": 31,
        "segments": [
          {
            "t": "وَعَلَّمَ ءَادَمَ ٱلْأَسْمَآءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ٱلْمَلَٰٓئِكَةِ فَقَالَ "
          },
          {
            "t": "أَنۢبِـُٔونِى",
            "rule": "iqlab"
          },
          {
            "t": " بِأَسْمَآءِ هَٰٓؤُلَآءِ إِن كُنتُمْ صَٰدِقِينَ"
          }
        ],
        "uz": "\"أَنۢبِـُٔونِى\" da ن dan keyin ب: nun mimga aylanadi, \"ambi'uni\" deb o'qiladi."
      }
    ]
  },
  {
    "id": "ikhfa",
    "name": "Ixfo",
    "arName": "إِخْفَاء",
    "color": "#e67e22",
    "summary": "Sukunli nun yoki tanvindan keyin 15 ta harfdan biri kelsa, nun yashirin (yarim aytilgan), g'unna bilan o'qiladi.",
    "letters": "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
    "howTo": [
      "Ixfo \"yashirish\" degani. Nun to'liq aytilmaydi ham, butunlay yo'qolmaydi ham: u o'rtada qoladi va burundan chiqadigan g'unna bilan aytiladi.",
      "Bu qoida 15 harf uchun ishlaydi: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك. Masalan \"مِن شَرِّ\" da nun yashirin bo'lib \"shin\" ga tayyorlanadi.",
      "Qanday o'qiladi: tilni nun aytiladigan joyga tekkizmang, uni keyingi harfning makhrajiga tayyorlab, burundan ikki harakat ovoz chiqaring (g'unna), keyin keyingi harfni ayting.",
      "Harf qalin (ص ض ط ظ ق) bo'lsa, ixfo ham sal qalin, yupqa harflar bilan yupqa o'qiladi. Bu eng ko'p uchraydigan qoidalardan biri, shuning uchun ko'p mashq qiling."
    ],
    "examples": [
      {
        "surah": 103,
        "ayah": 2,
        "segments": [
          {
            "t": "إِنَّ "
          },
          {
            "t": "ٱلْإِنسَٰنَ",
            "rule": "ikhfa"
          },
          {
            "t": " لَفِى خُسْرٍ"
          }
        ],
        "uz": "\"ٱلْإِنسَٰنَ\" da ن dan keyin س keladi: nun yashiriladi va burundan g'unna bilan \"al-insaan\" deyiladi."
      },
      {
        "surah": 95,
        "ayah": 4,
        "segments": [
          {
            "t": "لَقَدْ خَلَقْنَا "
          },
          {
            "t": "ٱلْإِنسَٰنَ",
            "rule": "ikhfa"
          },
          {
            "t": " فِىٓ أَحْسَنِ تَقْوِيمٍۢ"
          }
        ],
        "uz": "\"ٱلْإِنسَٰنَ\" da yana ن + س, ixfo bor: \"al-insaan\" dagi nun yashirin aytiladi."
      },
      {
        "surah": 111,
        "ayah": 3,
        "segments": [
          {
            "t": "سَيَصْلَىٰ "
          },
          {
            "t": "نَارًۭا ذَاتَ",
            "rule": "ikhfa"
          },
          {
            "t": " لَهَبٍۢ"
          }
        ],
        "uz": "\"نَارًا ذَاتَ\" da tanvin fatha dan keyin ذ keladi: tanvin yashiriladi, g'unna bilan \"naaron zaata\" deyiladi."
      },
      {
        "surah": 90,
        "ayah": 4,
        "segments": [
          {
            "t": "لَقَدْ خَلَقْنَا "
          },
          {
            "t": "ٱلْإِنسَٰنَ",
            "rule": "ikhfa"
          },
          {
            "t": " فِى كَبَدٍ"
          }
        ],
        "uz": "\"ٱلْإِنسَٰنَ\" da ن dan keyin س: nun yashiriladi va g'unna bilan o'qiladi."
      }
    ]
  },
  {
    "id": "izhar",
    "name": "Izhor",
    "arName": "إِظْهَار",
    "color": "#c0392b",
    "summary": "Sukunli nun yoki tanvindan keyin tomoq harflari (ء ه ع ح غ خ) kelsa, nun aniq va g'unnasiz aytiladi.",
    "letters": "ء ه ع ح غ خ",
    "howTo": [
      "Izhor \"ochiq aytish\" degani. Sukunli نْ yoki tanvindan keyin tomoq (halq) harflaridan biri kelsa, nun hech qanday o'zgarishsiz, aniq \"n\" deb o'qiladi.",
      "Tomoq harflari oltita: ء ه ع ح غ خ. Nun va bu harflarning makhrajlari bir-biridan uzoq bo'lgani uchun nun yashirin yoki qo'shilib ketmaydi, shuning uchun aniq eshitiladi.",
      "Misol: \"مَنْ آمَنَ\" (man-aamana), \"عَنْهُ\" (an-hu), \"أَنْعَمْتَ\" (an-amta). Nunni aniq ayting, lekin ortiqcha g'unna qilmang, nun qisqa bo'lsin.",
      "Bu eng oson qoida: nunni to'g'ri, toza o'qish kifoya."
    ],
    "examples": [
      {
        "surah": 108,
        "ayah": 2,
        "segments": [
          {
            "t": "فَصَلِّ لِرَبِّكَ "
          },
          {
            "t": "وَٱنْحَرْ",
            "rule": "izhar"
          }
        ],
        "uz": "\"وَٱنْحَرْ\" da sukunli ن dan keyin ح keladi: nun aniq o'qiladi, \"vanhar\"."
      },
      {
        "surah": 111,
        "ayah": 2,
        "segments": [
          {
            "t": "مَآ أَغْنَىٰ "
          },
          {
            "t": "عَنْهُ",
            "rule": "izhar"
          },
          {
            "t": " مَالُهُۥ وَمَا كَسَبَ"
          }
        ],
        "uz": "\"عَنْهُ\" da ن sukunli, keyin ه: nun aniq aytiladi, \"an-hu\"."
      },
      {
        "surah": 1,
        "ayah": 7,
        "segments": [
          {
            "t": "صِرَٰطَ ٱلَّذِينَ "
          },
          {
            "t": "أَنْعَمْتَ",
            "rule": "izhar"
          },
          {
            "t": " عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ"
          }
        ],
        "uz": "\"أَنْعَمْتَ\" da ن sukunli, keyin ع: nun aniq aytiladi, \"an'amta\"."
      },
      {
        "surah": 92,
        "ayah": 5,
        "segments": [
          {
            "t": "فَأَمَّا "
          },
          {
            "t": "مَنْ أَعْطَىٰ",
            "rule": "izhar"
          },
          {
            "t": " وَٱتَّقَىٰ"
          }
        ],
        "uz": "\"مَنْ أَعْطَىٰ\" da sukunli ن dan keyin hamza (أ): nun aniq aytiladi, \"man a'to\"."
      }
    ]
  },
  {
    "id": "madd",
    "name": "Madd",
    "arName": "مَدّ",
    "color": "#d4a017",
    "summary": "Madd harflari (ا و ي) cho'ziladi: asosiy madd 2 harakat, sababli maddlar 4-6 harakatgacha cho'ziladi.",
    "letters": "ا و ي",
    "howTo": [
      "Madd \"cho'zish\" degani. Cho'zuvchi harflar uchta: alif (ا) fatha dan keyin, vov (و) damma dan keyin sukunli, ya (ي) kasra dan keyin sukunli. Ular \"aa, uu, ii\" deb cho'ziladi.",
      "Asl (tabiiy) madd 2 harakat, ya'ni ikki barmoqni yumib ochish vaqti kabi. Bu hamzasiz va sukunsiz oddiy cho'zish.",
      "Agar madd harfidan keyin hamza kelsa, madd uzayadi. Bir so'z ichida bo'lsa (masalan جَآءَ) muttasil madd, 4 harakat. Ikki so'z orasida bo'lsa (masalan إِنَّآ أَعْطَيْنَٰكَ) munfasil madd, bu ham 4 harakat. Hafs rivoyatida ham shunday 4 harakat tavsiya etiladi.",
      "To'xtaganda (waqf) so'z oxiridagi harf sukunli bo'lsa (masalan ٱلْعَٰلَمِينَ), madd arid lissukun bo'ladi: 2, 4 yoki 6 harakatgacha cho'zish mumkin. Doim bir xil ritmda cho'zing."
    ],
    "examples": [
      {
        "surah": 110,
        "ayah": 1,
        "segments": [
          {
            "t": "إِذَا "
          },
          {
            "t": "جَآءَ",
            "rule": "madd"
          },
          {
            "t": " نَصْرُ ٱللَّهِ وَٱلْفَتْحُ"
          }
        ],
        "uz": "\"جَآءَ\" da alifdan keyin hamza bir so'z ichida: bu muttasil madd, 4 harakat cho'ziladi."
      },
      {
        "surah": 108,
        "ayah": 1,
        "segments": [
          {
            "t": "إِنَّآ أَعْطَيْنَٰكَ",
            "rule": "madd"
          },
          {
            "t": " ٱلْكَوْثَرَ"
          }
        ],
        "uz": "\"إِنَّآ أَعْطَيْنَٰكَ\" da alif oxirida, keyingi so'z hamza bilan boshlanadi: munfasil madd, 4 harakat."
      },
      {
        "surah": 1,
        "ayah": 2,
        "segments": [
          {
            "t": "ٱلْحَمْدُ لِلَّهِ رَبِّ "
          },
          {
            "t": "ٱلْعَٰلَمِينَ",
            "rule": "madd"
          }
        ],
        "uz": "\"ٱلْعَٰلَمِينَ\" da tabiiy madd (عَا) bor, to'xtaganda esa \"ya\" dan keyin sukun bo'lgani uchun yana madd arid lissukun (2, 4 yoki 6 harakat)."
      },
      {
        "surah": 114,
        "ayah": 2,
        "segments": [
          {
            "t": "مَلِكِ "
          },
          {
            "t": "ٱلنَّاسِ",
            "rule": "madd"
          }
        ],
        "uz": "\"ٱلنَّاسِ\" da alif fatha dan keyin keladi, sababsiz: asl madd, 2 harakat cho'ziladi."
      }
    ]
  },
  {
    "id": "ghunna",
    "name": "G'unna",
    "arName": "غُنَّة",
    "color": "#16a085",
    "summary": "Shaddali nun va shaddali mim burunga ovoz bilan, 2 harakat davomida o'qiladi.",
    "letters": "ن م",
    "howTo": [
      "G'unna burun orqali chiqadigan yoqimli, yumshoq ovoz. U nun va mim harflarida bor. Shaddali ن (نّ) va shaddali م (مّ) da g'unna eng kuchli bo'ladi.",
      "Masalan إِنَّ (inna), ثُمَّ (summa), عَمَّ (amma). Bu so'zlarda nun yoki mimni ikki harakat (taxminan bir soniya) davomida burundan cho'zib, ovozni chiqarasiz.",
      "Tekshirish: burningizni barmoq bilan yopib ko'ring, ovoz to'xtasa, g'unna to'g'ri chiqyapti. G'unna ovozni yo'qotmasdan, tekis davom etsin va keyingi harakatga silliq o'tsin.",
      "G'unnani qisqa qilib qo'ysangiz, qoida buziladi. Uzoq cho'zib yubormang ham: aniq ikki harakat."
    ],
    "examples": [
      {
        "surah": 108,
        "ayah": 3,
        "segments": [
          {
            "t": "إِنَّ",
            "rule": "ghunna"
          },
          {
            "t": " شَانِئَكَ هُوَ ٱلْأَبْتَرُ"
          }
        ],
        "uz": "\"إِنَّ\" dagi shaddali ن da burundan 2 harakat g'unna chiqadi: \"inna\"."
      },
      {
        "surah": 102,
        "ayah": 4,
        "segments": [
          {
            "t": "ثُمَّ",
            "rule": "ghunna"
          },
          {
            "t": " كَلَّا سَوْفَ تَعْلَمُونَ"
          }
        ],
        "uz": "\"ثُمَّ\" dagi shaddali م da burundan 2 harakat g'unna chiqadi: \"summa\"."
      },
      {
        "surah": 78,
        "ayah": 1,
        "segments": [
          {
            "t": "عَمَّ",
            "rule": "ghunna"
          },
          {
            "t": " يَتَسَآءَلُونَ"
          }
        ],
        "uz": "\"عَمَّ\" dagi shaddali م da burundan 2 harakat g'unna chiqadi: \"amma\"."
      },
      {
        "surah": 97,
        "ayah": 1,
        "segments": [
          {
            "t": "إِنَّآ",
            "rule": "ghunna"
          },
          {
            "t": " أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ"
          }
        ],
        "uz": "\"إِنَّآ\" dagi shaddali ن da g'unna bor: \"innaa\", undan keyin alif ham cho'ziladi."
      }
    ]
  }
];
