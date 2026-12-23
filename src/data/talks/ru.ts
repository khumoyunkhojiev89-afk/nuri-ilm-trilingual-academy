// Conversations that go different ways. The format is in parse.ts.
export default `
# A0|Hovlida tanishuv|🌳|olga|Qo'shni|Hovlida bir ayol sizga jilmaydi.
@a
- Здра́вствуйте! Я О́льга. А вы? = Assalomu alaykum! Men Olgaman. Siz-chi?
> Здра́вствуйте! Я ва́ша сосе́дка. = Assalomu alaykum! Men qo'shningizman. -> b
> О́чень прия́тно, О́льга! = Tanishganimdan xursandman, Olga! -> b
> До свида́ния! = Xayr! -> x
@x
- Уже́ до свида́ния? Вы спеши́те? = Darrov xayrmi? Shoshyapsizmi?
> Ой, извини́те! О́чень прия́тно, О́льга! = Voy, kechirasiz! Tanishganimdan xursandman, Olga! -> b
> Да, я спешу́. = Ha, shoshyapman. -> late
@b
- О́чень прия́тно! Э́то ваш сын? = Men ham xursandman! Bu o'g'lingizmi?
> Да, э́то мой сын. = Ha, bu mening o'g'lim. -> son
> Нет, э́то сын сосе́да. = Yo'q, bu qo'shnining o'g'li. -> no
@son
- Како́й хоро́ший ма́льчик! Вы лю́бите чай? = Qanday yaxshi bola! Choyni yaxshi ko'rasizmi?
> Да, я люблю́ чай. = Ha, choyni yaxshi ko'raman. -> tea
> Да! Вот мой дом, приходи́те! = Ha! Mana mening uyim, keling! -> home
@no
- А, поня́тно! А у вас есть де́ти? = Ha, tushunarli! Sizning farzandlaringiz bormi?
> Да, у меня́ есть сын. = Ha, bir o'g'lim bor. -> son
> Извини́те, я спешу́. = Kechirasiz, shoshyapman. -> late
@tea
- Отли́чно! Приходи́те за́втра! = Ajoyib! Ertaga keling!
! Ertaga Olganikiga choyga borasiz.
@home
- Спаси́бо! Вы о́чень до́брая. = Rahmat! Siz juda mehribonsiz.
! Olga siznikiga mehmonga keladi.
@late
- Хорошо́. До за́втра! = Yaxshi. Ertagacha!
! Shoshib ketdingiz. Olga bilan ertaga gaplashasiz.

# A0|Mehmon keldi|🫖|james|Mehmon|Uyingizga eringizning do'sti keldi.
@a
- Здра́вствуйте! Мо́жно войти́? = Assalomu alaykum! Kirsa bo'ladimi?
> Да, пожа́луйста! = Ha, marhamat! -> b
> Мину́точку, пожа́луйста. = Bir daqiqa, iltimos. -> wait
@wait
- Хорошо́, я жду. = Yaxshi, kutaman.
> Всё, входи́те! = Bo'ldi, kiring! -> b
> Мой муж на рабо́те. = Erim ishda. -> work
@b
- Спаси́бо! Как у вас тепло́! = Rahmat! Uyingiz qanday issiq!
> Сади́тесь. Вы хоти́те чай? = O'tiring. Choy ichasizmi? -> tea
> Сади́тесь. Вы хоти́те есть? = O'tiring. Ovqat yeysizmi? -> eat
@tea
- Да, с удово́льствием! А са́хар есть? = Ha, jonim bilan! Shakar bormi?
> Да, вот са́хар. = Ha, mana shakar. -> sugar
> Нет, но есть мёд. = Yo'q, lekin asal bor. -> honey
@eat
- Да! Я о́чень хочу́ есть. Что у вас есть? = Ha! Qornim juda och. Nima bor?
> У нас есть плов. = Palov bor. -> plov
> У нас есть суп и хлеб. = Sho'rva va non bor. -> soup
@sugar
- Спаси́бо. Чай о́чень вку́сный! = Rahmat. Choy juda mazali!
! Mehmon uch piyola choy ichdi.
@honey
- Мёд? Э́то ещё лу́чше! = Asalmi? Bu yanada yaxshi!
! Mehmonga asal bilan choy yoqdi.
@plov
- Плов! Я люблю́ плов! = Palov! Palovni juda yaxshi ko'raman!
! Mehmon ikki lagan palov yedi va sizga rahmat aytdi.
@soup
- Горя́чий суп? Отли́чно! = Issiq sho'rvami? Ajoyib!
! Issiq sho'rva mehmonni isitdi.
@work
- А, поня́тно. Тогда́ до за́втра! = Ha, tushunarli. Unda ertagacha!
! Mehmon ertaga, eringiz uyda bo'lganda keladi.

# A0|Oziq-ovqat do'konida|🥛|amina|Sotuvchi|Sut va non kerak.
@a
- Здра́вствуйте! Что вы хоти́те? = Assalomu alaykum! Nima kerak?
> Молоко́, пожа́луйста. = Sut, iltimos. -> milk
> У вас есть хлеб? = Non bormi? -> bread
@milk
- Большо́е и́ли ма́ленькое? = Kattasimi yoki kichigimi?
> Большо́е, пожа́луйста. = Kattasi, iltimos. -> more
> Ма́ленькое, пожа́луйста. = Kichigi, iltimos. -> more
@bread
- Да. Вот бе́лый хлеб, а вот чёрный. = Ha. Mana oq non, mana qora non.
> Бе́лый, пожа́луйста. = Oqi, iltimos. -> more
> Чёрный, пожа́луйста. = Qorasi, iltimos. -> black
@black
- Он о́чень вку́сный! Что ещё? = U juda mazali! Yana nima?
> Ещё молоко́, пожа́луйста. = Yana sut, iltimos. -> milk
> Э́то всё. Ско́лько сто́ит? = Bo'ldi. Qancha turadi? -> pay
@more
- Хорошо́. Э́то всё? = Yaxshi. Shu bo'ldimi?
> Да, всё. Ско́лько сто́ит? = Ha, bo'ldi. Qancha turadi? -> pay
> Нет. У вас есть я́блоки? = Yo'q. Olma bormi? -> apples
@apples
- Есть кра́сные я́блоки. Они́ сла́дкие. = Qizil olma bor. Ular shirin.
> Да, три я́блока, пожа́луйста. = Ha, uchta olma, iltimos. -> gift
> Нет, спаси́бо. Ско́лько сто́ит? = Yo'q, rahmat. Qancha turadi? -> pay
@pay
- Сто рубле́й. Спаси́бо! = Yuz rubl. Rahmat!
! Kerakli narsalarni ruscha so'rab oldingiz.
@gift
- Вот три я́блока. И одно́ для сы́на! = Mana uchta olma. Bittasi o'g'lingizga!
! Sotuvchi o'g'lingizga bitta olma sovg'a qildi.

# A0|Metro qayerda?|🚇|dmitriy|O'tkinchi|Siz Moskvadasiz va metroni qidiryapsiz.
@a
- Де́вушка, вам помо́чь? = Singlim, yordam beraymi?
> Да! Где метро́? = Ha! Metro qayerda? -> metro
> Да, я не зна́ю го́род. = Ha, men shaharni bilmayman. -> city
@city
- Поня́тно. А куда́ вы идёте? = Tushunarli. Qayerga ketyapsiz?
> Я иду́ в метро́. = Metroga ketyapman. -> metro
> Я иду́ в парк. = Parkka ketyapman. -> park
@metro
- Метро́ там, спра́ва. Ви́дите бу́кву «М»? = Metro o'sha yerda, o'ngda. «M» harfini ko'ryapsizmi?
> Да, ви́жу! Спаси́бо! = Ha, ko'ryapman! Rahmat! -> ok
> Нет, не ви́жу. = Yo'q, ko'rmayapman. -> with
@park
- Парк ря́дом. Иди́те пря́мо. = Park yaqin. To'g'ri yuring.
> Пря́мо? Спаси́бо большо́е! = To'g'rimi? Katta rahmat! -> parkok
> Э́то далеко́? = Bu uzoqmi? -> far
@far
- Нет, пять мину́т. = Yo'q, besh daqiqa.
> Хорошо́, я иду́ пря́мо. = Yaxshi, to'g'ri yuraman. -> parkok
> А метро́ бли́зко? = Metro-chi, yaqinmi? -> metro
@ok
- Пожа́луйста! Счастли́вого пути́! = Arzimaydi! Oq yo'l!
! Metroni topdingiz.
@with
- Я то́же иду́ в метро́. Идём вме́сте! = Men ham metroga ketyapman. Birga boraylik!
! Metrogacha kuzatib qo'yishdi.
@parkok
- Там о́чень краси́во! = U yer juda chiroyli!
! Parkni topdingiz va gullar orasida dam oldingiz.

# A1|Taksi chaqirdingiz|🚖|dmitriy|Haydovchi|Taksi keldi, haydovchi manzilni so'rayapti.
@a
- До́брый день! Куда́ е́дем? = Xayrli kun! Qayerga boramiz?
> На вокза́л, пожа́луйста. = Vokzalga, iltimos. -> train
> В центр, пожа́луйста. = Markazga, iltimos. -> centre
@train
- Во ско́лько ваш по́езд? = Poyezdingiz soat nechada?
> Че́рез час. Я спешу́! = Bir soatdan keyin. Shoshyapman! -> hurry
> Ве́чером. Я не спешу́. = Kechqurun. Shoshmayapman. -> slow
@centre
- В це́нтре сейча́с про́бки. = Markazda hozir tirbandlik.
> Ничего́, я не спешу́. = Hechqisi yo'q, shoshmayapman. -> slow
> Тогда́ лу́чше к метро́. = Unda metroga borgan ma'qul. -> metro
@hurry
- Есть коро́ткая доро́га, но она́ плоха́я. = Qisqa yo'l bor, lekin u yomon.
> Ничего́, пое́дем там! = Mayli, o'sha yerdan boramiz! -> bumpy
> Нет, я с ребёнком. Лу́чше ме́дленно. = Yo'q, bolam bilanman. Sekinroq bo'lgani yaxshi. -> safe
@slow
- Хорошо́. Вы здесь пе́рвый раз? = Yaxshi. Bu yerga birinchi kelishingizmi?
> Да. Что здесь мо́жно посмотре́ть? = Ha. Bu yerda nimani ko'rish mumkin? -> tour
> Нет, я здесь живу́. = Yo'q, shu yerda yashayman. -> local
@metro
- Пра́вильно! До метро́ две мину́ты. = To'g'ri! Metrogacha ikki daqiqa.
! Metroda tirbandlik yo'q. Yaxshi qaror!
@bumpy
- Держи́тесь! = Mahkam ushlang!
! Yo'l silkitdi, lekin poyezdga ulgurdingiz.
@safe
- Вы пра́вы. Я зна́ю другу́ю доро́гу. = Haqsiz. Boshqa yo'lni bilaman.
! Xotirjam yetib bordingiz va poyezdga besh daqiqa qolganda ulgurdingiz.
@tour
- Посмотри́те ста́рый го́род и большо́й парк. = Eski shahar va katta parkni ko'ring.
! Haydovchi yo'l-yo'lakay shaharni ko'rsatdi.
@local
- О, тогда́ вы зна́ете го́род лу́чше меня́! = Unda siz shaharni mendan yaxshi bilasiz!
! Yo'l bo'yi yoqimli suhbat qurdingiz.

# A1|Shifokorga yozilish|📞|olga|Registrator|Poliklinikaga qo'ng'iroq qildingiz.
@a
- Поликли́ника, слу́шаю вас. = Poliklinika, eshitaman.
> Здра́вствуйте! Я хочу́ записа́ться к врачу́. = Assalomu alaykum! Shifokorga yozilmoqchiman. -> who
> У моего́ сы́на высо́кая температу́ра. = O'g'limning harorati baland. -> temp
@who
- К како́му врачу́? = Qaysi shifokorga?
> К де́тскому врачу́. = Bolalar shifokoriga. -> when
> К зубно́му врачу́. = Tish shifokoriga. -> tooth
@temp
- Ско́лько ему́ лет и кака́я температу́ра? = Yoshi nechada, harorati qancha?
> Ему́ четы́ре го́да. Три́дцать во́семь. = To'rt yoshda. O'ttiz sakkiz. -> today
> Ему́ пять лет. Почти́ со́рок! = Besh yoshda. Qirqqa yaqin! -> urgent
@when
- За́втра есть вре́мя в де́сять и в три. = Ertaga soat o'nda va uchda bo'sh vaqt bor.
> В де́сять, пожа́луйста. = Soat o'nda, iltimos. -> ten
> А сего́дня мо́жно? = Bugun bo'ladimi? -> today
@tooth
- У вас си́льно боли́т зуб? = Tishingiz qattiq og'riyaptimi?
> Да, о́чень си́льно! = Ha, juda qattiq! -> now
> Нет, э́то про́сто прове́рка. = Yo'q, bu shunchaki tekshiruv. -> week
@today
- Приходи́те сего́дня в четы́ре часа́. = Bugun soat to'rtda keling.
> Хорошо́, мы придём. Спаси́бо! = Yaxshi, kelamiz. Rahmat! -> four
> А врач мо́жет прийти́ домо́й? = Shifokor uyga kela oladimi? -> home
@urgent
- Не жди́те! Звони́те в ско́рую, сто три. = Kutmang! Tez yordamga qo'ng'iroq qiling, bir yuz uch.
! Tez yordam keldi. Haroratni aniq aytganingiz juda muhim edi.
@ten
- Записа́ла вас на де́сять. До за́втра! = Sizni soat o'nga yozdim. Ertagacha!
! Ertaga soat o'nga yozildingiz.
@now
- Приходи́те сейча́с, врач вас при́мет. = Hozir keling, shifokor qabul qiladi.
! Bir soatdan keyin tishingiz og'rimay qoldi.
@week
- Тогда́ в понеде́льник, в де́вять. = Unda dushanba kuni, soat to'qqizda.
! Dushanbaga yozildingiz. Shoshilinch emas ekan.
@four
- Возьми́те докуме́нты ребёнка. = Bolaning hujjatlarini oling.
! Bugun soat to'rtga yozildingiz. Hujjatlarni unutmang.
@home
- Да, мо́жет. Скажи́те ваш а́дрес. = Ha, kela oladi. Manzilingizni ayting.
! Shifokor uyingizga keladi.

# A1|Oshxonada|🥟|sara|Ofitsiant|O'g'lingiz bilan tushlik qilmoqchisiz.
@a
- Здра́вствуйте! Вот меню́. Что бу́дете зака́зывать? = Assalomu alaykum! Mana menyu. Nima buyurasiz?
> Что вы сове́туете? = Nima maslahat berasiz? -> advice
> Мне суп, а сы́ну ка́шу. = Menga sho'rva, o'g'limga bo'tqa. -> drink
@advice
- У нас о́чень вку́сные пельме́ни. = Chuchvaramiz juda mazali.
> А с чем они́? = Ichida nima bor? -> meat
> Хорошо́, две по́рции, пожа́луйста. = Yaxshi, ikki porsiya, iltimos. -> two
@meat
- С говя́диной, а есть с карто́шкой. = Mol go'shti bilan, kartoshkalisi ham bor.
> С карто́шкой, пожа́луйста. = Kartoshkalisi, iltimos. -> drink
> Мя́со халя́льное? = Go'shti halolmi? -> halal
@halal
- Да, у нас всё халя́льное. = Ha, bizda hammasi halol.
> Отли́чно! С говя́диной, пожа́луйста. = Ajoyib! Mol go'shtlisi, iltimos. -> drink
> Тогда́ две по́рции с говя́диной. = Unda mol go'shtlisidan ikki porsiya. -> two
@two
- Две по́рции больши́е. Ма́льчику хва́тит полови́ны. = Ikki porsiya katta. Bolaga yarmi yetadi.
> Тогда́ одну́ большу́ю на двои́х. = Unda ikkovimizga bitta katta. -> share
> Нет, он о́чень лю́бит пельме́ни! = Yo'q, u chuchvarani juda yaxshi ko'radi! -> much
@drink
- А что бу́дете пить? = Nima ichasiz?
> Зелёный чай и сок, пожа́луйста. = Ko'k choy va sharbat, iltimos. -> juice
> Про́сто во́ду, пожа́луйста. = Shunchaki suv, iltimos. -> water
@share
- Пра́вильно! И ещё оди́н пиро́г в пода́рок. = To'g'ri! Yana bitta pirog sovg'a.
! Kam to'ladingiz va pirog ham oldingiz.
@much
- Как хоти́те. Прия́тного аппети́та! = Ixtiyoringiz. Yoqimli ishtaha!
! O'g'lingiz yarmini yedi. Qolganini uyga olib ketdingiz.
@juice
- Хорошо́, де́сять мину́т. = Yaxshi, o'n daqiqa.
! Mazali tushlik bo'ldi. O'g'lingiz sharbatni maqtadi.
@water
- Хорошо́. Вода́ беспла́тно. = Yaxshi. Suv bepul.
! Mazali va arzon tushlik qildingiz.

# A1|Sayrga chiqamizmi?|🌦️|amina|Dugona|Dugonangiz telefon qildi.
@a
- Приве́т! Пойдём гуля́ть? = Salom! Sayrga chiqamizmi?
> Пойдём! А куда́? = Chiqamiz! Qayerga? -> where
> А кака́я сейча́с пого́да? = Hozir havo qanday? -> weather
@weather
- Хо́лодно, но со́лнце све́тит. = Sovuq, lekin quyosh charaqlab turibdi.
> Хорошо́, я наде́ну тёплую ку́ртку. = Yaxshi, issiq kurtka kiyaman. -> where
> Мне хо́лодно. Лу́чше приходи́ ко мне! = Sovqotaman. Yaxshisi, menikiga kel! -> guest
@where
- В парк и́ли в центр? = Parkkami yoki markazgami?
> В парк! Сын хо́чет на каче́ли. = Parkka! O'g'lim arg'imchoq uchmoqchi. -> park
> В центр. Мне ну́жно купи́ть ту́фли. = Markazga. Tufli olishim kerak. -> shop
@park
- Отли́чно! Во ско́лько встре́тимся? = Ajoyib! Soat nechada ko'rishamiz?
> В два часа́, у вхо́да. = Soat ikkida, kirish oldida. -> swing
> Че́рез де́сять мину́т! = O'n daqiqadan keyin! -> fast
@shop
- Ой, там сего́дня ски́дки! Мно́го люде́й. = Voy, u yerda bugun chegirma! Odam ko'p.
> Ски́дки? Бежи́м! = Chegirma? Yuguramiz! -> sale
> Тогда́ лу́чше в парк. = Unda parkka borgan ma'qul. -> park
@guest
- С ра́достью! Я принесу́ пиро́г. = Xursandchilik bilan! Pirog olib kelaman.
! Uyda pirog yeb, choy ichdingiz.
@swing
- Договори́лись! До встре́чи! = Kelishdik! Ko'rishguncha!
! Parkda bolalar o'ynadi, siz esa gaplashdingiz.
@fast
- Так бы́стро? Я ещё в пижа́ме! = Shuncha tezmi? Men hali pijamadaman!
! Dugonangiz bir soatga kechikdi. Keyingi safar vaqtni aniq kelishing.
@sale
- Бежи́м! Встре́тимся у магази́на. = Yugurdik! Do'kon oldida ko'rishamiz.
! Tuflini yarim narxda oldingiz.

# A1|Bog'chada|🧩|olga|Tarbiyachi|O'g'lingizni bog'chadan olyapsiz.
@a
- Ваш сын сего́дня пла́кал. = O'g'lingiz bugun yig'ladi.
> Почему́? Что случи́лось? = Nega? Nima bo'ldi? -> why
> Он, наве́рное, уста́л. = Charchagan bo'lsa kerak. -> tired
@why
- Друго́й ма́льчик взял его́ маши́нку. = Boshqa bola uning mashinachasini olib qo'ydi.
> И что вы сде́лали? = Siz nima qildingiz? -> did
> Я поговорю́ с ма́мой э́того ма́льчика! = O'sha bolaning onasi bilan gaplashaman! -> mum
@tired
- Нет, он хорошо́ спал. Он скуча́л по вам. = Yo'q, yaxshi uxladi. U sizni sog'indi.
> Я то́же по нему́ скуча́ла. = Men ham uni sog'indim. -> hug
> Что мо́жно сде́лать? = Nima qilsa bo'ladi? -> photo
@did
- Мы поговори́ли, и они́ помири́лись. = Gaplashdik, ular yarashishdi.
> Спаси́бо вам большо́е! = Sizga katta rahmat! -> friends
> Мо́жет быть, пригласи́ть его́ к нам? = Balki uni biznikiga taklif qilarmiz? -> invite
@mum
- Не на́до, они́ уже́ игра́ют вме́сте. = Kerak emas, ular allaqachon birga o'ynashyapti.
> Пра́вда? Э́то хорошо́! = Rostdanmi? Bu yaxshi! -> friends
> Всё равно́ я хочу́ поговори́ть. = Baribir gaplashmoqchiman. -> talk
@hug
- Он ждёт вас у окна́. = U sizni deraza oldida kutyapti.
! O'g'lingiz yugurib kelib, sizni quchoqladi.
@photo
- Да́йте ему́ с собо́й ва́шу фотогра́фию. = Unga suratingizni berib yuboring.
! Ertaga u cho'ntagida oila surati bilan boradi.
@friends
- Де́ти бы́стро забыва́ют. До за́втра! = Bolalar tez unutadi. Ertagacha!
! Bolalar yarashdi. Uyda mashinachasini remont qildingiz.
@invite
- Прекра́сная иде́я! Я скажу́ его́ ма́ме. = Ajoyib fikr! Onasiga aytaman.
! Endi ular eng yaqin do'st.
@talk
- Хорошо́, но споко́йно, пожа́луйста. = Yaxshi, lekin xotirjam, iltimos.
! O'sha bolaning onasi uzr so'radi va siz tanishib oldingiz.

# A2|Dorixonada|💊|amina|Dorixonachi|Tomog'ingiz og'riyapti.
@a
- Здра́вствуйте! Что вас беспоко́ит? = Assalomu alaykum! Sizni nima bezovta qilyapti?
> У меня́ боли́т го́рло и на́сморк. = Tomog'im og'riyapti va burnim oqyapti. -> how
> Мне ну́жно лека́рство от ка́шля для ребёнка. = Bolaga yo'tal dorisi kerak. -> child
@how
- Температу́ра есть? = Haroratingiz bormi?
> Нет, то́лько го́рло боли́т. = Yo'q, faqat tomog'im og'riyapti. -> spray
> Да, уже́ четвёртый день. = Ha, to'rtinchi kun. -> doctor
@child
- Ско́лько лет ребёнку? = Bola necha yoshda?
> Ему́ четы́ре го́да. = U to'rt yoshda. -> dry
> Ему́ всего́ шесть ме́сяцев. = U bor-yo'g'i olti oylik. -> baby
@dry
- Ка́шель сухо́й и́ли вла́жный? = Yo'tali quruqmi yoki balg'amlimi?
> Сухо́й, осо́бенно но́чью. = Quruq, ayniqsa kechasi. -> syrup
> Не зна́ю. Как э́то поня́ть? = Bilmayman. Buni qanday bilsa bo'ladi? -> doctor
@spray
- Есть спрей и есть табле́тки. Что вам удо́бнее? = Sprey ham, tabletka ham bor. Qaysi biri qulay?
> Спрей, пожа́луйста. А он помога́ет? = Sprey, iltimos. U yordam beradimi? -> helps
> А есть что́-нибудь подеше́вле? = Arzonroq biror narsa bormi? -> cheap
@doctor
- Тогда́ лу́чше сра́зу показа́ться врачу́. = Unda darhol shifokorga ko'ringan yaxshi.
! Dorixonachi sizga dori sotmadi, shifokorga yubordi. Bu halol maslahat.
@baby
- Тако́му ма́ленькому без врача́ ничего́ дава́ть нельзя́. = Bunday kichkintoyga shifokorsiz hech narsa berib bo'lmaydi.
! Yoshini aytganingiz muhim edi. Shifokorga bordingiz.
@syrup
- Вот сиро́п. По одно́й ло́жке два ра́за в день. = Mana sirop. Kuniga ikki marta bir qoshiqdan.
! Yo'riqnomani tushundingiz: bir qoshiqdan, kuniga ikki marta.
@helps
- Да. Три ра́за в день, по́сле еды́. = Ha. Kuniga uch marta, ovqatdan keyin.
! Uch kunda tomog'ingiz tuzaldi.
@cheap
- Са́мое дешёвое — полоска́ть го́рло тёплой водо́й с со́лью. = Eng arzoni: tomoqni iliq tuzli suv bilan chayish.
! Pul sarflamadingiz. Tuz va suv uyda ham bor!

# A2|Tuflini qaytarish|👟|sara|Sotuvchi|Kecha olgan tuflingizning tagi ko'chib ketdi.
@a
- До́брый день! Вам что́-то подсказа́ть? = Xayrli kun! Biror narsa kerakmi?
> Я купи́ла э́ти ту́фли вчера́, и они́ уже́ порва́лись. = Bu tuflini kecha oldim, allaqachon yirtildi. -> broke
> Я хочу́ верну́ть ту́фли. = Tuflini qaytarmoqchiman. -> why
@why
- А что с ни́ми не так? = Ularga nima bo'ldi?
> Они́ порва́лись в пе́рвый же день! = Birinchi kuniyoq yirtildi! -> broke
> Они́ мне малы́. = Ular menga kichik. -> small
@broke
- Стра́нно. Мо́жет быть, вы в них бе́гали? = G'alati. Balki ularda yugurgandirsiz?
> Нет, я то́лько ходи́ла на рабо́ту. = Yo'q, faqat ishga bordim. -> check
> Э́то не ва́жно! Позови́те дире́ктора. = Bu muhim emas! Direktorni chaqiring. -> boss
@small
- У вас сохрани́лся чек? = Chek saqlanganmi?
> Да, вот он. = Ha, mana. -> size
> Нет, но я плати́ла ка́ртой. = Yo'q, lekin karta bilan to'laganman. -> size
@check
- Вы пра́вы, э́то брак. Обменя́ть и́ли верну́ть де́ньги? = Haqsiz, bu yaroqsiz mol. Almashtiraymi yoki pulni qaytaraymi?
> Обменя́йте, пожа́луйста. = Almashtiring, iltimos. -> swap
> Верни́те, пожа́луйста, де́ньги. = Pulni qaytaring, iltimos. -> money
@size
- Есть на разме́р бо́льше. Приме́рите? = Bir o'lcham kattasi bor. Kiyib ko'rasizmi?
> Да, с удово́льствием. = Ha, jonim bilan. -> fits
> Нет, лу́чше верни́те де́ньги. = Yo'q, yaxshisi pulni qaytaring. -> money
@boss
- Дире́ктор бу́дет то́лько че́рез час. = Direktor faqat bir soatdan keyin keladi.
> Хорошо́, я подожду́. = Yaxshi, kutaman. -> waited
> Тогда́ дава́йте реши́м э́то с ва́ми. = Unda buni siz bilan hal qilaylik. -> check
@swap
- Вот но́вая па́ра. Я прове́рила её сама́. = Mana yangi jufti. O'zim tekshirdim.
! Yangi tufli oldingiz. Xotirjam gap ish berdi.
@money
- Хорошо́. Распиши́тесь здесь, пожа́луйста. = Yaxshi. Shu yerga imzo qo'ying, iltimos.
! Pulingiz qaytarildi.
@fits
- Вам о́чень идёт! И сидя́т отли́чно. = Sizga juda yarashdi! Oyog'ingizga ham loyiq.
! Endi tufli loyiq.
@waited
- Вот и дире́ктор. Он уже́ всё зна́ет. = Mana direktor ham keldi. U hammasini biladi.
! Direktor pulni qaytardi, lekin bir soat vaqtingiz ketdi.

# A2|Sartaroshxonada|💇|olga|Sartarosh|Sartaroshga keldingiz. U yangilik qilishni yaxshi ko'radi.
@a
- Сади́тесь! Что бу́дем де́лать? = O'tiring! Nima qilamiz?
> То́лько ко́нчики, пожа́луйста. = Faqat uchlarini, iltimos. -> tips
> Я хочу́ что́-нибудь но́вое. = Biror yangilik xohlayman. -> new
@tips
- Мо́жет, покоро́че? Сейча́с э́то мо́дно. = Balki kaltaroqdir? Hozir bu urf.
> Нет, спаси́бо. Я люблю́ дли́нные во́лосы. = Yo'q, rahmat. Uzun sochni yaxshi ko'raman. -> long
> А мне пойдёт? = Menga yarashadimi? -> suits
@new
- Отли́чно! Коро́ткая стри́жка и́ли но́вый цвет? = Ajoyib! Kalta soch turmagimi yoki yangi rang?
> Коро́ткая стри́жка. = Kalta turmak. -> suits
> Но́вый цвет, но не о́чень я́ркий. = Yangi rang, lekin juda yorqin emas. -> colour
@suits
- С ва́шим лицо́м — коне́чно! До плеч и́ли ещё коро́че? = Yuzingizga, albatta! Yelkagachami yoki yana kaltami?
> До плеч, пожа́луйста. = Yelkagacha, iltimos. -> shoulder
> Ещё коро́че! Я реши́лась. = Yana kaltaroq! Qaror qildim. -> short
@colour
- Тогда́ тёмный шокола́д. У вас нет аллерги́и на кра́ску? = Unda to'q shokolad rang. Bo'yoqqa allergiyangiz yo'qmi?
> Нет, я уже́ кра́сила во́лосы. = Yo'q, sochimni avval ham bo'yaganman. -> choc
> Не зна́ю. Дава́йте снача́ла прове́рим. = Bilmayman. Avval tekshirib ko'raylik. -> test
@long
- Пра́вильно, у вас о́чень краси́вые во́лосы. = To'g'ri, sochingiz juda chiroyli.
! O'z fikringizda turdingiz va sochingiz uzun qoldi.
@shoulder
- Гото́во! Посмотри́те в зе́ркало. = Tayyor! Ko'zguga qarang.
! Yelkagacha soch sizga juda yarashdi.
@short
- Вы сме́лая! Че́рез час вы себя́ не узна́ете. = Jasursiz! Bir soatdan keyin o'zingizni tanimaysiz.
! O'g'lingiz avval tanimadi, keyin «Oyi, chiroyli bo'libsiz!» dedi.
@choc
- Отли́чно, тогда́ начнём. = Ajoyib, unda boshlaymiz.
! Yangi rang sizga yoqdi.
@test
- У́мное реше́ние. Приходи́те за́втра. = Aqlli qaror. Ertaga keling.
! Tekshiruv yaxshi o'tdi. Ertaga sochingizni bo'yaysiz.

# A2|Poyezdda|🚆|james|Yo'lovchi|Poyezdga chiqdingiz, joyingizda boshqa odam o'tiribdi.
@a
- До́брый ве́чер. Вы что́-то и́щете? = Xayrli kech. Biror narsa qidiryapsizmi?
> Извини́те, ка́жется, э́то моё ме́сто. = Kechirasiz, bu mening joyim shekilli. -> mine
> Вы сиди́те на моём ме́сте! = Siz mening joyimda o'tiribsiz! -> hard
@mine
- Пра́вда? У меня́ деся́тое ме́сто. = Rostdanmi? Meniki o'ninchi joy.
> У меня́ то́же деся́тое. Посмо́трим биле́ты? = Meniki ham o'ninchi. Chiptalarni ko'ramizmi? -> tickets
> А како́й у вас ваго́н? = Vagoningiz qaysi? -> car
@hard
- Не серди́тесь. Дава́йте прове́рим биле́ты. = Jahl qilmang. Chiptalarni tekshiraylik.
> Извини́те. Вот мой биле́т. = Kechirasiz. Mana chiptam. -> tickets
> Я лу́чше позову́ проводника́. = Yaxshisi, provodnikni chaqiraman. -> guard
@tickets
- Ой, у меня́ друго́й ваго́н! Прости́те, пожа́луйста. = Voy, mening vagonim boshqa ekan! Kechiring, iltimos.
> Ничего́ стра́шного. = Hechqisi yo'q. -> help
> Быва́ет. Вам помо́чь с су́мкой? = Bo'lib turadi. Sumkangizga yordam beraymi? -> kind
@car
- Седьмо́й. А э́то како́й? = Yettinchi. Bu-chi, nechanchi?
> Э́то восьмо́й ваго́н. = Bu sakkizinchi vagon. -> help
> Я то́чно не зна́ю. Спро́сим проводника́? = Aniq bilmayman. Provodnikdan so'raymizmi? -> guard
@help
- Спаси́бо! Я сейча́с пересчита́ю ваго́ны. = Rahmat! Hozir vagonlarni qayta sanayman.
! Joyingizga o'tirdingiz va deraza yonida choy ichdingiz.
@kind
- Вы о́чень добры́! Вот, возьми́те я́блоки с на́шей да́чи. = Juda mehribonsiz! Mana, dala hovlimizdan olma oling.
! Joyingiz ham, bir xalta olmangiz ham bor.
@guard
- А вот и он. Он говори́т, что мой ваго́н сле́дующий. = Mana o'zi ham. Mening vagonim keyingisi ekan.
! Provodnik muammoni bir daqiqada hal qildi.

# A2|Usta keldi|🔧|dmitriy|Usta|Oshxonada jo'mrak oqyapti. Usta keldi.
@a
- Здра́вствуйте! Я ма́стер. Что у вас слома́лось? = Assalomu alaykum! Men ustaman. Nimangiz buzildi?
> На ку́хне течёт кран. = Oshxonada jo'mrak oqyapti. -> tap
> Проходи́те, я покажу́. = Kiring, ko'rsataman. -> tap
@tap
- Поня́тно. И давно́ он течёт? = Tushunarli. Ko'pdan beri oqyaptimi?
> С вчера́шнего ве́чера. = Kecha kechqurundan beri. -> cost
> Уже́ неде́лю. Я не могла́ вас вы́звать. = Bir hafta bo'ldi. Sizni chaqira olmadim. -> weekago
@weekago
- Тогда́ на́до посмотре́ть и пол. Там мо́жет быть вода́. = Unda polni ham ko'rish kerak. U yerda suv bo'lishi mumkin.
> Да, посмотри́те, пожа́луйста. = Ha, qarab bering, iltimos. -> floor
> Ско́лько э́то бу́дет сто́ить? = Bu qancha turadi? -> cost
@cost
- Мо́жно почини́ть за пятьсо́т рубле́й и́ли поста́вить но́вый за две ты́сячи. = Besh yuz rublga tuzatish yoki ikki mingga yangisini qo'yish mumkin.
> А что бы вы сде́лали у себя́ до́ма? = O'z uyingizda nima qilgan bo'lardingiz? -> honest
> Почини́те, пожа́луйста. = Tuzating, iltimos. -> fix
> Поста́вьте но́вый. = Yangisini qo'ying. -> newtap
@honest
- Че́стно? Я бы про́сто почини́л. Он ещё хоро́ший. = Rostini aytsammi? Shunchaki tuzatardim. U hali yaxshi.
> Спаси́бо за че́стность! Тогда́ чини́те. = Rostgo'yligingiz uchun rahmat! Unda tuzating. -> fix
> И всё-таки я хочу́ но́вый. = Shunday bo'lsa ham yangisini xohlayman. -> newtap
@floor
- Пол сухо́й, вам повезло́! А кран почи́ним за де́сять мину́т. = Pol quruq, omadingiz bor ekan! Jo'mrakni o'n daqiqada tuzatamiz.
! Pol omon, jo'mrak tuzatildi.
@fix
- Гото́во! Гара́нтия — шесть ме́сяцев. = Tayyor! Kafolati olti oy.
! Arzon va kafolatli ta'mir. Endi suv tomchilamaydi.
@newtap
- Хоро́ший вы́бор. Он прослу́жит лет де́сять. = Yaxshi tanlov. U o'n yilcha xizmat qiladi.
! Oshxonangizda yaltiroq yangi jo'mrak bor.

# B1|Tepadagi shovqin|🥁|james|Qo'shni|Tepada har kuni kechqurun remont. O'g'lingiz uxlay olmayapti.
@a
- Да? Вы ко мне? = Ha? Menga keldingizmi?
> До́брый ве́чер. Извини́те, что беспоко́ю, но у вас о́чень шу́мно. = Xayrli kech. Bezovta qilganim uchun uzr, lekin sizda juda shovqin. -> polite
> Ско́лько э́то мо́жет продолжа́ться?! = Bu qachongacha davom etadi?! -> rude
@rude
- А что вы кричи́те? Я у себя́ до́ма! = Nega baqirasiz? Men o'z uyimdaman!
> Прости́те. Про́сто сын уже́ тре́тью ночь не спит. = Kechiring. O'g'lim uchinchi kecha uxlamayapti-da. -> son
> Тогда́ я вы́зову поли́цию. = Unda politsiyani chaqiraman. -> police
@polite
- Мы де́лаем ремо́нт. Я рабо́таю днём и свобо́ден то́лько ве́чером. = Remont qilyapmiz. Kunduzi ishlayman, faqat kechqurun bo'shman.
> Понима́ю. Но у меня́ ма́ленький сын, и он не мо́жет усну́ть. = Tushunaman. Lekin kichkina o'g'lim bor, u uxlay olmayapti. -> son
> А до́лго ещё продли́тся ремо́нт? = Remont yana uzoq davom etadimi? -> long
@son
- Ох, я не поду́мал о ребёнке. А во ско́лько он ложи́тся? = Voy, bola haqida o'ylamabman. U soat nechada yotadi?
> В де́вять. Мо́жно не сверли́ть по́сле девяти́? = To'qqizda. To'qqizdan keyin burg'ulamasangiz bo'ladimi? -> nine
> Он ложи́тся ра́но, но я могу́ гуля́ть с ним до восьми́. = Erta yotadi, lekin u bilan sakkizgacha sayr qilishim mumkin. -> walk
@long
- Ещё неде́ли две. Оста́лась одна́ ко́мната. = Yana ikki haftacha. Bitta xona qoldi.
> Две неде́ли мы поте́рпим, е́сли по́сле девяти́ бу́дет ти́хо. = To'qqizdan keyin tinch bo'lsa, ikki hafta chidaymiz. -> nine
> Две неде́ли — э́то сли́шком до́лго! = Ikki hafta, bu juda uzoq! -> weekend
@weekend
- А е́сли я всё зако́нчу за выходны́е, днём? = Hammasini dam olish kunlari, kunduzi tugatsam-chi?
> Э́то бы́ло бы замеча́тельно! = Bu ajoyib bo'lardi! -> done
> Хорошо́, мы как раз уе́дем к ба́бушке. = Yaxshi, biz ayni paytda buvisinikiga ketamiz. -> done
@nine
- Договори́лись. По́сле девяти́ — тишина́. = Kelishdik. To'qqizdan keyin jimjitlik.
! O'g'lingiz bugun tinch uxladi.
@walk
- Спаси́бо, э́то меня́ о́чень вы́ручит! = Rahmat, bu menga katta yordam bo'ladi!
! Siz ham, qo'shni ham bir qadam yurdingiz. Remont tugagach, u tort olib chiqdi.
@done
- Отли́чно. И ещё раз прости́те за шум. = Ajoyib. Shovqin uchun yana bir bor uzr.
! Ikki kunda remont ham, shovqin ham tugadi.
@police
- Вызыва́йте! До оди́ннадцати я име́ю пра́во. = Chaqiring! O'n birgacha haqqim bor.
! Shovqin davom etdi va qo'shni bilan munosabat buzildi. Yumshoqroq boshlab ko'ring.

# B1|Ishga kirish|🗂️|olga|Menejer|Bolalar markaziga ishga kirmoqchisiz.
@a
- Расскажи́те, пожа́луйста, немно́го о себе́. = Iltimos, o'zingiz haqingizda biroz gapirib bering.
> Я ма́ма и мно́го занима́юсь с детьми́. = Men onaman va bolalar bilan ko'p shug'ullanaman. -> mum
> Я три го́да рабо́тала в де́тском саду́. = Uch yil bog'chada ishlaganman. -> exp
@mum
- Э́то то́же о́пыт! А что вы де́лаете, е́сли ребёнок не слу́шается? = Bu ham tajriba! Bola gapga kirmasa, nima qilasiz?
> Снача́ла я стара́юсь поня́ть, почему́. = Avval sababini tushunishga harakat qilaman. -> good
> Я говорю́ гро́мче. = Balandroq gapiraman. -> loud
@exp
- А почему́ вы ушли́ отту́да? = Nega u yerdan ketdingiz?
> Мы перее́хали в друго́й го́род. = Boshqa shaharga ko'chdik. -> good
> Там была́ ужа́сная нача́льница. = U yerda boshliq dahshatli edi. -> gossip
@loud
- И э́то помога́ет? = Bu yordam beradimi?
> Е́сли че́стно, не всегда́. Лу́чше отвле́чь его́ игро́й. = Rostini aytsam, har doim emas. O'yin bilan chalg'itgan yaxshiroq. -> good
> Да, меня́ все боя́тся. = Ha, hamma mendan qo'rqadi. -> refuse
@gossip
- Вот как. А что и́менно вам не нра́вилось? = Shunaqami. Aynan nima yoqmagan edi?
> Сли́шком больши́е гру́ппы: тру́дно помо́чь ка́ждому. = Guruhlar juda katta edi: har biriga yordam berish qiyin. -> good
> Всё! Не хочу́ да́же вспомина́ть. = Hammasi! Eslagim ham kelmaydi. -> refuse
@good
- Мне нра́вится ваш подхо́д. Когда́ вы могли́ бы нача́ть? = Yondashuvingiz menga yoqdi. Qachon boshlay olasiz?
> Хоть за́втра! = Ertagayoq! -> hired
> Снача́ла я хоте́ла бы узна́ть о гра́фике. = Avval ish jadvali haqida bilmoqchi edim. -> schedule
@schedule
- С девяти́ до двух, пять дней в неде́лю. = To'qqizdan ikkigacha, haftada besh kun.
> Мне подхо́дит: сын как раз в саду́. = Menga mos: o'g'lim o'sha payt bog'chada bo'ladi. -> hired
> А мо́жно рабо́тать три дня в неде́лю? = Haftada uch kun ishlasa bo'ladimi? -> part
@hired
- Тогда́ добро́ пожа́ловать в на́шу кома́нду! = Unda jamoamizga xush kelibsiz!
! Ishga qabul qilindingiz!
@part
- Дава́йте попро́буем. Начнём с трёх дней. = Sinab ko'raylik. Uch kundan boshlaymiz.
! O'zingizga qulay jadvalni so'rab oldingiz.
@refuse
- Спаси́бо, что пришли́. Мы вам позвони́м. = Kelganingiz uchun rahmat. Sizga qo'ng'iroq qilamiz.
! Odatda bu «yo'q» degani. Suhbatda yomonlash emas, tushuntirish yordam beradi.

# B1|Topilgan hamyon|👛|dmitriy|Qorovul|Savdo markazida hamyoningizni yo'qotdingiz.
@a
- Что у вас случи́лось? = Sizga nima bo'ldi?
> Я потеря́ла кошелёк. = Hamyonimni yo'qotdim. -> where
> У меня́ укра́ли кошелёк! = Hamyonimni o'g'irlashdi! -> stolen
@stolen
- Споко́йно. Вы ви́дели, кто э́то сде́лал? = Xotirjam bo'ling. Kim qilganini ko'rdingizmi?
> Нет. Возмо́жно, я его́ про́сто потеря́ла. = Yo'q. Balki shunchaki yo'qotgandirman. -> where
> Да, како́й-то мужчи́на стоя́л о́чень бли́зко. = Ha, bir erkak juda yaqin turgandi. -> camera
@where
- Когда́ вы ви́дели его́ в после́дний раз? = Uni oxirgi marta qachon ko'rgandingiz?
> В кафе́, когда́ плати́ла за чай. = Kafeda, choyga to'layotganimda. -> cafe
> Не по́мню. Я о́чень волну́юсь. = Eslay olmayman. Juda xavotirdaman. -> calm
@calm
- Сади́тесь, вы́пейте воды́. В каки́х магази́нах вы бы́ли? = O'tiring, suv iching. Qaysi do'konlarda bo'ldingiz?
> Снача́ла в кафе́, пото́м в де́тском магази́не. = Avval kafeda, keyin bolalar do'konida. -> cafe
> Во мно́гих. Мо́жно посмотре́ть ка́меры? = Ko'pida. Kameralarni ko'rsa bo'ladimi? -> camera
@cafe
- Мину́ту. В кафе́ нашли́ кошелёк. Опиши́те его́. = Bir daqiqa. Kafeda hamyon topishibdi. Uni tasvirlab bering.
> Он кра́сный, внутри́ фотогра́фия сы́на. = U qizil, ichida o'g'limning surati bor. -> found
> Ну, обы́чный кошелёк, с деньга́ми. = Oddiy hamyon, ichida pul bor. -> proof
@proof
- Э́того ма́ло. Что ещё в нём бы́ло? = Bu kam. Ichida yana nima bor edi?
> Ка́рта на моё и́мя и фотогра́фия сы́на. = Mening nomimdagi karta va o'g'limning surati. -> found
> Не по́мню то́чно. = Aniq eslay olmayman. -> later
@camera
- На за́писи ви́дно: кошелёк упа́л у ле́стницы. = Yozuvda ko'rinib turibdi: hamyon zina oldida tushib qolgan.
! Hech kim o'g'irlamagan ekan. Hamyonni zina yonidan topdingiz.
@found
- То́чно, э́то ваш! Официа́нтка принесла́. = Aniq, sizniki! Ofitsiant qiz olib keldi.
! Hamyon qaytdi. Aniq tasvir yordam berdi. Ofitsiantga rahmat aytishni unutmang!
@later
- Тогда́ принеси́те па́спорт, и мы прове́рим. = Unda pasportingizni olib keling, tekshiramiz.
! Pasport bilan qaytib keldingiz va hamyonni oldingiz.

# B1|Kechikkan do'st|⌛|amina|Dugona|Dugonangiz yana bir soatga kechikdi.
@a
- Приве́т! Ты давно́ ждёшь? = Salom! Ko'pdan beri kutyapsanmi?
> Уже́ час. Я начала́ волнова́ться. = Bir soat bo'ldi. Xavotir ola boshladim. -> worry
> Ты всегда́ опа́здываешь! = Doim kechikasan! -> always
@worry
- Прости́, у меня́ телефо́н разряди́лся. = Kechir, telefonim o'chib qoldi.
> Хорошо́, что с тобо́й всё в поря́дке. = Yaxshiyam, hammasi joyida ekan. -> ok
> Но ведь э́то уже́ тре́тий раз за ме́сяц. = Lekin bu bir oyda uchinchi marta-ku. -> third
@always
- Непра́вда! В про́шлый раз я пришла́ во́время. = Yolg'on! O'tgan safar vaqtida kelgandim.
> Ты права́. Но сего́дня мне бы́ло оби́дно. = Haqsan. Lekin bugun xafa bo'ldim. -> third
> Зна́ешь, я пойду́ домо́й. = Bilasanmi, men uyga ketaman. -> leave
@third
- Ты права́. Че́стно говоря́, мне сейча́с нелегко́: ма́ма боле́ет. = Haqsan. Rostini aytsam, hozir menga oson emas: onam kasal.
> Почему́ же ты ра́ньше не сказа́ла? Чем помо́чь? = Nega oldinroq aytmading? Qanday yordam beray? -> help
> Мне о́чень жаль. Хо́чешь об э́том поговори́ть? = Juda achinaman. Bu haqda gaplashmoqchimisan? -> talk
@leave
- Подожди́! Не уходи́, дава́й поговори́м. = To'xta! Ketma, kel, gaplashaylik.
> Ла́дно. Что у тебя́ происхо́дит? = Mayli. Senda nima bo'lyapti? -> third
> Не сего́дня. Мне ну́жно успоко́иться. = Bugun emas. Tinchlanishim kerak. -> later
@ok
- Спаси́бо, что не се́рдишься. Торт за мой счёт! = Jahl qilmaganing uchun rahmat. Tort mendan!
! Tort yedingiz, lekin nega kechikayotganini bilmay qoldingiz. Boshqa yo'lni ham sinang.
@help
- Посиди́ с ней в суббо́ту, а я схожу́ в апте́ку. = Shanba kuni u bilan o'tirib tur, men dorixonaga boraman.
! Do'stlik mustahkamlandi: endi muammoni birga yengasiz.
@talk
- Да. Мне давно́ ну́жно бы́ло кому́-то рассказа́ть. = Ha. Kimgadir aytib berishim ancha oldin kerak edi.
! Siz tingladingiz. Ba'zan eng katta yordam shu.
@later
- Хорошо́. Я позвоню́ тебе́ ве́чером. = Yaxshi. Kechqurun qo'ng'iroq qilaman.
! Kechqurun telefonda xotirjam gaplashib, yarashdingiz.

# B2|Majlisda bahs|🏫|dmitriy|Direktor|Maktabda uy vazifasini ko'paytirmoqchilar. So'z sizga berildi.
@a
- Мы плани́руем задава́ть бо́льше дома́шних зада́ний. Есть возраже́ния? = Uy vazifasini ko'paytirishni rejalashtiryapmiz. E'tirozlar bormi?
> Я понима́ю ва́шу цель, но у меня́ есть сомне́ния. = Maqsadingizni tushunaman, lekin shubhalarim bor. -> doubt
> По-мо́ему, э́то оши́бочное реше́ние. = Menimcha, bu xato qaror. -> wrong
@doubt
- Интере́сно. Что и́менно вас смуща́ет? = Qiziq. Aynan nima sizni ikkilantiryapti?
> Де́ти и так устаю́т, им не хвата́ет сна. = Bolalar shundoq ham charchaydi, uyqusi yetmayapti. -> sleep
> Мне хоте́лось бы уви́деть да́нные: действи́тельно ли э́то помога́ет? = Ma'lumotlarni ko'rmoqchi edim: bu rostdan yordam beradimi? -> data
@wrong
- Ре́зко ска́зано. Вы мо́жете предложи́ть что́-то лу́чшее? = Keskin aytildi. Yaxshiroq taklifingiz bormi?
> Да: ме́ньше зада́ний, но бо́лее интере́сных. = Ha: kamroq, lekin qiziqarliroq vazifalar. -> less
> Э́то ва́ша рабо́та, а не моя́. = Bu sizning ishingiz, meniki emas. -> cold
@sleep
- Но результа́ты па́дают, и роди́тели жа́луются. = Lekin natijalar tushyapti, ota-onalar shikoyat qilyapti.
> Мо́жет быть, сто́ит помога́ть отстаю́щим по́сле уро́ков? = Balki qoloqlarga darsdan keyin yordam berish kerakdir? -> group
> Уста́вший ребёнок всё равно́ ничего́ не запо́мнит. = Charchagan bola baribir hech narsani eslab qolmaydi. -> data
@data
- Призна́юсь, то́чных да́нных у нас нет. = Tan olaman, aniq ma'lumotimiz yo'q.
> Тогда́ дава́йте проведём экспериме́нт в двух кла́ссах. = Unda ikki sinfda tajriba o'tkazaylik. -> trial
> В тако́м слу́чае реше́ние лу́чше отложи́ть. = Unday bo'lsa, qarorni keyinga qoldirgan ma'qul. -> delay
@less
- Наприме́р? = Masalan?
> Пусть де́ти расска́зывают роди́телям, что узна́ли за день. = Bolalar kun davomida nima bilganini ota-onasiga aytib bersin. -> tell
> Чте́ние вслух всей семьёй по де́сять мину́т. = Butun oila bilan o'n daqiqadan ovoz chiqarib o'qish. -> read
@group
- Разу́мно. Бою́сь то́лько, что учителе́й не хва́тит. = Oqilona. Faqat o'qituvchilar yetmaydi deb qo'rqaman.
! Ota-onalar navbat bilan yordam berishga kelishdi. Vazifalar ko'paymadi.
@trial
- Хорошо́. Че́рез два ме́сяца сравни́м результа́ты. = Yaxshi. Ikki oydan keyin natijalarni solishtiramiz.
! Taklifingiz qabul qilindi: qaror dalilga qarab chiqadi.
@delay
- Согла́сен. Вернёмся к э́тому вопро́су весно́й. = Roziman. Bu masalaga bahorda qaytamiz.
! Vaqt yutdingiz. Endi dalil yig'ish mumkin.
@tell
- А ведь э́то и па́мять, и речь! Мне нра́вится. = Bu ham xotira, ham nutq-ku! Menga yoqdi.
! Yangi vazifa: «Bugun nima bildim?» Bolalarga juda yoqdi.
@read
- Про́сто и поле́зно. Попро́буем с понеде́льника. = Oddiy va foydali. Dushanbadan sinab ko'ramiz.
! Endi butun maktab oilasi bilan kitob o'qiydi.
@cold
- Тогда́ перейдём к сле́дующему вопро́су. = Unda keyingi masalaga o'tamiz.
! Gapingiz e'tiborsiz qoldi. E'tirozga taklif qo'shsangiz, sizni eshitishadi.

# B2|Ko'chib ketish kerakmi?|🧭|sara|Dugona|Dugonangizga boshqa shahardan yaxshi ish taklif qilishdi.
@a
- Мне предложи́ли рабо́ту в друго́м го́роде. Я уже́ неде́лю не сплю. = Menga boshqa shahardan ish taklif qilishdi. Bir haftadan beri uxlamayman.
> Поздравля́ю! Но, ка́жется, ты не ра́да? = Tabriklayman! Lekin xursand emasga o'xshaysan? -> sad
> Соглаша́йся не разду́мывая! = O'ylab o'tirmay rozi bo'l! -> push
@push
- Тебе́ легко́ говори́ть. А как же ма́ма? Она́ оста́нется одна́. = Senga gapirish oson. Onam-chi? Yolg'iz qoladi-ku.
> Прости́, я не поду́мала. Она́ зна́ет об э́том? = Kechir, o'ylamabman. U bu haqda biladimi? -> mum
> Нельзя́ же всю жизнь жить ра́ди други́х! = Butun umr boshqalar uchun yashab bo'lmaydi-ku! -> hurt
@sad
- С одно́й стороны́, я об э́том мечта́ла. С друго́й — стра́шно. = Bir tomondan, buni orzu qilardim. Ikkinchi tomondan, qo'rqinchli.
> А чего́ ты бои́шься бо́льше всего́? = Eng ko'p nimadan qo'rqasan? -> fear
> Что бу́дет, е́сли ты отка́жешься? = Rad etsang, nima bo'ladi? -> regret
@hurt
- Э́то моя́ ма́ма, а не «други́е». = Bu mening onam, «boshqalar» emas.
> Ты права́, я сказа́ла не поду́мав. Прости́. = Haqsan, o'ylamay gapirdim. Kechir. -> mum
> Я про́сто хочу́, что́бы ты была́ сча́стлива. = Shunchaki baxtli bo'lishingni xohlayman. -> own
@mum
- Нет ещё. Бою́сь, что она́ расстро́ится. = Hali yo'q. Xafa bo'ladi deb qo'rqaman.
> А вдруг она́ согласи́тся пое́хать с тобо́й? = Balki sen bilan ketishga rozi bo'lar? -> together
> Расскажи́ ей. Она́ наверняка́ чу́вствует, что что́-то не так. = Unga ayt. Biror narsa bo'layotganini sezgan bo'lsa kerak. -> honest
@fear
- Что я не спра́влюсь и верну́сь ни с чем. = Uddalay olmay, quruq qo'l bilan qaytishimdan.
> Верну́ться — э́то не пораже́ние, а о́пыт. = Qaytish mag'lubiyat emas, tajriba. -> trial
> А нельзя́ ли снача́ла порабо́тать удалённо? = Avval masofadan ishlab ko'rsa bo'lmaydimi? -> remote
@regret
- Наве́рное, я всю жизнь бу́ду ду́мать: «А что, е́сли бы?» = Umrim bo'yi «Qani edi...» deb o'ylasam kerak.
> Ка́жется, ты сама́ уже́ отве́тила на свой вопро́с. = Savolingga o'zing javob berding shekilli. -> yes
> Тогда́ дай себе́ полго́да, а пото́м реша́й. = Unda o'zingga yarim yil ber, keyin qaror qil. -> trial
@together
- Зна́ешь, она́ ведь давно́ мечта́ла о мо́ре! = Bilasanmi, u ko'pdan beri dengizni orzu qilardi-ya!
! Ona va qiz birga ko'chdi. Endi har tong dengiz bo'yida sayr qilishadi.
@honest
- Пожа́луй, ты права́. Сего́дня же поговорю́. = Haqsan shekilli. Bugunoq gaplashaman.
! Onasi: «Men senga ishonaman, bolam», dedi.
@own
- Я зна́ю. Но э́то реше́ние я должна́ приня́ть сама́. = Bilaman. Lekin bu qarorni o'zim qabul qilishim kerak.
! Siz yonida ekaningizni bildirdingiz. Qaror esa uniki.
@trial
- Полго́да — э́то не так стра́шно. Спаси́бо тебе́! = Yarim yil unchalik qo'rqinchli emas. Rahmat senga!
! U yarim yilga ketdi va har hafta sizga xat yozadi.
@remote
- А ведь об э́том я да́же не спроси́ла! = Buni so'rab ham ko'rmabman-a!
! Ish beruvchi rozi bo'ldi: uch oy uydan ishlaydi.
@yes
- Похо́же на то. Я соглашу́сь! = Shunga o'xshaydi. Rozi bo'laman!
! Siz maslahat bermadingiz, savol berdingiz. U o'z javobini topdi.
`;
