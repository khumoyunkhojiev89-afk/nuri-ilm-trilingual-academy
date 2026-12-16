const ruPath = [
  {
    level: "A0",
    title: "Kirill alifbosi va birinchi so'zlar",
    goals: [
      "Rus alifbosining 33 harfini o'qish va yozishni o'rganish",
      "\u042B, \u0429, \u0426, \u0416, \u0428, \u042C, \u042A kabi qiyin tovushlarni to'g'ri talaffuz qilish",
      "Urg'u (udarenie) nima ekanini va so'zlarda urg'uni belgilashni bilish",
      "Salomlashish, xayrlashish va o'zini tanishtirish iboralarini aytish",
      `Birdan o'ngacha (1-10) sanash va "men, sen, u" olmoshlarini bilish`,
      "Taxminan 80 ta eng zarur so'zni yod olish"
    ]
  },
  {
    level: "A1",
    title: "Kundalik hayot: oddiy gaplar",
    goals: [
      "Ot jinsi (muzhskoy, jenskiy, sredniy) va ko'plik shaklini farqlash",
      `Hozirgi zamonda "bo'lmoq" fe'li tushib qolishini bilish (\u042F \u0432\u0440\u0430\u0447)`,
      "Birinchi va ikkinchi tuslanishdagi fe'llarni hozirgi zamonda tuslash",
      "Bozor, transport va poliklinikada oddiy savol berish va javob olish",
      "Savol so'zlari (\u043A\u0442\u043E, \u0447\u0442\u043E, \u0433\u0434\u0435, \u043A\u0443\u0434\u0430, \u043A\u043E\u0433\u0434\u0430, \u0441\u043A\u043E\u043B\u044C\u043A\u043E) bilan gap tuzish",
      'Inkor gaplar (\u043D\u0435, \u043D\u0435\u0442) va "Siz/sen" (\u0412\u044B/\u0442\u044B) odobini ishlatish',
      "Taxminan 250 ta so'z va 5 ta qisqa dialogni o'zlashtirish"
    ]
  },
  {
    level: "A2",
    title: "Hayotiy vaziyatlar va kelishiklar",
    goals: [
      "O'tgan va kelasi zamonni (\u0431\u044B\u043B/\u0431\u044B\u043B\u0430, \u0431\u0443\u0434\u0443 \u0434\u0435\u043B\u0430\u0442\u044C) ishlatish",
      "Qaratqich, tushum, o'rin-payt, jo'nalish va vosita kelishiklarini amaliy iboralarda qo'llash",
      "Harakat fe'llari \u0438\u0434\u0442\u0438 / \u0435\u0445\u0430\u0442\u044C va \u0445\u043E\u0434\u0438\u0442\u044C / \u0435\u0437\u0434\u0438\u0442\u044C farqini tushunish",
      "Shifokorga o'z holatini tushuntirish va dori retseptini tushunish",
      "Mehmonga taklif qilish, taklifni qabul qilish va rad etish",
      "Telefonda suhbat yuritish va xabar qoldirish",
      "Taxminan 600 ta so'zni faol yoki passiv bilish"
    ]
  },
  {
    level: "B1",
    title: "Erkin muloqot va mustaqil o'qish",
    goals: [
      "Kundalik mavzularda 5-10 gapdan iborat bog'langan nutq tuzish",
      "Sifat va otni jins, son, kelishik bo'yicha moslashtirish",
      "Murakkab gaplar (\u043F\u043E\u0442\u043E\u043C\u0443 \u0447\u0442\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443, \u0435\u0441\u043B\u0438, \u043A\u043E\u0433\u0434\u0430, \u0447\u0442\u043E\u0431\u044B) bilan fikr bildirish",
      "Qisqa matn, e'lon va yo'riqnomalarni tushunib o'qish",
      "Ish, ta'lim, sog'liq va oila haqida o'z fikrini ayta olish",
      "Rus tilida telefon va rasmiy joylarda ishonchli muomala qilish",
      "Taxminan 1200 ta so'z bilan ishlash"
    ]
  }
];
const ruAlphabet = [
  { upper: "\u0410", lower: "\u0430", name: "a", sound: `a (o'zbekcha "a" kabi, urg'usiz o'rinda "o" ga yaqin)`, example: "\u0430\u0440\u0431\u0443\u0301\u0437", exampleUz: "tarvuz" },
  { upper: "\u0411", lower: "\u0431", name: "be", sound: `b (o'zbekcha "b")`, example: "\u0431\u0430\u043D\u0430\u0301\u043D", exampleUz: "banan" },
  { upper: "\u0412", lower: "\u0432", name: "ve", sound: `v (o'zbekcha "v")`, example: "\u0432\u043E\u0434\u0430\u0301", exampleUz: "suv" },
  { upper: "\u0413", lower: "\u0433", name: "ge", sound: `g (o'zbekcha "g" kabi, "g'" emas)`, example: "\u0433\u0430\u0437\u0435\u0301\u0442\u0430", exampleUz: "gazeta" },
  { upper: "\u0414", lower: "\u0434", name: "de", sound: `d (o'zbekcha "d")`, example: "\u0434\u043E\u0440\u043E\u0301\u0433\u0430", exampleUz: "yo'l" },
  { upper: "\u0415", lower: "\u0435", name: "ye", sound: `ye (so'z boshida va unlidan keyin), yumshoq undoshdan keyin "e"`, example: "\u0435\u0301\u0434\u0430", exampleUz: "ovqat" },
  { upper: "\u0401", lower: "\u0451", name: "yo", sound: "yo (doim urg'uli; ustidagi nuqta urg'u o'rnini bosadi)", example: "\u0451\u043B\u043A\u0430", exampleUz: "archa" },
  { upper: "\u0416", lower: "\u0436", name: "je", sound: `j (o'zbekcha "j" emas, qalinroq "zh", frantsuzcha "jour" kabi)`, example: "\u0436\u0435\u043D\u0430\u0301", exampleUz: "xotin" },
  { upper: "\u0417", lower: "\u0437", name: "ze", sound: `z (o'zbekcha "z")`, example: "\u0437\u0438\u043C\u0430\u0301", exampleUz: "qish" },
  { upper: "\u0418", lower: "\u0438", name: "i", sound: `i (cho'ziqroq, o'zbekcha "i" ga yaqin)`, example: "\u0438\u0433\u0440\u0430\u0301", exampleUz: "o'yin" },
  { upper: "\u0419", lower: "\u0439", name: "i kratkoye (qisqa i)", sound: `y (o'zbekcha "y" kabi, unlidan keyin)`, example: "\u0439\u043E\u0301\u0433\u0443\u0440\u0442", exampleUz: "yogurt" },
  { upper: "\u041A", lower: "\u043A", name: "ka", sound: `k (o'zbekcha "k", nafassiz)`, example: "\u043A\u043D\u0438\u0301\u0433\u0430", exampleUz: "kitob" },
  { upper: "\u041B", lower: "\u043B", name: "el", sound: 'l (qalin "l", til uchi tishga tegadi)', example: "\u043B\u0443\u043D\u0430\u0301", exampleUz: "oy" },
  { upper: "\u041C", lower: "\u043C", name: "em", sound: `m (o'zbekcha "m")`, example: "\u043C\u043E\u043B\u043E\u043A\u043E\u0301", exampleUz: "sut" },
  { upper: "\u041D", lower: "\u043D", name: "en", sound: `n (o'zbekcha "n")`, example: "\u043D\u0435\u0301\u0431\u043E", exampleUz: "osmon" },
  { upper: "\u041E", lower: "\u043E", name: "o", sound: `o (urg'uli "o", urg'usizda "a" ga o'tadi)`, example: "\u043E\u043A\u043D\u043E\u0301", exampleUz: "deraza" },
  { upper: "\u041F", lower: "\u043F", name: "pe", sound: `p (o'zbekcha "p")`, example: "\u043F\u0430\u0301\u043F\u0430", exampleUz: "dada" },
  { upper: "\u0420", lower: "\u0440", name: "er", sound: `r (tilni titratib, o'zbekcha "r" kabi, lekin kuchliroq)`, example: "\u0440\u0435\u043A\u0430\u0301", exampleUz: "daryo" },
  { upper: "\u0421", lower: "\u0441", name: "es", sound: `s (o'zbekcha "s")`, example: "\u0441\u0435\u0441\u0442\u0440\u0430\u0301", exampleUz: "opa / singil" },
  { upper: "\u0422", lower: "\u0442", name: "te", sound: `t (o'zbekcha "t")`, example: "\u0442\u0435\u0442\u0440\u0430\u0301\u0434\u044C", exampleUz: "daftar" },
  { upper: "\u0423", lower: "\u0443", name: "u", sound: `u (o'zbekcha "u")`, example: "\u0443\u0301\u0442\u0440\u043E", exampleUz: "ertalab" },
  { upper: "\u0424", lower: "\u0444", name: "ef", sound: `f (o'zbekcha "f")`, example: "\u0444\u0440\u0443\u0301\u043A\u0442\u044B", exampleUz: "mevalar" },
  { upper: "\u0425", lower: "\u0445", name: "xa", sound: `x (o'zbekcha "x" kabi, "xona" dagi tovush)`, example: "\u0445\u043E\u0440\u043E\u0448\u043E\u0301", exampleUz: "yaxshi" },
  { upper: "\u0426", lower: "\u0446", name: "se (tse)", sound: `ts (bitta tovush, o'zbekcha "s" + "t" qo'shilgan; "tsex")`, example: "\u0446\u0435\u043D\u0430\u0301", exampleUz: "narx" },
  { upper: "\u0427", lower: "\u0447", name: "che", sound: `ch (o'zbekcha "ch" ga o'xshash, doim yumshoq)`, example: "\u0447\u0430\u0441\u044B\u0301", exampleUz: "soat" },
  { upper: "\u0428", lower: "\u0448", name: "sha", sound: 'sh (qalin "sh", til orqaga tortiladi)', example: "\u0448\u043A\u043E\u0301\u043B\u0430", exampleUz: "maktab" },
  { upper: "\u0429", lower: "\u0449", name: "shcha", sound: 'shch (uzun yumshoq "sh", "sh"+"ch")', example: "\u0449\u0451\u0442\u043A\u0430", exampleUz: "cho'tka" },
  { upper: "\u042A", lower: "\u044A", name: "qattiq belgi (tvyordiy znak)", sound: "tovush yo'q: undosh bilan unli orasida kichik uzilish", example: "\u043F\u043E\u0434\u044A\u0435\u0301\u0437\u0434", exampleUz: "kirish yo'lagi (podyezd)" },
  { upper: "\u042B", lower: "\u044B", name: "\u044B", sound: `qalin "i" (til orqaga, lablar cho'zilmaydi)`, example: "\u0440\u044B\u0301\u0431\u0430", exampleUz: "baliq" },
  { upper: "\u042C", lower: "\u044C", name: "yumshoq belgi (myagkiy znak)", sound: "tovush yo'q: oldingi undoshni yumshatadi", example: "\u0441\u0435\u043C\u044C\u044F\u0301", exampleUz: "oila" },
  { upper: "\u042D", lower: "\u044D", name: "e", sound: `e (ochiq, o'zbekcha "e" kabi)`, example: "\u044D\u0301\u0442\u043E", exampleUz: "bu" },
  { upper: "\u042E", lower: "\u044E", name: "yu", sound: `yu (so'z boshida), undoshdan keyin yumshoq "yu"`, example: "\u044E\u0301\u0431\u043A\u0430", exampleUz: "yubka" },
  { upper: "\u042F", lower: "\u044F", name: "ya", sound: `ya (so'z boshida), undoshdan keyin yumshoq "ya"`, example: "\u044F\u0301\u0431\u043B\u043E\u043A\u043E", exampleUz: "olma" }
];
const ruSoundDrills = [
  {
    letter: "\u044B",
    title: '\u042B harfi: qalin "i"',
    tip: `\u042B o'zbek tilida alohida harf emas, lekin "qiz", "qish" so'zlaridagi "i" unga juda yaqin. Tilni orqaga torting, lablarni tabassum qilmasdan, tinch qoldiring va "i" deng. \u042B hech qachon so'z boshida kelmaydi. \u042B dan oldin yumshoq undosh turmaydi: "\u043C\u044B" (biz) va "\u043C\u0438" (mi) turlicha eshitiladi.`,
    words: [
      { ru: "\u043C\u044B", uz: "biz", phon: "my" },
      { ru: "\u0440\u044B\u0301\u0431\u0430", uz: "baliq", phon: "RY-ba" },
      { ru: "\u0441\u044B\u043D", uz: "o'g'il", phon: "syn" },
      { ru: "\u0434\u044B\u043C", uz: "tutun", phon: "dym" },
      { ru: "\u0441\u044B\u0301\u0440", uz: "pishloq", phon: "syr" },
      { ru: "\u0432\u044B", uz: "siz", phon: "vy" }
    ]
  },
  {
    letter: "\u0449",
    title: '\u0429 harfi: uzun yumshoq "sh"',
    tip: `\u0429 - uzun, yumshoq "sh" ("shch" ga o'xshaydi). Tilning o'rta qismini tanglayga yaqinlashtirib, "shsh" deb cho'zing, ohirida ozgina "ch" eshitilishi mumkin. O'zbekcha "sh" dan farqi: \u0429 ancha yumshoq va uzunroq. \u0429 dan keyin doim "\u0430", "\u0443", "\u0435", "\u0438" yoziladi (\u044F, \u044E emas).`,
    words: [
      { ru: "\u0431\u043E\u0440\u0449", uz: "borsh (sho'rva)", phon: "borshsh" },
      { ru: "\u0449\u0451\u0442\u043A\u0430", uz: "cho'tka", phon: "SHSHYOT-ka" },
      { ru: "\u0449\u0443\u0301\u043A\u0430", uz: "cho'rtanbaliq", phon: "SHSHU-ka" },
      { ru: "\u0438\u0301\u0449\u0435\u0442", uz: "qidiryapti", phon: "I-shshit" },
      { ru: "\u043E\u0432\u043E\u0449\u0438\u0301", uz: "sabzavotlar", phon: "o-va-SHSHI" }
    ]
  },
  {
    letter: "\u0446",
    title: '\u0426 harfi: bitta "ts" tovushi',
    tip: `\u0426 ikki tovush emas, bitta qisqa "ts". Tilni "t" holatiga qo'yib, darrov "s" ga o'ting: o'zbekcha "sirk" so'zidagi kabi, lekin boshida "t" bor. "\u0446" doim qalin hisoblanadi: "\u0446\u0438\u0440\u043A" so'zida ham "\u0438" ga qaramay "ts" qalin eshitiladi.`,
    words: [
      { ru: "\u0446\u0435\u043D\u0430\u0301", uz: "narx", phon: "tse-NA" },
      { ru: "\u0446\u0432\u0435\u0442\u043E\u0301\u043A", uz: "gul", phon: "tsvi-TOK" },
      { ru: "\u043A\u0443\u0301\u0440\u0438\u0446\u0430", uz: "tovuq", phon: "KU-ri-tsa" },
      { ru: "\u043F\u0442\u0438\u0301\u0446\u0430", uz: "qush", phon: "PTI-tsa" },
      { ru: "\u0446\u0438\u0440\u043A", uz: "sirk", phon: "tsirk" },
      { ru: "\u0443\u0301\u043B\u0438\u0446\u0430", uz: "ko'cha", phon: "U-li-tsa" }
    ]
  },
  {
    letter: "\u0436",
    title: '\u0416 harfi: qalin "j"',
    tip: `\u0416 - o'zbekcha "j" (jahon) emas. Tilning uchini tanglay tomon buring (qalin "sh" holati), ovoz bilan "zh" deng. "\u0448" ning jarangli juftligi: \u0448 (sh) jarangsiz, \u0436 (zh) jarangli. So'z oxirida \u0436 jarangsiz "sh" bo'lib eshitiladi: "\u043D\u043E\u0436" - "nosh".`,
    words: [
      { ru: "\u0436\u0435\u043D\u0430\u0301", uz: "xotin", phon: "zhe-NA" },
      { ru: "\u0436\u0438\u0442\u044C", uz: "yashamoq", phon: "zhit" },
      { ru: "\u0436\u0430\u0301\u0440\u043A\u043E", uz: "issiq (havo)", phon: "ZHAR-ka" },
      { ru: "\u043D\u043E\u0436", uz: "pichoq", phon: "nosh" },
      { ru: "\u0440\u0430\u0301\u043D\u044C\u0448\u0435", uz: "ilgari", phon: "RAN-she" },
      { ru: "\u043E\u0301\u0447\u0435\u043D\u044C", uz: "juda", phon: "O-chin" }
    ]
  },
  {
    letter: "\u0448",
    title: '\u0428 harfi: qalin "sh"',
    tip: `\u0428 o'zbekcha "sh" ga o'xshaydi, lekin qalinroq: til orqaga tortiladi, lablar oldinga ozgina cho'ziladi. "\u0428" dan keyingi "\u0438" aslida "\u044B" kabi eshitiladi: "\u0448\u0438\u0301\u043D\u0430" - "shyna". "\u0428" doim qalin, yumshatilmaydi.`,
    words: [
      { ru: "\u0448\u043A\u043E\u0301\u043B\u0430", uz: "maktab", phon: "SHKO-la" },
      { ru: "\u0448\u0430\u0301\u043F\u043A\u0430", uz: "bosh kiyim", phon: "SHAP-ka" },
      { ru: "\u0448\u0435\u0441\u0442\u044C", uz: "olti", phon: "shest" },
      { ru: "\u0445\u043E\u0440\u043E\u0448\u043E\u0301", uz: "yaxshi", phon: "xa-ra-SHO" },
      { ru: "\u043C\u0430\u0448\u0438\u0301\u043D\u0430", uz: "mashina", phon: "ma-SHY-na" },
      { ru: "\u043D\u0443\u0301\u0436\u0435\u043D", uz: "kerak", phon: "NU-zhen" }
    ]
  },
  {
    letter: "\u044C",
    title: "\u042C (yumshoq belgi): yumshoq undosh",
    tip: `Yumshoq belgi o'zi tovush bermaydi, oldingi undoshni yumshatadi: til o'rta qismi tanglayga ko'tariladi, xuddi "t" dan keyin "y" ni yengil aytganday. O'zbek tilida bunday farq yo'q, shuning uchun "\u043C\u0430\u0442" (mat) va "\u043C\u0430\u0442\u044C" (mat') ni solishtirib mashq qiling. "\u042C" so'z oxirida, so'z o'rtasida ("\u043F\u0430\u043B\u044C\u0442\u043E") va "\u044C+\u044F/\u0435/\u0451/\u044E" birikmasida ("\u0441\u0435\u043C\u044C\u044F") uchraydi.`,
    words: [
      { ru: "\u043C\u0430\u0442\u044C", uz: "ona", phon: "mat'" },
      { ru: "\u0434\u0435\u043D\u044C", uz: "kun", phon: "den'" },
      { ru: "\u0441\u043E\u043B\u044C", uz: "tuz", phon: "sol'" },
      { ru: "\u043F\u0430\u043B\u044C\u0442\u043E\u0301", uz: "palto", phon: "pal'-TO" },
      { ru: "\u0441\u0435\u043C\u044C\u044F\u0301", uz: "oila", phon: "sim'-YA" },
      { ru: "\u0443\u0447\u0438\u0301\u0442\u0435\u043B\u044C", uz: "o'qituvchi", phon: "u-CHI-til'" }
    ]
  },
  {
    letter: "\u044A",
    title: "\u042A (qattiq belgi): kichik pauza",
    tip: `Qattiq belgi juda kam uchraydi. U undosh bilan "\u0435, \u0451, \u044E, \u044F" orasida turib, ularni "ye, yo, yu, ya" deb alohida aytishga undaydi: oldingi undoshdan keyin juda qisqa uzilish bo'ladi. O'zbek tilidagi "ma'no", "sa'y" so'zlaridagi tutuq belgisi (') ga o'xshaydi.`,
    words: [
      { ru: "\u043F\u043E\u0434\u044A\u0435\u0301\u0437\u0434", uz: "kirish yo'lagi", phon: "pad-YEST" },
      { ru: "\u043E\u0431\u044A\u044F\u0441\u043D\u0438\u0301\u0442\u044C", uz: "tushuntirmoq", phon: "ab-yis-NIT'" },
      { ru: "\u043E\u0431\u044A\u0435\u0301\u043C", uz: "hajm", phon: "ab-YOM" },
      { ru: "\u0441\u044A\u0435\u0441\u0442\u044C", uz: "yeb bitirmoq", phon: "s-YEST'" },
      { ru: "\u0432\u044A\u0435\u0437\u0434", uz: "kirish (transport)", phon: "v-YEST" }
    ]
  },
  {
    letter: "\u0440",
    title: '\u0420 harfi: titroq "r"',
    tip: `Rus "\u0440" - til uchi titraydigan "r", o'zbekcha "r" ga o'xshaydi, lekin kuchliroq va uzoqroq. Tilning uchini yuqori tishlar orqasidagi do'nglikka qo'ying va havo bilan 2-3 marta titrating. Avval "dr-dr-dr" deb mashq qiling, keyin "r" ni yolg'iz ayting.`,
    words: [
      { ru: "\u0440\u0435\u043A\u0430\u0301", uz: "daryo", phon: "ri-KA" },
      { ru: "\u0440\u044B\u0301\u043D\u043E\u043A", uz: "bozor", phon: "RY-nak" },
      { ru: "\u0440\u0430\u0431\u043E\u0301\u0442\u0430", uz: "ish", phon: "ra-BO-ta" },
      { ru: "\u0442\u0440\u0443\u0301\u0434\u043D\u044B\u0439", uz: "qiyin", phon: "TRUD-nyy" },
      { ru: "\u0445\u043E\u0440\u043E\u0448\u043E\u0301", uz: "yaxshi", phon: "xa-ra-SHO" },
      { ru: "\u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E", uz: "rahmat", phon: "spa-SI-ba" }
    ]
  },
  {
    letter: "\u0445",
    title: `\u0425 harfi: o'zbekcha "x"`,
    tip: `Rus "\u0445" o'zbekcha "x" ("xona", "xalq") bilan deyarli bir xil: tilning orqasi bilan yumshoq tanglay orasidan havo sirg'alib o'tadi. Uni "h" (havo) yoki "q" deb aytmang. "\u0425" so'z oxirida ham aniq eshitilishi kerak.`,
    words: [
      { ru: "\u0445\u043B\u0435\u0431", uz: "non", phon: "xleb" },
      { ru: "\u0445\u043E\u0440\u043E\u0448\u043E\u0301", uz: "yaxshi", phon: "xa-ra-SHO" },
      { ru: "\u0445\u043E\u0434\u0438\u0301\u0442\u044C", uz: "yurmoq", phon: "xa-DIT'" },
      { ru: "\u0443\u0301\u0445\u043E", uz: "quloq", phon: "U-xa" },
      { ru: "\u0442\u0438\u0301\u0445\u043E", uz: "sekin / jim", phon: "TI-xa" },
      { ru: "\u043C\u0443\u0301\u0445\u0430", uz: "pashsha", phon: "MU-xa" }
    ]
  },
  {
    letter: "\u0447",
    title: '\u0427 harfi: doim yumshoq "ch"',
    tip: `\u0427 o'zbekcha "ch" ga o'xshaydi, lekin doim yumshoq: tilning o'rta qismi tanglayga ko'tarilgan bo'ladi. "\u0427" dan keyin "\u044B", "\u044F", "\u044E" yozilmaydi: faqat "\u0430", "\u0443", "\u0438". "\u0427\u0442\u043E" so'zi "shto", "\u043A\u043E\u043D\u0435\u0447\u043D\u043E" so'zi "kaneshna" deb o'qiladi (istisno).`,
    words: [
      { ru: "\u0447\u0430\u0439", uz: "choy", phon: "chay" },
      { ru: "\u0447\u0430\u0441", uz: "soat", phon: "chas" },
      { ru: "\u0447\u0435\u043B\u043E\u0432\u0435\u0301\u043A", uz: "odam", phon: "chi-la-VEK" },
      { ru: "\u043E\u0301\u0447\u0435\u043D\u044C", uz: "juda", phon: "O-chin" },
      { ru: "\u0443\u0447\u0438\u0301\u0442\u0435\u043B\u044C", uz: "o'qituvchi", phon: "u-CHI-til'" },
      { ru: "\u043A\u043E\u043D\u0435\u0301\u0447\u043D\u043E", uz: "albatta", phon: "ka-NESH-na" }
    ]
  },
  {
    letter: "urg'u",
    title: "Urg'u (udarenie): rus tilining yuragi",
    tip: `Rus tilida urg'u erkin: har so'zda boshqa bo'g'inga tushishi mumkin, o'zbek tilidagidek odatda oxirgi bo'g'inga emas. Urg'uli unli cho'ziq, kuchli va baland aytiladi, urg'usizlari qisqa va zaif. Har yangi so'zni urg'u bilan yodlang: "\u0437\u0430\u0301\u043C\u043E\u043A" (qasr) va "\u0437\u0430\u043C\u043E\u0301\u043A" (qulf) turli so'zlar! \u0401 harfi doim urg'uli.`,
    words: [
      { ru: "\u043C\u043E\u043B\u043E\u043A\u043E\u0301", uz: "sut (urg'u oxirida)", phon: "ma-la-KO" },
      { ru: "\u0432\u043E\u0301\u0434\u0430", uz: "suv (urg'u boshida)", phon: "va-DA" },
      { ru: "\u0437\u0430\u0301\u043C\u043E\u043A", uz: "qasr", phon: "ZA-mak" },
      { ru: "\u0437\u0430\u043C\u043E\u0301\u043A", uz: "qulf", phon: "za-MOK" },
      { ru: "\u0440\u0443\u0301\u043A\u0438", uz: "qo'llar", phon: "RU-ki" },
      { ru: "\u0440\u0443\u043A\u0438\u0301", uz: "qo'lning (egalik)", phon: "ru-KI" }
    ]
  },
  {
    letter: "akanye",
    title: "Unlilarning qisqarishi (akanye)",
    tip: `Urg'usiz "\u043E" va "\u0430" qisqa "a" kabi o'qiladi: "\u043C\u043E\u043B\u043E\u043A\u043E\u0301" - "malaKO", "\u0432\u043E\u0434\u0430\u0301" - "vaDA". Urg'usiz "\u0435" va "\u044F" "i" ga o'xshash eshitiladi: "\u0440\u0435\u043A\u0430\u0301" - "riKA". O'zbek tilida unli o'qilgandek yozilganidan farqli, rus tilida yozuv va o'qilish farqlanadi. Urg'uga tayaning: urg'uli bo'g'inni kuchli ayting, qolganlarini tez-tez o'qing.`,
    words: [
      { ru: "\u043C\u043E\u043B\u043E\u043A\u043E\u0301", uz: "sut", phon: "ma-la-KO" },
      { ru: "\u0433\u043E\u043B\u043E\u0432\u0430\u0301", uz: "bosh", phon: "ga-la-VA" },
      { ru: "\u0445\u043E\u0440\u043E\u0448\u043E\u0301", uz: "yaxshi", phon: "xa-ra-SHO" },
      { ru: "\u0441\u043E\u0431\u0430\u0301\u043A\u0430", uz: "it", phon: "sa-BA-ka" },
      { ru: "\u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E", uz: "rahmat", phon: "spa-SI-ba" },
      { ru: "\u0434\u043E\u0301\u043C\u0430", uz: "uyda", phon: "DO-ma" }
    ]
  }
];
const ruGrammar = [
  {
    id: "ru-gr-gender",
    title: "Ot jinsi: \u043C\u0443\u0436\u0441\u043A\u043E\u0301\u0439, \u0436\u0435\u0301\u043D\u0441\u043A\u0438\u0439, \u0441\u0440\u0435\u0301\u0434\u043D\u0438\u0439 \u0440\u043E\u0434",
    level: "A1",
    body: [
      "O'zbek tilida otlarning jinsi yo'q, rus tilida esa har bir ot uchta jinsdan biriga mansub: erkak jinsi (\u043C\u0443\u0436\u0441\u043A\u043E\u0301\u0439 \u0440\u043E\u0434), ayol jinsi (\u0436\u0435\u0301\u043D\u0441\u043A\u0438\u0439 \u0440\u043E\u0434) va o'rta jins (\u0441\u0440\u0435\u0301\u0434\u043D\u0438\u0439 \u0440\u043E\u0434). Jinsni ot oxiriga qarab bilish mumkin.",
      "Erkak jinsi: undoshga tugaydigan so'zlar (\u0434\u043E\u043C, \u0441\u0442\u043E\u043B, \u0431\u0440\u0430\u0442, \u0433\u043E\u0301\u0440\u043E\u0434) va ba'zan -\u0439, -\u044C ga tugaydi (\u043C\u0443\u0437\u0435\u0301\u0439, \u0434\u0435\u043D\u044C). Ayol jinsi: -\u0430 yoki -\u044F ga tugaydigan so'zlar (\u043C\u0430\u0301\u043C\u0430, \u043A\u043D\u0438\u0301\u0433\u0430, \u0441\u0435\u043C\u044C\u044F\u0301) va ba'zi -\u044C ga tugaydigan so'zlar (\u0434\u043E\u0447\u044C, \u043D\u043E\u0447\u044C). O'rta jins: -\u043E, -\u0435 ga tugaydigan so'zlar (\u043E\u043A\u043D\u043E\u0301, \u043C\u043E\u0301\u0440\u0435, \u043C\u043E\u043B\u043E\u043A\u043E\u0301).",
      "Jins muhim, chunki egalik olmoshlari, sifatlar va o'tgan zamon fe'llari otga moslashadi: \u043C\u043E\u0439 \u0434\u043E\u043C (erkak), \u043C\u043E\u044F\u0301 \u043A\u0432\u0430\u0440\u0442\u0438\u0301\u0440\u0430 (ayol), \u043C\u043E\u0451 \u043E\u043A\u043D\u043E\u0301 (o'rta jins). Har yangi so'zni jinsi bilan birga yodlang."
    ],
    examples: [
      { src: "\u042D\u0301\u0442\u043E\u0442 \u0434\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0301\u0439.", uz: "Bu uy katta. (erkak jinsi)" },
      { src: "\u042D\u0301\u0442\u0430 \u043A\u043D\u0438\u0301\u0433\u0430 \u043D\u043E\u0301\u0432\u0430\u044F.", uz: "Bu kitob yangi. (ayol jinsi)" },
      { src: "\u042D\u0301\u0442\u043E \u043E\u043A\u043D\u043E\u0301 \u043E\u0442\u043A\u0440\u044B\u0301\u0442\u043E.", uz: "Bu deraza ochiq. (o'rta jins)" },
      { src: "\u041C\u043E\u044F\u0301 \u043C\u0430\u0301\u043C\u0430 \u2014 \u0432\u0440\u0430\u0447.", uz: "Mening onam shifokor." },
      { src: "\u041C\u043E\u0439 \u0431\u0440\u0430\u0442 \u0434\u043E\u0301\u043C\u0430.", uz: "Akam uyda." }
    ],
    builders: [
      { uz: "Bu mening akam.", answer: ["\u042D\u0301\u0442\u043E", "\u043C\u043E\u0439", "\u0431\u0440\u0430\u0442"], extra: ["\u043C\u043E\u044F\u0301", "\u043C\u043E\u0451"] },
      { uz: "Bu mening onam.", answer: ["\u042D\u0301\u0442\u043E", "\u043C\u043E\u044F\u0301", "\u043C\u0430\u0301\u043C\u0430"], extra: ["\u043C\u043E\u0439", "\u043C\u043E\u0451"] },
      { uz: "Mening derazam ochiq.", answer: ["\u041C\u043E\u0451", "\u043E\u043A\u043D\u043E\u0301", "\u043E\u0442\u043A\u0440\u044B\u0301\u0442\u043E"], extra: ["\u041C\u043E\u0439", "\u041C\u043E\u044F\u0301"] }
    ]
  },
  {
    id: "ru-gr-plural",
    title: "Ko'plik shakli",
    level: "A1",
    body: [
      "Ko'plik hosil qilish uchun otning oxiriga qo'shimcha qo'shiladi. Erkak va ayol jinsidagi ko'p otlar -\u044B yoki -\u0438 qabul qiladi: \u0441\u0442\u043E\u043B - \u0441\u0442\u043E\u043B\u044B\u0301, \u043A\u043D\u0438\u0301\u0433\u0430 - \u043A\u043D\u0438\u0301\u0433\u0438, \u043C\u0430\u0301\u043B\u044C\u0447\u0438\u043A - \u043C\u0430\u0301\u043B\u044C\u0447\u0438\u043A\u0438. -\u0433, -\u043A, -\u0445, -\u0436, -\u0448, -\u0447, -\u0449 dan keyin doim -\u0438 yoziladi.",
      "O'rta jinsdagi otlar -\u0430 yoki -\u044F oladi: \u043E\u043A\u043D\u043E\u0301 - \u043E\u0301\u043A\u043D\u0430, \u043C\u043E\u0301\u0440\u0435 - \u043C\u043E\u0440\u044F\u0301. Ba'zi so'zlar o'zgacha ko'plik hosil qiladi va ularni yodlash kerak: \u0440\u0435\u0431\u0451\u043D\u043E\u043A - \u0434\u0435\u0301\u0442\u0438, \u0447\u0435\u043B\u043E\u0432\u0435\u0301\u043A - \u043B\u044E\u0301\u0434\u0438, \u0434\u0440\u0443\u0433 - \u0434\u0440\u0443\u0437\u044C\u044F\u0301, \u0431\u0440\u0430\u0442 - \u0431\u0440\u0430\u0301\u0442\u044C\u044F, \u043C\u0430\u0442\u044C - \u043C\u0430\u0301\u0442\u0435\u0440\u0438.",
      "Egalik olmoshlari va ko'rsatish olmoshlari ham ko'plikda o'zgaradi: \u043C\u043E\u0439 - \u043C\u043E\u0438\u0301, \u043C\u043E\u044F\u0301 - \u043C\u043E\u0438\u0301, \u044D\u0301\u0442\u043E\u0442 - \u044D\u0301\u0442\u0438. Jinsning ahamiyati ko'plikda yo'qoladi: hamma jinsda ko'plik shakli bir xil bo'ladi."
    ],
    examples: [
      { src: "\u042D\u0301\u0442\u043E \u043C\u043E\u0438\u0301 \u043A\u043D\u0438\u0301\u0433\u0438.", uz: "Bu mening kitoblarim." },
      { src: "\u0414\u0435\u0301\u0442\u0438 \u0438\u0433\u0440\u0430\u0301\u044E\u0442 \u0432\u043E \u0434\u0432\u043E\u0440\u0435\u0301.", uz: "Bolalar hovlida o'ynayapti." },
      { src: "\u041D\u0430 \u0441\u0442\u043E\u043B\u0435\u0301 \u043B\u0435\u0436\u0430\u0301\u0442 \u043A\u043B\u044E\u0447\u0438\u0301.", uz: "Stol ustida kalitlar yotibdi." },
      { src: "\u0412 \u043C\u0430\u0433\u0430\u0437\u0438\u0301\u043D\u0435 \u043C\u043D\u043E\u0301\u0433\u043E \u043F\u0440\u043E\u0434\u0443\u0301\u043A\u0442\u043E\u0432.", uz: "Do'konda mahsulotlar ko'p." },
      { src: "\u041C\u043E\u0438\u0301 \u0434\u0440\u0443\u0437\u044C\u044F\u0301 \u0436\u0438\u0432\u0443\u0301\u0442 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435\u0301.", uz: "Do'stlarim Moskvada yashaydi." }
    ],
    builders: [
      { uz: "Bu mening kitoblarim.", answer: ["\u042D\u0301\u0442\u043E", "\u043C\u043E\u0438\u0301", "\u043A\u043D\u0438\u0301\u0433\u0438"], extra: ["\u043C\u043E\u044F\u0301", "\u043A\u043D\u0438\u0301\u0433\u0430"] },
      { uz: "Bolalar uyda.", answer: ["\u0414\u0435\u0301\u0442\u0438", "\u0434\u043E\u0301\u043C\u0430"], extra: ["\u0440\u0435\u0431\u0451\u043D\u043E\u043A", "\u0434\u043E\u043C"] },
      { uz: "Stollar yangi.", answer: ["\u0421\u0442\u043E\u043B\u044B\u0301", "\u043D\u043E\u0301\u0432\u044B\u0435"], extra: ["\u0441\u0442\u043E\u043B", "\u043D\u043E\u0301\u0432\u044B\u0439"] }
    ]
  },
  {
    id: "ru-gr-pronouns",
    title: "Shaxs olmoshlari",
    level: "A0",
    body: [
      `Rus tilida sakkizta asosiy shaxs olmoshi bor: \u044F (men), \u0442\u044B (sen), \u043E\u043D (u, erkak), \u043E\u043D\u0430\u0301 (u, ayol), \u043E\u043D\u043E\u0301 (u, narsa), \u043C\u044B (biz), \u0432\u044B (siz / sizlar), \u043E\u043D\u0438\u0301 (ular). O'zbek tilidagi "u" rus tilida jinsga qarab uch xil: \u043E\u043D, \u043E\u043D\u0430\u0301, \u043E\u043D\u043E\u0301.`,
      `O'zbek tilida fe'l tuslovchi qo'shimcha olmoshning o'rnini bosadi ("boraman"), rus tilida esa olmosh odatda aytiladi: \u042F \u0438\u0434\u0443\u0301 - "men boraman". Olmosh tushib qolsa, gap g'alati eshitiladi.`,
      `Kimdir haqida "u" deganda uning jinsini kuzating: erkak - \u043E\u043D, ayol - \u043E\u043D\u0430\u0301, narsa - jinsiga qarab (\u0434\u043E\u043C - \u043E\u043D, \u043A\u043D\u0438\u0301\u0433\u0430 - \u043E\u043D\u0430\u0301, \u043E\u043A\u043D\u043E\u0301 - \u043E\u043D\u043E\u0301). "\u0412\u044B" bir kishiga hurmat bilan ham, ko'pchilikka ham aytiladi.`
    ],
    examples: [
      { src: "\u042F \u0436\u0438\u0432\u0443\u0301 \u0432 \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0435.", uz: "Men Toshkentda yashayman." },
      { src: "\u0422\u044B \u0437\u043D\u0430\u0301\u0435\u0448\u044C \u044D\u0301\u0442\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u0301\u043A\u0430?", uz: "Sen bu odamni taniysanmi?" },
      { src: "\u041E\u043D\u0430\u0301 \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u0442 \u0432 \u0431\u043E\u043B\u044C\u043D\u0438\u0301\u0446\u0435.", uz: "U kasalxonada ishlaydi." },
      { src: "\u041C\u044B \u043B\u044E\u0301\u0431\u0438\u043C \u0447\u0430\u0439.", uz: "Biz choyni yaxshi ko'ramiz." },
      { src: "\u041E\u043D\u0438\u0301 \u0441\u0435\u0439\u0447\u0430\u0301\u0441 \u0434\u043E\u0301\u043C\u0430.", uz: "Ular hozir uyda." }
    ],
    builders: [
      { uz: "Men Toshkentda yashayman.", answer: ["\u042F", "\u0436\u0438\u0432\u0443\u0301", "\u0432", "\u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0435"], extra: ["\u0436\u0438\u0432\u0451\u0448\u044C", "\u0436\u0438\u0432\u0451\u0442"] },
      { uz: "Biz uydamiz.", answer: ["\u041C\u044B", "\u0434\u043E\u0301\u043C\u0430"], extra: ["\u0412\u044B", "\u041E\u043D\u0438\u0301"] },
      { uz: "U (ayol) ishlaydi.", answer: ["\u041E\u043D\u0430\u0301", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u0442"], extra: ["\u041E\u043D", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u044E"] }
    ]
  },
  {
    id: "ru-gr-be",
    title: `Hozirgi zamonda "bo'lmoq" tushib qoladi`,
    level: "A1",
    body: [
      `O'zbek tilida "men shifokorman" deymiz. Rus tilida hozirgi zamonda "\u0431\u044B\u0442\u044C" (bo'lmoq) fe'li ishlatilmaydi: faqat "\u042F \u0432\u0440\u0430\u0447" (Men shifokor) deyiladi. Orada chiziq (\u0442\u0438\u0440\u0435) faqat yozuvda ba'zan qo'yiladi: \u041C\u043E\u044F\u0301 \u043C\u0430\u0301\u043C\u0430 \u2014 \u0432\u0440\u0430\u0447.`,
      `Joylashuvni aytganda ham fe'l kerak emas: \u042F \u0434\u043E\u0301\u043C\u0430 (Men uydaman), \u041E\u043D\u0430\u0301 \u043D\u0430 \u0440\u0430\u0431\u043E\u0301\u0442\u0435 (U ishda). "\u042D\u0442\u043E" ("bu") so'zi ko'rsatish uchun ishlatiladi: \u042D\u0301\u0442\u043E \u043C\u043E\u0439 \u0434\u043E\u043C.`,
      `Egalikni bildirish uchun "bor" ma'nosida "\u0423 \u043C\u0435\u043D\u044F\u0301 \u0435\u0441\u0442\u044C ..." qurilmasi bor: \u0423 \u043C\u0435\u043D\u044F\u0301 \u0435\u0441\u0442\u044C \u0431\u0440\u0430\u0442 - menda aka bor. "\u0415\u0441\u0442\u044C" nutqda ko'pincha tushib qoladi: \u0423 \u043C\u0435\u043D\u044F\u0301 \u043C\u0430\u0301\u0448\u0438\u043D\u0430.`
    ],
    examples: [
      { src: "\u042F \u0432\u0440\u0430\u0447.", uz: "Men shifokorman." },
      { src: "\u041E\u043D \u0441\u0442\u0443\u0434\u0435\u0301\u043D\u0442.", uz: "U talaba." },
      { src: "\u041C\u044B \u0434\u043E\u0301\u043C\u0430.", uz: "Biz uydamiz." },
      { src: "\u042D\u0301\u0442\u043E \u043C\u043E\u0439 \u0434\u043E\u043C.", uz: "Bu mening uyim." },
      { src: "\u0423 \u043C\u0435\u043D\u044F\u0301 \u0435\u0441\u0442\u044C \u043C\u0430\u0301\u043B\u044C\u0447\u0438\u043A.", uz: "Mening o'g'il bolam bor." }
    ],
    builders: [
      { uz: "U (ayol) shifokor.", answer: ["\u041E\u043D\u0430\u0301", "\u0432\u0440\u0430\u0447"], extra: ["\u0435\u0441\u0442\u044C", "\u0431\u044B\u043B\u0430\u0301"] },
      { uz: "Bu mening uyim.", answer: ["\u042D\u0301\u0442\u043E", "\u043C\u043E\u0439", "\u0434\u043E\u043C"], extra: ["\u0435\u0441\u0442\u044C", "\u043C\u043E\u044F\u0301"] },
      { uz: "Menda aka bor.", answer: ["\u0423", "\u043C\u0435\u043D\u044F\u0301", "\u0435\u0441\u0442\u044C", "\u0431\u0440\u0430\u0442"], extra: ["\u044F", "\u043C\u043D\u0435"] }
    ]
  },
  {
    id: "ru-gr-present",
    title: "Hozirgi zamon: 1- va 2-tuslanish",
    level: "A1",
    body: [
      "Rus fe'llari ikki tuslanishga bo'linadi. 1-tuslanish (-\u0430\u0442\u044C, -\u044F\u0442\u044C, -\u0435\u0442\u044C ... ga tugaydigan ko'p fe'llar): \u0447\u0438\u0442\u0430\u0301\u0442\u044C - \u044F \u0447\u0438\u0442\u0430\u0301\u044E, \u0442\u044B \u0447\u0438\u0442\u0430\u0301\u0435\u0448\u044C, \u043E\u043D \u0447\u0438\u0442\u0430\u0301\u0435\u0442, \u043C\u044B \u0447\u0438\u0442\u0430\u0301\u0435\u043C, \u0432\u044B \u0447\u0438\u0442\u0430\u0301\u0435\u0442\u0435, \u043E\u043D\u0438\u0301 \u0447\u0438\u0442\u0430\u0301\u044E\u0442. Qo'shimchalar: -\u044E, -\u0435\u0448\u044C, -\u0435\u0442, -\u0435\u043C, -\u0435\u0442\u0435, -\u044E\u0442.",
      `2-tuslanish (-\u0438\u0442\u044C ga tugaydigan ko'p fe'llar): \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0442\u044C - \u044F \u0433\u043E\u0432\u043E\u0440\u044E\u0301, \u0442\u044B \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0448\u044C, \u043E\u043D \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0442, \u043C\u044B \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u043C, \u0432\u044B \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0442\u0435, \u043E\u043D\u0438\u0301 \u0433\u043E\u0432\u043E\u0440\u044F\u0301\u0442. Qo'shimchalar: -\u044E, -\u0438\u0448\u044C, -\u0438\u0442, -\u0438\u043C, -\u0438\u0442\u0435, -\u044F\u0442. Fe'lning "men" va "ular" shakllarini yodlash eng muhimi.`,
      `Ba'zi fe'llar o'zgacha tuslanadi: \u0445\u043E\u0442\u0435\u0301\u0442\u044C - \u044F \u0445\u043E\u0447\u0443\u0301, \u0442\u044B \u0445\u043E\u0301\u0447\u0435\u0448\u044C, \u043C\u044B \u0445\u043E\u0442\u0438\u0301\u043C; \u0435\u0441\u0442\u044C - \u044F \u0435\u043C, \u0442\u044B \u0435\u0448\u044C; \u043F\u0438\u0442\u044C - \u044F \u043F\u044C\u044E, \u0442\u044B \u043F\u044C\u0451\u0448\u044C. Ularni alohida yodlang. Bitta shakl ham "men o'qiyman", ham "men hozir o'qiyapman" ma'nosini beradi.`
    ],
    examples: [
      { src: "\u042F \u0447\u0438\u0442\u0430\u0301\u044E \u043A\u043D\u0438\u0301\u0433\u0443.", uz: "Men kitob o'qiyapman." },
      { src: "\u0422\u044B \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u0448\u044C \u0432 \u0431\u043E\u043B\u044C\u043D\u0438\u0301\u0446\u0435?", uz: "Sen kasalxonada ishlaysanmi?" },
      { src: "\u041C\u044B \u0433\u043E\u0432\u043E\u0440\u0438\u0301\u043C \u043F\u043E-\u0440\u0443\u0301\u0441\u0441\u043A\u0438.", uz: "Biz ruscha gapiramiz." },
      { src: "\u041E\u043D\u0438\u0301 \u0436\u0438\u0432\u0443\u0301\u0442 \u0432 \u0421\u0430\u043C\u0430\u0440\u043A\u0430\u0301\u043D\u0434\u0435.", uz: "Ular Samarqandda yashaydi." },
      { src: "\u042F \u0445\u043E\u0447\u0443\u0301 \u0447\u0430\u0439.", uz: "Men choy xohlayman." }
    ],
    builders: [
      { uz: "Men kitob o'qiyman.", answer: ["\u042F", "\u0447\u0438\u0442\u0430\u0301\u044E", "\u043A\u043D\u0438\u0301\u0433\u0443"], extra: ["\u0447\u0438\u0442\u0430\u0301\u0435\u0442", "\u0447\u0438\u0442\u0430\u0301\u0435\u0448\u044C"] },
      { uz: "Biz ruscha gapiramiz.", answer: ["\u041C\u044B", "\u0433\u043E\u0432\u043E\u0440\u0438\u0301\u043C", "\u043F\u043E-\u0440\u0443\u0301\u0441\u0441\u043A\u0438"], extra: ["\u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0448\u044C", "\u0433\u043E\u0432\u043E\u0440\u044F\u0301\u0442"] },
      { uz: "Ular ishlaydi.", answer: ["\u041E\u043D\u0438\u0301", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u044E\u0442"], extra: ["\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u0442", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u043C"] }
    ]
  },
  {
    id: "ru-gr-past",
    title: "O'tgan zamon: jinsga qarab",
    level: "A1",
    body: [
      "O'tgan zamonda fe'l shaxsga emas, jinsga moslashadi. Infinitivdan -\u0442\u044C ni olib, quyidagilar qo'shiladi: erkak jinsi -\u043B, ayol jinsi -\u043B\u0430, o'rta jins -\u043B\u043E, ko'plik -\u043B\u0438. Misol: \u0447\u0438\u0442\u0430\u0301\u0442\u044C - \u043E\u043D \u0447\u0438\u0442\u0430\u0301\u043B, \u043E\u043D\u0430\u0301 \u0447\u0438\u0442\u0430\u0301\u043B\u0430, \u043E\u043D\u043E\u0301 \u0447\u0438\u0442\u0430\u0301\u043B\u043E, \u043E\u043D\u0438\u0301 \u0447\u0438\u0442\u0430\u0301\u043B\u0438.",
      `Shuning uchun "\u044F" olmoshi bilan ayol "\u044F \u0447\u0438\u0442\u0430\u0301\u043B\u0430", erkak "\u044F \u0447\u0438\u0442\u0430\u0301\u043B" deydi. "\u0412\u044B" ga nisbatan o'tgan zamon doim ko'plikda: \u0432\u044B \u0447\u0438\u0442\u0430\u0301\u043B\u0438, hatto bitta odamga murojaat qilganda ham.`,
      `"\u0411\u044B\u0442\u044C" fe'li o'tgan zamonda ko'rinadi: \u043E\u043D \u0431\u044B\u043B, \u043E\u043D\u0430\u0301 \u0431\u044B\u043B\u0430\u0301, \u043E\u043D\u043E\u0301 \u0431\u044B\u0301\u043B\u043E, \u043E\u043D\u0438\u0301 \u0431\u044B\u0301\u043B\u0438. Kecha, o'tgan hafta kabi so'zlar o'tgan zamonga ishora qiladi: \u0432\u0447\u0435\u0440\u0430\u0301, \u043D\u0435\u0434\u0435\u0301\u043B\u044E \u043D\u0430\u0437\u0430\u0301\u0434.`
    ],
    examples: [
      { src: "\u0412\u0447\u0435\u0440\u0430\u0301 \u044F \u0431\u044B\u043B\u0430\u0301 \u0434\u043E\u0301\u043C\u0430.", uz: "Kecha men uyda edim. (ayol aytadi)" },
      { src: "\u041E\u043D \u0447\u0438\u0442\u0430\u0301\u043B \u043A\u043D\u0438\u0301\u0433\u0443.", uz: "U kitob o'qidi." },
      { src: "\u041C\u044B \u0431\u044B\u0301\u043B\u0438 \u043D\u0430 \u0440\u044B\u0301\u043D\u043A\u0435.", uz: "Biz bozorda edik." },
      { src: "\u041E\u043D\u0430\u0301 \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u043B\u0430 \u0432 \u0431\u043E\u043B\u044C\u043D\u0438\u0301\u0446\u0435.", uz: "U kasalxonada ishlagan." },
      { src: "\u0412\u044B \u0437\u0432\u043E\u043D\u0438\u0301\u043B\u0438 \u043C\u043D\u0435?", uz: "Siz menga qo'ng'iroq qildingizmi?" }
    ],
    builders: [
      { uz: "Kecha men (ayol) uyda edim.", answer: ["\u0412\u0447\u0435\u0440\u0430\u0301", "\u044F", "\u0431\u044B\u043B\u0430\u0301", "\u0434\u043E\u0301\u043C\u0430"], extra: ["\u0431\u044B\u043B", "\u0431\u044B\u0301\u043B\u0438"] },
      { uz: "U (ayol) kitob o'qidi.", answer: ["\u041E\u043D\u0430\u0301", "\u0447\u0438\u0442\u0430\u0301\u043B\u0430", "\u043A\u043D\u0438\u0301\u0433\u0443"], extra: ["\u0447\u0438\u0442\u0430\u0301\u043B", "\u0447\u0438\u0442\u0430\u0301\u043B\u0438"] },
      { uz: "Biz bozorda edik.", answer: ["\u041C\u044B", "\u0431\u044B\u0301\u043B\u0438", "\u043D\u0430", "\u0440\u044B\u0301\u043D\u043A\u0435"], extra: ["\u0431\u044B\u043B\u0430\u0301", "\u0431\u044B\u0301\u043B\u043E"] }
    ]
  },
  {
    id: "ru-gr-future",
    title: "Kelasi zamon",
    level: "A2",
    body: [
      `Kelasi zamonning ikki yo'li bor. Birinchisi: "\u0431\u044B\u0442\u044C" fe'lining kelasi zamon shakli + infinitiv: \u044F \u0431\u0443\u0301\u0434\u0443 \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0442\u044C, \u0442\u044B \u0431\u0443\u0301\u0434\u0435\u0448\u044C, \u043E\u043D \u0431\u0443\u0301\u0434\u0435\u0442, \u043C\u044B \u0431\u0443\u0301\u0434\u0435\u043C, \u0432\u044B \u0431\u0443\u0301\u0434\u0435\u0442\u0435, \u043E\u043D\u0438\u0301 \u0431\u0443\u0301\u0434\u0443\u0442. Bu davomli yoki takroriy harakat uchun.`,
      "Ikkinchisi: bir marta tugaydigan harakat (tugallangan fe'l, \u0441\u043E\u0432\u0435\u0301\u0440\u0448\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0434). Bunday fe'l tuslanishi hozirgi zamon shakliga o'xshaydi, lekin kelasi zamonni bildiradi: \u044F \u043A\u0443\u043F\u043B\u044E\u0301 \u0445\u043B\u0435\u0431 (men non sotib olaman), \u044F \u043F\u043E\u0437\u0432\u043E\u043D\u044E\u0301 (men qo'ng'iroq qilaman), \u044F \u0441\u0434\u0435\u0301\u043B\u0430\u044E (men qilib qo'yaman).",
      `Ish-harakatning natijasi muhim bo'lsa - tugallangan fe'lni, jarayon yoki odat muhim bo'lsa - "\u0431\u0443\u0301\u0434\u0443 + infinitiv" ni tanlang. A2 darajasida asosan "\u0431\u0443\u0301\u0434\u0443 + infinitiv" va bir nechta tayyor fe'l (\u043A\u0443\u043F\u043B\u044E\u0301, \u043F\u043E\u0437\u0432\u043E\u043D\u044E\u0301, \u043F\u0440\u0438\u0434\u0443\u0301) yetarli.`
    ],
    examples: [
      { src: "\u0417\u0430\u0301\u0432\u0442\u0440\u0430 \u044F \u0431\u0443\u0301\u0434\u0443 \u0434\u043E\u0301\u043C\u0430.", uz: "Ertaga men uyda bo'laman." },
      { src: "\u041C\u044B \u0431\u0443\u0301\u0434\u0435\u043C \u0433\u043E\u0442\u043E\u0301\u0432\u0438\u0442\u044C \u043F\u043B\u043E\u0432.", uz: "Biz palov pishiramiz." },
      { src: "\u042F \u043A\u0443\u043F\u043B\u044E\u0301 \u0445\u043B\u0435\u0431 \u0438 \u043C\u043E\u043B\u043E\u043A\u043E\u0301.", uz: "Men non va sut sotib olaman." },
      { src: "\u042F \u043F\u043E\u0437\u0432\u043E\u043D\u044E\u0301 \u0432\u0430\u043C \u0432\u0435\u0301\u0447\u0435\u0440\u043E\u043C.", uz: "Men sizga kechqurun qo'ng'iroq qilaman." },
      { src: "\u041E\u043D\u0438\u0301 \u043F\u0440\u0438\u0434\u0443\u0301\u0442 \u0432 \u043F\u044F\u0301\u0442\u043D\u0438\u0446\u0443.", uz: "Ular juma kuni keladi." }
    ],
    builders: [
      { uz: "Ertaga men ishlayman.", answer: ["\u0417\u0430\u0301\u0432\u0442\u0440\u0430", "\u044F", "\u0431\u0443\u0301\u0434\u0443", "\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0442\u044C"], extra: ["\u0440\u0430\u0431\u043E\u0301\u0442\u0430\u044E", "\u0431\u0443\u0301\u0434\u0435\u043C"] },
      { uz: "Biz choy ichamiz.", answer: ["\u041C\u044B", "\u0431\u0443\u0301\u0434\u0435\u043C", "\u043F\u0438\u0442\u044C", "\u0447\u0430\u0439"], extra: ["\u0431\u0443\u0301\u0434\u0435\u0442", "\u043F\u044C\u0451\u043C"] },
      { uz: "Men non sotib olaman.", answer: ["\u042F", "\u043A\u0443\u043F\u043B\u044E\u0301", "\u0445\u043B\u0435\u0431"], extra: ["\u043A\u0443\u043F\u0438\u0301\u043B", "\u0431\u0443\u0301\u0434\u0443"] }
    ]
  },
  {
    id: "ru-gr-vy-ty",
    title: "\xAB\u0412\u044B\xBB va \xAB\u0442\u044B\xBB: odob qoidalari",
    level: "A1",
    body: [
      `Rus tilida "siz" va "sen" ni farqlash o'zbek tilidagi kabi muhim. "\u0422\u044B" - yaqin do'st, oila a'zosi, bola va tengdoshga; "\u0432\u044B" - notanish, o'zingizdan katta, ish joyidagi hamkasb, shifokor va do'kondagi sotuvchiga.`,
      `Notanish kishiga "\u0442\u044B" deyish qo'pollik hisoblanadi. Shubha bo'lsa, "\u0432\u044B" deng: ko'cha, transport, poliklinika, telefon suhbatida doim "\u0432\u044B" ishlating. Birov "\u0414\u0430\u0432\u0430\u0301\u0439\u0442\u0435 \u043D\u0430 \xAB\u0442\u044B\xBB" desa, endi "\u0442\u044B" deyishingiz mumkin.`,
      `Hurmat uchun yana ismni va ota ismini aytish (\u041C\u0430\u0440\u0438\u0301\u044F \u0418\u0432\u0430\u0301\u043D\u043E\u0432\u043D\u0430) ishlatiladi. Murojaat: \u0418\u0437\u0432\u0438\u043D\u0438\u0301\u0442\u0435, \u041F\u0440\u043E\u0441\u0442\u0438\u0301\u0442\u0435, \u041F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430, \u0421\u043F\u0430\u0441\u0438\u0301\u0431\u043E \u0432\u0430\u043C - bular suhbatni yumshatadi. "\u0412\u044B" yozuvda ba'zan bosh harf bilan yoziladi (\u0412\u044B), hurmat uchun.`
    ],
    examples: [
      { src: "\u041A\u0430\u043A \u0432\u0430\u0441 \u0437\u043E\u0432\u0443\u0301\u0442?", uz: "Ismingiz nima? (hurmat bilan)" },
      { src: "\u041A\u0430\u043A \u0442\u0435\u0431\u044F\u0301 \u0437\u043E\u0432\u0443\u0301\u0442?", uz: "Isming nima? (do'stona)" },
      { src: "\u0418\u0437\u0432\u0438\u043D\u0438\u0301\u0442\u0435, \u0432\u044B \u043D\u0435 \u0437\u043D\u0430\u0301\u0435\u0442\u0435, \u0433\u0434\u0435 \u0430\u043F\u0442\u0435\u0301\u043A\u0430?", uz: "Kechirasiz, dorixona qayerdaligini bilmaysizmi?" },
      { src: "\u0422\u044B \u0447\u0442\u043E \u0434\u0435\u0301\u043B\u0430\u0435\u0448\u044C \u0441\u0435\u0433\u043E\u0301\u0434\u043D\u044F?", uz: "Sen bugun nima qilasan?" },
      { src: "\u0421\u043F\u0430\u0441\u0438\u0301\u0431\u043E \u0432\u0430\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0301\u0435!", uz: "Sizga katta rahmat!" }
    ],
    builders: [
      { uz: "Ismingiz nima? (Siz)", answer: ["\u041A\u0430\u043A", "\u0432\u0430\u0441", "\u0437\u043E\u0432\u0443\u0301\u0442"], extra: ["\u0442\u0435\u0431\u044F\u0301", "\u0442\u044B"] },
      { uz: "Siz qayerdansiz?", answer: ["\u041E\u0442\u043A\u0443\u0301\u0434\u0430", "\u0432\u044B"], extra: ["\u0442\u044B", "\u0442\u0435\u0431\u044F\u0301"] },
      { uz: "Kechirasiz, siz ruscha gapirasizmi?", answer: ["\u0418\u0437\u0432\u0438\u043D\u0438\u0301\u0442\u0435", "\u0432\u044B", "\u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0442\u0435", "\u043F\u043E-\u0440\u0443\u0301\u0441\u0441\u043A\u0438"], extra: ["\u0433\u043E\u0432\u043E\u0440\u0438\u0301\u0448\u044C", "\u0442\u044B"] }
    ]
  },
  {
    id: "ru-gr-questions",
    title: "Savol so'zlari",
    level: "A1",
    body: [
      `Rus tilida "ha/yo'q" savollari faqat ohang bilan tuziladi: \u0412\u044B \u0434\u043E\u0301\u043C\u0430? (Siz uydamisiz?) - gap oxirida ovoz ko'tariladi. Boshqa savollar uchun savol so'zi ishlatiladi: \u043A\u0442\u043E (kim), \u0447\u0442\u043E (nima), \u0433\u0434\u0435 (qayerda), \u043A\u0443\u0434\u0430\u0301 (qayerga), \u043E\u0442\u043A\u0443\u0301\u0434\u0430 (qayerdan), \u043A\u043E\u0433\u0434\u0430\u0301 (qachon), \u043F\u043E\u0447\u0435\u043C\u0443\u0301 (nega), \u0437\u0430\u0447\u0435\u0301\u043C (nima uchun), \u043A\u0430\u043A (qanday), \u043A\u0430\u043A\u043E\u0301\u0439 (qanday/qaysi), \u0441\u043A\u043E\u0301\u043B\u044C\u043A\u043E (qancha), \u0447\u0435\u0439 (kimning).`,
      `Savol so'zi odatda gap boshida turadi: \u0413\u0434\u0435 \u0430\u043F\u0442\u0435\u0301\u043A\u0430? \u041A\u043E\u0433\u0434\u0430\u0301 \u043F\u0440\u0438\u0301\u0451\u043C? \u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u044D\u0301\u0442\u043E \u0441\u0442\u043E\u0301\u0438\u0442? "\u0413\u0434\u0435" - joylashuv uchun, "\u043A\u0443\u0434\u0430\u0301" - yo'nalish uchun: \u0413\u0434\u0435 \u0432\u044B? (Siz qayerdasiz?) - \u041A\u0443\u0434\u0430\u0301 \u0432\u044B \u0438\u0434\u0451\u0442\u0435? (Siz qayerga ketyapsiz?).`,
      `"\u041A\u0430\u043A\u043E\u0301\u0439" otning jinsiga moslashadi: \u043A\u0430\u043A\u043E\u0301\u0439 \u0434\u043E\u043C, \u043A\u0430\u043A\u0430\u0301\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0301\u0440\u0430, \u043A\u0430\u043A\u043E\u0301\u0435 \u043E\u043A\u043D\u043E\u0301, \u043A\u0430\u043A\u0438\u0301\u0435 \u043A\u043D\u0438\u0301\u0433\u0438. Shu so'zlarni yod olsangiz, har qanday vaziyatda savol bera olasiz.`
    ],
    examples: [
      { src: "\u0413\u0434\u0435 \u0430\u043F\u0442\u0435\u0301\u043A\u0430?", uz: "Dorixona qayerda?" },
      { src: "\u041A\u0443\u0434\u0430\u0301 \u0432\u044B \u0438\u0434\u0451\u0442\u0435?", uz: "Siz qayerga ketyapsiz?" },
      { src: "\u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u044D\u0301\u0442\u043E \u0441\u0442\u043E\u0301\u0438\u0442?", uz: "Bu qancha turadi?" },
      { src: "\u041A\u043E\u0433\u0434\u0430\u0301 \u043F\u0440\u0438\u0451\u043C \u0432\u0440\u0430\u0447\u0430\u0301?", uz: "Shifokor qachon qabul qiladi?" },
      { src: "\u041F\u043E\u0447\u0435\u043C\u0443\u0301 \u0432\u044B \u043D\u0435 \u043F\u0440\u0438\u0448\u043B\u0438\u0301?", uz: "Nega kelmadingiz?" }
    ],
    builders: [
      { uz: "Dorixona qayerda?", answer: ["\u0413\u0434\u0435", "\u0430\u043F\u0442\u0435\u0301\u043A\u0430"], extra: ["\u043A\u0443\u0434\u0430\u0301", "\u043A\u043E\u0433\u0434\u0430\u0301"] },
      { uz: "Bu qancha turadi?", answer: ["\u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E", "\u044D\u0301\u0442\u043E", "\u0441\u0442\u043E\u0301\u0438\u0442"], extra: ["\u0447\u0442\u043E", "\u0433\u0434\u0435"] },
      { uz: "Siz qayerga ketyapsiz?", answer: ["\u041A\u0443\u0434\u0430\u0301", "\u0432\u044B", "\u0438\u0434\u0451\u0442\u0435"], extra: ["\u0413\u0434\u0435", "\u043E\u0442\u043A\u0443\u0301\u0434\u0430"] }
    ]
  },
  {
    id: "ru-gr-negation",
    title: "Inkor: \u043D\u0435 va \u043D\u0435\u0442",
    level: "A1",
    body: [
      `"\u041D\u0435" fe'l yoki sifat oldidan qo'yiladi va inkor ma'nosini beradi: \u042F \u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u0301\u044E (Men tushunmayman), \u042D\u0301\u0442\u043E \u043D\u0435 \u0434\u043E\u0301\u0440\u043E\u0433\u043E (Bu qimmat emas). "\u041D\u0435" so'z bilan birga o'qiladi, tez aytiladi.`,
      `"\u041D\u0435\u0442" ikki ma'noda keladi. Birinchisi: javob sifatida "yo'q": \u041D\u0435\u0442, \u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E. Ikkinchisi: biror narsa yo'qligini bildiradi, otni qaratqich kelishigida talab qiladi: \u0423 \u043C\u0435\u043D\u044F\u0301 \u043D\u0435\u0442 \u0432\u0440\u0435\u0301\u043C\u0435\u043D\u0438 (Menda vaqt yo'q), \u0415\u0433\u043E\u0301 \u043D\u0435\u0442 \u0434\u043E\u0301\u043C\u0430 (U uyda emas).`,
      `Qo'sh inkor rus tilida to'g'ri: \u042F \u043D\u0438\u043A\u043E\u0433\u0434\u0430\u0301 \u043D\u0438\u0447\u0435\u0433\u043E\u0301 \u043D\u0435 \u0437\u043D\u0430\u0301\u044E (Men hech qachon hech narsani bilmayman). Bu yerda "\u043D\u0435" ham, "\u043D\u0438-" so'zlari ham inkor. O'zbek tilidagidek, qo'sh inkor qoidaga mos.`
    ],
    examples: [
      { src: "\u042F \u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u0301\u044E.", uz: "Men tushunmayman." },
      { src: "\u0423 \u043C\u0435\u043D\u044F\u0301 \u043D\u0435\u0442 \u0432\u0440\u0435\u0301\u043C\u0435\u043D\u0438.", uz: "Menda vaqt yo'q." },
      { src: "\u0415\u0433\u043E\u0301 \u043D\u0435\u0442 \u0434\u043E\u0301\u043C\u0430.", uz: "U uyda yo'q." },
      { src: "\u041D\u0435\u0442, \u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E, \u044F \u043D\u0435 \u0445\u043E\u0447\u0443\u0301.", uz: "Yo'q, rahmat, men xohlamayman." },
      { src: "\u042D\u0301\u0442\u043E \u043D\u0435 \u0434\u043E\u0301\u0440\u043E\u0433\u043E.", uz: "Bu qimmat emas." }
    ],
    builders: [
      { uz: "Men tushunmayman.", answer: ["\u042F", "\u043D\u0435", "\u043F\u043E\u043D\u0438\u043C\u0430\u0301\u044E"], extra: ["\u043D\u0435\u0442", "\u043D\u0438"] },
      { uz: "Menda vaqt yo'q.", answer: ["\u0423", "\u043C\u0435\u043D\u044F\u0301", "\u043D\u0435\u0442", "\u0432\u0440\u0435\u0301\u043C\u0435\u043D\u0438"], extra: ["\u043D\u0435", "\u0435\u0441\u0442\u044C"] },
      { uz: "U uyda yo'q.", answer: ["\u0415\u0433\u043E\u0301", "\u043D\u0435\u0442", "\u0434\u043E\u0301\u043C\u0430"], extra: ["\u043D\u0435", "\u0415\u0451"] }
    ]
  },
  {
    id: "ru-gr-cases-1",
    title: "Kelishiklar I: bosh, tushum, o'rin-payt",
    level: "A2",
    body: [
      `Rus tilida 6 ta kelishik bor. Dastlabki uchtasi kundalik nutqda eng ko'p kerak. Bosh kelishik (\u0438\u043C\u0435\u043D\u0438\u0301\u0442\u0435\u043B\u044C\u043D\u044B\u0439) - ot lug'atdagi shaklida, "kim? nima?": \u042D\u0301\u0442\u043E \u043A\u043D\u0438\u0301\u0433\u0430.`,
      `Tushum kelishigi (\u0432\u0438\u043D\u0438\u0301\u0442\u0435\u043B\u044C\u043D\u044B\u0439) - harakat qaratilgan narsa, "kimni? nimani?". Ayol jinsidagi -\u0430 ga tugaydigan so'zlar -\u0443 bo'ladi: \u043A\u043D\u0438\u0301\u0433\u0430 - \u043A\u043D\u0438\u0301\u0433\u0443, \u0432\u043E\u0301\u0434\u0430 - \u0432\u043E\u0301\u0434\u0443. -\u044F - -\u044E: \u0441\u0435\u043C\u044C\u044F\u0301 - \u0441\u0435\u043C\u044C\u044E\u0301. Erkak jinsidagi jonsiz otlar o'zgarmaydi: \u042F \u0432\u0438\u0301\u0436\u0443 \u0434\u043E\u043C. Jonli erkak jinsida qaratqich kelishigi shakli ishlatiladi: \u042F \u0432\u0438\u0301\u0436\u0443 \u0431\u0440\u0430\u0301\u0442\u0430.`,
      `O'rin-payt kelishigi (\u043F\u0440\u0435\u0434\u043B\u043E\u0301\u0436\u043D\u044B\u0439) doim predlog (\u0432, \u043D\u0430, \u043E) bilan keladi: "qayerda? nimada?". Odatda -\u0435 qo'shiladi: \u0432 \u0448\u043A\u043E\u0301\u043B\u0435, \u043D\u0430 \u0440\u0430\u0431\u043E\u0301\u0442\u0435, \u0432 \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0435; -\u0438\u044F, -\u0438\u0435 ga tugasa -\u0438\u0438: \u0432 \u0431\u043E\u043B\u044C\u043D\u0438\u0301\u0446\u0435. "\u0412" - yopiq joylarda, "\u043D\u0430" - ochiq joy, tadbir va transportda: \u043D\u0430 \u0440\u044B\u0301\u043D\u043A\u0435, \u043D\u0430 \u0430\u0432\u0442\u043E\u0301\u0431\u0443\u0441\u0435.`
    ],
    examples: [
      { src: "\u042F \u0447\u0438\u0442\u0430\u0301\u044E \u043A\u043D\u0438\u0301\u0433\u0443.", uz: "Men kitob o'qiyapman. (tushum)" },
      { src: "\u041C\u044B \u043F\u044C\u0451\u043C \u0447\u0430\u0439 \u0438 \u0432\u043E\u0301\u0434\u0443.", uz: "Biz choy va suv ichamiz. (tushum)" },
      { src: "\u042F \u0432 \u0448\u043A\u043E\u0301\u043B\u0435.", uz: "Men maktabdaman. (o'rin-payt)" },
      { src: "\u041E\u043D\u0438\u0301 \u043D\u0430 \u0440\u044B\u0301\u043D\u043A\u0435.", uz: "Ular bozorda. (o'rin-payt)" },
      { src: "\u041C\u044B \u0436\u0438\u0432\u0451\u043C \u0432 \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0435.", uz: "Biz Toshkentda yashaymiz." }
    ],
    builders: [
      { uz: "Men maktabdaman.", answer: ["\u042F", "\u0432", "\u0448\u043A\u043E\u0301\u043B\u0435"], extra: ["\u0448\u043A\u043E\u0301\u043B\u0443", "\u0448\u043A\u043E\u0301\u043B\u0430"] },
      { uz: "Men kitob o'qiyapman.", answer: ["\u042F", "\u0447\u0438\u0442\u0430\u0301\u044E", "\u043A\u043D\u0438\u0301\u0433\u0443"], extra: ["\u043A\u043D\u0438\u0301\u0433\u0430", "\u043A\u043D\u0438\u0301\u0433\u0435"] },
      { uz: "Biz bozordamiz.", answer: ["\u041C\u044B", "\u043D\u0430", "\u0440\u044B\u0301\u043D\u043A\u0435"], extra: ["\u0432", "\u0440\u044B\u0301\u043D\u043E\u043A"] }
    ]
  },
  {
    id: "ru-gr-cases-2",
    title: "Kelishiklar II: qaratqich, jo'nalish, vosita",
    level: "A2",
    body: [
      `Qaratqich kelishigi (\u0440\u043E\u0434\u0438\u0301\u0442\u0435\u043B\u044C\u043D\u044B\u0439) - "kimning? nimaning?" va "yo'q" (\u043D\u0435\u0442) bilan: \u043D\u0435\u0442 \u0432\u0440\u0435\u0301\u043C\u0435\u043D\u0438, \u0441\u0442\u0430\u043A\u0430\u0301\u043D \u0432\u043E\u0434\u044B\u0301, \u0438\u0437 \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0430, \u0443 \u043C\u0435\u043D\u044F\u0301 (menda). Ayol jinsida -\u0430 - -\u044B: \u043C\u0430\u0301\u043C\u0430 - \u043C\u0430\u0301\u043C\u044B, \u0432\u043E\u0301\u0434\u0430 - \u0432\u043E\u0434\u044B\u0301; erkak jinsida -\u0430: \u0431\u0440\u0430\u0301\u0442\u0430, \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0430; -\u044C, -\u0439 da -\u044F.`,
      `Jo'nalish kelishigi (\u0434\u0430\u0301\u0442\u0435\u043B\u044C\u043D\u044B\u0439) - "kimga? nimaga?": \u042F \u0437\u0432\u043E\u043D\u044E\u0301 \u043C\u0430\u0301\u043C\u0435 (Men onamga qo'ng'iroq qilyapman). Ayol jinsida -\u0435, erkak jinsida -\u0443: \u043C\u0430\u0301\u043C\u0430 - \u043C\u0430\u0301\u043C\u0435, \u0431\u0440\u0430\u0442 - \u0431\u0440\u0430\u0301\u0442\u0443. Foydali qurilma: \u041C\u043D\u0435 \u043D\u0443\u0301\u0436\u043D\u043E (Menga kerak), \u041C\u043D\u0435 \u0445\u043E\u0301\u043B\u043E\u0434\u043D\u043E (Menga sovuq), \u041C\u043D\u0435 \u0436\u0430\u0301\u0440\u043A\u043E.`,
      `Vosita kelishigi (\u0442\u0432\u043E\u0440\u0438\u0301\u0442\u0435\u043B\u044C\u043D\u044B\u0439) - "kim bilan? nima bilan?" va kasb nomi: \u0447\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u0301\u043D\u043E\u043C, \u0441 \u043C\u0430\u0301\u043C\u043E\u0439, \u042F \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u044E \u0432\u0440\u0430\u0447\u043E\u0301\u043C. Erkak va o'rta jinsda -\u043E\u043C/-\u0435\u043C, ayol jinsida -\u043E\u0439/-\u0435\u0439: \u0431\u0440\u0430\u0442 - \u0441 \u0431\u0440\u0430\u0301\u0442\u043E\u043C, \u043C\u0430\u0301\u043C\u0430 - \u0441 \u043C\u0430\u0301\u043C\u043E\u0439, \u043E\u043A\u043D\u043E\u0301 - \u043F\u0435\u0440\u0435\u0434 \u043E\u043A\u043D\u043E\u0301\u043C. "\u0421" ("bilan") predlogini unutmang.`
    ],
    examples: [
      { src: "\u0423 \u043C\u0435\u043D\u044F\u0301 \u043D\u0435\u0442 \u0431\u0440\u0430\u0301\u0442\u0430.", uz: "Mening akam yo'q. (qaratqich)" },
      { src: "\u0414\u0430\u0301\u0439\u0442\u0435, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430, \u0441\u0442\u0430\u043A\u0430\u0301\u043D \u0432\u043E\u0434\u044B\u0301.", uz: "Bir stakan suv bering, iltimos. (qaratqich)" },
      { src: "\u042F \u0437\u0432\u043E\u043D\u044E\u0301 \u043C\u0430\u0301\u043C\u0435.", uz: "Men onamga qo'ng'iroq qilyapman. (jo'nalish)" },
      { src: "\u041C\u043D\u0435 \u043D\u0443\u0301\u0436\u043D\u043E \u043A \u0432\u0440\u0430\u0447\u0443\u0301.", uz: "Menga shifokorga borish kerak. (jo'nalish)" },
      { src: "\u042F \u043F\u044C\u044E \u0447\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u0301\u043D\u043E\u043C.", uz: "Men choyni limon bilan ichaman. (vosita)" }
    ],
    builders: [
      { uz: "Menda aka bor.", answer: ["\u0423", "\u043C\u0435\u043D\u044F\u0301", "\u0435\u0441\u0442\u044C", "\u0431\u0440\u0430\u0442"], extra: ["\u043C\u043D\u0435", "\u0431\u0440\u0430\u0301\u0442\u0430"] },
      { uz: "Limonli choy (choy limon bilan).", answer: ["\u0427\u0430\u0439", "\u0441", "\u043B\u0438\u043C\u043E\u0301\u043D\u043E\u043C"], extra: ["\u043B\u0438\u043C\u043E\u0301\u043D", "\u043B\u0438\u043C\u043E\u0301\u043D\u0443"] },
      { uz: "Men onamga qo'ng'iroq qilyapman.", answer: ["\u042F", "\u0437\u0432\u043E\u043D\u044E\u0301", "\u043C\u0430\u0301\u043C\u0435"], extra: ["\u043C\u0430\u0301\u043C\u0443", "\u043C\u0430\u0301\u043C\u044B"] }
    ]
  },
  {
    id: "ru-gr-motion",
    title: "Harakat fe'llari: \u0438\u0434\u0442\u0438\u0301 va \u0435\u0301\u0445\u0430\u0442\u044C",
    level: "A2",
    body: [
      `"Bormoq" ning rus tilida kamida ikki asosiy fe'li bor: \u0438\u0434\u0442\u0438\u0301 - piyoda bormoq, \u0435\u0301\u0445\u0430\u0442\u044C - transportda bormoq. \u0418\u0434\u0442\u0438\u0301: \u044F \u0438\u0434\u0443\u0301, \u0442\u044B \u0438\u0434\u0451\u0448\u044C, \u043E\u043D \u0438\u0434\u0451\u0442, \u043C\u044B \u0438\u0434\u0451\u043C, \u0432\u044B \u0438\u0434\u0451\u0442\u0435, \u043E\u043D\u0438\u0301 \u0438\u0434\u0443\u0301\u0442. \u0415\u0301\u0445\u0430\u0442\u044C: \u044F \u0435\u0301\u0434\u0443, \u0442\u044B \u0435\u0301\u0434\u0435\u0448\u044C, \u043E\u043D \u0435\u0301\u0434\u0435\u0442, \u043C\u044B \u0435\u0301\u0434\u0435\u043C, \u0432\u044B \u0435\u0301\u0434\u0435\u0442\u0435, \u043E\u043D\u0438\u0301 \u0435\u0301\u0434\u0443\u0442.`,
      `Yo'nalishni "\u043A\u0443\u0434\u0430\u0301?" savoli so'raydi va \u0432 / \u043D\u0430 + tushum kelishigi bilan javob beriladi: \u042F \u0438\u0434\u0443\u0301 \u0432 \u0448\u043A\u043E\u0301\u043B\u0443, \u041C\u044B \u0435\u0301\u0434\u0435\u043C \u043D\u0430 \u0440\u044B\u0301\u043D\u043E\u043A, \u041E\u043D \u0438\u0434\u0451\u0442 \u0434\u043E\u043C\u043E\u0301\u0439 (uyga). "\u0414\u043E\u043C\u043E\u0301\u0439" - uyga, "\u0434\u043E\u0301\u043C\u0430" - uyda. Transport nomi ko'pincha "\u043D\u0430" bilan: \u043D\u0430 \u0430\u0432\u0442\u043E\u0301\u0431\u0443\u0441\u0435, \u043D\u0430 \u043C\u0435\u0442\u0440\u043E\u0301, \u043D\u0430 \u0442\u0430\u043A\u0441\u0438\u0301.`,
      `Muntazam, odatiy harakat uchun \u0445\u043E\u0434\u0438\u0301\u0442\u044C va \u0435\u0301\u0437\u0434\u0438\u0442\u044C ishlatiladi: \u042F \u0445\u043E\u0436\u0443\u0301 \u043D\u0430 \u0440\u044B\u0301\u043D\u043E\u043A \u043A\u0430\u0301\u0436\u0434\u0443\u044E \u0441\u0443\u0431\u0431\u043E\u0301\u0442\u0443 (Men har shanba bozorga boraman). Ular "qayerga, bir yo'nalishda ketyapman" emas, "tez-tez qatnayman" degan ma'noda.`
    ],
    examples: [
      { src: "\u042F \u0438\u0434\u0443\u0301 \u0432 \u0430\u043F\u0442\u0435\u0301\u043A\u0443.", uz: "Men dorixonaga ketyapman." },
      { src: "\u041C\u044B \u0435\u0301\u0434\u0435\u043C \u043D\u0430 \u0430\u0432\u0442\u043E\u0301\u0431\u0443\u0441\u0435.", uz: "Biz avtobusda ketyapmiz." },
      { src: "\u041A\u0443\u0434\u0430\u0301 \u0432\u044B \u0438\u0434\u0451\u0442\u0435?", uz: "Siz qayerga ketyapsiz?" },
      { src: "\u041E\u043D \u0438\u0434\u0451\u0442 \u0434\u043E\u043C\u043E\u0301\u0439.", uz: "U uyga ketyapti." },
      { src: "\u042F \u0445\u043E\u0436\u0443\u0301 \u043D\u0430 \u0440\u044B\u0301\u043D\u043E\u043A \u043A\u0430\u0301\u0436\u0434\u0443\u044E \u0441\u0443\u0431\u0431\u043E\u0301\u0442\u0443.", uz: "Men har shanba bozorga boraman." }
    ],
    builders: [
      { uz: "Men bozorga ketyapman (piyoda).", answer: ["\u042F", "\u0438\u0434\u0443\u0301", "\u043D\u0430", "\u0440\u044B\u0301\u043D\u043E\u043A"], extra: ["\u0435\u0301\u0434\u0443", "\u0432"] },
      { uz: "Biz avtobusda ketyapmiz.", answer: ["\u041C\u044B", "\u0435\u0301\u0434\u0435\u043C", "\u043D\u0430", "\u0430\u0432\u0442\u043E\u0301\u0431\u0443\u0441\u0435"], extra: ["\u0438\u0434\u0451\u043C", "\u0432"] },
      { uz: "U uyga ketyapti.", answer: ["\u041E\u043D", "\u0438\u0434\u0451\u0442", "\u0434\u043E\u043C\u043E\u0301\u0439"], extra: ["\u0435\u0301\u0434\u0435\u0442", "\u0434\u043E\u0301\u043C\u0430"] }
    ]
  },
  {
    id: "ru-gr-adjectives",
    title: "Sifatning ot bilan moslashuvi",
    level: "B1",
    body: [
      "Rus tilida sifat otning jinsi, soni va kelishigiga moslashadi. Bosh kelishikda: erkak jinsi -\u044B\u0439/-\u043E\u0439/-\u0438\u0439 (\u043D\u043E\u0301\u0432\u044B\u0439 \u0434\u043E\u043C), ayol jinsi -\u0430\u044F/-\u044F\u044F (\u043D\u043E\u0301\u0432\u0430\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0301\u0440\u0430), o'rta jins -\u043E\u0435/-\u0435\u0435 (\u043D\u043E\u0301\u0432\u043E\u0435 \u043E\u043A\u043D\u043E\u0301), ko'plik -\u044B\u0435/-\u0438\u0435 (\u043D\u043E\u0301\u0432\u044B\u0435 \u043A\u043D\u0438\u0301\u0433\u0438).",
      `Urg'u oxirgi bo'g'inga tushsa, erkak jinsi -\u043E\u0439 bo'ladi: \u0431\u043E\u043B\u044C\u0448\u043E\u0301\u0439, \u043C\u043E\u043B\u043E\u0434\u043E\u0301\u0439. "-\u0433, -\u043A, -\u0445, -\u0436, -\u0448, -\u0447, -\u0449" dan keyin -\u0438\u0439 yoziladi: \u0445\u043E\u0440\u043E\u0301\u0448\u0438\u0439, \u0440\u0443\u0301\u0441\u0441\u043A\u0438\u0439. Jins va sonni to'g'ri tanlash uchun avval otning jinsini bilib oling.`,
      `Sifatni bosh kelishikda yodlab, undan keyin boshqa kelishiklarga o'ting. Dastlab "sifat + ot" ni birgalikda yodlang: \u043D\u043E\u0301\u0432\u044B\u0439 \u0434\u043E\u043C, \u0432\u043A\u0443\u0301\u0441\u043D\u044B\u0439 \u043F\u043B\u043E\u0432, \u0431\u043E\u043B\u044C\u0448\u0430\u0301\u044F \u0441\u0435\u043C\u044C\u044F\u0301, \u0445\u043E\u0440\u043E\u0301\u0448\u0435\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u0301\u043D\u0438\u0435, \u043A\u0440\u0430\u0441\u0438\u0301\u0432\u044B\u0435 \u0446\u0432\u0435\u0442\u044B\u0301.`
    ],
    examples: [
      { src: "\u042D\u0301\u0442\u043E \u043D\u043E\u0301\u0432\u044B\u0439 \u0434\u043E\u043C.", uz: "Bu yangi uy." },
      { src: "\u0423 \u043D\u0430\u0441 \u0431\u043E\u043B\u044C\u0448\u0430\u0301\u044F \u0441\u0435\u043C\u044C\u044F\u0301.", uz: "Bizning oilamiz katta." },
      { src: "\u042D\u0301\u0442\u043E \u0432\u043A\u0443\u0301\u0441\u043D\u043E\u0435 \u044F\u0301\u0431\u043B\u043E\u043A\u043E.", uz: "Bu mazali olma." },
      { src: "\u041C\u043E\u0438\u0301 \u0434\u0440\u0443\u0437\u044C\u044F\u0301 \u2014 \u0434\u043E\u0301\u0431\u0440\u044B\u0435 \u043B\u044E\u0301\u0434\u0438.", uz: "Mening do'stlarim mehribon odamlar." },
      { src: "\u042F \u043B\u044E\u0431\u043B\u044E\u0301 \u0433\u043E\u0440\u044F\u0301\u0447\u0438\u0439 \u0447\u0430\u0439.", uz: "Men issiq choyni yaxshi ko'raman." }
    ],
    builders: [
      { uz: "Yangi kvartira.", answer: ["\u041D\u043E\u0301\u0432\u0430\u044F", "\u043A\u0432\u0430\u0440\u0442\u0438\u0301\u0440\u0430"], extra: ["\u043D\u043E\u0301\u0432\u044B\u0439", "\u043D\u043E\u0301\u0432\u043E\u0435"] },
      { uz: "Katta uy.", answer: ["\u0411\u043E\u043B\u044C\u0448\u043E\u0301\u0439", "\u0434\u043E\u043C"], extra: ["\u0411\u043E\u043B\u044C\u0448\u0430\u0301\u044F", "\u0411\u043E\u043B\u044C\u0448\u0438\u0301\u0435"] },
      { uz: "Mazali palov.", answer: ["\u0412\u043A\u0443\u0301\u0441\u043D\u044B\u0439", "\u043F\u043B\u043E\u0432"], extra: ["\u0412\u043A\u0443\u0301\u0441\u043D\u0430\u044F", "\u0412\u043A\u0443\u0301\u0441\u043D\u043E\u0435"] }
    ]
  }
];
const ruDialogues = [
  {
    id: "ru-d-clinic",
    title: "Poliklinikada",
    emoji: "\u{1F3E5}",
    lines: [
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0435\u043C \u043C\u043E\u0433\u0443\u0301 \u043F\u043E\u043C\u043E\u0301\u0447\u044C?", uz: "Assalomu alaykum! Qanday yordam bera olaman?", phon: "ZDRAST-vuy-te! chem ma-GU pa-MOCH?" },
      { speaker: "\u041F\u0430\u0446\u0438\u0435\u0301\u043D\u0442\u043A\u0430", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435. \u041C\u043D\u0435 \u043D\u0443\u0301\u0436\u043D\u043E \u043A \u0432\u0440\u0430\u0447\u0443\u0301, \u0443 \u043C\u0435\u043D\u044F\u0301 \u0431\u043E\u043B\u0438\u0301\u0442 \u0433\u043E\u0301\u0440\u043B\u043E.", uz: "Assalomu alaykum. Menga shifokorga kerak, tomog'im og'riyapti.", phon: "ZDRAST-vuy-te. mne NUJ-na k vra-CHU, u mi-NYA ba-LIT GOR-la." },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u0414\u0430\u0301\u0439\u0442\u0435, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u0430\u0448 \u043F\u0430\u0301\u0441\u043F\u043E\u0440\u0442.", uz: "Pasportingizni bering, iltimos.", phon: "DAY-te, pa-JA-lu-sta, vash PAS-part." },
      { speaker: "\u041F\u0430\u0446\u0438\u0435\u0301\u043D\u0442\u043A\u0430", text: "\u0412\u043E\u0442 \u043F\u0430\u0301\u0441\u043F\u043E\u0440\u0442. \u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u043D\u0430\u0301\u0434\u043E \u0436\u0434\u0430\u0442\u044C?", uz: "Mana pasport. Qancha kutish kerak?", phon: "vot PAS-part. SKOL-ka NA-da jdat'?" },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u041C\u0438\u043D\u0443\u0301\u0442 \u0434\u0432\u0430\u0301\u0434\u0446\u0430\u0442\u044C. \u041A\u0430\u0431\u0438\u043D\u0435\u0301\u0442 \u043F\u044F\u0301\u0442\u044B\u0439, \u0432\u0442\u043E\u0440\u043E\u0301\u0439 \u044D\u0442\u0430\u0301\u0436.", uz: "Yigirma daqiqacha. Beshinchi xona, ikkinchi qavat.", phon: "mi-NUT DVAT-tsat'. ka-bi-NET PYA-tyy, fta-ROY e-TASH." },
      { speaker: "\u0412\u0440\u0430\u0447", text: "\u0412\u0445\u043E\u0434\u0438\u0301\u0442\u0435. \u0427\u0442\u043E \u0432\u0430\u0441 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0301\u0438\u0442?", uz: "Kiring. Sizni nima bezovta qilyapti?", phon: "fxa-DI-te. shto vas bis-pa-KO-it?" },
      { speaker: "\u041F\u0430\u0446\u0438\u0435\u0301\u043D\u0442\u043A\u0430", text: "\u042F \u043A\u0430\u0301\u0448\u043B\u044F\u044E \u0442\u0440\u0438 \u0434\u043D\u044F, \u0438 \u0443 \u043C\u0435\u043D\u044F\u0301 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0301\u0440\u0430.", uz: "Uch kundan beri yo'talyapman, isitmam ham bor.", phon: "ya KASH-lya-yu tri dnya, i u mi-NYA tim-pi-ra-TU-ra." },
      { speaker: "\u0412\u0440\u0430\u0447", text: "\u041D\u0438\u0447\u0435\u0433\u043E\u0301 \u0441\u0442\u0440\u0430\u0301\u0448\u043D\u043E\u0433\u043E. \u0412\u043E\u0442 \u0440\u0435\u0446\u0435\u0301\u043F\u0442, \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0301\u0439\u0442\u0435 \u0442\u0430\u0431\u043B\u0435\u0301\u0442\u043A\u0438 \u0442\u0440\u0438 \u0440\u0430\u0301\u0437\u0430 \u0432 \u0434\u0435\u043D\u044C.", uz: "Qo'rqinchli joyi yo'q. Mana retsept, tabletkalarni kuniga uch marta iching.", phon: "ni-chi-VO STRASH-na-va. vot ri-TSEPT, pri-ni-MAY-te tab-LET-ki tri RA-za v den'." }
    ]
  },
  {
    id: "ru-d-market",
    title: "Bozorda va supermarketda",
    emoji: "\u{1F6D2}",
    lines: [
      { speaker: "\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0301\u0446", text: "\u0414\u043E\u0301\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0427\u0442\u043E \u0432\u044B \u0436\u0435\u043B\u0430\u0301\u0435\u0442\u0435?", uz: "Xayrli kun! Nima xohlaysiz?", phon: "DO-bryy den'! shto vy zhi-LA-i-te?" },
      { speaker: "\u041F\u043E\u043A\u0443\u043F\u0430\u0301\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435. \u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0301\u044F\u0442 \u043F\u043E\u043C\u0438\u0434\u043E\u0301\u0440\u044B?", uz: "Assalomu alaykum. Pomidorlar qancha turadi?", phon: "ZDRAST-vuy-te. SKOL-ka STO-yat pa-mi-DO-ry?" },
      { speaker: "\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0301\u0446", text: "\u041F\u044F\u0442\u043D\u0430\u0301\u0434\u0446\u0430\u0442\u044C \u0442\u044B\u0301\u0441\u044F\u0447 \u0441\u0443\u043C \u0437\u0430 \u043A\u0438\u043B\u043E\u0433\u0440\u0430\u0301\u043C\u043C.", uz: "Bir kilogrammi o'n besh ming so'm.", phon: "pit-NAT-tsat' TY-syach sum za ki-la-GRAMM." },
      { speaker: "\u041F\u043E\u043A\u0443\u043F\u0430\u0301\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430", text: "\u0414\u0430\u0301\u0439\u0442\u0435, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430, \u0434\u0432\u0430 \u043A\u0438\u043B\u043E\u0301 \u0438 \u043F\u0443\u0447\u043E\u0301\u043A \u0437\u0435\u0301\u043B\u0435\u043D\u0438.", uz: "Menga ikki kilo va bir bog' ko'kat bering, iltimos.", phon: "DAY-te, pa-JA-lu-sta, dva ki-LO i pu-CHOK ZE-li-ni." },
      { speaker: "\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0301\u0446", text: "\u041F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430. \u0427\u0442\u043E \u0435\u0449\u0451?", uz: "Marhamat. Yana nima?", phon: "pa-JA-lu-sta. shto ye-SHCHYO?" },
      { speaker: "\u041F\u043E\u043A\u0443\u043F\u0430\u0301\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430", text: "\u0415\u0449\u0451 \u043F\u043E\u043B\u043A\u0438\u043B\u043E\u0301 \u0441\u044B\u0301\u0440\u0430 \u0438 \u0431\u0443\u0301\u043B\u043A\u0443 \u0445\u043B\u0435\u0301\u0431\u0430.", uz: "Yana yarim kilo pishloq va bitta non.", phon: "ye-SHCHYO pal-ki-LO SY-ra i BUL-ku XLE-ba." },
      { speaker: "\u041F\u0440\u043E\u0434\u0430\u0432\u0435\u0301\u0446", text: "\u0421 \u0432\u0430\u0441 \u0441\u043E\u0301\u0440\u043E\u043A \u0434\u0432\u0435 \u0442\u044B\u0301\u0441\u044F\u0447\u0438 \u0441\u0443\u043C. \u0412\u043E\u0442 \u0432\u0430\u0448 \u0447\u0435\u043A.", uz: "Sizdan qirq ikki ming so'm. Mana chekingiz.", phon: "s vas SO-rak dve TY-sya-chi sum. vot vash chek." },
      { speaker: "\u041F\u043E\u043A\u0443\u043F\u0430\u0301\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430", text: "\u0412\u043E\u0442, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430. \u0421\u043F\u0430\u0441\u0438\u0301\u0431\u043E, \u0434\u043E \u0441\u0432\u0438\u0434\u0430\u0301\u043D\u0438\u044F!", uz: "Mana, marhamat. Rahmat, xayr!", phon: "vot, pa-JA-lu-sta. spa-SI-ba, da svi-DA-ni-ya!" }
    ]
  },
  {
    id: "ru-d-transport",
    title: "Transportda",
    emoji: "\u{1F68C}",
    lines: [
      { speaker: "\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0301\u0440", text: "\u0418\u0437\u0432\u0438\u043D\u0438\u0301\u0442\u0435, \u044D\u0301\u0442\u043E\u0442 \u0430\u0432\u0442\u043E\u0301\u0431\u0443\u0441 \u0438\u0434\u0451\u0442 \u0432 \u0446\u0435\u043D\u0442\u0440?", uz: "Kechirasiz, bu avtobus markazga boradimi?", phon: "iz-vi-NI-te, E-tat af-TO-bus i-DYOT f TSENTR?" },
      { speaker: "\u0412\u043E\u0434\u0438\u0301\u0442\u0435\u043B\u044C", text: "\u041D\u0435\u0442, \u0432 \u0446\u0435\u043D\u0442\u0440 \u0438\u0434\u0451\u0442 \u043F\u044F\u0442\u043D\u0430\u0301\u0434\u0446\u0430\u0442\u044B\u0439.", uz: "Yo'q, markazga o'n beshinchi avtobus boradi.", phon: "net, f tsentr i-DYOT pit-NAT-tsa-tyy." },
      { speaker: "\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0301\u0440", text: "\u0410 \u0433\u0434\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0301\u0432\u043A\u0430 \u043F\u044F\u0442\u043D\u0430\u0301\u0434\u0446\u0430\u0442\u043E\u0433\u043E?", uz: "O'n beshinchining bekati qayerda?", phon: "a gde as-ta-NOV-ka pit-NAT-tsa-ta-va?" },
      { speaker: "\u0412\u043E\u0434\u0438\u0301\u0442\u0435\u043B\u044C", text: "\u041D\u0430\u043F\u0440\u043E\u0301\u0442\u0438\u0432, \u0440\u044F\u0301\u0434\u043E\u043C \u0441 \u0430\u043F\u0442\u0435\u0301\u043A\u043E\u0439.", uz: "Qarshisida, dorixona yonida.", phon: "nap-RO-tif, RYA-dam s ap-TE-koy." },
      { speaker: "\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0301\u0440", text: "\u0421\u043F\u0430\u0441\u0438\u0301\u0431\u043E. \u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0301\u0438\u0442 \u043F\u0440\u043E\u0435\u0301\u0437\u0434?", uz: "Rahmat. Yo'l haqi qancha?", phon: "spa-SI-ba. SKOL-ka STO-it pra-YEST?" },
      { speaker: "\u041A\u043E\u043D\u0434\u0443\u0301\u043A\u0442\u043E\u0440", text: "\u0414\u0432\u0435 \u0442\u044B\u0301\u0441\u044F\u0447\u0438 \u0441\u0443\u043C. \u041C\u043E\u0301\u0436\u043D\u043E \u043A\u0430\u0301\u0440\u0442\u043E\u0439 \u0438\u0301\u043B\u0438 \u043D\u0430\u043B\u0438\u0301\u0447\u043D\u044B\u043C\u0438.", uz: "Ikki ming so'm. Karta bilan yoki naqd mumkin.", phon: "dve TY-sya-chi sum. MOJ-na KAR-toy I-li na-LICH-ny-mi." },
      { speaker: "\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0301\u0440", text: "\u041C\u043D\u0435 \u0434\u043E \u043F\u043B\u043E\u0301\u0449\u0430\u0434\u0438. \u0421\u043A\u043E\u0301\u043B\u044C\u043A\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0301\u0432\u043E\u043A?", uz: "Menga maydongacha. Necha bekat?", phon: "mne da PLO-shchi-di. SKOL-ka as-ta-NO-vak?" },
      { speaker: "\u041A\u043E\u043D\u0434\u0443\u0301\u043A\u0442\u043E\u0440", text: "\u0427\u0435\u0442\u044B\u0301\u0440\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0301\u0432\u043A\u0438. \u042F \u0432\u0430\u043C \u0441\u043A\u0430\u0301\u0436\u0443.", uz: "To'rt bekat. Men sizga aytaman.", phon: "chi-TY-ri as-ta-NOV-ki. ya vam SKA-zhu." }
    ]
  },
  {
    id: "ru-d-guests",
    title: "Mehmondorchilik",
    emoji: "\u{1F375}",
    lines: [
      { speaker: "\u0425\u043E\u0437\u044F\u0301\u0439\u043A\u0430", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041F\u0440\u043E\u0445\u043E\u0434\u0438\u0301\u0442\u0435, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430, \u043C\u044B \u0432\u0430\u0441 \u0436\u0434\u0451\u043C.", uz: "Assalomu alaykum! Kiring, iltimos, biz sizni kutyapmiz.", phon: "ZDRAST-vuy-te! pra-xa-DI-te, pa-JA-lu-sta, my vas zhdyom." },
      { speaker: "\u0413\u043E\u0441\u0442\u044C", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0301\u0442\u043E \u0432\u0430\u043C: \u0442\u043E\u0440\u0442 \u0438 \u0446\u0432\u0435\u0442\u044B\u0301.", uz: "Assalomu alaykum! Bu sizga: tort va gullar.", phon: "ZDRAST-vuy-te! E-ta vam: tort i tsvi-TY." },
      { speaker: "\u0425\u043E\u0437\u044F\u0301\u0439\u043A\u0430", text: "\u0411\u043E\u043B\u044C\u0448\u043E\u0301\u0435 \u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E! \u0420\u0430\u0437\u0434\u0435\u0432\u0430\u0301\u0439\u0442\u0435\u0441\u044C \u0438 \u0441\u0430\u0434\u0438\u0301\u0442\u0435\u0441\u044C \u0437\u0430 \u0441\u0442\u043E\u043B.", uz: "Katta rahmat! Yechining va dasturxonga o'tiring.", phon: "bal-SHO-ye spa-SI-ba! raz-di-VAY-tis' i sa-DI-tis' za stol." },
      { speaker: "\u0413\u043E\u0441\u0442\u044C", text: "\u041A\u0430\u043A \u0443 \u0432\u0430\u0441 \u043A\u0440\u0430\u0441\u0438\u0301\u0432\u043E \u0438 \u0443\u044E\u0301\u0442\u043D\u043E!", uz: "Sizda qanday chiroyli va shinam!", phon: "kak u vas kra-SI-va i u-YUT-na!" },
      { speaker: "\u0425\u043E\u0437\u044F\u0301\u0439\u043A\u0430", text: "\u0423\u0433\u043E\u0449\u0430\u0301\u0439\u0442\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430. \u042D\u0301\u0442\u043E \u043F\u043B\u043E\u0432, \u0430 \u044D\u0301\u0442\u043E \u0441\u0430\u043B\u0430\u0301\u0442.", uz: "Marhamat, tortinmang. Bu palov, bu esa salat.", phon: "u-ga-SHCHAY-tis', pa-JA-lu-sta. E-ta plof, a E-ta sa-LAT." },
      { speaker: "\u0413\u043E\u0441\u0442\u044C", text: "\u041A\u0430\u043A\u043E\u0301\u0439 \u0432\u043A\u0443\u0301\u0441\u043D\u044B\u0439 \u043F\u043B\u043E\u0432! \u0414\u0430\u0301\u0439\u0442\u0435 \u0440\u0435\u0446\u0435\u0301\u043F\u0442, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430.", uz: "Qanday mazali palov! Retseptini bering, iltimos.", phon: "ka-KOY FKUS-nyy plof! DAY-te ri-TSEPT, pa-JA-lu-sta." },
      { speaker: "\u0425\u043E\u0437\u044F\u0301\u0439\u043A\u0430", text: "\u041A\u043E\u043D\u0435\u0301\u0447\u043D\u043E! \u0412\u0430\u043C \u0447\u0430\u0301\u044E \u0438\u0301\u043B\u0438 \u043A\u043E\u0301\u0444\u0435?", uz: "Albatta! Sizga choy yoki qahva?", phon: "ka-NESH-na! vam CHA-yu I-li KO-fe?" },
      { speaker: "\u0413\u043E\u0441\u0442\u044C", text: "\u0427\u0430\u0301\u044E, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430. \u0421\u043F\u0430\u0441\u0438\u0301\u0431\u043E \u0437\u0430 \u0433\u043E\u0441\u0442\u0435\u043F\u0440\u0438\u0438\u0301\u043C\u0441\u0442\u0432\u043E.", uz: "Choy, iltimos. Mehmondo'stligingiz uchun rahmat.", phon: "CHA-yu, pa-JA-lu-sta. spa-SI-ba za gas-ti-pri-IM-stva." }
    ]
  },
  {
    id: "ru-d-phone",
    title: "Telefon suhbati",
    emoji: "\u{1F4DE}",
    lines: [
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u0410\u043B\u043B\u043E\u0301, \u0437\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0301\u0442\u043E \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u0301\u043D\u0438\u043A\u0430?", uz: "Allo, assalomu alaykum! Bu poliklinikami?", phon: "al-LO, ZDRAST-vuy-te! E-ta pa-li-KLI-ni-ka?" },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u0414\u0430, \u0441\u043B\u0443\u0301\u0448\u0430\u044E \u0432\u0430\u0441.", uz: "Ha, eshitaman sizni.", phon: "da, SLU-sha-yu vas." },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u042F \u0445\u043E\u0447\u0443\u0301 \u0437\u0430\u043F\u0438\u0441\u0430\u0301\u0442\u044C\u0441\u044F \u043A \u0442\u0435\u0440\u0430\u043F\u0435\u0301\u0432\u0442\u0443 \u043D\u0430 \u0437\u0430\u0301\u0432\u0442\u0440\u0430.", uz: "Men ertaga terapevtga yozilmoqchiman.", phon: "ya xa-CHU za-pi-SAT-sya k ti-ra-PEF-tu na ZAF-tra." },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u041D\u0430 \u0437\u0430\u0301\u0432\u0442\u0440\u0430 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u0301\u043C\u044F \u0432 \u0434\u0435\u0301\u0441\u044F\u0442\u044C \u0438 \u0432 \u0434\u0432\u0435\u043D\u0430\u0301\u0434\u0446\u0430\u0442\u044C.", uz: "Ertaga soat o'nda va o'n ikkida vaqt bor.", phon: "na ZAF-tra yest VRE-mya v DE-sit' i v dvi-NAT-tsat'." },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u0417\u0430\u043F\u0438\u0448\u0438\u0301\u0442\u0435 \u043C\u0435\u043D\u044F\u0301 \u043D\u0430 \u0434\u0435\u0301\u0441\u044F\u0442\u044C, \u043F\u043E\u0436\u0430\u0301\u043B\u0443\u0439\u0441\u0442\u0430.", uz: "Meni o'nga yozib qo'ying, iltimos.", phon: "za-pi-SHI-te mi-NYA na DE-sit', pa-JA-lu-sta." },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u041A\u0430\u043A \u0432\u0430\u0301\u0448\u0430 \u0444\u0430\u043C\u0438\u0301\u043B\u0438\u044F?", uz: "Familiyangiz nima?", phon: "kak VA-sha fa-MI-li-ya?" },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u041A\u0430\u0440\u0438\u043C\u043E\u0301\u0432\u0430. \u041C\u043E\u0439 \u043D\u043E\u0301\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u0301\u043D\u0430 \u0443 \u0432\u0430\u0441 \u0432 \u043A\u0430\u0301\u0440\u0442\u043E\u0447\u043A\u0435.", uz: "Karimova. Telefon raqamim sizda kartochkada bor.", phon: "ka-ri-MO-va. moy NO-mir ti-li-FO-na u vas f KAR-tach-ke." },
      { speaker: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0301\u0442\u043E\u0440", text: "\u0425\u043E\u0440\u043E\u0448\u043E\u0301. \u0416\u0434\u0451\u043C \u0432\u0430\u0441 \u0437\u0430\u0301\u0432\u0442\u0440\u0430 \u0432 \u0434\u0435\u0301\u0441\u044F\u0442\u044C. \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u0301\u043D\u0438\u044F!", uz: "Yaxshi. Ertaga soat o'nda kutamiz. Xayr!", phon: "xa-ra-SHO. zhdyom vas ZAF-tra v DE-sit'. da svi-DA-ni-ya!" }
    ]
  },
  {
    id: "ru-d-intro",
    title: "Salomlashish va tanishuv",
    emoji: "\u{1F44B}",
    lines: [
      { speaker: "\u041C\u0430\u0440\u0438\u0301\u044F", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041C\u0435\u043D\u044F\u0301 \u0437\u043E\u0432\u0443\u0301\u0442 \u041C\u0430\u0440\u0438\u0301\u044F. \u0410 \u0432\u0430\u0441?", uz: "Assalomu alaykum! Mening ismim Mariya. Sizniki-chi?", phon: "ZDRAST-vuy-te! mi-NYA za-VUT ma-RI-ya. a vas?" },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u0417\u0434\u0440\u0430\u0301\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041C\u0435\u043D\u044F\u0301 \u0437\u043E\u0432\u0443\u0301\u0442 \u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430. \u041E\u0301\u0447\u0435\u043D\u044C \u043F\u0440\u0438\u044F\u0301\u0442\u043D\u043E.", uz: "Assalomu alaykum! Mening ismim Dilnoza. Juda xursandman.", phon: "ZDRAST-vuy-te! mi-NYA za-VUT dil-NO-za. O-chin' pri-YAT-na." },
      { speaker: "\u041C\u0430\u0440\u0438\u0301\u044F", text: "\u0418 \u043C\u043D\u0435 \u043F\u0440\u0438\u044F\u0301\u0442\u043D\u043E. \u041E\u0442\u043A\u0443\u0301\u0434\u0430 \u0432\u044B?", uz: "Men ham xursandman. Siz qayerdansiz?", phon: "i mne pri-YAT-na. at-KU-da vy?" },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u042F \u0438\u0437 \u0422\u0430\u0448\u043A\u0435\u0301\u043D\u0442\u0430. \u042F \u0436\u0438\u0432\u0443\u0301 \u0437\u0434\u0435\u0441\u044C \u0441 \u043F\u0440\u043E\u0301\u0448\u043B\u043E\u0433\u043E \u0433\u043E\u0301\u0434\u0430.", uz: "Men Toshkentdanman. Bu yerda o'tgan yildan beri yashayman.", phon: "ya iz tash-KEN-ta. ya zhi-VU zdes' s PROSH-la-va GO-da." },
      { speaker: "\u041C\u0430\u0440\u0438\u0301\u044F", text: "\u0410 \u043A\u0435\u043C \u0432\u044B \u0440\u0430\u0431\u043E\u0301\u0442\u0430\u0435\u0442\u0435?", uz: "Kim bo'lib ishlaysiz?", phon: "a kem vy ra-BO-ta-i-te?" },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u042F \u0443\u0447\u0438\u0301\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430. \u042F \u0443\u0447\u0443\u0301 \u0434\u0435\u0442\u0435\u0301\u0439. \u0410 \u0432\u044B?", uz: "Men o'qituvchiman. Bolalarga dars beraman. Siz-chi?", phon: "ya u-CHI-til'-ni-tsa. ya u-CHU di-TEY. a vy?" },
      { speaker: "\u041C\u0430\u0440\u0438\u0301\u044F", text: "\u042F \u0432\u0440\u0430\u0447. \u0412\u043E\u0442 \u043C\u043E\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u0301\u043D. \u0417\u0432\u043E\u043D\u0438\u0301\u0442\u0435, \u0435\u0301\u0441\u043B\u0438 \u043D\u0443\u0301\u0436\u043D\u0430 \u043F\u043E\u0301\u043C\u043E\u0449\u044C.", uz: "Men shifokorman. Mana telefonim. Yordam kerak bo'lsa, qo'ng'iroq qiling.", phon: "ya vrach. vot moy ti-li-FON. zva-NI-te, YES-li NUJ-na PO-mashch." },
      { speaker: "\u0414\u0438\u043B\u043D\u043E\u0301\u0437\u0430", text: "\u0411\u043E\u043B\u044C\u0448\u043E\u0301\u0435 \u0441\u043F\u0430\u0441\u0438\u0301\u0431\u043E! \u0412\u0441\u0435\u0433\u043E\u0301 \u0434\u043E\u0301\u0431\u0440\u043E\u0433\u043E!", uz: "Katta rahmat! Omad tilayman!", phon: "bal-SHO-ye spa-SI-ba! fsi-VO DO-bra-va!" }
    ]
  }
];
export {
  ruAlphabet,
  ruDialogues,
  ruGrammar,
  ruPath,
  ruSoundDrills
};
