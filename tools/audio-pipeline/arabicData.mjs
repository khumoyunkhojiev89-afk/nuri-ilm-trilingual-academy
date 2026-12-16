const letters = [
  {
    "char": "\u0627",
    "name": "Alif",
    "isolated": "\u0627",
    "initial": "\u0627",
    "medial": "\u0640\u0627",
    "final": "\u0640\u0627",
    "joinsNext": false,
    "sound": "a / (cho'zish)",
    "makhrajGroup": "Jawf",
    "makhraj": `Og'iz va tomoq bo'shlig'idan (havo yo'li) chiqadi, aniq nuqtasi yo'q; cho'ziq "o"/"a" kabi. Alif o'zi harakat olmaydi, u faqat cho'zuvchi harf.`
  },
  {
    "char": "\u0628",
    "name": "Ba",
    "isolated": "\u0628",
    "initial": "\u0628\u0640",
    "medial": "\u0640\u0628\u0640",
    "final": "\u0640\u0628",
    "joinsNext": true,
    "sound": "b",
    "makhrajGroup": "Lab",
    "makhraj": `Ikki lab to'liq jipslashib ochiladi, o'zbekcha "b" kabi.`
  },
  {
    "char": "\u062A",
    "name": "Ta",
    "isolated": "\u062A",
    "initial": "\u062A\u0640",
    "medial": "\u0640\u062A\u0640",
    "final": "\u0640\u062A",
    "joinsNext": true,
    "sound": "t",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi yuqori old tishlar ildiziga tegadi; o'zbekcha "t"dan yengilroq va tishga yaqinroq.`
  },
  {
    "char": "\u062B",
    "name": "Sa",
    "isolated": "\u062B",
    "initial": "\u062B\u0640",
    "medial": "\u0640\u062B\u0640",
    "final": "\u0640\u062B",
    "joinsNext": true,
    "sound": "s (tilni tishlar orasiga qo'yib)",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi yuqori va pastki old tishlar orasiga sal chiqadi va havo sirg'alib o'tadi; inglizcha "th" (think) kabi. O'zbek tilida bunday tovush yo'q.`
  },
  {
    "char": "\u062C",
    "name": "Jim",
    "isolated": "\u062C",
    "initial": "\u062C\u0640",
    "medial": "\u0640\u062C\u0640",
    "final": "\u0640\u062C",
    "joinsNext": true,
    "sound": "j",
    "makhrajGroup": "Til",
    "makhraj": `Til o'rtasi tanglayga tegib ochiladi, o'zbekcha "j" (jon) kabi.`
  },
  {
    "char": "\u062D",
    "name": "Ha",
    "isolated": "\u062D",
    "initial": "\u062D\u0640",
    "medial": "\u0640\u062D\u0640",
    "final": "\u0640\u062D",
    "joinsNext": true,
    "sound": "h (tomoqdan, kuchli)",
    "makhrajGroup": "Halq",
    "makhraj": `Tomoqning o'rtasidan, nafas bilan yupqa va kuchli "h" chiqadi, go'yo qo'lni sovuq qilish uchun puflayotgandek. O'zbekcha "h"dan ancha qattiq va chuqur.`
  },
  {
    "char": "\u062E",
    "name": "Xo",
    "isolated": "\u062E",
    "initial": "\u062E\u0640",
    "medial": "\u0640\u062E\u0640",
    "final": "\u0640\u062E",
    "joinsNext": true,
    "sound": "x",
    "makhrajGroup": "Halq",
    "makhraj": `Tomoqning eng yuqori qismidan chiqadi; o'zbekcha "x" (xat) ga juda yaqin, lekin sal qalinroq.`
  },
  {
    "char": "\u062F",
    "name": "Dal",
    "isolated": "\u062F",
    "initial": "\u062F",
    "medial": "\u0640\u062F",
    "final": "\u0640\u062F",
    "joinsNext": false,
    "sound": "d",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha "d" kabi.`
  },
  {
    "char": "\u0630",
    "name": "Zal",
    "isolated": "\u0630",
    "initial": "\u0630",
    "medial": "\u0640\u0630",
    "final": "\u0640\u0630",
    "joinsNext": false,
    "sound": "z (tilni tishlar orasiga qo'yib)",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi old tishlar orasiga chiqib, titroq bilan "z" aytiladi; inglizcha "the"dagi "th" kabi. O'zbekcha "z"dan farqi: til tishlar orasida.`
  },
  {
    "char": "\u0631",
    "name": "Ro",
    "isolated": "\u0631",
    "initial": "\u0631",
    "medial": "\u0640\u0631",
    "final": "\u0640\u0631",
    "joinsNext": false,
    "sound": "r",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi tanglayga tegib sal titraydi, o'zbekcha "r" kabi.`
  },
  {
    "char": "\u0632",
    "name": "Zay",
    "isolated": "\u0632",
    "initial": "\u0632",
    "medial": "\u0640\u0632",
    "final": "\u0640\u0632",
    "joinsNext": false,
    "sound": "z",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi pastki old tishlarga yaqin, havo sirg'alib chiqadi, o'zbekcha "z" kabi.`
  },
  {
    "char": "\u0633",
    "name": "Sin",
    "isolated": "\u0633",
    "initial": "\u0633\u0640",
    "medial": "\u0640\u0633\u0640",
    "final": "\u0640\u0633",
    "joinsNext": true,
    "sound": "s",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi pastki old tishlarga yaqin, o'zbekcha "s" kabi.`
  },
  {
    "char": "\u0634",
    "name": "Shin",
    "isolated": "\u0634",
    "initial": "\u0634\u0640",
    "medial": "\u0640\u0634\u0640",
    "final": "\u0640\u0634",
    "joinsNext": true,
    "sound": "sh",
    "makhrajGroup": "Til",
    "makhraj": `Til o'rtasi tanglayga yaqinlashadi, o'zbekcha "sh" kabi.`
  },
  {
    "char": "\u0635",
    "name": "Sod",
    "isolated": "\u0635",
    "initial": "\u0635\u0640",
    "medial": "\u0640\u0635\u0640",
    "final": "\u0640\u0635",
    "joinsNext": true,
    "sound": "s (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": `Xuddi "s", lekin til orqasi ko'tarilib, og'iz to'lib qalin (emphatic) aytiladi. Tovush "so" ga yaqin bo'lib chiqadi.`
  },
  {
    "char": "\u0636",
    "name": "Dod",
    "isolated": "\u0636",
    "initial": "\u0636\u0640",
    "medial": "\u0640\u0636\u0640",
    "final": "\u0640\u0636",
    "joinsNext": true,
    "sound": "d (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": `Til yon tomoni yuqori jag' oxirgi tishlariga tegib, qalin "d" chiqadi. Arab tilining eng o'ziga xos harfi; "do" ga yaqin.`
  },
  {
    "char": "\u0637",
    "name": "To",
    "isolated": "\u0637",
    "initial": "\u0637\u0640",
    "medial": "\u0640\u0637\u0640",
    "final": "\u0640\u0637",
    "joinsNext": true,
    "sound": "t (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": `Xuddi "t", lekin til orqasi ko'tarilib, qalin (emphatic) aytiladi, "to" kabi. O'zbekcha "t"dan qalinroq.`
  },
  {
    "char": "\u0638",
    "name": "Zo",
    "isolated": "\u0638",
    "initial": "\u0638\u0640",
    "medial": "\u0640\u0638\u0640",
    "final": "\u0640\u0638",
    "joinsNext": true,
    "sound": "z (qalin, og'ir)",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi old tishlar orasida, til orqasi ko'tarilgan holda qalin "z" ("zo") aytiladi. Zal (\u0630)ning qalin varianti.`
  },
  {
    "char": "\u0639",
    "name": "Ayn",
    "isolated": "\u0639",
    "initial": "\u0639\u0640",
    "medial": "\u0640\u0639\u0640",
    "final": "\u0640\u0639",
    "joinsNext": true,
    "sound": "' (tomoqdan, bo'g'iq)",
    "makhrajGroup": "Halq",
    "makhraj": `Tomoqning o'rtasi siqilib, bo'g'iq ovoz bilan chiqadi, o'zbekcha "a"ni tomoqni siqib aytgandek. O'zbek tilida o'xshashi yo'q; "ma'no"dagi ayirish belgisiga ozgina yaqin.`
  },
  {
    "char": "\u063A",
    "name": "Gayn",
    "isolated": "\u063A",
    "initial": "\u063A\u0640",
    "medial": "\u0640\u063A\u0640",
    "final": "\u0640\u063A",
    "joinsNext": true,
    "sound": "g' (tomoqdan)",
    "makhrajGroup": "Halq",
    "makhraj": `Tomoqning yuqori qismidan chiqadi; o'zbekcha "g'" (g'isht) ga yaqin, lekin sal ko'proq g'arg'ara bilan.`
  },
  {
    "char": "\u0641",
    "name": "Fa",
    "isolated": "\u0641",
    "initial": "\u0641\u0640",
    "medial": "\u0640\u0641\u0640",
    "final": "\u0640\u0641",
    "joinsNext": true,
    "sound": "f",
    "makhrajGroup": "Lab",
    "makhraj": `Yuqori old tishlar pastki labning ichki qismiga tegadi, o'zbekcha "f" kabi.`
  },
  {
    "char": "\u0642",
    "name": "Qof",
    "isolated": "\u0642",
    "initial": "\u0642\u0640",
    "medial": "\u0640\u0642\u0640",
    "final": "\u0640\u0642",
    "joinsNext": true,
    "sound": "q (chuqur)",
    "makhrajGroup": "Til",
    "makhraj": `Til orqasi tomoqqa yaqin tanglayga tegib chiqadi; o'zbekcha "q" (qo'y) ga yaqin, lekin chuqurroq va qalinroq.`
  },
  {
    "char": "\u0643",
    "name": "Kof",
    "isolated": "\u0643",
    "initial": "\u0643\u0640",
    "medial": "\u0640\u0643\u0640",
    "final": "\u0640\u0643",
    "joinsNext": true,
    "sound": "k",
    "makhrajGroup": "Til",
    "makhraj": `Til orqasi qofdan sal oldinroq tanglayga tegadi, o'zbekcha "k" kabi.`
  },
  {
    "char": "\u0644",
    "name": "Lom",
    "isolated": "\u0644",
    "initial": "\u0644\u0640",
    "medial": "\u0640\u0644\u0640",
    "final": "\u0640\u0644",
    "joinsNext": true,
    "sound": "l",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha "l" kabi.`
  },
  {
    "char": "\u0645",
    "name": "Mim",
    "isolated": "\u0645",
    "initial": "\u0645\u0640",
    "medial": "\u0640\u0645\u0640",
    "final": "\u0640\u0645",
    "joinsNext": true,
    "sound": "m",
    "makhrajGroup": "Lab",
    "makhraj": `Ikki lab jipslashadi, havo burundan ham o'tadi, o'zbekcha "m" kabi.`
  },
  {
    "char": "\u0646",
    "name": "Nun",
    "isolated": "\u0646",
    "initial": "\u0646\u0640",
    "medial": "\u0640\u0646\u0640",
    "final": "\u0640\u0646",
    "joinsNext": true,
    "sound": "n",
    "makhrajGroup": "Til",
    "makhraj": `Til uchi yuqori old tishlar ildiziga tegadi, o'zbekcha "n" kabi. G'unna (burun tovushi) xaysumdan, ya'ni burun bo'shlig'idan chiqadi.`
  },
  {
    "char": "\u0647",
    "name": "Ho",
    "isolated": "\u0647",
    "initial": "\u0647\u0640",
    "medial": "\u0640\u0647\u0640",
    "final": "\u0640\u0647",
    "joinsNext": true,
    "sound": "h",
    "makhrajGroup": "Halq",
    "makhraj": `Tomoqning eng pastki qismidan yengil nafas bilan chiqadi, o'zbekcha "h" (hovli) kabi.`
  },
  {
    "char": "\u0648",
    "name": "Vov",
    "isolated": "\u0648",
    "initial": "\u0648",
    "medial": "\u0640\u0648",
    "final": "\u0640\u0648",
    "joinsNext": false,
    "sound": "v / u (cho'zish)",
    "makhrajGroup": "Lab",
    "makhraj": `Lablar yumaloqlanib "v" yoki "w" kabi aytiladi. Damma + sukunsiz vov esa "u" deb cho'ziladi (jawf).`
  },
  {
    "char": "\u064A",
    "name": "Ya",
    "isolated": "\u064A",
    "initial": "\u064A\u0640",
    "medial": "\u0640\u064A\u0640",
    "final": "\u0640\u064A",
    "joinsNext": true,
    "sound": "y / i (cho'zish)",
    "makhrajGroup": "Til",
    "makhraj": `Til o'rtasi tanglayga ko'tariladi, o'zbekcha "y" (yo'l) kabi. Kasra + sukunsiz ya esa "i" deb cho'ziladi (jawf).`
  }
];
const harakat = [
  {
    "id": "fatha",
    "name": "Fatha",
    "mark": "\u064E",
    "sound": '"a" (yuqoridagi chiziq)',
    "explain": `Harfning ustiga qo'yiladigan kichik qiya chiziq. Harfni "a" yoki "o" kabi ochiq ovoz bilan o'qiysiz: \u0628\u064E = ba.`
  },
  {
    "id": "kasra",
    "name": "Kasra",
    "mark": "\u0650",
    "sound": '"i" (pastdagi chiziq)',
    "explain": `Harfning tagiga qo'yiladigan kichik qiya chiziq. Harfni "i" bilan o'qiysiz: \u0628\u0650 = bi.`
  },
  {
    "id": "damma",
    "name": "Damma",
    "mark": "\u064F",
    "sound": '"u" (ustidagi kichik vov)',
    "explain": `Harfning ustiga qo'yiladigan kichik vovga o'xshash belgi. Harfni "u" bilan o'qiysiz: \u0628\u064F = bu.`
  },
  {
    "id": "sukun",
    "name": "Sukun",
    "mark": "\u0652",
    "sound": "unlisiz (to'xtash)",
    "explain": "Harf ustidagi kichik doira. U harfda unli yo'q, harf oldingi harfga ulanib, qisqa va to'xtab aytiladi: \u0623\u064E\u0628\u0652 = ab."
  },
  {
    "id": "shadda",
    "name": "Shadda",
    "mark": "\u0651",
    "sound": "harfni ikki marta o'qish",
    "explain": `Harf ustidagi kichik "w" shaklidagi belgi. Harf ikki marta o'qiladi: birinchisi oldingi harfga ulanib sukunli, ikkinchisi harakatli: \u0631\u064E\u0628\u064E\u0651 = rab-ba.`
  },
  {
    "id": "tanwin-fath",
    "name": "Tanvin fatha",
    "mark": "\u064B",
    "sound": '"-an"',
    "explain": `Ikkita fatha so'z oxirida bo'ladi va "an" tovushini beradi: \u0643\u0650\u062A\u064E\u0627\u0628\u064B\u0627 = kitaaban. Odatda alif bilan yoziladi.`
  },
  {
    "id": "tanwin-kasr",
    "name": "Tanvin kasra",
    "mark": "\u064D",
    "sound": '"-in"',
    "explain": `Ikkita kasra so'z oxirida bo'ladi va "in" tovushini beradi: \u0643\u0650\u062A\u064E\u0627\u0628\u064D = kitaabin.`
  },
  {
    "id": "tanwin-damm",
    "name": "Tanvin damma",
    "mark": "\u064C",
    "sound": '"-un"',
    "explain": `Ikkita damma so'z oxirida bo'ladi va "un" tovushini beradi: \u0643\u0650\u062A\u064E\u0627\u0628\u064C = kitaabun.`
  },
  {
    "id": "madd",
    "name": "Madd",
    "mark": "\u0653",
    "sound": "cho'zish",
    "explain": `Harf ustidagi to'lqinsimon belgi: shu harf cho'ziladi. Madd harflari uchta: alif (\u0627) fatha dan keyin "aa", vov (\u0648) damma dan keyin sukunli bo'lsa "uu", ya (\u064A) kasra dan keyin sukunli bo'lsa "ii" deb cho'ziladi: \u0642\u064E\u0627\u0644\u064E = qaala, \u064A\u064E\u0642\u064F\u0648\u0644\u064F = yaquulu, \u0642\u0650\u064A\u0644\u064E = qiila. Odatda 2 harakat (ikki barmoq yumib-ochish vaqti) cho'ziladi.`
  }
];
const tajweedRules = [
  {
    "id": "qalqala",
    "name": "Qalqala",
    "arName": "\u0642\u064E\u0644\u0652\u0642\u064E\u0644\u064E\u0629",
    "color": "#2980b9",
    "summary": `Besh harf (\u0642 \u0637 \u0628 \u062C \u062F) sukunli bo'lganda yoki to'xtaganda ularning ovozi yengil "tebranib" chiqadi.`,
    "letters": "\u0642\u0637\u0628 \u062C\u062F",
    "howTo": [
      'Qalqala "qimirlatish, tebratish" degani. Arab alifbosida beshta harf bor: \u0642 \u0637 \u0628 \u062C \u062F. Eslab qolish oson: "qutbu jad".',
      `Bu harflardan biri sukunli bo'lsa (masalan \u0623\u064E\u0628\u0652), yoki so'z oxirida to'xtasangiz (masalan \u0623\u064E\u062D\u064E\u062F\u064C deb to'xtaganda "ahad" dagi \u062F), tovushingiz to'liq yopilib qolmasligi kerak. Harf aytilgach og'izdan yengil, qisqa "akslanish" chiqadi, xuddi toshni suvga tashlagandagi kichik shapillash kabi.`,
      `Muhim: bu harakat (fatha, kasra yoki damma) emas. Siz harfga unli qo'shmaysiz, faqat tovushni yengil tebratasiz. Juda ko'p cho'zib yubormang, aks holda "ba" yoki "bi" bo'lib qoladi.`,
      "So'z o'rtasidagi qalqala (masalan \u064A\u064E\u0642\u0652\u0637\u064E\u0639\u064F\u0648\u0646\u064E dagi \u0642) kichik, so'z oxirida to'xtash holatidagi qalqala esa kuchliroq va aniqroq eshitiladi."
    ],
    "examples": [
      {
        "surah": 112,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0642\u064F\u0644\u0652 \u0647\u064F\u0648\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u064F "
          },
          {
            "t": "\u0623\u064E\u062D\u064E\u062F\u064C",
            "rule": "qalqala"
          }
        ],
        "uz": `"\u0623\u064E\u062D\u064E\u062F\u064C" so'zida to'xtaganda (waqf) oxirgi \u062F sukunli bo'ladi, shuning uchun "ahad" deb d tovushi yengil tebranib tugaydi.`
      },
      {
        "surah": 112,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0671\u0644\u0644\u0651\u064E\u0647\u064F "
          },
          {
            "t": "\u0671\u0644\u0635\u0651\u064E\u0645\u064E\u062F\u064F",
            "rule": "qalqala"
          }
        ],
        "uz": `"\u0671\u0644\u0635\u064E\u0651\u0645\u064E\u062F\u064F" da to'xtaganda \u062F sukunga o'tadi va qalqala bilan o'qiladi: "as-somad".`
      },
      {
        "surah": 113,
        "ayah": 3,
        "segments": [
          {
            "t": "\u0648\u064E\u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u063A\u064E\u0627\u0633\u0650\u0642\u064D \u0625\u0650\u0630\u064E\u0627 "
          },
          {
            "t": "\u0648\u064E\u0642\u064E\u0628\u064E",
            "rule": "qalqala"
          }
        ],
        "uz": `"\u0648\u064E\u0642\u064E\u0628\u064E" da to'xtaganda \u0628 sukunli bo'ladi. Oxirgi \u0628 qalqala harfi: to'xtash joyida yengil tebranish bilan tugaydi.`
      },
      {
        "surah": 111,
        "ayah": 1,
        "segments": [
          {
            "t": "\u062A\u064E\u0628\u0651\u064E\u062A\u0652 \u064A\u064E\u062F\u064E\u0627\u0653 \u0623\u064E\u0628\u0650\u0649 \u0644\u064E\u0647\u064E\u0628\u064D\u06E2 "
          },
          {
            "t": "\u0648\u064E\u062A\u064E\u0628\u0651\u064E",
            "rule": "qalqala"
          }
        ],
        "uz": `"\u0648\u064E\u062A\u064E\u0628\u064E\u0651" da to'xtaganda shaddali \u0628 sukunga o'tadi va kuchli qalqala beradi: "va tabb" va oxirida yengil tebranish.`
      }
    ]
  },
  {
    "id": "idgham",
    "name": "Idg'om",
    "arName": "\u0625\u0650\u062F\u0652\u063A\u064E\u0627\u0645",
    "color": "#27ae60",
    "summary": "Sukunli nun yoki tanvindan keyin \u064A \u0631 \u0645 \u0644 \u0648 \u0646 harflaridan biri kelsa, nun keyingi harfga qo'shib yuboriladi.",
    "letters": "\u064A\u0631\u0645\u0644\u0648\u0646",
    "howTo": [
      `Idg'om "qo'shib yuborish" degani. Sukunli \u0646\u0652 yoki tanvin (\u0640\u064B \u0640\u064D \u0640\u064C) dan keyin so'zning boshida (keyingi so'zda) \u064A \u0631 \u0645 \u0644 \u0648 \u0646 harflaridan biri kelsa, nun alohida eshitilmaydi, uning o'rniga keyingi harf shaddali bo'lib o'qiladi.`,
      `Idg'om ikki xil: g'unnali (burunga ovoz bilan) \u064A \u0646 \u0645 \u0648 harflari bilan, g'unnasiz \u0644 \u0631 harflari bilan. Masalan "\u0645\u0650\u0646 \u064A\u064E\u0642\u064F\u0648\u0644\u064F" yaqulu-ga qo'shiladi va burundan 2 harakat g'unna chiqadi; "\u0645\u0650\u0646 \u0631\u064E\u0651\u0628\u0650\u0651\u0647\u0650\u0645\u0652" da esa nun yo'qolib, \u0631 shaddali bo'ladi, g'unnasiz.`,
      "Hanafiy qiroatda ham shunday: \u0644 va \u0631 da g'unna yo'q, qolgan to'rt harfda g'unna bor. Eslang, nun va keyingi harf bitta so'z ichida bo'lsa (masalan \u062F\u064F\u0646\u0652\u064A\u064E\u0627\u060C \u0635\u0650\u0646\u0652\u0648\u064E\u0627\u0646\u064C) idg'om bo'lmaydi, u izhar bo'ladi.",
      `Mashq qilish uchun: avval nunni aniq aytib ko'ring, keyin uni "yutib" yuboring va keyingi harfni kuchaytirib (shadda bilan) o'qing.`
    ],
    "examples": [
      {
        "surah": 107,
        "ayah": 4,
        "segments": [
          {
            "t": "\u0641\u064E\u0648\u064E\u064A\u0652\u0644\u064C\u06ED \u0644\u0651\u0650\u0644\u0652\u0645\u064F\u0635\u064E\u0644\u0651\u0650\u064A\u0646\u064E",
            "rule": "idgham"
          }
        ],
        "uz": `"\u0648\u064E\u064A\u0652\u0644\u064C \u0644\u0650\u0651\u0644\u0652\u0645\u064F\u0635\u064E\u0644\u0650\u0651\u064A\u0646\u064E" da tanvin damma (\u0640\u064C) dan keyin \u0644 keladi: tanvin g'unnasiz idg'om bo'ladi, "vaylul-lilmusolliyn" deb o'qiladi.`
      },
      {
        "surah": 104,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0648\u064E\u064A\u0652\u0644\u064C\u06ED \u0644\u0651\u0650\u0643\u064F\u0644\u0651\u0650",
            "rule": "idgham"
          },
          {
            "t": " "
          },
          {
            "t": "\u0647\u064F\u0645\u064E\u0632\u064E\u0629\u064D\u06E2 \u0644\u0651\u064F\u0645\u064E\u0632\u064E\u0629\u064D",
            "rule": "idgham"
          }
        ],
        "uz": `Bu oyatda ikki joy bor: "\u0648\u064E\u064A\u0652\u0644\u064C \u0644\u0650\u0651\u0643\u064F\u0644\u0650\u0651" va "\u0647\u064F\u0645\u064E\u0632\u064E\u0629\u064D \u0644\u064F\u0651\u0645\u064E\u0632\u064E\u0629\u064D". Ikkalasida ham tanvin \u0644 ga idg'om bo'ladi (g'unnasiz).`
      },
      {
        "surah": 99,
        "ayah": 7,
        "segments": [
          {
            "t": "\u0641\u064E\u0645\u064E\u0646 \u064A\u064E\u0639\u0652\u0645\u064E\u0644\u0652",
            "rule": "idgham"
          },
          {
            "t": " \u0645\u0650\u062B\u0652\u0642\u064E\u0627\u0644\u064E \u0630\u064E\u0631\u0651\u064E\u0629\u064D \u062E\u064E\u064A\u0652\u0631\u064B\u06ED\u0627 \u064A\u064E\u0631\u064E\u0647\u064F\u06E5"
          }
        ],
        "uz": `"\u0641\u064E\u0645\u064E\u0646 \u064A\u064E\u0639\u0652\u0645\u064E\u0644\u0652" da sukunli \u0646 dan keyin \u064A keladi: nun g'unna bilan yo'-ga qo'shiladi (ikki harakat), "famay-ya'mal" deb o'qiladi.`
      },
      {
        "surah": 83,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0648\u064E\u064A\u0652\u0644\u064C\u06ED \u0644\u0651\u0650\u0644\u0652\u0645\u064F\u0637\u064E\u0641\u0651\u0650\u0641\u0650\u064A\u0646\u064E",
            "rule": "idgham"
          }
        ],
        "uz": `"\u0648\u064E\u064A\u0652\u0644\u064C \u0644\u0650\u0651\u0644\u0652\u0645\u064F\u0637\u064E\u0641\u0650\u0651\u0641\u0650\u064A\u0646\u064E" da tanvin \u0644 ga g'unnasiz idg'om bo'ladi: "vaylul-lilmutoffifiyn".`
      }
    ]
  },
  {
    "id": "iqlab",
    "name": "Iqlob",
    "arName": "\u0625\u0650\u0642\u0652\u0644\u064E\u0627\u0628",
    "color": "#8e44ad",
    "summary": "Sukunli nun yoki tanvindan keyin \u0628 kelsa, nun mim tovushiga aylanib, g'unna bilan o'qiladi.",
    "letters": "\u0628",
    "howTo": [
      'Iqlob "almashtirish" degani. Sukunli \u0646\u0652 yoki tanvindan keyin faqat bitta harf, \u0628 kelsa, nun tovushi mimga aylanadi. Shuning uchun Mushafda bunday joyda kichik "\u0645" belgisi (\u06E2) yoziladi.',
      `O'qishda lablaringizni yengil yoping (mim kabi, lekin to'liq siqmasdan), ovozni 2 harakat burundan g'unna bilan chiqaring va keyin \u0628 ni aniq ayting. Masalan "\u0645\u0650\u0646\u06E2 \u0628\u064E\u0639\u0652\u062F\u0650" aslida "mim-ba'di" kabi eshitiladi.`,
      `Nunni aniq "n" deb aytmang, uni mimga aylantiring, lekin lablar to'liq jipslashib qolmasin: yengil tegib turadi va g'unna burundan o'tadi.`,
      "Bu qoida faqat bitta harf uchun, shuning uchun eng oson eslab qolinadi: nun + \u0628 = mim + g'unna."
    ],
    "examples": [
      {
        "surah": 104,
        "ayah": 4,
        "segments": [
          {
            "t": "\u0643\u064E\u0644\u0651\u064E\u0627 \u06D6 "
          },
          {
            "t": "\u0644\u064E\u064A\u064F\u0646\u06E2\u0628\u064E\u0630\u064E\u0646\u0651\u064E",
            "rule": "iqlab"
          },
          {
            "t": " \u0641\u0650\u0649 \u0671\u0644\u0652\u062D\u064F\u0637\u064E\u0645\u064E\u0629\u0650"
          }
        ],
        "uz": `"\u0644\u064E\u064A\u064F\u0646\u06E2\u0628\u064E\u0630\u064E\u0646\u064E\u0651" da \u0646 dan keyin \u0628 keladi: nun mimga aylanadi, g'unna bilan "layumbazanna" deb o'qiladi.`
      },
      {
        "surah": 8,
        "ayah": 43,
        "segments": [
          {
            "t": "\u0625\u0650\u0630\u0652 \u064A\u064F\u0631\u0650\u064A\u0643\u064E\u0647\u064F\u0645\u064F \u0671\u0644\u0644\u0651\u064E\u0647\u064F \u0641\u0650\u0649 \u0645\u064E\u0646\u064E\u0627\u0645\u0650\u0643\u064E \u0642\u064E\u0644\u0650\u064A\u0644\u064B\u06ED\u0627 \u06D6 \u0648\u064E\u0644\u064E\u0648\u0652 \u0623\u064E\u0631\u064E\u0649\u0670\u0643\u064E\u0647\u064F\u0645\u0652 \u0643\u064E\u062B\u0650\u064A\u0631\u064B\u06ED\u0627 \u0644\u0651\u064E\u0641\u064E\u0634\u0650\u0644\u0652\u062A\u064F\u0645\u0652 \u0648\u064E\u0644\u064E\u062A\u064E\u0646\u064E\u0670\u0632\u064E\u0639\u0652\u062A\u064F\u0645\u0652 \u0641\u0650\u0649 \u0671\u0644\u0652\u0623\u064E\u0645\u0652\u0631\u0650 \u0648\u064E\u0644\u064E\u0670\u0643\u0650\u0646\u0651\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u064E \u0633\u064E\u0644\u0651\u064E\u0645\u064E \u06D7 \u0625\u0650\u0646\u0651\u064E\u0647\u064F\u06E5 "
          },
          {
            "t": "\u0639\u064E\u0644\u0650\u064A\u0645\u064C\u06E2 \u0628\u0650\u0630\u064E\u0627\u062A\u0650",
            "rule": "iqlab"
          },
          {
            "t": " \u0671\u0644\u0635\u0651\u064F\u062F\u064F\u0648\u0631\u0650"
          }
        ],
        "uz": `"\u0639\u064E\u0644\u0650\u064A\u0645\u064C\u06E2 \u0628\u0650\u0630\u064E\u0627\u062A\u0650" da tanvin damma dan keyin \u0628: tanvin mimga aylanadi, "alimum bizati" deb o'qiladi.`
      },
      {
        "surah": 4,
        "ayah": 134,
        "segments": [
          {
            "t": "\u0645\u0651\u064E\u0646 \u0643\u064E\u0627\u0646\u064E \u064A\u064F\u0631\u0650\u064A\u062F\u064F \u062B\u064E\u0648\u064E\u0627\u0628\u064E \u0671\u0644\u062F\u0651\u064F\u0646\u0652\u064A\u064E\u0627 \u0641\u064E\u0639\u0650\u0646\u062F\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u0650 \u062B\u064E\u0648\u064E\u0627\u0628\u064F \u0671\u0644\u062F\u0651\u064F\u0646\u0652\u064A\u064E\u0627 \u0648\u064E\u0671\u0644\u0652\u0621\u064E\u0627\u062E\u0650\u0631\u064E\u0629\u0650 \u06DA \u0648\u064E\u0643\u064E\u0627\u0646\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u064F "
          },
          {
            "t": "\u0633\u064E\u0645\u0650\u064A\u0639\u064B\u06E2\u0627 \u0628\u064E\u0635\u0650\u064A\u0631\u064B\u06ED\u0627",
            "rule": "iqlab"
          }
        ],
        "uz": `"\u0633\u064E\u0645\u0650\u064A\u0639\u064B\u06E2\u0627 \u0628\u064E\u0635\u0650\u064A\u0631\u064B\u06ED\u0627" da tanvin fatha dan keyin \u0628 keladi: tanvin mim tovushiga aylanib g'unna bilan o'qiladi: "samiy'am basiyro".`
      },
      {
        "surah": 2,
        "ayah": 31,
        "segments": [
          {
            "t": "\u0648\u064E\u0639\u064E\u0644\u0651\u064E\u0645\u064E \u0621\u064E\u0627\u062F\u064E\u0645\u064E \u0671\u0644\u0652\u0623\u064E\u0633\u0652\u0645\u064E\u0627\u0653\u0621\u064E \u0643\u064F\u0644\u0651\u064E\u0647\u064E\u0627 \u062B\u064F\u0645\u0651\u064E \u0639\u064E\u0631\u064E\u0636\u064E\u0647\u064F\u0645\u0652 \u0639\u064E\u0644\u064E\u0649 \u0671\u0644\u0652\u0645\u064E\u0644\u064E\u0670\u0653\u0626\u0650\u0643\u064E\u0629\u0650 \u0641\u064E\u0642\u064E\u0627\u0644\u064E "
          },
          {
            "t": "\u0623\u064E\u0646\u06E2\u0628\u0650\u0640\u0654\u064F\u0648\u0646\u0650\u0649",
            "rule": "iqlab"
          },
          {
            "t": " \u0628\u0650\u0623\u064E\u0633\u0652\u0645\u064E\u0627\u0653\u0621\u0650 \u0647\u064E\u0670\u0653\u0624\u064F\u0644\u064E\u0627\u0653\u0621\u0650 \u0625\u0650\u0646 \u0643\u064F\u0646\u062A\u064F\u0645\u0652 \u0635\u064E\u0670\u062F\u0650\u0642\u0650\u064A\u0646\u064E"
          }
        ],
        "uz": `"\u0623\u064E\u0646\u06E2\u0628\u0650\u0640\u064F\u0654\u0648\u0646\u0650\u0649" da \u0646 dan keyin \u0628: nun mimga aylanadi, "ambi'uni" deb o'qiladi.`
      }
    ]
  },
  {
    "id": "ikhfa",
    "name": "Ixfo",
    "arName": "\u0625\u0650\u062E\u0652\u0641\u064E\u0627\u0621",
    "color": "#e67e22",
    "summary": "Sukunli nun yoki tanvindan keyin 15 ta harfdan biri kelsa, nun yashirin (yarim aytilgan), g'unna bilan o'qiladi.",
    "letters": "\u062A \u062B \u062C \u062F \u0630 \u0632 \u0633 \u0634 \u0635 \u0636 \u0637 \u0638 \u0641 \u0642 \u0643",
    "howTo": [
      `Ixfo "yashirish" degani. Nun to'liq aytilmaydi ham, butunlay yo'qolmaydi ham: u o'rtada qoladi va burundan chiqadigan g'unna bilan aytiladi.`,
      `Bu qoida 15 harf uchun ishlaydi: \u062A \u062B \u062C \u062F \u0630 \u0632 \u0633 \u0634 \u0635 \u0636 \u0637 \u0638 \u0641 \u0642 \u0643. Masalan "\u0645\u0650\u0646 \u0634\u064E\u0631\u0650\u0651" da nun yashirin bo'lib "shin" ga tayyorlanadi.`,
      "Qanday o'qiladi: tilni nun aytiladigan joyga tekkizmang, uni keyingi harfning makhrajiga tayyorlab, burundan ikki harakat ovoz chiqaring (g'unna), keyin keyingi harfni ayting.",
      "Harf qalin (\u0635 \u0636 \u0637 \u0638 \u0642) bo'lsa, ixfo ham sal qalin, yupqa harflar bilan yupqa o'qiladi. Bu eng ko'p uchraydigan qoidalardan biri, shuning uchun ko'p mashq qiling."
    ],
    "examples": [
      {
        "surah": 103,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0625\u0650\u0646\u0651\u064E "
          },
          {
            "t": "\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E",
            "rule": "ikhfa"
          },
          {
            "t": " \u0644\u064E\u0641\u0650\u0649 \u062E\u064F\u0633\u0652\u0631\u064D"
          }
        ],
        "uz": `"\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E" da \u0646 dan keyin \u0633 keladi: nun yashiriladi va burundan g'unna bilan "al-insaan" deyiladi.`
      },
      {
        "surah": 95,
        "ayah": 4,
        "segments": [
          {
            "t": "\u0644\u064E\u0642\u064E\u062F\u0652 \u062E\u064E\u0644\u064E\u0642\u0652\u0646\u064E\u0627 "
          },
          {
            "t": "\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E",
            "rule": "ikhfa"
          },
          {
            "t": " \u0641\u0650\u0649\u0653 \u0623\u064E\u062D\u0652\u0633\u064E\u0646\u0650 \u062A\u064E\u0642\u0652\u0648\u0650\u064A\u0645\u064D\u06E2"
          }
        ],
        "uz": '"\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E" da yana \u0646 + \u0633, ixfo bor: "al-insaan" dagi nun yashirin aytiladi.'
      },
      {
        "surah": 111,
        "ayah": 3,
        "segments": [
          {
            "t": "\u0633\u064E\u064A\u064E\u0635\u0652\u0644\u064E\u0649\u0670 "
          },
          {
            "t": "\u0646\u064E\u0627\u0631\u064B\u06ED\u0627 \u0630\u064E\u0627\u062A\u064E",
            "rule": "ikhfa"
          },
          {
            "t": " \u0644\u064E\u0647\u064E\u0628\u064D\u06E2"
          }
        ],
        "uz": `"\u0646\u064E\u0627\u0631\u064B\u0627 \u0630\u064E\u0627\u062A\u064E" da tanvin fatha dan keyin \u0630 keladi: tanvin yashiriladi, g'unna bilan "naaron zaata" deyiladi.`
      },
      {
        "surah": 90,
        "ayah": 4,
        "segments": [
          {
            "t": "\u0644\u064E\u0642\u064E\u062F\u0652 \u062E\u064E\u0644\u064E\u0642\u0652\u0646\u064E\u0627 "
          },
          {
            "t": "\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E",
            "rule": "ikhfa"
          },
          {
            "t": " \u0641\u0650\u0649 \u0643\u064E\u0628\u064E\u062F\u064D"
          }
        ],
        "uz": `"\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E" da \u0646 dan keyin \u0633: nun yashiriladi va g'unna bilan o'qiladi.`
      }
    ]
  },
  {
    "id": "izhar",
    "name": "Izhor",
    "arName": "\u0625\u0650\u0638\u0652\u0647\u064E\u0627\u0631",
    "color": "#c0392b",
    "summary": "Sukunli nun yoki tanvindan keyin tomoq harflari (\u0621 \u0647 \u0639 \u062D \u063A \u062E) kelsa, nun aniq va g'unnasiz aytiladi.",
    "letters": "\u0621 \u0647 \u0639 \u062D \u063A \u062E",
    "howTo": [
      `Izhor "ochiq aytish" degani. Sukunli \u0646\u0652 yoki tanvindan keyin tomoq (halq) harflaridan biri kelsa, nun hech qanday o'zgarishsiz, aniq "n" deb o'qiladi.`,
      "Tomoq harflari oltita: \u0621 \u0647 \u0639 \u062D \u063A \u062E. Nun va bu harflarning makhrajlari bir-biridan uzoq bo'lgani uchun nun yashirin yoki qo'shilib ketmaydi, shuning uchun aniq eshitiladi.",
      `Misol: "\u0645\u064E\u0646\u0652 \u0622\u0645\u064E\u0646\u064E" (man-aamana), "\u0639\u064E\u0646\u0652\u0647\u064F" (an-hu), "\u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E" (an-amta). Nunni aniq ayting, lekin ortiqcha g'unna qilmang, nun qisqa bo'lsin.`,
      "Bu eng oson qoida: nunni to'g'ri, toza o'qish kifoya."
    ],
    "examples": [
      {
        "surah": 108,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0641\u064E\u0635\u064E\u0644\u0651\u0650 \u0644\u0650\u0631\u064E\u0628\u0651\u0650\u0643\u064E "
          },
          {
            "t": "\u0648\u064E\u0671\u0646\u0652\u062D\u064E\u0631\u0652",
            "rule": "izhar"
          }
        ],
        "uz": `"\u0648\u064E\u0671\u0646\u0652\u062D\u064E\u0631\u0652" da sukunli \u0646 dan keyin \u062D keladi: nun aniq o'qiladi, "vanhar".`
      },
      {
        "surah": 111,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0645\u064E\u0627\u0653 \u0623\u064E\u063A\u0652\u0646\u064E\u0649\u0670 "
          },
          {
            "t": "\u0639\u064E\u0646\u0652\u0647\u064F",
            "rule": "izhar"
          },
          {
            "t": " \u0645\u064E\u0627\u0644\u064F\u0647\u064F\u06E5 \u0648\u064E\u0645\u064E\u0627 \u0643\u064E\u0633\u064E\u0628\u064E"
          }
        ],
        "uz": '"\u0639\u064E\u0646\u0652\u0647\u064F" da \u0646 sukunli, keyin \u0647: nun aniq aytiladi, "an-hu".'
      },
      {
        "surah": 1,
        "ayah": 7,
        "segments": [
          {
            "t": "\u0635\u0650\u0631\u064E\u0670\u0637\u064E \u0671\u0644\u0651\u064E\u0630\u0650\u064A\u0646\u064E "
          },
          {
            "t": "\u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E",
            "rule": "izhar"
          },
          {
            "t": " \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652 \u063A\u064E\u064A\u0652\u0631\u0650 \u0671\u0644\u0652\u0645\u064E\u063A\u0652\u0636\u064F\u0648\u0628\u0650 \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652 \u0648\u064E\u0644\u064E\u0627 \u0671\u0644\u0636\u0651\u064E\u0627\u0653\u0644\u0651\u0650\u064A\u0646\u064E"
          }
        ],
        "uz": `"\u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E" da \u0646 sukunli, keyin \u0639: nun aniq aytiladi, "an'amta".`
      },
      {
        "surah": 92,
        "ayah": 5,
        "segments": [
          {
            "t": "\u0641\u064E\u0623\u064E\u0645\u0651\u064E\u0627 "
          },
          {
            "t": "\u0645\u064E\u0646\u0652 \u0623\u064E\u0639\u0652\u0637\u064E\u0649\u0670",
            "rule": "izhar"
          },
          {
            "t": " \u0648\u064E\u0671\u062A\u0651\u064E\u0642\u064E\u0649\u0670"
          }
        ],
        "uz": `"\u0645\u064E\u0646\u0652 \u0623\u064E\u0639\u0652\u0637\u064E\u0649\u0670" da sukunli \u0646 dan keyin hamza (\u0623): nun aniq aytiladi, "man a'to".`
      }
    ]
  },
  {
    "id": "madd",
    "name": "Madd",
    "arName": "\u0645\u064E\u062F\u0651",
    "color": "#d4a017",
    "summary": "Madd harflari (\u0627 \u0648 \u064A) cho'ziladi: asosiy madd 2 harakat, sababli maddlar 4-6 harakatgacha cho'ziladi.",
    "letters": "\u0627 \u0648 \u064A",
    "howTo": [
      `Madd "cho'zish" degani. Cho'zuvchi harflar uchta: alif (\u0627) fatha dan keyin, vov (\u0648) damma dan keyin sukunli, ya (\u064A) kasra dan keyin sukunli. Ular "aa, uu, ii" deb cho'ziladi.`,
      "Asl (tabiiy) madd 2 harakat, ya'ni ikki barmoqni yumib ochish vaqti kabi. Bu hamzasiz va sukunsiz oddiy cho'zish.",
      "Agar madd harfidan keyin hamza kelsa, madd uzayadi. Bir so'z ichida bo'lsa (masalan \u062C\u064E\u0622\u0621\u064E) muttasil madd, 4 harakat. Ikki so'z orasida bo'lsa (masalan \u0625\u0650\u0646\u064E\u0651\u0622 \u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u0646\u064E\u0670\u0643\u064E) munfasil madd, bu ham 4 harakat. Hanafiy qiroatda ham shunday 4 harakat tavsiya etiladi.",
      "To'xtaganda (waqf) so'z oxiridagi harf sukunli bo'lsa (masalan \u0671\u0644\u0652\u0639\u064E\u0670\u0644\u064E\u0645\u0650\u064A\u0646\u064E), madd arid lissukun bo'ladi: 2, 4 yoki 6 harakatgacha cho'zish mumkin. Doim bir xil ritmda cho'zing."
    ],
    "examples": [
      {
        "surah": 110,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0625\u0650\u0630\u064E\u0627 "
          },
          {
            "t": "\u062C\u064E\u0627\u0653\u0621\u064E",
            "rule": "madd"
          },
          {
            "t": " \u0646\u064E\u0635\u0652\u0631\u064F \u0671\u0644\u0644\u0651\u064E\u0647\u0650 \u0648\u064E\u0671\u0644\u0652\u0641\u064E\u062A\u0652\u062D\u064F"
          }
        ],
        "uz": `"\u062C\u064E\u0622\u0621\u064E" da alifdan keyin hamza bir so'z ichida: bu muttasil madd, 4 harakat cho'ziladi.`
      },
      {
        "surah": 108,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0625\u0650\u0646\u0651\u064E\u0627\u0653 \u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u0646\u064E\u0670\u0643\u064E",
            "rule": "madd"
          },
          {
            "t": " \u0671\u0644\u0652\u0643\u064E\u0648\u0652\u062B\u064E\u0631\u064E"
          }
        ],
        "uz": `"\u0625\u0650\u0646\u064E\u0651\u0622 \u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u0646\u064E\u0670\u0643\u064E" da alif oxirida, keyingi so'z hamza bilan boshlanadi: munfasil madd, 4 harakat.`
      },
      {
        "surah": 1,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u0631\u064E\u0628\u0651\u0650 "
          },
          {
            "t": "\u0671\u0644\u0652\u0639\u064E\u0670\u0644\u064E\u0645\u0650\u064A\u0646\u064E",
            "rule": "madd"
          }
        ],
        "uz": `"\u0671\u0644\u0652\u0639\u064E\u0670\u0644\u064E\u0645\u0650\u064A\u0646\u064E" da tabiiy madd (\u0639\u064E\u0627) bor, to'xtaganda esa "ya" dan keyin sukun bo'lgani uchun yana madd arid lissukun (2, 4 yoki 6 harakat).`
      },
      {
        "surah": 114,
        "ayah": 2,
        "segments": [
          {
            "t": "\u0645\u064E\u0644\u0650\u0643\u0650 "
          },
          {
            "t": "\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "rule": "madd"
          }
        ],
        "uz": `"\u0671\u0644\u0646\u064E\u0651\u0627\u0633\u0650" da alif fatha dan keyin keladi, sababsiz: asl madd, 2 harakat cho'ziladi.`
      }
    ]
  },
  {
    "id": "ghunna",
    "name": "G'unna",
    "arName": "\u063A\u064F\u0646\u064E\u0651\u0629",
    "color": "#16a085",
    "summary": "Shaddali nun va shaddali mim burunga ovoz bilan, 2 harakat davomida o'qiladi.",
    "letters": "\u0646 \u0645",
    "howTo": [
      "G'unna burun orqali chiqadigan yoqimli, yumshoq ovoz. U nun va mim harflarida bor. Shaddali \u0646 (\u0646\u0651) va shaddali \u0645 (\u0645\u0651) da g'unna eng kuchli bo'ladi.",
      "Masalan \u0625\u0650\u0646\u064E\u0651 (inna), \u062B\u064F\u0645\u064E\u0651 (summa), \u0639\u064E\u0645\u064E\u0651 (amma). Bu so'zlarda nun yoki mimni ikki harakat (taxminan bir soniya) davomida burundan cho'zib, ovozni chiqarasiz.",
      "O'qishda burningizni yarim yoping, ovoz burundan chiqayotganini his qiling. G'unna ovozni yo'qotmasdan, tekis davom etsin va keyingi harakatga silliq o'tsin.",
      "G'unnani qisqa qilib qo'ysangiz, qoida buziladi. Uzoq cho'zib yubormang ham: aniq ikki harakat."
    ],
    "examples": [
      {
        "surah": 108,
        "ayah": 3,
        "segments": [
          {
            "t": "\u0625\u0650\u0646\u0651\u064E",
            "rule": "ghunna"
          },
          {
            "t": " \u0634\u064E\u0627\u0646\u0650\u0626\u064E\u0643\u064E \u0647\u064F\u0648\u064E \u0671\u0644\u0652\u0623\u064E\u0628\u0652\u062A\u064E\u0631\u064F"
          }
        ],
        "uz": `"\u0625\u0650\u0646\u064E\u0651" dagi shaddali \u0646 da burundan 2 harakat g'unna chiqadi: "inna".`
      },
      {
        "surah": 102,
        "ayah": 4,
        "segments": [
          {
            "t": "\u062B\u064F\u0645\u0651\u064E",
            "rule": "ghunna"
          },
          {
            "t": " \u0643\u064E\u0644\u0651\u064E\u0627 \u0633\u064E\u0648\u0652\u0641\u064E \u062A\u064E\u0639\u0652\u0644\u064E\u0645\u064F\u0648\u0646\u064E"
          }
        ],
        "uz": `"\u062B\u064F\u0645\u064E\u0651" dagi shaddali \u0645 da burundan 2 harakat g'unna chiqadi: "summa".`
      },
      {
        "surah": 78,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0639\u064E\u0645\u0651\u064E",
            "rule": "ghunna"
          },
          {
            "t": " \u064A\u064E\u062A\u064E\u0633\u064E\u0627\u0653\u0621\u064E\u0644\u064F\u0648\u0646\u064E"
          }
        ],
        "uz": `"\u0639\u064E\u0645\u064E\u0651" dagi shaddali \u0645 da burundan 2 harakat g'unna chiqadi: "amma".`
      },
      {
        "surah": 97,
        "ayah": 1,
        "segments": [
          {
            "t": "\u0625\u0650\u0646\u0651\u064E\u0627\u0653",
            "rule": "ghunna"
          },
          {
            "t": " \u0623\u064E\u0646\u0632\u064E\u0644\u0652\u0646\u064E\u0670\u0647\u064F \u0641\u0650\u0649 \u0644\u064E\u064A\u0652\u0644\u064E\u0629\u0650 \u0671\u0644\u0652\u0642\u064E\u062F\u0652\u0631\u0650"
          }
        ],
        "uz": `"\u0625\u0650\u0646\u064E\u0651\u0622" dagi shaddali \u0646 da g'unna bor: "innaa", undan keyin alif ham cho'ziladi.`
      }
    ]
  }
];
export {
  harakat,
  letters,
  tajweedRules
};
