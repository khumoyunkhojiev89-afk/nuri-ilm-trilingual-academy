const surahs = [
  {
    "id": 1,
    "nameAr": "\u0671\u0644\u0652\u0641\u064E\u0627\u062A\u0650\u062D\u064E\u0629\u064F",
    "nameUz": "Al-Fotiha",
    "meaning": "Ochilish (Kitobning ochuvchisi)",
    "intro": "Qur'onning birinchi surasi bo'lib, har namozda o'qiladi. Bu \u2014 Alloh bilan eng go'zal suhbat va to'g'ri yo'lga duo.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0628\u0650\u0633\u0652\u0645\u0650",
            "uz": "nomi bilan",
            "translit": "bismi"
          },
          {
            "ar": "\u0671\u0644\u0644\u0651\u064E\u0647\u0650",
            "uz": "Alloh",
            "translit": "Allohi"
          },
          {
            "ar": "\u0671\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E\u0670\u0646\u0650",
            "uz": "behad mehribon",
            "translit": "ar-rahmani"
          },
          {
            "ar": "\u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650",
            "uz": "rahmli",
            "translit": "ar-rahim"
          }
        ],
        "uz": "Mehribon, rahmli Alloh nomi bilan (boshlayman)."
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F",
            "uz": "hamd, maqtov",
            "translit": "al-hamdu"
          },
          {
            "ar": "\u0644\u0650\u0644\u0651\u064E\u0647\u0650",
            "uz": "Allohga xosdir",
            "translit": "lillahi"
          },
          {
            "ar": "\u0631\u064E\u0628\u0651\u0650",
            "uz": "Robbi, tarbiyachisi",
            "translit": "rabbi"
          },
          {
            "ar": "\u0671\u0644\u0652\u0639\u064E\u0670\u0644\u064E\u0645\u0650\u064A\u0646\u064E",
            "uz": "olamlarning",
            "translit": "al-'alamin"
          }
        ],
        "uz": "Hamd olamlar Robbi Allohgadir."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0671\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E\u0670\u0646\u0650",
            "uz": "behad mehribon",
            "translit": "ar-rahmani"
          },
          {
            "ar": "\u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650",
            "uz": "rahmli",
            "translit": "ar-rahim"
          }
        ],
        "uz": "U behad mehribon, rahmlidir."
      },
      {
        "n": 4,
        "words": [
          {
            "ar": "\u0645\u064E\u0670\u0644\u0650\u0643\u0650",
            "uz": "egasi",
            "translit": "maliki"
          },
          {
            "ar": "\u064A\u064E\u0648\u0652\u0645\u0650",
            "uz": "kunning",
            "translit": "yavmi"
          },
          {
            "ar": "\u0671\u0644\u062F\u0651\u0650\u064A\u0646\u0650",
            "uz": "jazo, hisob-kitob",
            "translit": "ad-din"
          }
        ],
        "uz": "Jazo kunining egasidir."
      },
      {
        "n": 5,
        "words": [
          {
            "ar": "\u0625\u0650\u064A\u0651\u064E\u0627\u0643\u064E",
            "uz": "faqat Seni",
            "translit": "iyyaka"
          },
          {
            "ar": "\u0646\u064E\u0639\u0652\u0628\u064F\u062F\u064F",
            "uz": "ibodat qilamiz",
            "translit": "na'budu"
          },
          {
            "ar": "\u0648\u064E\u0625\u0650\u064A\u0651\u064E\u0627\u0643\u064E",
            "uz": "va faqat Sendan",
            "translit": "va iyyaka"
          },
          {
            "ar": "\u0646\u064E\u0633\u0652\u062A\u064E\u0639\u0650\u064A\u0646\u064F",
            "uz": "yordam so'raymiz",
            "translit": "nasta'in"
          }
        ],
        "uz": "Faqat Sengagina ibodat qilamiz va faqat Sendangina yordam so'raymiz."
      },
      {
        "n": 6,
        "words": [
          {
            "ar": "\u0671\u0647\u0652\u062F\u0650\u0646\u064E\u0627",
            "uz": "bizni hidoyat qil",
            "translit": "ihdina"
          },
          {
            "ar": "\u0671\u0644\u0635\u0651\u0650\u0631\u064E\u0670\u0637\u064E",
            "uz": "yo'lga",
            "translit": "as-sirota"
          },
          {
            "ar": "\u0671\u0644\u0652\u0645\u064F\u0633\u0652\u062A\u064E\u0642\u0650\u064A\u0645\u064E",
            "uz": "to'g'ri",
            "translit": "al-mustaqim"
          }
        ],
        "uz": "Bizni to'g'ri yo'lga boshla."
      },
      {
        "n": 7,
        "words": [
          {
            "ar": "\u0635\u0650\u0631\u064E\u0670\u0637\u064E",
            "uz": "yo'liga",
            "translit": "sirota"
          },
          {
            "ar": "\u0671\u0644\u0651\u064E\u0630\u0650\u064A\u0646\u064E",
            "uz": "u kishilarning",
            "translit": "alladhina"
          },
          {
            "ar": "\u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E",
            "uz": "in'om etding",
            "translit": "an'amta"
          },
          {
            "ar": "\u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652",
            "uz": "ularga",
            "translit": "'alayhim"
          },
          {
            "ar": "\u063A\u064E\u064A\u0652\u0631\u0650",
            "uz": "emas",
            "translit": "g'ayri"
          },
          {
            "ar": "\u0671\u0644\u0652\u0645\u064E\u063A\u0652\u0636\u064F\u0648\u0628\u0650",
            "uz": "g'azabga uchragan",
            "translit": "al-mag'dubi"
          },
          {
            "ar": "\u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652",
            "uz": "ularga",
            "translit": "'alayhim"
          },
          {
            "ar": "\u0648\u064E\u0644\u064E\u0627",
            "uz": "va emas",
            "translit": "va la"
          },
          {
            "ar": "\u0671\u0644\u0636\u0651\u064E\u0627\u0653\u0644\u0651\u0650\u064A\u0646\u064E",
            "uz": "adashganlar",
            "translit": "ad-dallin"
          }
        ],
        "uz": "Sen in'om etganlarning yo'liga; g'azabga uchraganlarning va adashganlarning yo'liga emas."
      }
    ]
  },
  {
    "id": 112,
    "nameAr": "\u0671\u0644\u0652\u0625\u0650\u062E\u0652\u0644\u064E\u0627\u0635",
    "nameUz": "Al-Ixlos",
    "meaning": "Ixlos (Sof e'tiqod)",
    "intro": "Alloh birligini eng qisqa va go'zal ifodalaydigan sura. Uni o'qish Qur'onning uchdan biriga teng deyilgan.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0642\u064F\u0644\u0652",
            "uz": "ayt",
            "translit": "qul"
          },
          {
            "ar": "\u0647\u064F\u0648\u064E",
            "uz": "U",
            "translit": "huva"
          },
          {
            "ar": "\u0671\u0644\u0644\u0651\u064E\u0647\u064F",
            "uz": "Alloh",
            "translit": "Allohu"
          },
          {
            "ar": "\u0623\u064E\u062D\u064E\u062F\u064C",
            "uz": "bir, yagona",
            "translit": "ahad"
          }
        ],
        "uz": 'Ayt: "U Alloh bir-yagonadir."'
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0671\u0644\u0644\u0651\u064E\u0647\u064F",
            "uz": "Alloh",
            "translit": "Allohu"
          },
          {
            "ar": "\u0671\u0644\u0635\u0651\u064E\u0645\u064E\u062F\u064F",
            "uz": "hojatbarorlik qiluvchi, muhtoj bo'lmagan",
            "translit": "as-samad"
          }
        ],
        "uz": "Alloh Samaddir (hech narsaga muhtoj emas, hamma Unga muhtoj)."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0644\u064E\u0645\u0652",
            "uz": "emas (inkor)",
            "translit": "lam"
          },
          {
            "ar": "\u064A\u064E\u0644\u0650\u062F\u0652",
            "uz": "tug'di",
            "translit": "yalid"
          },
          {
            "ar": "\u0648\u064E\u0644\u064E\u0645\u0652",
            "uz": "va emas",
            "translit": "va lam"
          },
          {
            "ar": "\u064A\u064F\u0648\u0644\u064E\u062F\u0652",
            "uz": "tug'ildi",
            "translit": "yulad"
          }
        ],
        "uz": "U tug'magan va tug'ilmagan."
      },
      {
        "n": 4,
        "words": [
          {
            "ar": "\u0648\u064E\u0644\u064E\u0645\u0652",
            "uz": "va emas",
            "translit": "va lam"
          },
          {
            "ar": "\u064A\u064E\u0643\u064F\u0646",
            "uz": "bo'ldi",
            "translit": "yakun"
          },
          {
            "ar": "\u0644\u0651\u064E\u0647\u064F\u06E5",
            "uz": "Unga",
            "translit": "lahu"
          },
          {
            "ar": "\u0643\u064F\u0641\u064F\u0648\u064B\u0627",
            "uz": "teng, tengdosh",
            "translit": "kufuvan"
          },
          {
            "ar": "\u0623\u064E\u062D\u064E\u062F\u064C\u06E2",
            "uz": "hech kim",
            "translit": "ahad"
          }
        ],
        "uz": "Va Unga hech kim teng bo'lmagan."
      }
    ]
  },
  {
    "id": 113,
    "nameAr": "\u0671\u0644\u0652\u0641\u064E\u0644\u064E\u0642",
    "nameUz": "Al-Falaq",
    "meaning": "Tong",
    "intro": "Yomonlikdan tong Robbiga panoh so'raydigan sura. Har kuni tong va kechqurun o'qishga arziydi.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0642\u064F\u0644\u0652",
            "uz": "ayt",
            "translit": "qul"
          },
          {
            "ar": "\u0623\u064E\u0639\u064F\u0648\u0630\u064F",
            "uz": "panoh so'rayman",
            "translit": "a'udhu"
          },
          {
            "ar": "\u0628\u0650\u0631\u064E\u0628\u0651\u0650",
            "uz": "Robbiga",
            "translit": "bi-rabbi"
          },
          {
            "ar": "\u0671\u0644\u0652\u0641\u064E\u0644\u064E\u0642\u0650",
            "uz": "tong",
            "translit": "al-falaq"
          }
        ],
        "uz": `Ayt: "Tong Robbiga panoh so'rayman."`
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0645\u0650\u0646",
            "uz": "dan",
            "translit": "min"
          },
          {
            "ar": "\u0634\u064E\u0631\u0651\u0650",
            "uz": "yomonligi",
            "translit": "sharri"
          },
          {
            "ar": "\u0645\u064E\u0627",
            "uz": "narsaning",
            "translit": "ma"
          },
          {
            "ar": "\u062E\u064E\u0644\u064E\u0642\u064E",
            "uz": "U yaratdi",
            "translit": "xolaqa"
          }
        ],
        "uz": "U yaratgan narsalarning yomonligidan."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0648\u064E\u0645\u0650\u0646",
            "uz": "va dan",
            "translit": "va min"
          },
          {
            "ar": "\u0634\u064E\u0631\u0651\u0650",
            "uz": "yomonligi",
            "translit": "sharri"
          },
          {
            "ar": "\u063A\u064E\u0627\u0633\u0650\u0642\u064D",
            "uz": "zulmat, tun",
            "translit": "g'asiqin"
          },
          {
            "ar": "\u0625\u0650\u0630\u064E\u0627",
            "uz": "qachonki",
            "translit": "idha"
          },
          {
            "ar": "\u0648\u064E\u0642\u064E\u0628\u064E",
            "uz": "kirdi",
            "translit": "vaqab"
          }
        ],
        "uz": "Va kirgan paytdagi zulmat yomonligidan."
      },
      {
        "n": 4,
        "words": [
          {
            "ar": "\u0648\u064E\u0645\u0650\u0646",
            "uz": "va dan",
            "translit": "va min"
          },
          {
            "ar": "\u0634\u064E\u0631\u0651\u0650",
            "uz": "yomonligi",
            "translit": "sharri"
          },
          {
            "ar": "\u0671\u0644\u0646\u0651\u064E\u0641\u0651\u064E\u0670\u062B\u064E\u0670\u062A\u0650",
            "uz": "puflovchilar",
            "translit": "an-naffasati"
          },
          {
            "ar": "\u0641\u0650\u0649",
            "uz": "ichida",
            "translit": "fi"
          },
          {
            "ar": "\u0671\u0644\u0652\u0639\u064F\u0642\u064E\u062F\u0650",
            "uz": "tugunlar",
            "translit": "al-'uqad"
          }
        ],
        "uz": "Va tugunlarga puflovchi (sehrgar ayol)larning yomonligidan."
      },
      {
        "n": 5,
        "words": [
          {
            "ar": "\u0648\u064E\u0645\u0650\u0646",
            "uz": "va dan",
            "translit": "va min"
          },
          {
            "ar": "\u0634\u064E\u0631\u0651\u0650",
            "uz": "yomonligi",
            "translit": "sharri"
          },
          {
            "ar": "\u062D\u064E\u0627\u0633\u0650\u062F\u064D",
            "uz": "hasadgo'y",
            "translit": "hasidin"
          },
          {
            "ar": "\u0625\u0650\u0630\u064E\u0627",
            "uz": "qachonki",
            "translit": "idha"
          },
          {
            "ar": "\u062D\u064E\u0633\u064E\u062F\u064E",
            "uz": "hasad qildi",
            "translit": "hasad"
          }
        ],
        "uz": "Va hasad qilgan hasadgo'yning yomonligidan."
      }
    ]
  },
  {
    "id": 114,
    "nameAr": "\u0671\u0644\u0646\u064E\u0651\u0627\u0633",
    "nameUz": "An-Nos",
    "meaning": "Odamlar",
    "intro": "Vasvasachining yomonligidan odamlar Robbiga panoh so'raydigan sura. Qur'onning so'nggi surasi.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0642\u064F\u0644\u0652",
            "uz": "ayt",
            "translit": "qul"
          },
          {
            "ar": "\u0623\u064E\u0639\u064F\u0648\u0630\u064F",
            "uz": "panoh so'rayman",
            "translit": "a'udhu"
          },
          {
            "ar": "\u0628\u0650\u0631\u064E\u0628\u0651\u0650",
            "uz": "Robbiga",
            "translit": "bi-rabbi"
          },
          {
            "ar": "\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "odamlar",
            "translit": "an-nas"
          }
        ],
        "uz": `Ayt: "Odamlar Robbiga panoh so'rayman."`
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0645\u064E\u0644\u0650\u0643\u0650",
            "uz": "Podshohi",
            "translit": "maliki"
          },
          {
            "ar": "\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "odamlarning",
            "translit": "an-nas"
          }
        ],
        "uz": "Odamlarning Podshohiga."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0625\u0650\u0644\u064E\u0670\u0647\u0650",
            "uz": "Iloh",
            "translit": "ilahi"
          },
          {
            "ar": "\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "odamlarning",
            "translit": "an-nas"
          }
        ],
        "uz": "Odamlarning Ilohiga."
      },
      {
        "n": 4,
        "words": [
          {
            "ar": "\u0645\u0650\u0646",
            "uz": "dan",
            "translit": "min"
          },
          {
            "ar": "\u0634\u064E\u0631\u0651\u0650",
            "uz": "yomonligi",
            "translit": "sharri"
          },
          {
            "ar": "\u0671\u0644\u0652\u0648\u064E\u0633\u0652\u0648\u064E\u0627\u0633\u0650",
            "uz": "vasvasachi",
            "translit": "al-vasvasi"
          },
          {
            "ar": "\u0671\u0644\u0652\u062E\u064E\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "yashiringan",
            "translit": "al-xannas"
          }
        ],
        "uz": "Vasvasachi yashiringanning yomonligidan."
      },
      {
        "n": 5,
        "words": [
          {
            "ar": "\u0671\u0644\u0651\u064E\u0630\u0650\u0649",
            "uz": "u kimki",
            "translit": "alladhi"
          },
          {
            "ar": "\u064A\u064F\u0648\u064E\u0633\u0652\u0648\u0650\u0633\u064F",
            "uz": "vasvasa soladi",
            "translit": "yuvasvisu"
          },
          {
            "ar": "\u0641\u0650\u0649",
            "uz": "ichiga",
            "translit": "fi"
          },
          {
            "ar": "\u0635\u064F\u062F\u064F\u0648\u0631\u0650",
            "uz": "ko'kslar",
            "translit": "sudur"
          },
          {
            "ar": "\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "odamlarning",
            "translit": "an-nas"
          }
        ],
        "uz": "U odamlarning ko'ksiga vasvasa soladi."
      },
      {
        "n": 6,
        "words": [
          {
            "ar": "\u0645\u0650\u0646\u064E",
            "uz": "dan",
            "translit": "mina"
          },
          {
            "ar": "\u0671\u0644\u0652\u062C\u0650\u0646\u0651\u064E\u0629\u0650",
            "uz": "jinlar",
            "translit": "al-jinnati"
          },
          {
            "ar": "\u0648\u064E\u0671\u0644\u0646\u0651\u064E\u0627\u0633\u0650",
            "uz": "va odamlar",
            "translit": "van-nas"
          }
        ],
        "uz": "Jinlardan ham, odamlardan ham."
      }
    ]
  },
  {
    "id": 108,
    "nameAr": "\u0671\u0644\u0652\u0643\u064E\u0648\u0652\u062B\u064E\u0631",
    "nameUz": "Al-Kavsar",
    "meaning": "Kavsar (ko'p yaxshilik)",
    "intro": "Qur'ondagi eng qisqa sura. Allohning Payg'ambarimizga bergan ko'p ne'matlarini eslatadi.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0625\u0650\u0646\u0651\u064E\u0627\u0653",
            "uz": "albatta Biz",
            "translit": "inna"
          },
          {
            "ar": "\u0623\u064E\u0639\u0652\u0637\u064E\u064A\u0652\u0646\u064E\u0670\u0643\u064E",
            "uz": "senga berdik",
            "translit": "a'taynaka"
          },
          {
            "ar": "\u0671\u0644\u0652\u0643\u064E\u0648\u0652\u062B\u064E\u0631\u064E",
            "uz": "Kavsar (ko'p yaxshilik)",
            "translit": "al-kavsar"
          }
        ],
        "uz": "Albatta, Biz senga Kavsarni berdik."
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0641\u064E\u0635\u064E\u0644\u0651\u0650",
            "uz": "bas namoz o'qi",
            "translit": "fasalli"
          },
          {
            "ar": "\u0644\u0650\u0631\u064E\u0628\u0651\u0650\u0643\u064E",
            "uz": "Robbing uchun",
            "translit": "li-rabbika"
          },
          {
            "ar": "\u0648\u064E\u0671\u0646\u0652\u062D\u064E\u0631\u0652",
            "uz": "va qurbonlik qil",
            "translit": "vanhar"
          }
        ],
        "uz": "Bas, Robbing uchun namoz o'qi va qurbonlik qil."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0625\u0650\u0646\u0651\u064E",
            "uz": "albatta",
            "translit": "inna"
          },
          {
            "ar": "\u0634\u064E\u0627\u0646\u0650\u0626\u064E\u0643\u064E",
            "uz": "sening dushmaning",
            "translit": "shani'aka"
          },
          {
            "ar": "\u0647\u064F\u0648\u064E",
            "uz": "u",
            "translit": "huva"
          },
          {
            "ar": "\u0671\u0644\u0652\u0623\u064E\u0628\u0652\u062A\u064E\u0631\u064F",
            "uz": "nasli uzilgan",
            "translit": "al-abtar"
          }
        ],
        "uz": "Albatta, sening dushmaning o'zi (naslsiz) qolguvchidir."
      }
    ]
  },
  {
    "id": 103,
    "nameAr": "\u0671\u0644\u0652\u0639\u064E\u0635\u0652\u0631",
    "nameUz": "Al-Asr",
    "meaning": "Asr (zamon)",
    "intro": "Vaqtning qadri va najot yo'lini bir necha so'zda bayon etadigan qisqa, hikmatli sura.",
    "ayahs": [
      {
        "n": 1,
        "words": [
          {
            "ar": "\u0648\u064E\u0671\u0644\u0652\u0639\u064E\u0635\u0652\u0631\u0650",
            "uz": "asr bilan qasam",
            "translit": "va al-'asr"
          }
        ],
        "uz": "Asr (zamon) bilan qasam."
      },
      {
        "n": 2,
        "words": [
          {
            "ar": "\u0625\u0650\u0646\u0651\u064E",
            "uz": "albatta",
            "translit": "inna"
          },
          {
            "ar": "\u0671\u0644\u0652\u0625\u0650\u0646\u0633\u064E\u0670\u0646\u064E",
            "uz": "inson",
            "translit": "al-insana"
          },
          {
            "ar": "\u0644\u064E\u0641\u0650\u0649",
            "uz": "albatta ichida",
            "translit": "lafi"
          },
          {
            "ar": "\u062E\u064F\u0633\u0652\u0631\u064D",
            "uz": "ziyon, zarar",
            "translit": "xusr"
          }
        ],
        "uz": "Albatta, inson ziyondadir."
      },
      {
        "n": 3,
        "words": [
          {
            "ar": "\u0625\u0650\u0644\u0651\u064E\u0627",
            "uz": "faqat",
            "translit": "illa"
          },
          {
            "ar": "\u0671\u0644\u0651\u064E\u0630\u0650\u064A\u0646\u064E",
            "uz": "kimlar",
            "translit": "alladhina"
          },
          {
            "ar": "\u0621\u064E\u0627\u0645\u064E\u0646\u064F\u0648\u0627\u06DF",
            "uz": "iymon keltirdilar",
            "translit": "amanu"
          },
          {
            "ar": "\u0648\u064E\u0639\u064E\u0645\u0650\u0644\u064F\u0648\u0627\u06DF",
            "uz": "va amal qildilar",
            "translit": "va 'amilu"
          },
          {
            "ar": "\u0671\u0644\u0635\u0651\u064E\u0670\u0644\u0650\u062D\u064E\u0670\u062A\u0650",
            "uz": "solih amallar",
            "translit": "as-salihati"
          },
          {
            "ar": "\u0648\u064E\u062A\u064E\u0648\u064E\u0627\u0635\u064E\u0648\u0652\u0627\u06DF",
            "uz": "va bir-birlarini chaqirdilar",
            "translit": "va tavasav"
          },
          {
            "ar": "\u0628\u0650\u0671\u0644\u0652\u062D\u064E\u0642\u0651\u0650",
            "uz": "haqqa",
            "translit": "bil-haqqi"
          },
          {
            "ar": "\u0648\u064E\u062A\u064E\u0648\u064E\u0627\u0635\u064E\u0648\u0652\u0627\u06DF",
            "uz": "va bir-birlarini chaqirdilar",
            "translit": "va tavasav"
          },
          {
            "ar": "\u0628\u0650\u0671\u0644\u0635\u0651\u064E\u0628\u0652\u0631\u0650",
            "uz": "sabrga",
            "translit": "bis-sabr"
          }
        ],
        "uz": "Faqat iymon keltirgan, solih amallar qilgan, bir-birini haqqa va sabrga chaqirganlar bundan mustasno."
      }
    ]
  },
  {
    "id": 2,
    "nameAr": "\u0622\u064A\u064E\u0629\u064F \u0671\u0644\u0652\u0643\u064F\u0631\u0652\u0633\u0650\u064A\u0651",
    "nameUz": "Oyat al-Kursiy",
    "meaning": "Kursiy oyati",
    "intro": "Al-Baqaraning 255-oyati, Qur'ondagi eng ulug' oyat. Allohning ulug'ligi va qudratini ta'riflaydi.",
    "ayahs": [
      {
        "n": 255,
        "words": [
          {
            "ar": "\u0671\u0644\u0644\u0651\u064E\u0647\u064F",
            "uz": "Alloh",
            "translit": "Allohu"
          },
          {
            "ar": "\u0644\u064E\u0627\u0653",
            "uz": "yo'q",
            "translit": "la"
          },
          {
            "ar": "\u0625\u0650\u0644\u064E\u0670\u0647\u064E",
            "uz": "iloh",
            "translit": "ilaha"
          },
          {
            "ar": "\u0625\u0650\u0644\u0651\u064E\u0627",
            "uz": "faqat",
            "translit": "illa"
          },
          {
            "ar": "\u0647\u064F\u0648\u064E",
            "uz": "U",
            "translit": "huva"
          },
          {
            "ar": "\u0671\u0644\u0652\u062D\u064E\u0649\u0651\u064F",
            "uz": "Tirik",
            "translit": "al-hayyu"
          },
          {
            "ar": "\u0671\u0644\u0652\u0642\u064E\u064A\u0651\u064F\u0648\u0645\u064F \u06DA",
            "uz": "Qayyum, tuzuvchi",
            "translit": "al-qayyum"
          },
          {
            "ar": "\u0644\u064E\u0627",
            "uz": "emas",
            "translit": "la"
          },
          {
            "ar": "\u062A\u064E\u0623\u0652\u062E\u064F\u0630\u064F\u0647\u064F\u06E5",
            "uz": "Uni tutadi",
            "translit": "ta'xuduhu"
          },
          {
            "ar": "\u0633\u0650\u0646\u064E\u0629\u064C\u06ED",
            "uz": "mudroq",
            "translit": "sinatun"
          },
          {
            "ar": "\u0648\u064E\u0644\u064E\u0627",
            "uz": "va emas",
            "translit": "va la"
          },
          {
            "ar": "\u0646\u064E\u0648\u0652\u0645\u064C\u06ED \u06DA",
            "uz": "uyqu",
            "translit": "navmun"
          },
          {
            "ar": "\u0644\u0651\u064E\u0647\u064F\u06E5",
            "uz": "Unikidir",
            "translit": "lahu"
          },
          {
            "ar": "\u0645\u064E\u0627",
            "uz": "narsa",
            "translit": "ma"
          },
          {
            "ar": "\u0641\u0650\u0649",
            "uz": "ichida",
            "translit": "fi"
          },
          {
            "ar": "\u0671\u0644\u0633\u0651\u064E\u0645\u064E\u0670\u0648\u064E\u0670\u062A\u0650",
            "uz": "osmonlar",
            "translit": "as-samavat"
          },
          {
            "ar": "\u0648\u064E\u0645\u064E\u0627",
            "uz": "va narsa",
            "translit": "va ma"
          },
          {
            "ar": "\u0641\u0650\u0649",
            "uz": "ichida",
            "translit": "fi"
          },
          {
            "ar": "\u0671\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u06D7",
            "uz": "yer",
            "translit": "al-ard"
          },
          {
            "ar": "\u0645\u064E\u0646",
            "uz": "kim",
            "translit": "man"
          },
          {
            "ar": "\u0630\u064E\u0627",
            "uz": "bu",
            "translit": "dha"
          },
          {
            "ar": "\u0671\u0644\u0651\u064E\u0630\u0650\u0649",
            "uz": "ki",
            "translit": "alladhi"
          },
          {
            "ar": "\u064A\u064E\u0634\u0652\u0641\u064E\u0639\u064F",
            "uz": "shafoat qiladi",
            "translit": "yashfa'u"
          },
          {
            "ar": "\u0639\u0650\u0646\u062F\u064E\u0647\u064F\u06E5\u0653",
            "uz": "Uning huzurida",
            "translit": "'indahu"
          },
          {
            "ar": "\u0625\u0650\u0644\u0651\u064E\u0627",
            "uz": "faqat",
            "translit": "illa"
          },
          {
            "ar": "\u0628\u0650\u0625\u0650\u0630\u0652\u0646\u0650\u0647\u0650\u06E6 \u06DA",
            "uz": "Uning izni bilan",
            "translit": "bi-idhnihi"
          },
          {
            "ar": "\u064A\u064E\u0639\u0652\u0644\u064E\u0645\u064F",
            "uz": "biladi",
            "translit": "ya'lamu"
          },
          {
            "ar": "\u0645\u064E\u0627",
            "uz": "narsani",
            "translit": "ma"
          },
          {
            "ar": "\u0628\u064E\u064A\u0652\u0646\u064E",
            "uz": "oralig'idagi",
            "translit": "bayna"
          },
          {
            "ar": "\u0623\u064E\u064A\u0652\u062F\u0650\u064A\u0647\u0650\u0645\u0652",
            "uz": "ularning qo'llari",
            "translit": "aydihim"
          },
          {
            "ar": "\u0648\u064E\u0645\u064E\u0627",
            "uz": "va narsani",
            "translit": "va ma"
          },
          {
            "ar": "\u062E\u064E\u0644\u0652\u0641\u064E\u0647\u064F\u0645\u0652 \u06D6",
            "uz": "ularning ortidagi",
            "translit": "xalfahum"
          },
          {
            "ar": "\u0648\u064E\u0644\u064E\u0627",
            "uz": "va emas",
            "translit": "va la"
          },
          {
            "ar": "\u064A\u064F\u062D\u0650\u064A\u0637\u064F\u0648\u0646\u064E",
            "uz": "qamrab oladilar",
            "translit": "yuhitun"
          },
          {
            "ar": "\u0628\u0650\u0634\u064E\u0649\u0652\u0621\u064D\u06E2",
            "uz": "narsani",
            "translit": "bi-shay'in"
          },
          {
            "ar": "\u0645\u0651\u0650\u0646\u0652",
            "uz": "dan",
            "translit": "min"
          },
          {
            "ar": "\u0639\u0650\u0644\u0652\u0645\u0650\u0647\u0650\u06E6\u0653",
            "uz": "Uning ilmi",
            "translit": "'ilmihi"
          },
          {
            "ar": "\u0625\u0650\u0644\u0651\u064E\u0627",
            "uz": "faqat",
            "translit": "illa"
          },
          {
            "ar": "\u0628\u0650\u0645\u064E\u0627",
            "uz": "narsa bilan",
            "translit": "bima"
          },
          {
            "ar": "\u0634\u064E\u0627\u0653\u0621\u064E \u06DA",
            "uz": "xohladi",
            "translit": "sha'a"
          },
          {
            "ar": "\u0648\u064E\u0633\u0650\u0639\u064E",
            "uz": "kengdir, qamrab oldi",
            "translit": "vasi'a"
          },
          {
            "ar": "\u0643\u064F\u0631\u0652\u0633\u0650\u064A\u0651\u064F\u0647\u064F",
            "uz": "Uning Kursiysi",
            "translit": "kursiyyuhu"
          },
          {
            "ar": "\u0671\u0644\u0633\u0651\u064E\u0645\u064E\u0670\u0648\u064E\u0670\u062A\u0650",
            "uz": "osmonlar",
            "translit": "as-samavati"
          },
          {
            "ar": "\u0648\u064E\u0671\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u064E \u06D6",
            "uz": "va yer",
            "translit": "val-arda"
          },
          {
            "ar": "\u0648\u064E\u0644\u064E\u0627",
            "uz": "va emas",
            "translit": "va la"
          },
          {
            "ar": "\u064A\u064E\u0640\u0654\u064F\u0648\u062F\u064F\u0647\u064F\u06E5",
            "uz": "Unga og'ir keladi",
            "translit": "ya'uduhu"
          },
          {
            "ar": "\u062D\u0650\u0641\u0652\u0638\u064F\u0647\u064F\u0645\u064E\u0627 \u06DA",
            "uz": "ikkalasini asrash",
            "translit": "hifzuhuma"
          },
          {
            "ar": "\u0648\u064E\u0647\u064F\u0648\u064E",
            "uz": "va U",
            "translit": "va huva"
          },
          {
            "ar": "\u0671\u0644\u0652\u0639\u064E\u0644\u0650\u0649\u0651\u064F",
            "uz": "Oliy",
            "translit": "al-'aliyyu"
          },
          {
            "ar": "\u0671\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064F",
            "uz": "Ulug'",
            "translit": "al-'azim"
          }
        ],
        "uz": "Alloh \u2014 Undan o'zga iloh yo'q, Tirik va Qayyumdir. Uni na mudroq tutadi, na uyqu. Osmonlar va yerdagi hamma narsa Unikidir. Uning huzurida Uning iznisiz kim shafoat qila oladi? U ularning oldidagi va ortidagi narsalarni biladi. Ular Uning ilmidan U xohlagancha bo'lmasa, hech narsani qamrab ololmaydilar. Uning Kursiysi osmonlar va yerni qamrab olgan. Ularni asrash Unga og'ir kelmaydi. U Oliy va Ulug'dir."
      }
    ]
  }
];
export {
  surahs
};
