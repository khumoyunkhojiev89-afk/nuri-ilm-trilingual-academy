import type { PathStep, GrammarLesson, Dialogue } from '../types';

export const enPath: PathStep[] = [
 {
  "level": "A0",
  "title": "A0 — Birinchi qadamlar: harf, tovush va salomlashish",
  "goals": [
   "Ingliz alifbosi va asosiy tovushlarni o'qiy olish",
   "Salomlashish, xayrlashish va o'zini tanishtirish (My name is ...)",
   "1 dan 100 gacha sanash, hafta kunlari va oylarni aytish",
   "to be (am/is/are) va a/an/the ni to'g'ri ishlatish",
   "Oila, ovqat va uy haqidagi 100 ta eng zarur so'zni bilish"
  ]
 },
 {
  "level": "A1",
  "title": "A1 — Kundalik hayot: oddiy gaplar va savollar",
  "goals": [
   "Present Simple bilan kun tartibi va odatlar haqida gapirish",
   "Do/does bilan savol berish va don't/doesn't bilan inkor qilish",
   "Present Continuous bilan hozir nima qilayotganini aytish",
   "in/on/at predloglari bilan joy va vaqtni ko'rsatish",
   "Do'kon, bozor va shifokorda eng oddiy suhbat qura olish"
  ]
 },
 {
  "level": "A2",
  "title": "A2 — Ishonchli muloqot: o'tgan va kelasi zamon",
  "goals": [
   "Past Simple bilan kecha va o'tgan haftada nima bo'lganini hikoya qilish",
   "will va going to bilan rejalar va va'dalarni ifodalash",
   "can, must, have to bilan imkoniyat va majburiyatni aytish",
   "Sifatlarni solishtirish (bigger, more beautiful, the best)",
   "Sayohat, mehmonxona va shifokor suhbatlarini mustaqil olib borish"
  ]
 },
 {
  "level": "B1",
  "title": "B1 — Mustaqil foydalanuvchi: fikr va hikoya",
  "goals": [
   "Tanish mavzularda bog'langan, uzunroq matn yozish va gapirish",
   "Tajriba, orzu va rejalar haqida fikr bildirish va sabab ko'rsatish",
   "Bolalar tarbiyasi, salomatlik va ish haqida suhbatda ishtirok etish",
   "Oddiy ingliz kitoblari, e'lonlar va xabarlarni tushunib o'qish",
   "Sayohatda uchraydigan kutilmagan holatlarda o'zini erkin tutish"
  ]
 }
];

export const enGrammar: GrammarLesson[] = [
 {
  "id": "en-g-word-order",
  "title": "Ko'prik 1: So'z tartibi — SOV dan SVO ga",
  "level": "A0",
  "body": [
   "O'zbek tilida fe'l gapning eng oxirida keladi: «Men olma yeyman». Bu tartib Ega - To'ldiruvchi - Kesim (SOV) deyiladi. Ingliz tilida esa fe'l egadan darrov keyin turadi: Ega - Kesim - To'ldiruvchi (SVO).",
   "Demak, o'zbekcha gapni inglizchaga o'girayotganda fe'lni oxiridan oldinga, egadan keyingi o'ringa olib keling. «Men (I) olma (an apple) yeyman (eat)» — inglizchada: I eat an apple.",
   "Eslab qoling: ingliz gapida so'z tartibi juda qat'iy. O'zbek tilida qo'shimchalar (-ni, -ga, -da) so'zning vazifasini ko'rsatadi, inglizchada esa shu vazifani o'rin ko'rsatadi. Shuning uchun so'zlar o'rnini almashtirmang."
  ],
  "examples": [
   {
    "src": "I eat an apple.",
    "uz": "Men olma yeyman."
   },
   {
    "src": "My mother cooks dinner.",
    "uz": "Onam kechki ovqat pishiradi."
   },
   {
    "src": "We love our family.",
    "uz": "Biz oilamizni yaxshi ko'ramiz."
   },
   {
    "src": "She reads a book.",
    "uz": "U kitob o'qiydi."
   },
   {
    "src": "The children drink milk.",
    "uz": "Bolalar sut ichadi."
   }
  ],
  "builders": [
   {
    "uz": "Men choy ichaman.",
    "answer": [
     "I",
     "drink",
     "tea"
    ],
    "extra": [
     "drinks"
    ]
   },
   {
    "uz": "Onam non pishiradi.",
    "answer": [
     "My",
     "mother",
     "bakes",
     "bread"
    ],
    "extra": [
     "I"
    ]
   },
   {
    "uz": "Biz uyni tozalaymiz.",
    "answer": [
     "We",
     "clean",
     "the",
     "house"
    ],
    "extra": [
     "cleans",
     "a"
    ]
   }
  ]
 },
 {
  "id": "en-g-to-be",
  "title": "Ko'prik 2: To be — am / is / are",
  "level": "A0",
  "body": [
   "O'zbek tilida «Men o'qituvchiman», «U shifokor» deymiz — «bo'lmoq» fe'li ko'pincha ko'rinmaydi, u -man, -san, -miz kabi qo'shimchalarga singib ketadi. Ingliz tilida esa bu fe'l har doim aytiladi: I am, you are, he/she/it is, we/you/they are.",
   "Ya'ni «Men o'qituvchiman» = I am a teacher. Qo'shimcha -man o'rniga alohida so'z am turadi. «Biz xursandmiz» = We are happy. Qisqartma ham ishlatiladi: I'm, he's, we're.",
   "Inkor uchun not qo'shiladi: I am not tired. He is not here (isn't). Savol uchun fe'l oldinga chiqadi: Are you happy? Is she at home?"
  ],
  "examples": [
   {
    "src": "I am a mother.",
    "uz": "Men onaman."
   },
   {
    "src": "She is a doctor.",
    "uz": "U shifokor."
   },
   {
    "src": "We are at home.",
    "uz": "Biz uydamiz."
   },
   {
    "src": "The soup is hot.",
    "uz": "Sho'rva issiq."
   },
   {
    "src": "Are you tired?",
    "uz": "Charchadingizmi?"
   }
  ],
  "builders": [
   {
    "uz": "Men xursandman.",
    "answer": [
     "I",
     "am",
     "happy"
    ],
    "extra": [
     "is",
     "are"
    ]
   },
   {
    "uz": "Bolalar uyda.",
    "answer": [
     "The",
     "children",
     "are",
     "at",
     "home"
    ],
    "extra": [
     "is"
    ]
   },
   {
    "uz": "U charchagan emas.",
    "answer": [
     "She",
     "is",
     "not",
     "tired"
    ],
    "extra": [
     "are"
    ]
   }
  ]
 },
 {
  "id": "en-g-articles",
  "title": "Ko'prik 3: a / an / the — artikllar",
  "level": "A0",
  "body": [
   "O'zbek tilida artikl yo'q: «kitob» so'zi «bir kitob» ham, «o'sha kitob» ham bo'lishi mumkin. Ingliz tilida esa sanaladigan ot yakka turmaydi — oldida a, an yoki the bo'ladi.",
   "A / an — «bitta, biror» ma'nosida, birinchi marta aytilayotgan narsa uchun. Undosh tovushdan oldin a (a book), unli tovushdan oldin an (an apple). Bu o'zbekchadagi «bir» so'ziga yaqin: bir kitob = a book.",
   "The — «o'sha, ma'lum» narsa uchun, suhbatdagi ikkala odam qaysi narsa haqida gapirayotganini biladi. «Eshikni oching» — Open the door. Dunyoda yagona narsalar (the sun, the moon) ham the bilan keladi. Ko'plik va sanalmaydigan otlar oldida «biror» ma'nosida artikl qo'yilmaydi: I like tea."
  ],
  "examples": [
   {
    "src": "I have a son and a daughter.",
    "uz": "Mening bir o'g'lim va bir qizim bor."
   },
   {
    "src": "She eats an orange.",
    "uz": "U apelsin yeydi."
   },
   {
    "src": "The book is on the table.",
    "uz": "Kitob stolda."
   },
   {
    "src": "Open the window, please.",
    "uz": "Iltimos, derazani oching."
   },
   {
    "src": "I see a bird. The bird is small.",
    "uz": "Men qush ko'ryapman. Qush kichkina."
   }
  ],
  "builders": [
   {
    "uz": "Menda olma bor.",
    "answer": [
     "I",
     "have",
     "an",
     "apple"
    ],
    "extra": [
     "a",
     "the"
    ]
   },
   {
    "uz": "Eshikni yoping.",
    "answer": [
     "Close",
     "the",
     "door"
    ],
    "extra": [
     "a",
     "an"
    ]
   },
   {
    "uz": "U shifokor.",
    "answer": [
     "She",
     "is",
     "a",
     "doctor"
    ],
    "extra": [
     "an"
    ]
   }
  ]
 },
 {
  "id": "en-g-plural-this-that",
  "title": "Ko'prik 4: Ko'plik va this / that / these / those",
  "level": "A0",
  "body": [
   "O'zbek tilida ko'plik -lar qo'shimchasi bilan yasaladi (kitob - kitoblar). Ingliz tilida ham xuddi shunday oddiy: oxiriga -s qo'shiladi (book - books). -s, -x, -ch, -sh dan keyin -es (box - boxes). Ba'zilari qoidadan tashqari: child - children, man - men, woman - women.",
   "Ko'rsatish olmoshlari: this (bu, yaqinda, bitta), that (anavi, uzoqda, bitta), these (bular, yaqinda, ko'p), those (anavilar, uzoqda, ko'p). Yaqin narsaga this/these, uzoq narsaga that/those deymiz.",
   "O'zbek tilida son bilan kelganda ot ko'plikka qo'yilmaydi (besh kitob), inglizchada esa ikkita va undan ko'p bo'lsa ot ko'plikda turadi: five books, two children."
  ],
  "examples": [
   {
    "src": "This is my book.",
    "uz": "Bu mening kitobim."
   },
   {
    "src": "That house is big.",
    "uz": "Anavi uy katta."
   },
   {
    "src": "These apples are sweet.",
    "uz": "Bu olmalar shirin."
   },
   {
    "src": "Those children are happy.",
    "uz": "Anavi bolalar xursand."
   },
   {
    "src": "I have three boxes.",
    "uz": "Menda uchta quti bor."
   }
  ],
  "builders": [
   {
    "uz": "Bu mening qizim.",
    "answer": [
     "This",
     "is",
     "my",
     "daughter"
    ],
    "extra": [
     "These",
     "that"
    ]
   },
   {
    "uz": "Anavi olmalar qizil.",
    "answer": [
     "Those",
     "apples",
     "are",
     "red"
    ],
    "extra": [
     "That",
     "is"
    ]
   },
   {
    "uz": "Menda ikkita bola bor.",
    "answer": [
     "I",
     "have",
     "two",
     "children"
    ],
    "extra": [
     "child"
    ]
   }
  ]
 },
 {
  "id": "en-g-present-simple",
  "title": "Ko'prik 5: Present Simple — odatlar va kundalik ishlar",
  "level": "A1",
  "body": [
   "O'zbek tilida «Men har kuni ishlayman», «U ertalab choy ichadi» deymiz. Ingliz tilida bunday odatiy ishlar uchun Present Simple ishlatiladi. Fe'l asl shaklida turadi: I work, you work, we work, they work.",
   "Faqat he / she / it dan keyin fe'l oxiriga -s qo'shiladi: she works, he drinks. Bu yagona qiyin joy. -s, -sh, -ch, -x, -o bilan tugasa -es: she watches, he goes. Undoshdan keyin -y bilan tugasa -ies: study - studies.",
   "Tez-tez ishlatiladigan belgi so'zlar: always (doim), usually (odatda), often (tez-tez), sometimes (ba'zan), never (hech qachon), every day (har kuni). Ular odatda fe'ldan oldin turadi: I always drink tea."
  ],
  "examples": [
   {
    "src": "I wake up at six.",
    "uz": "Men oltida uyg'onaman."
   },
   {
    "src": "She cooks breakfast every day.",
    "uz": "U har kuni nonushta pishiradi."
   },
   {
    "src": "My husband works in a bank.",
    "uz": "Erim bankda ishlaydi."
   },
   {
    "src": "The children go to school.",
    "uz": "Bolalar maktabga boradi."
   },
   {
    "src": "We often visit my mother.",
    "uz": "Biz onamnikiga tez-tez boramiz."
   }
  ],
  "builders": [
   {
    "uz": "U har kuni choy ichadi.",
    "answer": [
     "She",
     "drinks",
     "tea",
     "every",
     "day"
    ],
    "extra": [
     "drink"
    ]
   },
   {
    "uz": "Biz doim birga ovqatlanamiz.",
    "answer": [
     "We",
     "always",
     "eat",
     "together"
    ],
    "extra": [
     "eats"
    ]
   },
   {
    "uz": "Akam shifokor bo'lib ishlaydi.",
    "answer": [
     "My",
     "brother",
     "works",
     "as",
     "a",
     "doctor"
    ],
    "extra": [
     "work"
    ]
   }
  ]
 },
 {
  "id": "en-g-questions-negatives",
  "title": "Ko'prik 6: Savol va inkor — do / does / did",
  "level": "A1",
  "body": [
   "O'zbek tilida savol -mi yuklamasi bilan beriladi («Ishlaysanmi?»), inkor esa -ma qo'shimchasi bilan («ishlamayman»). Ingliz tilida bu vazifani yordamchi fe'l bajaradi: do, does (hozirgi zamon) va did (o'tgan zamon).",
   "Savol: Do + ega + asosiy fe'l? — Do you like tea? He/she/it bilan does: Does she work? Inkor: don't / doesn't + fe'l: I don't know. She doesn't eat meat. Diqqat: does yoki doesn't bor joyda asosiy fe'lga -s qo'shilmaydi!",
   "O'tgan zamonda hammasi uchun did: Did you sleep well? I didn't go to the market. Savol so'zlari (what, where, when, why, how) gap boshiga chiqadi: Where do you live? What does she want?"
  ],
  "examples": [
   {
    "src": "Do you like tea?",
    "uz": "Choyni yoqtirasizmi?"
   },
   {
    "src": "Does she work here?",
    "uz": "U shu yerda ishlaydimi?"
   },
   {
    "src": "I don't know this word.",
    "uz": "Men bu so'zni bilmayman."
   },
   {
    "src": "He doesn't eat meat.",
    "uz": "U go'sht yemaydi."
   },
   {
    "src": "Where do you live?",
    "uz": "Siz qayerda yashaysiz?"
   },
   {
    "src": "Did you sleep well?",
    "uz": "Yaxshi uxladingizmi?"
   }
  ],
  "builders": [
   {
    "uz": "Siz ingliz tilini o'rganasizmi?",
    "answer": [
     "Do",
     "you",
     "study",
     "English"
    ],
    "extra": [
     "Does",
     "studies"
    ]
   },
   {
    "uz": "U go'sht yemaydi.",
    "answer": [
     "She",
     "doesn't",
     "eat",
     "meat"
    ],
    "extra": [
     "don't",
     "eats"
    ]
   },
   {
    "uz": "Siz qayerda yashaysiz?",
    "answer": [
     "Where",
     "do",
     "you",
     "live"
    ],
    "extra": [
     "does",
     "lives"
    ]
   }
  ]
 },
 {
  "id": "en-g-present-continuous",
  "title": "Ko'prik 7: Present Continuous — hozir nima qilyapman",
  "level": "A1",
  "body": [
   "O'zbek tilida «Men hozir ovqat pishiryapman» deymiz — -yap- qo'shimchasi harakat hozir davom etayotganini bildiradi. Ingliz tilida buning uchun to be + fe'l-ing ishlatiladi: I am cooking.",
   "Shakli: am/is/are + fe'lning -ing shakli. I am reading. She is sleeping. They are playing. Fe'l -e bilan tugasa e tushadi (make - making), qisqa fe'l oxirgi undoshni ikkilantiradi (run - running).",
   "Belgi so'zlar: now (hozir), at the moment (shu payt), today (bugun), look! (qarang!). Eslatma: know, like, love, want kabi fe'llar odatda -ing shaklida ishlatilmaydi — I know, emas I am knowing."
  ],
  "examples": [
   {
    "src": "I am cooking dinner now.",
    "uz": "Men hozir kechki ovqat pishiryapman."
   },
   {
    "src": "The baby is sleeping.",
    "uz": "Chaqaloq uxlayapti."
   },
   {
    "src": "We are walking in the park.",
    "uz": "Biz parkda sayr qilyapmiz."
   },
   {
    "src": "My son is doing his homework.",
    "uz": "O'g'lim uy vazifasini qilyapti."
   },
   {
    "src": "Are you listening?",
    "uz": "Tinglayapsizmi?"
   }
  ],
  "builders": [
   {
    "uz": "Men hozir kitob o'qiyapman.",
    "answer": [
     "I",
     "am",
     "reading",
     "a",
     "book"
    ],
    "extra": [
     "read",
     "is"
    ]
   },
   {
    "uz": "Bolalar o'ynayapti.",
    "answer": [
     "The",
     "children",
     "are",
     "playing"
    ],
    "extra": [
     "play",
     "is"
    ]
   },
   {
    "uz": "Onam ovqat pishiryapti.",
    "answer": [
     "My",
     "mother",
     "is",
     "cooking"
    ],
    "extra": [
     "cooks"
    ]
   }
  ]
 },
 {
  "id": "en-g-prepositions",
  "title": "Ko'prik 8: Predloglar in / on / at va o'zbekcha -da / -ga / -dan",
  "level": "A1",
  "body": [
   "O'zbek tilida joy va yo'nalish so'z oxiridagi qo'shimchalar bilan beriladi: uyda (-da), uyga (-ga), uydan (-dan). Ingliz tilida bu vazifani so'z oldidagi predloglar bajaradi: in, on, at (joy/vaqt), to (-ga), from (-dan).",
   "In — biror narsaning ichida: in the room (xonada), in Tashkent (Toshkentda), in May (mayda), in 2025. On — sirtida yoki kun bilan: on the table (stolda), on Monday (dushanba kuni). At — aniq nuqta va soat: at home (uyda), at school (maktabda), at 7 o'clock (soat yettida).",
   "Yo'nalish: I go to school (maktabga boraman), I come from Samarkand (Samarqanddan kelaman). Ingliz tilida predlog ismdan oldin turadi, o'zbekchada esa qo'shimcha so'zdan keyin — shuning uchun so'z tartibi teskari."
  ],
  "examples": [
   {
    "src": "The milk is in the fridge.",
    "uz": "Sut muzlatgichda."
   },
   {
    "src": "The book is on the table.",
    "uz": "Kitob stolda."
   },
   {
    "src": "I am at home.",
    "uz": "Men uydaman."
   },
   {
    "src": "We go to the market on Sunday.",
    "uz": "Biz yakshanba kuni bozorga boramiz."
   },
   {
    "src": "I am from Uzbekistan.",
    "uz": "Men O'zbekistondanman."
   }
  ],
  "builders": [
   {
    "uz": "Kalit stol ustida.",
    "answer": [
     "The",
     "key",
     "is",
     "on",
     "the",
     "table"
    ],
    "extra": [
     "in",
     "at"
    ]
   },
   {
    "uz": "Men soat yettida turaman.",
    "answer": [
     "I",
     "get",
     "up",
     "at",
     "seven"
    ],
    "extra": [
     "in",
     "on"
    ]
   },
   {
    "uz": "Biz Samarqandda yashaymiz.",
    "answer": [
     "We",
     "live",
     "in",
     "Samarkand"
    ],
    "extra": [
     "at",
     "to"
    ]
   }
  ]
 },
 {
  "id": "en-g-can-must-have-to",
  "title": "Ko'prik 9: can / must / have to — imkon va majburiyat",
  "level": "A2",
  "body": [
   "O'zbek tilida «qila olaman», «qilishim kerak», «qilishim shart» deymiz. Ingliz tilida bular modal fe'llar: can (-a olaman), must (kerak, shart), have to (majbur). Modal fe'ldan keyin asosiy fe'l o'zgarmaydi va -s olmaydi: She can swim, emas She cans swims.",
   "Can — qobiliyat va ruxsat: I can cook plov. Can I come in? Inkor: cannot / can't. Must — kuchli zarurat yoki qoida: You must take this medicine. Have to — tashqi sharoit sababli majburiyat: I have to go to work. U bilan he/she uchun has to: She has to wait.",
   "Savol va inkor: Can you help me? You mustn't touch it (mumkin emas!). Lekin don't have to — «shart emas, ixtiyoriy». Bu ikkalasining ma'nosi farqli, ehtiyot bo'ling."
  ],
  "examples": [
   {
    "src": "I can cook plov.",
    "uz": "Men osh pishira olaman."
   },
   {
    "src": "Can you help me, please?",
    "uz": "Iltimos, menga yordam bera olasizmi?"
   },
   {
    "src": "You must take this medicine.",
    "uz": "Siz bu dorini ichishingiz shart."
   },
   {
    "src": "I have to go to the market.",
    "uz": "Men bozorga borishim kerak."
   },
   {
    "src": "You don't have to pay now.",
    "uz": "Hozir to'lashingiz shart emas."
   }
  ],
  "builders": [
   {
    "uz": "Men ingliz tilida gapira olaman.",
    "answer": [
     "I",
     "can",
     "speak",
     "English"
    ],
    "extra": [
     "speaks",
     "must"
    ]
   },
   {
    "uz": "U ertaga ishlashi kerak.",
    "answer": [
     "She",
     "has",
     "to",
     "work",
     "tomorrow"
    ],
    "extra": [
     "have",
     "works"
    ]
   },
   {
    "uz": "Siz bu dorini ichishingiz shart.",
    "answer": [
     "You",
     "must",
     "take",
     "this",
     "medicine"
    ],
    "extra": [
     "can"
    ]
   }
  ]
 },
 {
  "id": "en-g-past-simple",
  "title": "Ko'prik 10: Past Simple — o'tgan zamon",
  "level": "A2",
  "body": [
   "O'zbek tilida o'tgan zamon -di qo'shimchasi bilan yasaladi: bordim, yedim. Ingliz tilida muntazam fe'llarga -ed qo'shiladi: work - worked, cook - cooked, visit - visited. Barcha shaxslar uchun shakl bir xil: I worked, she worked, they worked.",
   "Ko'p muhim fe'llar noto'g'ri: go - went, eat - ate, see - saw, have - had, buy - bought, make - made, come - came, give - gave. Ularni yodlab olish kerak, lekin ko'p ishlatilgani uchun tez o'rganiladi.",
   "Savol va inkorda did ishlatiladi va asosiy fe'l asl holiga qaytadi: Did you go? I didn't go. Belgi so'zlar: yesterday (kecha), last week (o'tgan hafta), two days ago (ikki kun oldin)."
  ],
  "examples": [
   {
    "src": "Yesterday I cooked plov.",
    "uz": "Kecha men osh pishirdim."
   },
   {
    "src": "We visited my grandmother.",
    "uz": "Biz buvimnikiga bordik."
   },
   {
    "src": "She went to the market.",
    "uz": "U bozorga bordi."
   },
   {
    "src": "I bought fresh bread.",
    "uz": "Men yangi non sotib oldim."
   },
   {
    "src": "They didn't come yesterday.",
    "uz": "Ular kecha kelmadi."
   }
  ],
  "builders": [
   {
    "uz": "Biz kecha bozorga bordik.",
    "answer": [
     "We",
     "went",
     "to",
     "the",
     "market",
     "yesterday"
    ],
    "extra": [
     "go",
     "goed"
    ]
   },
   {
    "uz": "U non sotib oldi.",
    "answer": [
     "She",
     "bought",
     "bread"
    ],
    "extra": [
     "buyed",
     "buy"
    ]
   },
   {
    "uz": "Siz yaxshi uxladingizmi?",
    "answer": [
     "Did",
     "you",
     "sleep",
     "well"
    ],
    "extra": [
     "slept",
     "Do"
    ]
   }
  ]
 },
 {
  "id": "en-g-future",
  "title": "Ko'prik 11: Kelasi zamon — will va going to",
  "level": "A2",
  "body": [
   "O'zbek tilida kelasi zamon fe'l oxiridagi -adi/-aman qo'shimchalari bilan bildiriladi: boraman, qilaman. Ingliz tilida kelasi zamonning ikki asosiy usuli bor: will + fe'l va am/is/are going to + fe'l.",
   "Will — o'sha onda qilingan qaror, va'da yoki taxmin: I will help you. It will rain tomorrow. Going to — oldindan rejalangan ish: I am going to visit my aunt on Friday. Will uchun barcha shaxslarda bir xil shakl, inkori won't.",
   "Belgi so'zlar: tomorrow (ertaga), next week (kelasi hafta), soon (tez orada), in two days (ikki kundan keyin). Qisqartma: I'll, she'll, we'll."
  ],
  "examples": [
   {
    "src": "I will help you.",
    "uz": "Men sizga yordam beraman."
   },
   {
    "src": "It will rain tomorrow.",
    "uz": "Ertaga yomg'ir yog'adi."
   },
   {
    "src": "We are going to visit Bukhara.",
    "uz": "Biz Buxoroga bormoqchimiz."
   },
   {
    "src": "She is going to cook plov.",
    "uz": "U osh pishirmoqchi."
   },
   {
    "src": "I won't be late.",
    "uz": "Men kech qolmayman."
   }
  ],
  "builders": [
   {
    "uz": "Men sizga yordam beraman.",
    "answer": [
     "I",
     "will",
     "help",
     "you"
    ],
    "extra": [
     "helps",
     "am"
    ]
   },
   {
    "uz": "Biz ertaga buvimnikiga boramiz.",
    "answer": [
     "We",
     "are",
     "going",
     "to",
     "visit",
     "grandma",
     "tomorrow"
    ],
    "extra": [
     "will",
     "is"
    ]
   },
   {
    "uz": "Ertaga yomg'ir yog'adi.",
    "answer": [
     "It",
     "will",
     "rain",
     "tomorrow"
    ],
    "extra": [
     "rains"
    ]
   }
  ]
 },
 {
  "id": "en-g-comparatives",
  "title": "Ko'prik 12: Solishtirish — -er, more, the -est",
  "level": "A2",
  "body": [
   "O'zbek tilida solishtirish -roq qo'shimchasi va «-dan» bilan bo'ladi: «Bu uy anavidan kattaroq». Ingliz tilida qisqa sifatlarga -er qo'shiladi va than («-dan») ishlatiladi: This house is bigger than that house.",
   "Qisqa sifatlar: big - bigger, small - smaller, cheap - cheaper, hot - hotter. Uzun sifatlarga more qo'yiladi: beautiful - more beautiful, expensive - more expensive. Eng ustun daraja: the biggest, the most beautiful (o'zbekcha «eng katta»).",
   "Noto'g'ri shakllar: good - better - the best; bad - worse - the worst. Teng solishtirish: as ... as: She is as tall as her sister (U opasidek bo'ylidir)."
  ],
  "examples": [
   {
    "src": "This animal is bigger than that one.",
    "uz": "Bu hayvon anavisidan kattaroq."
   },
   {
    "src": "This is smaller than that.",
    "uz": "Bu anavisidan kichikroq."
   },
   {
    "src": "Health is better than wealth.",
    "uz": "Sog'liq boylikdan yaxshiroq."
   },
   {
    "src": "This is the most delicious apple.",
    "uz": "Bu eng mazali olma."
   },
   {
    "src": "This problem is easier than that.",
    "uz": "Bu masala anavisidan osonroq."
   }
  ],
  "builders": [
   {
    "uz": "Bu non anavidan arzonroq.",
    "answer": [
     "This",
     "bread",
     "is",
     "cheaper",
     "than",
     "that"
    ],
    "extra": [
     "cheap",
     "more"
    ]
   },
   {
    "uz": "Bu eng go'zal gul.",
    "answer": [
     "This",
     "is",
     "the",
     "most",
     "beautiful",
     "flower"
    ],
    "extra": [
     "more",
     "beautifuler"
    ]
   },
   {
    "uz": "Mening oilam eng yaxshi.",
    "answer": [
     "My",
     "family",
     "is",
     "the",
     "best"
    ],
    "extra": [
     "better",
     "good"
    ]
   }
  ]
 }
];

export const enDialogues: Dialogue[] = [
 {
  "id": "en-d-greetings",
  "title": "Salomlashish",
  "emoji": "👋",
  "lines": [
   {
    "speaker": "Malika",
    "text": "Hello! How are you?",
    "uz": "Assalomu alaykum! Ahvolingiz qanday?",
    "phon": "Hellou! Hau ar yu?"
   },
   {
    "speaker": "Dilnoza",
    "text": "I'm fine, thank you. And you?",
    "uz": "Yaxshi, rahmat. O'zingiz-chi?",
    "phon": "Aym fayn, senk yu. End yu?"
   },
   {
    "speaker": "Malika",
    "text": "I'm very well, thanks. My name is Malika.",
    "uz": "Juda yaxshi, rahmat. Mening ismim Malika.",
    "phon": "Aym veri vel, senks. May neym iz Malika."
   },
   {
    "speaker": "Dilnoza",
    "text": "Nice to meet you, Malika. I'm Dilnoza.",
    "uz": "Tanishganimdan xursandman, Malika. Men Dilnozaman.",
    "phon": "Nays tu mit yu, Malika. Aym Dilnoza."
   },
   {
    "speaker": "Malika",
    "text": "Where are you from?",
    "uz": "Siz qayerdansiz?",
    "phon": "Ver ar yu from?"
   },
   {
    "speaker": "Dilnoza",
    "text": "I'm from Samarkand. I live in Tashkent now.",
    "uz": "Men Samarqanddanman. Hozir Toshkentda yashayman.",
    "phon": "Aym from Samarkand. Ay liv in Tashkent nau."
   },
   {
    "speaker": "Malika",
    "text": "Please come to my house for tea.",
    "uz": "Iltimos, choyga uyimizga keling.",
    "phon": "Pliz kam tu may haus for ti."
   },
   {
    "speaker": "Dilnoza",
    "text": "Thank you. See you soon!",
    "uz": "Rahmat. Tez orada ko'rishamiz!",
    "phon": "Senk yu. Si yu sun!"
   }
  ]
 },
 {
  "id": "en-d-family",
  "title": "Oilaviy suhbat",
  "emoji": "👨‍👩‍👧‍👦",
  "lines": [
   {
    "speaker": "Zarina",
    "text": "Is this your family?",
    "uz": "Bu sizning oilangizmi?",
    "phon": "Iz dis yo femili?"
   },
   {
    "speaker": "Nigora",
    "text": "Yes. This is my husband, and these are my children.",
    "uz": "Ha. Bu erim, bular esa bolalarim.",
    "phon": "Yes. Dis iz may hazbend, end diz ar may children."
   },
   {
    "speaker": "Zarina",
    "text": "How many children do you have?",
    "uz": "Nechta farzandingiz bor?",
    "phon": "Hau meni children du yu hev?"
   },
   {
    "speaker": "Nigora",
    "text": "I have two sons and one daughter.",
    "uz": "Mening ikkita o'g'lim va bitta qizim bor.",
    "phon": "Ay hev tu sanz end van dotir."
   },
   {
    "speaker": "Zarina",
    "text": "How old is your daughter?",
    "uz": "Qizingiz necha yoshda?",
    "phon": "Hau ould iz yo dotir?"
   },
   {
    "speaker": "Nigora",
    "text": "She is five years old. She goes to kindergarten.",
    "uz": "U besh yoshda. U bog'chaga boradi.",
    "phon": "Shi iz fayv yierz ould. Shi gouz tu kindergartn."
   },
   {
    "speaker": "Zarina",
    "text": "Does your mother live with you?",
    "uz": "Onangiz siz bilan yashaydimi?",
    "phon": "Daz yo mazer liv vit yu?"
   },
   {
    "speaker": "Nigora",
    "text": "Yes, she helps me every day. I love my family.",
    "uz": "Ha, u menga har kuni yordam beradi. Men oilamni yaxshi ko'raman.",
    "phon": "Yes, shi helps mi evri dey. Ay lav may femili."
   }
  ]
 },
 {
  "id": "en-d-shop",
  "title": "Do'kon va Bozor",
  "emoji": "🛒",
  "lines": [
   {
    "speaker": "Sotuvchi",
    "text": "Good morning! Can I help you?",
    "uz": "Xayrli tong! Sizga yordam beraymi?",
    "phon": "Gud morning! Ken ay help yu?"
   },
   {
    "speaker": "Mijoz",
    "text": "Good morning. I need one kilo of apples, please.",
    "uz": "Xayrli tong. Menga bir kilo olma kerak, iltimos.",
    "phon": "Gud morning. Ay nid van kilo of eplz, pliz."
   },
   {
    "speaker": "Sotuvchi",
    "text": "Here you are. They are fresh and sweet.",
    "uz": "Marhamat. Ular yangi va shirin.",
    "phon": "Hier yu ar. Dey ar fresh end svit."
   },
   {
    "speaker": "Mijoz",
    "text": "How much is it?",
    "uz": "Qancha bo'ladi?",
    "phon": "Hau mach iz it?"
   },
   {
    "speaker": "Sotuvchi",
    "text": "It is ten thousand sums.",
    "uz": "O'n ming so'm.",
    "phon": "It iz ten sauzend sumz."
   },
   {
    "speaker": "Mijoz",
    "text": "That's a little expensive. Is there a discount?",
    "uz": "Bu biroz qimmat. Chegirma bormi?",
    "phon": "Dets e litl ikspensiv. Iz der e diskaunt?"
   },
   {
    "speaker": "Sotuvchi",
    "text": "For you, nine thousand. And I will give you a bag.",
    "uz": "Siz uchun to'qqiz ming. Va paket ham beraman.",
    "phon": "Fo yu, nayn sauzend. End ay vil giv yu e beg."
   },
   {
    "speaker": "Mijoz",
    "text": "Thank you very much. Have a nice day!",
    "uz": "Katta rahmat. Kuningiz xayrli o'tsin!",
    "phon": "Senk yu veri mach. Hev e nays dey!"
   }
  ]
 },
 {
  "id": "en-d-doctor",
  "title": "Shifokor huzurida",
  "emoji": "🩺",
  "lines": [
   {
    "speaker": "Shifokor",
    "text": "Good afternoon. What is the problem?",
    "uz": "Xayrli kun. Nima bezovta qilyapti?",
    "phon": "Gud afternun. Vot iz de problem?"
   },
   {
    "speaker": "Bemor",
    "text": "I have a headache and a sore throat.",
    "uz": "Boshim og'riyapti va tomog'im og'riyapti.",
    "phon": "Ay hev e hedeyk end e sor srout."
   },
   {
    "speaker": "Shifokor",
    "text": "How long have you felt sick?",
    "uz": "Qancha vaqtdan beri o'zingizni yomon his qilyapsiz?",
    "phon": "Hau long hev yu felt sik?"
   },
   {
    "speaker": "Bemor",
    "text": "Since yesterday. I also have a cough.",
    "uz": "Kechadan beri. Yo'talim ham bor.",
    "phon": "Sins yesterdey. Ay olsou hev e kof."
   },
   {
    "speaker": "Shifokor",
    "text": "Open your mouth, please. You have a little fever.",
    "uz": "Iltimos, og'zingizni oching. Sizda ozgina isitma bor.",
    "phon": "Oupn yo mauz, pliz. Yu hev e litl fiver."
   },
   {
    "speaker": "Bemor",
    "text": "Is it serious, doctor?",
    "uz": "Jiddiymi, shifokor?",
    "phon": "Iz it siriyes, doktr?"
   },
   {
    "speaker": "Shifokor",
    "text": "No. Take this medicine twice a day and drink warm water.",
    "uz": "Yo'q. Bu dorini kuniga ikki marta iching va iliq suv iching.",
    "phon": "Nou. Teyk dis medsin tuays e dey end drink vorm voter."
   },
   {
    "speaker": "Bemor",
    "text": "Thank you, doctor. I will rest at home.",
    "uz": "Rahmat, shifokor. Uyda dam olaman.",
    "phon": "Senk yu, doktr. Ay vil rest et houm."
   }
  ]
 },
 {
  "id": "en-d-travel",
  "title": "Sayohat",
  "emoji": "🚆",
  "lines": [
   {
    "speaker": "Sayyoh",
    "text": "Excuse me, where is the station?",
    "uz": "Kechirasiz, vokzal qayerda?",
    "phon": "Ikskyuz mi, ver iz de steyshn?"
   },
   {
    "speaker": "Yo'lovchi",
    "text": "Go straight, then turn left. It is near the bridge.",
    "uz": "To'g'ri boring, keyin chapga buriling. U ko'prik yonida.",
    "phon": "Gou streyt, den tern left. It iz nier de bridzh."
   },
   {
    "speaker": "Sayyoh",
    "text": "Thank you. I need two tickets to Bukhara.",
    "uz": "Rahmat. Menga Buxoroga ikkita chipta kerak.",
    "phon": "Senk yu. Ay nid tu tikits tu Buhara."
   },
   {
    "speaker": "Kassir",
    "text": "What time do you want to go?",
    "uz": "Soat nechada ketmoqchisiz?",
    "phon": "Vot taym du yu vont tu gou?"
   },
   {
    "speaker": "Sayyoh",
    "text": "At nine in the morning, please.",
    "uz": "Ertalab soat to'qqizda, iltimos.",
    "phon": "Et nayn in de morning, pliz."
   },
   {
    "speaker": "Kassir",
    "text": "Here are your tickets. The train leaves from platform three.",
    "uz": "Mana chiptalaringiz. Poyezd uchinchi platformadan jo'naydi.",
    "phon": "Hier ar yo tikits. De treyn livz from platform sri."
   },
   {
    "speaker": "Sayyoh",
    "text": "Is the hotel in Bukhara far from the station?",
    "uz": "Buxorodagi mehmonxona vokzaldan uzoqmi?",
    "phon": "Iz de houtel in Buhara far from de steyshn?"
   },
   {
    "speaker": "Kassir",
    "text": "No, you can take a taxi. Have a good trip!",
    "uz": "Yo'q, taksi olishingiz mumkin. Safaringiz xayrli bo'lsin!",
    "phon": "Nou, yu ken teyk e teksi. Hev e gud trip!"
   }
  ]
 },
 {
  "id": "en-d-parenting",
  "title": "Bolalar tarbiyasi",
  "emoji": "🧸",
  "lines": [
   {
    "speaker": "Onam",
    "text": "Time to sleep, my dear. It is already nine.",
    "uz": "Uxlash vaqti, jonim. Soat to'qqiz bo'ldi.",
    "phon": "Taym tu slip, may dier. It iz olredi nayn."
   },
   {
    "speaker": "Bola",
    "text": "Can I read one more book, Mom?",
    "uz": "Yana bitta kitob o'qisam bo'ladimi, ona?",
    "phon": "Ken ay rid van mor buk, Mom?"
   },
   {
    "speaker": "Onam",
    "text": "Yes, but first brush your teeth and wash your hands.",
    "uz": "Ha, lekin avval tishlaringni yuv va qo'llaringni yuv.",
    "phon": "Yes, bat ferst brash yo tis end vosh yo hendz."
   },
   {
    "speaker": "Bola",
    "text": "I did my homework today.",
    "uz": "Men bugun uy vazifamni qildim.",
    "phon": "Ay did may houmverk tudey."
   },
   {
    "speaker": "Onam",
    "text": "Well done! I'm proud of you.",
    "uz": "Ofarin! Men sen bilan faxrlanaman.",
    "phon": "Vel dan! Aym praud of yu."
   },
   {
    "speaker": "Bola",
    "text": "Will you tell me a story?",
    "uz": "Menga ertak aytib berasizmi?",
    "phon": "Vil yu tel mi e stori?"
   },
   {
    "speaker": "Onam",
    "text": "Of course. Be kind, be honest, and always say thank you.",
    "uz": "Albatta. Mehribon bo'l, rostgo'y bo'l va doim rahmat degin.",
    "phon": "Ov kors. Bi kaynd, bi onist, end olveyz sey senk yu."
   },
   {
    "speaker": "Bola",
    "text": "Good night, Mom. I love you.",
    "uz": "Xayrli tun, ona. Seni yaxshi ko'raman.",
    "phon": "Gud nayt, Mom. Ay lav yu."
   }
  ]
 }
];
