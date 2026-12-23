// "Chinor ostida": one serial story from A0 to C1. Format: see parse.ts. The first option of every x and q line is the right one.
export default `
# A0|Yangi uy|🏠|Salomlashaman va o'zimni tanishtiraman
N: Здра́вствуйте! Я Зари́на. = Assalomu alaykum! Men Zarinaman.
N: Э́то мой муж. Э́то моя́ дочь Ами́на. = Bu mening erim. Bu qizim Amina.
N: А э́то наш но́вый дом. = Bu esa bizning yangi uyimiz.
N: Дом ста́рый, но двор краси́вый. = Uy eski, lekin hovli chiroyli.
A: Ма́ма, кто э́то? = Oyi, bu kim?
N: Э́то на́ша сосе́дка. = Bu bizning qo'shnimiz.
V: До́брый день! Я Ве́ра Па́вловна. = Xayrli kun! Men Vera Pavlovnaman.
N: О́чень прия́тно! = Tanishganimdan xursandman!
* муж @2 = er
* дочь @2 = qiz (farzand)
* дом @3 = uy
* но́вый @3 = yangi
* ста́рый @4 = eski, keksa
* двор @4 = hovli
* краси́вый @4 = chiroyli
* сосе́дка @6 = qo'shni ayol
* о́чень прия́тно @8 = tanishganimdan xursandman
G «Bo'lmoq» yo'q: Я Зарина
> Hozirgi zamonda «-man, -dir» o'rnida hech narsa aytilmaydi: Я Зарина — Men Zarinaman. Это дом — Bu uy.
> Это hamma narsaga mos: Это муж. Это дочь. Это дом. Savol ohang bilan beriladi: Это дом?
x ___ мой муж. | Это | Этот есть | Он это
x To'g'ri gapni toping: | Я Зарина. | Я есть Зарина. | Я Зарина есть.
x Кто ___? | это | есть | я
x Дом старый, ___ двор красивый. | но | это | кто
q Кто Вера Павловна? | Соседка | Дочь | Мама
q Какой дом? | Старый | Новый и большой | Маленький
s Bugun ovoz chiqarib ayting: Здравствуйте! Я ... Это мой муж. Это мой сын.
w O'zingizni va oilangizni 3 gapda tanishtiring. => Здравствуйте! Я Зарина. Это мой муж. Это моя дочь.

# A0|Mening, sening|🐈|Narsa kimniki ekanini aytaman
N: Во дворе́ кот. = Hovlida mushuk bor.
A: Ма́ма, э́то мой кот? = Oyi, bu mening mushugimmi?
N: Нет, э́то не твой кот. = Yo'q, bu sening mushuging emas.
V: Э́то мой кот, Ба́рсик. = Bu mening mushugim, Barsik.
N: А э́то моя́ су́мка и моё я́блоко. = Bu esa mening sumkam va mening olmam.
A: Ба́рсик, э́то не твоё я́блоко! = Barsik, bu sening olmang emas!
V: Он хоро́ший, но хи́трый. = U yaxshi, lekin ayyor.
A: Он мой друг! = U mening do'stim!
* кот @1 = mushuk (erkak)
* мой @2 = mening
* твой @3 = sening
* су́мка @5 = sumka
* я́блоко @5 = olma
* хоро́ший @7 = yaxshi
* хи́трый @7 = ayyor
* друг @8 = do'st
* нет @3 = yo'q
G Uch jins: мой, моя, моё
> Ruscha otlar uch jinsga bo'linadi. Undosh bilan tugasa erkak: мой кот. -а/-я bilan tugasa ayol: моя сумка. -о/-е bilan tugasa o'rta: моё яблоко.
> Ko'plikda hammasiga мои: мои дети. Inkor: не: Это не мой кот.
x Это ___ сумка. | моя | мой | моё
x Это ___ дом. | мой | моя | моё
x Это ___ яблоко. | моё | мой | моя
x Это ___ мой кот. | не | нет | но
q Чей кот Барсик? | Веры Павловны | Амины | Зарины
q Какой Барсик? | Хитрый | Плохой | Старый
s Uyda 6 ta narsani ko'rsatib ayting: мой, моя yoki моё.
w Uchta narsangizni yozing, har xil jinsda. => Это мой телефон. Это моя сумка. Это моё окно.

# A0|Menda bor|🍎|Menda nima bor va nima yo'qligini aytaman
V: У вас есть де́ти? = Bolalaringiz bormi?
N: Да, у меня́ есть дочь. Ей шесть лет. = Ha, bir qizim bor. U olti yoshda.
N: А у вас есть семья́? = Sizning-chi, oilangiz bormi?
V: У меня́ есть кот, чай и одна́ фотогра́фия. = Mening mushugim, choyim va bitta suratim bor.
N: Э́то ста́рая фотогра́фия. = Bu eski surat.
N: Там ма́льчик и де́вочка. = Unda bir o'g'il va bir qiz bola.
V: Де́вочка — э́то я. = Qizcha bu men.
N: А кто ма́льчик? = O'g'il bola-chi, kim?
V: Э́то мой брат. Но я не зна́ю, где он. = Bu mening akam. Lekin qayerdaligini bilmayman.
* де́ти @1 = bolalar
* семья́ @3 = oila
* чай @4 = choy
* фотогра́фия @4 = fotosurat
* ма́льчик @6 = o'g'il bola
* де́вочка @6 = qizcha
* брат @9 = aka, uka
* где @9 = qayerda
* я не зна́ю @9 = bilmayman
G У меня есть ... — menda ... bor
> Xuddi o'zbekchadagidek: У меня есть дочь — Menda qiz bor. У тебя (senda), у вас (sizda), у него (unda, erkak), у неё (unda, ayol).
> Savol: У вас есть дети? Javob: Да, есть.
x У ___ есть сын. (menda) | меня | мне | я
x У вас ___ дети? | есть | это | где
x У ___ есть кот. (unda, ayolda) | неё | него | она
x Я не знаю, ___ он. | где | есть | у
q Кто девочка на фотографии? | Вера Павловна | Амина | Зарина
q Что она не знает? | Где её брат | Где её кот | Где чай
s Qo'shningizdan so'ragandek ayting: У вас есть дети? У вас есть кот? Keyin o'zingiz haqingizda javob bering.
w Sizda kim va nima bor? 4 gap. => У меня есть муж. У меня есть сын. Ему пять лет. У нас есть кот.

# A0|Hovlida|🌳|Oddiy ishlarni aytaman: bilaman, o'qiyman, ishlayman
N: Ка́ждый день я гуля́ю во дворе́. = Har kuni hovlida sayr qilaman.
N: Там стои́т больша́я чина́ра. = U yerda katta chinor turibdi.
N: Де́ти игра́ют, а Ве́ра Па́вловна чита́ет газе́ту. = Bolalar o'ynaydi, Vera Pavlovna esa gazeta o'qiydi.
N: Она́ говори́т ме́дленно, и я понима́ю её. = U sekin gapiradi, men uni tushunaman.
V: Вы хорошо́ рабо́таете, Зари́на! = Yaxshi harakat qilyapsiz, Zarina!
N: Я ма́ло зна́ю, но я слу́шаю и повторя́ю. = Kam bilaman, lekin tinglayman va takrorlayman.
A: А я уже́ зна́ю сло́во «чина́ра»! = Men esa «chinor» so'zini bilaman!
V: Э́та чина́ра ста́рая. Она́ всё зна́ет. = Bu chinor keksa. U hammasini biladi.
* ка́ждый день @1 = har kuni
* гуля́ть @1 = sayr qilmoq
* большо́й @2 = katta
* чина́ра @2 = chinor
* игра́ть @3 = o'ynamoq
* чита́ть @3 = o'qimoq
* газе́та @3 = gazeta
* ме́дленно @4 = sekin
* понима́ть @4 = tushunmoq
* рабо́тать @5 = ishlamoq
* слу́шать @6 = tinglamoq
* повторя́ть @6 = takrorlamoq
* сло́во @7 = so'z
G Fe'l tuslanishi: я читаю
> Eng ko'p fe'llar -ать bilan tugaydi: я чита-ю, ты чита-ешь, он / она чита-ет, мы чита-ем, вы чита-ете, они чита-ют.
> O'zbekchadagidek har shaxsning o'z qo'shimchasi bor. Bitta fe'lni bilsangiz, yuzlab fe'lni bilasiz.
x Я ___ книгу. | читаю | читает | читать
x Дети ___ во дворе. | играют | играет | играем
x Она ___ меня. | понимает | понимаю | понимают
x Вы ___ по-русски? | понимаете | понимаешь | понимать
q Где гуляет Зарина? | Во дворе | В магазине | В школе
q Что делает Вера Павловна? | Читает газету | Играет | Работает
s Bugun nima qilyapsiz? Uch gap ayting: Я читаю. Я слушаю. Я гуляю.
w Oilangizda kim nima qiladi? 4 gap. => Я читаю книгу. Мой сын играет. Мой муж работает. Мы гуляем каждый день.

# A1|Vera Pavlovnaning choyi|🫖|Uy ishlari va odatlarim haqida gapiraman
N: Ве́чером Ве́ра Па́вловна звони́т в дверь. = Kechqurun Vera Pavlovna eshik qo'ng'irog'ini chaladi.
V: Я варю́ варе́нье. Вы лю́бите варе́нье? = Men murabbo pishiryapman. Murabbo yaxshi ko'rasizmi?
N: Да, мы о́чень лю́бим! = Ha, juda yaxshi ko'ramiz!
N: Мы сиди́м на ку́хне и пьём чай. = Biz oshxonada o'tirib choy ichyapmiz.
N: Я говорю́ пло́хо, но она́ не смеётся. = Men yomon gapiraman, lekin u kulmaydi.
V: Когда́ вы говори́те, я слы́шу сме́лую же́нщину. = Siz gapirganingizda, men jasur ayolni eshitaman.
N: Ами́на смо́трит на ста́рые часы́. Они́ не иду́т. = Amina eski soatga qaraydi. U yurmaydi.
A: Почему́ часы́ стоя́т? = Nega soat to'xtab qolgan?
V: Они́ ждут, — говори́т она́. — Как и я. = «Kutyapti, — deydi u. — Men kabi».
* ве́чером @1 = kechqurun
* звони́ть @1 = qo'ng'iroq qilmoq
* дверь @1 = eshik
* варе́нье @2 = murabbo
* люби́ть @2 = yaxshi ko'rmoq
* сиде́ть @4 = o'tirmoq
* пить @4 = ichmoq
* говори́ть @5 = gapirmoq
* смотре́ть @7 = qaramoq
* часы́ @7 = soat
* почему́ @8 = nega
* ждать @9 = kutmoq
* сме́лый @6 = jasur
G Ikkinchi tuslanish: я говорю, ты говоришь
> -ить (va ba'zi -еть) fe'llari: я говор-ю, ты говор-ишь, он говор-ит, мы говор-им, вы говор-ите, они говор-ят.
> Birinchi tuslanishda -е-, ikkinchisida -и-. Любить: я люблю, ты любишь (faqat «я» shaklida л qo'shiladi).
x Мы ___ по-русски. | говорим | говорем | говорят
x Она ___ чай. | любит | люблю | любят
x Я ___ на кухне. | сижу | сидит | сидю
x Они ___ на часы. | смотрят | смотрит | смотрют
q Что варит Вера Павловна? | Варенье | Суп | Плов
q Что не так с часами? | Они не идут | Они новые | Они большие
s Dugonangizga ruscha ikki savol bering: Вы любите чай? Вы говорите по-русски?
w Kechqurun oilangiz nima qiladi? 5 gap. => Вечером мы сидим на кухне. Мы пьём чай. Мой муж смотрит телефон. Сын играет. Я читаю и говорю слова по-русски.

# A1|Qo'shnilar|👨‍👩‍👧‍👦|Odamlar va narsalarni ko'plikda aytaman
N: В на́шем до́ме пять этаже́й и два́дцать кварти́р. = Bizning uyda besh qavat va yigirma kvartira bor.
N: Здесь живу́т ра́зные лю́ди. = Bu yerda har xil odamlar yashaydi.
N: На пе́рвом этаже́ живу́т студе́нты. Э́то весёлые ребя́та. = Birinchi qavatda talabalar yashaydi. Ular quvnoq yigitlar.
N: Бра́тья Руста́м и Ди́ма чи́нят ста́рые маши́ны. = Rustam va Dima aka-ukalar eski mashinalarni tuzatadi.
N: Сёстры Ли продаю́т цветы́. = Opa-singil Lilar gul sotadi.
D: Сосе́ди, у меня́ для вас но́вости! = Qo'shnilar, sizlarga yangiliklarim bor!
N: Э́то Бори́с Ильи́ч. Он зна́ет все но́вости, да́же за́втрашние. = Bu Boris Ilich. U hamma yangiliklarni biladi, hatto ertangilarini ham.
D: Говоря́т, на́ши дере́вья меша́ют маши́нам. = Aytishlaricha, daraxtlarimiz mashinalarga xalaqit berayotgan emish.
N: Все молча́т и смо́трят на чина́ру. = Hamma jim bo'lib, chinorga qaraydi.
* эта́ж @1 = qavat
* кварти́ра @1 = kvartira, xonadon
* лю́ди @2 = odamlar
* ра́зный @2 = har xil
* весёлый @3 = quvnoq
* чини́ть @4 = tuzatmoq
* маши́на @4 = mashina
* продава́ть @5 = sotmoq
* цветы́ @5 = gullar
* но́вости @6 = yangiliklar
* де́рево @8 = daraxt
* меша́ть @8 = xalaqit bermoq
* молча́ть @9 = jim turmoq
G Ko'plik: -ы, -и, -а
> Erkak va ayol jinsi: -ы yoki -и: машина – машины, студент – студенты, книга – книги (к, г, х, ш, ж, ч, щ dan keyin doim и).
> O'rta jins: -а: окно – окна. Istisnolarni yodlang: брат – братья, друг – друзья, человек – люди, ребёнок – дети, дерево – деревья.
x книга — ___ | книги | книгы | книга
x человек — ___ | люди | человеки | человеков
x окно — ___ | окна | окны | окни
x Мои ___ живут в Самарканде. | братья | браты | брат
q Кто продаёт цветы? | Сёстры Ли | Студенты | Рустам и Дима
q Что говорит Борис Ильич? | Деревья мешают машинам | Дом старый | Цветы дорогие
s Qo'shnilaringiz haqida ayting: На первом этаже живёт ... Kamida 3 gap.
w Ko'changizni ko'plik so'zlari bilan tasvirlang: 5 gap. => На нашей улице дома и магазины. Дети играют во дворе. Соседи пьют чай. Там старые деревья и новые машины. Люди здесь добрые.

# A1|Barsik qayerda?|🔦|Kim qayerdaligini so'rayman va aytaman
A: Ма́ма, Ба́рсика нет до́ма! = Oyi, Barsik uyda yo'q!
N: Мы и́щем кота́. Он в подва́ле? = Mushukni qidiryapmiz. U yerto'ladamikan?
N: В подва́ле темно́. Там ста́рая ме́бель. = Yerto'la qorong'i. U yerda eski mebel bor.
N: Он на кры́ше? На де́реве? = Tomdamikan? Daraxtdamikan?
A: Он в маши́не Руста́ма! = U Rustamning mashinasida ekan!
N: Нет, в маши́не то́лько инструме́нты. = Yo'q, mashinada faqat asboblar bor.
N: Студе́нты и́щут в па́рке, сёстры Ли — в магази́не. = Talabalar bog'dan, opa-singil Lilar do'kondan qidiryapti.
V: Он лю́бит сиде́ть на ста́ром сундуке́, — говори́т Ве́ра Па́вловна. = «U eski sandiq ustida o'tirishni yaxshi ko'radi», deydi Vera Pavlovna.
N: Ба́рсик спит в чемода́не, на пи́сьмах. = Barsik jomadonda, xatlar ustida uxlab yotibdi.
N: Каки́е э́то пи́сьма? = Bu qanday xatlar ekan?
* иска́ть @2 = qidirmoq
* подва́л @2 = yerto'la
* темно́ @3 = qorong'i
* кры́ша @4 = tom
* инструме́нт @6 = asbob
* парк @7 = bog', park
* магази́н @7 = do'kon
* сунду́к @8 = sandiq
* спать @9 = uxlamoq
* чемода́н @9 = jomadon
* письмо́ @9 = xat
* то́лько @6 = faqat
G O'rin-payt kelishigi: в доме, на столе
> «-da»: в (ichida) yoki на (ustida) + ot oxirida -е: в доме, на крыше, в машине. -ия bilan tugasa -ии: в Росси-и.
> Ba'zilari esda qoladi: во дворе, в саду, на улице, на работе, на кухне.
x Кот спит в ___. | чемодане | чемодан | чемодана
x Дети играют на ___. | улице | улица | улицу
x Мы живём ___ Ташкенте. | в | на | из
x Папа на ___. | работе | работа | работу
q Где спит Барсик? | В чемодане | На крыше | В подвале
q На чём он спит? | На письмах | На книгах | На сумке
s Yashirinib o'ynang: bolangiz o'yinchoqni yashirsin, siz so'rang: Он в шкафу? Он на столе?
w Uyingizdagi narsalar qayerda? 6 gap. => Книга на столе. Чай на кухне. Сумка в комнате. Машина во дворе. Кот спит на крыше. Мой муж на работе.

# A1|Bozorga|🛒|Nima olishimni va qayerga borishimni aytaman
N: В суббо́ту мы идём на ры́нок. = Shanba kuni bozorga boramiz.
N: Я пишу́ спи́сок: морко́вь, рис, лук, мя́со. = Ro'yxat yozaman: sabzi, guruch, piyoz, go'sht.
V: Зари́на, купи́те мне, пожа́луйста, айву́. = Zarina, iltimos, menga behi olib keling.
N: На ры́нке я говорю́ по-ру́сски: Ско́лько сто́ит айва́? = Bozorda ruscha gapiraman: Behi qancha turadi?
D: Для вас — де́сять ты́сяч. = Sizga o'n ming.
N: Э́то до́рого! Я беру́ два килогра́мма за пятна́дцать. = Qimmat-ku! Ikki kilosini o'n beshga olaman.
D: Хорошо́, хорошо́! Бери́те! = Mayli, mayli! Oling!
A: Ма́ма, ты говори́шь по-ру́сски! = Oyi, siz ruscha gapiryapsiz-ku!
N: Я иду́ домо́й и несу́ су́мку, как коро́ну. = Uyga sumkani tojdek ko'tarib ketyapman.
V: Мой брат о́чень люби́л айву́, — ти́хо говори́т сосе́дка. = «Akam behini juda yaxshi ko'rardi», deydi qo'shnim sekingina.
* ры́нок @1 = bozor
* спи́сок @2 = ro'yxat
* морко́вь @2 = sabzi
* мя́со @2 = go'sht
* купи́ть @3 = sotib olmoq
* пожа́луйста @3 = iltimos
* айва́ @3 = behi
* ско́лько сто́ит @4 = qancha turadi
* до́рого @6 = qimmat
* брать @6 = olmoq
* нести́ @9 = ko'tarib bormoq
* ти́хо @10 = sekin, past ovozda
G Tushum kelishigi: читаю книгу, иду в школу
> «-ni»: ayol jinsida -а o'rniga -у: книга – читаю книгу, айва – люблю айву. Jonsiz erkak va o'rta jins o'zgarmaydi: покупаю рис.
> Jonli erkak: -а: вижу брата, ищу кота. «Qayerga?» ham shu kelishik: в школу, на рынок, домой.
x Я читаю ___. | книгу | книга | книге
x Мы идём на ___. | работу | работе | работа
x Я ищу ___. | кота | кот | коту
x Она покупает ___. | рис | риса | рису
q Что просит купить Вера Павловна? | Айву | Рис | Мясо
q Кто любил айву? | Её брат | Её кот | Амина
s Bozorda (yoki uyda mashq qilib) ayting: Сколько стоит ...? Это дорого. Я беру ...
w Bozor ro'yxati va rejangiz: 5 gap. => В воскресенье я иду на рынок. Я покупаю морковь и лук. Я беру мясо и рис. Сын хочет дыню. Вечером мы готовим плов.

# A1|1941-yil|🚂|O'tgan voqealarni oddiy gaplar bilan aytaman
N: Ве́ра Па́вловна откры́ла чемода́н. = Vera Pavlovna jomadonni ochdi.
V: Я родила́сь в Ха́рькове. = Men Xarkovda tug'ilganman.
V: Когда́ начала́сь война́, мне бы́ло четы́ре го́да. = Urush boshlanganda to'rt yoshda edim.
V: Мы до́лго е́хали на по́езде. Бы́ло хо́лодно. = Poyezdda uzoq yurdik. Sovuq edi.
V: На ста́нции я потеря́ла ма́му. = Stansiyada onamni yo'qotib qo'ydim.
N: Я не дыша́ла. = Men nafas olmay qoldim.
V: В Ташке́нте на вокза́ле стоя́ла же́нщина. Она́ говори́ла на друго́м языке́. = Toshkentda, vokzalda bir ayol turardi. U boshqa tilda gapirardi.
V: Она́ дала́ мне лепёшку и свой плато́к. = U menga non va o'z ro'molini berdi.
V: Я не понима́ла сло́ва, но я понима́ла ру́ки. = So'zlarni tushunmasdim, lekin qo'llarini tushunardim.
V: Так у меня́ появи́лась втора́я ма́ма, Саода́т. И брат Кари́м. = Shunday qilib ikkinchi onam, Saodat paydo bo'ldi. Va akam Karim.
* откры́ть @1 = ochmoq
* роди́ться @2 = tug'ilmoq
* нача́ться @3 = boshlanmoq
* война́ @3 = urush
* по́езд @4 = poyezd
* хо́лодно @4 = sovuq
* ста́нция @5 = stansiya
* потеря́ть @5 = yo'qotmoq
* вокза́л @7 = vokzal
* же́нщина @7 = ayol
* язы́к @7 = til
* лепёшка @8 = non (o'zbek noni)
* плато́к @8 = ro'mol
* рука́ @9 = qo'l
G O'tgan zamon: -л, -ла, -ло, -ли
> Shaxsga emas, jinsga qaraydi: он жил, она жила, оно было, они жили. Ayol kishi doim «я жила, я была» deydi.
> -ться fe'llari: он родился, она родилась.
x Вера (Я) ___ в Харькове. | родилась | родился | родились
x Мы долго ___. | ехали | ехал | ехала
x Мама ___ дома. | была | был | было
x Было ___. | холодно | холодный | холодная
q Где Вера потеряла маму? | На станции | В Ташкенте | Дома
q Что дала ей женщина? | Лепёшку и платок | Письмо | Часы
s Bolaligingiz haqida ayting: Я родилась в ... Я жила ... Я любила ...
w Onangiz yoki buvingiz haqida 6 gap, o'tgan zamonda. => Моя бабушка родилась в Бухаре. Она жила в большом доме. Она работала в школе. Бабушка любила цветы. Она пекла хлеб. Мы очень её любили.

# A1|Yordam beramiz|🙋‍♀️|Istak, imkoniyat va iltimosimni aytaman
N: Я хочу́ помо́чь Ве́ре Па́вловне. = Vera Pavlovnaga yordam bermoqchiman.
N: Скажи́те, пожа́луйста, где Кари́м сейча́с? = Ayting-chi, Karim hozir qayerda?
V: Я не могу́ его́ найти́. Я ищу́ уже́ со́рок лет. = Uni topa olmayapman. Qirq yildan beri qidiraman.
A: Не пла́чьте! Возьми́те Ба́рсика! = Yig'lamang! Barsikni oling!
N: Покажи́те нам пи́сьма, пожа́луйста. = Iltimos, bizga xatlarni ko'rsating.
V: Чита́йте вслух. Я пло́хо ви́жу. = Ovoz chiqarib o'qing. Ko'zim yaxshi ko'rmaydi.
N: Я чита́ю ме́дленно, бу́ква за бу́квой. = Harfma-harf, sekin o'qiyman.
D: Сестрёнка, жди меня́ под чина́рой. Твой Кари́м. = Singiljon, meni chinor tagida kut. Akang Karim.
N: Под чина́рой? Под на́шей чина́рой? = Chinor tagida? Bizning chinor tagidami?
V: Да. Поэ́тому я живу́ здесь. = Ha. Shuning uchun men shu yerda yashayman.
* хоте́ть @1 = xohlamoq
* помо́чь @1 = yordam bermoq
* сказа́ть @2 = aytmoq
* сейча́с @2 = hozir
* мочь @3 = qila olmoq
* найти́ @3 = topmoq
* пла́кать @4 = yig'lamoq
* взять @4 = olmoq
* показа́ть @5 = ko'rsatmoq
* вслух @6 = ovoz chiqarib
* бу́ква @7 = harf
* поэ́тому @10 = shuning uchun
G Хочу, могу va buyruq
> хотеть: я хочу, ты хочешь, он хочет, мы хотим, вы хотите, они хотят. мочь: я могу, ты можешь, они могут. Keyin fe'lning asl shakli: хочу помочь.
> Iltimos: -йте / -ите: читайте, скажите, покажите. Do'stga -те siz: читай, скажи. Rad: Не плачьте!
x Я ___ помочь. | хочу | хочет | хотеть
x Она не ___ его найти. | может | могу | могут
x ___, пожалуйста, где аптека? | Скажите | Сказать | Скажет
x Не ___! | плачьте | плачете | плакать
q Почему Вера Павловна живёт в этом доме? | Карим сказал ждать под чинарой | Дом новый | Здесь живёт её дочь
q Сколько лет она ищет брата? | Сорок | Четыре | Десять
s Bugun ruscha uchta iltimos qiling: Дай, пожалуйста... Покажи... Скажите...
w Do'stingizga yordam so'rab 5 gapli xabar yozing. => Привет, Лола! Я хочу купить стол. Ты можешь помочь? Скажи, где хороший магазин? Позвони мне вечером, пожалуйста.

# A2|Ko'p savol, kam javob|📚|Yo'qlik, miqdor va egalikni aytaman
N: У нас бы́ло мно́го вопро́сов и ма́ло отве́тов. = Savolimiz ko'p, javobimiz kam edi.
N: В письме́ не бы́ло а́дреса, не бы́ло да́ты, не бы́ло фами́лии. = Xatda manzil ham, sana ham, familiya ham yo'q edi.
N: Но на конве́рте была́ печа́ть заво́да. = Lekin konvertda zavod muhri bor edi.
T: Э́то заво́д сельхозмаши́н, — сказа́л мой муж Тахи́р. — Там рабо́тал мой де́душка. = «Bu qishloq xo'jaligi mashinalari zavodi, — dedi erim Tohir. — U yerda bobom ishlagan».
N: Заво́да уже́ нет, но есть архи́в. = Zavod endi yo'q, lekin arxivi bor.
N: Тахи́р позвони́л туда́. Они́ попроси́ли ко́пию па́спорта и письма́. = Tohir u yerga qo'ng'iroq qildi. Ular pasport va xat nusxasini so'rashdi.
N: Для Ве́ры Па́вловны э́то была́ пе́рвая но́вость по́сле мно́гих лет тишины́. = Vera Pavlovna uchun bu ko'p yillik jimlikdan keyin birinchi yangilik edi.
V: У меня́ нет сил ждать, — сказа́ла она́ и поста́вила ча́йник. = «Kutishga kuchim yo'q», dedi u va choynakni qo'ydi.
N: Мы вы́пили шесть ча́шек ча́я и съе́ли ба́нку варе́нья. = Olti piyola choy ichib, bir banka murabbo yedik.
A: Ма́ма, а без Кари́ма часы́ не пойду́т? = Oyi, Karimsiz soat yurmaydimi?
N: Из уст ребёнка — са́мый тру́дный вопро́с. = Bola og'zidan eng qiyin savol.
* вопро́с @1 = savol
* отве́т @1 = javob
* мно́го @1 = ko'p
* ма́ло @1 = kam
* а́дрес @2 = manzil
* конве́рт @3 = konvert
* печа́ть @3 = muhr
* заво́д @3 = zavod
* де́душка @4 = buva, bobo
* ко́пия @6 = nusxa
* тишина́ @7 = jimlik
* си́ла @8 = kuch
* ча́шка @9 = piyola, chashka
* по́сле @7 = keyin
* без @10 = -siz
* тру́дный @11 = qiyin
G Qaratqich kelishigi: нет адреса, много вопросов
> «-ning» va yo'qlik: erkak va o'rta -а/-я: адрес – адреса; ayol -ы/-и: печать – печати, фамилия – фамилии.
> Нет, много, мало, сколько, для, без, у, из, после dan keyin keladi: нет времени, без сахара. Sonlar: 2-4 чашки, 5+ чашек.
x У меня нет ___. | времени | время | временем
x Чай без ___. | сахара | сахар | сахару
x Пять ___ | чашек | чашки | чашка
x Это дом моей ___. | сестры | сестра | сестру
q Что помогло в поисках? | Печать завода | Фамилия Карима | Старый паспорт
q Чего не было в письме? | Адреса и даты | Имени Карима | Слов
s Muzlatkichga qarab ayting: У нас нет ... У нас много ... У нас мало ...
w Uyda nima yetishmaydi, nima ko'p? 6 gap. => У нас нет молока. В холодильнике мало овощей, но много фруктов. У сына нет красного карандаша. Для плова нужно два килограмма риса. После работы я иду в магазин. Без списка я всегда забываю лук.

# A2|Unga necha yosh?|🎂|Yosh, yoqtirish va ehtiyojni aytaman
N: Е́сли Ка́риму бы́ло во́семь лет в со́рок пе́рвом году́, ско́лько ему́ сейча́с? = Karim 41-yilda sakkiz yoshda bo'lgan bo'lsa, hozir necha yoshda?
T: Девяно́сто два, — посчита́л Тахи́р. = «To'qson ikki», hisobladi Tohir.
N: Нам ста́ло гру́стно. = Bizga g'amgin bo'lib qoldi.
V: Моему́ отцу́ бы́ло девяно́сто шесть! — сказа́л Бори́с Ильи́ч из окна́. = «Mening otam to'qson olti yoshda edi!» dedi derazadan Boris Ilich.
N: Бори́су Ильичу́ всегда́ всё слы́шно. = Boris Ilichga hamma narsa doim eshitilib turadi.
N: Мне нра́вится наш двор, потому́ что здесь тру́дно быть одному́. = Hovlimiz menga yoqadi, chunki bu yerda yolg'iz qolish qiyin.
N: Амине́ ну́жно бы́ло нарисова́ть семью́ для шко́лы. = Amina maktab uchun oilasini chizishi kerak edi.
N: Она́ нарисова́ла меня́, па́пу, Ве́ру Па́вловну и кота́. = U meni, dadasini, Vera Pavlovnani va mushukni chizdi.
A: Я подарю́ рису́нок ба́бушке Ве́ре. Ей понра́вится? = Rasmni Vera buvimga sovg'a qilaman. Unga yoqadimi?
V: Мне никто́ не дари́л ничего́ лу́чше, — отве́тила она́. = «Menga hech kim bundan yaxshiroq narsa sovg'a qilmagan», javob berdi u.
N: Ей на́до бы́ло посиде́ть мину́ту в тишине́. = Unga bir daqiqa jim o'tirish kerak bo'ldi.
* посчита́ть @2 = sanamoq, hisoblamoq
* гру́стно @3 = g'amgin
* оте́ц @4 = ota
* окно́ @4 = deraza
* слы́шно @5 = eshitiladi
* нра́виться @6 = yoqmoq
* потому́ что @6 = chunki
* ну́жно @7 = kerak
* нарисова́ть @7 = rasm chizmoq
* подари́ть @9 = sovg'a qilmoq
* рису́нок @9 = rasm
* никто́ @10 = hech kim
* мину́та @11 = daqiqa
* на́до @11 = kerak
G Jo'nalish kelishigi: мне, брату, сестре
> «-ga»: erkak -у/-ю: брату, отцу; ayol -е: сестре, маме. Olmoshlar: мне, тебе, ему, ей, нам, вам, им.
> Yosh: Мне тридцать лет. Yoqtirish: Мне нравится чай. Ehtiyoj: Мне надо, мне нужно. Holat: Мне холодно.
x ___ нравится этот двор. | Мне | Я | Меня
x Сколько ___ лет? | тебе | ты | тебя
x Я звоню ___. | сестре | сестру | сестра
x ___ надо идти домой. | Ему | Он | Его
q Кого Амина нарисовала? | Семью, соседку и кота | Только маму | Карима
q Почему Зарине нравится двор? | Там трудно быть одному | Там тихо | Там много машин
s Oila a'zolaringiz haqida ayting: Маме ... лет. Ей нравится ... Ей нужно ...
w Kimga nima sovg'a qilasiz va nega? 6 gap. => Маме я подарю платок, потому что ей нравится синий цвет. Папе нужен новый чайник. Сыну пять лет, и ему нравятся машины. Мужу я куплю книгу. Соседке я испеку хлеб. А мне нужен один тихий вечер.

# A2|Arxivda|🗄️|Kim bilan, nima bilan, kim bo'lib ishlashni aytaman
N: В понеде́льник я пое́хала в архи́в с Ве́рой Па́вловной. = Dushanba kuni Vera Pavlovna bilan arxivga bordim.
N: Мы е́хали на авто́бусе, ря́дом с на́ми сиде́л студе́нт с гита́рой. = Avtobusda bordik, yonimizda gitarali talaba o'tirardi.
N: Архи́вом заве́дует Ли́дия Семёновна, стро́гая же́нщина с коро́ткими волоса́ми. = Arxivni qisqa sochli qattiqqo'l ayol Lidiya Semyonovna boshqaradi.
V: Мой брат рабо́тал сле́сарем, а пото́м стал инжене́ром. = Akam chilangar bo'lib ishlagan, keyin muhandis bo'lgan.
N: Ли́дия Семёновна писа́ла карандашо́м и пила́ ко́фе с молоко́м. = Lidiya Semyonovna qalam bilan yozar va sutli qahva ichardi.
N: Пе́ред ней лежа́ли па́пки, за ней стоя́ли шкафы́, под столо́м спала́ соба́ка. = Oldida papkalar yotar, orqasida javonlar turar, stol tagida it uxlardi.
D: Кари́мов Кари́м, — прочита́ла она́. — Их бы́ло четы́рнадцать. = «Karimov Karim, — deb o'qidi u. — Ular o'n to'rtta bo'lgan».
N: Ве́ра Па́вловна закры́ла лицо́ рука́ми. = Vera Pavlovna yuzini qo'llari bilan yopdi.
N: Ме́жду двумя́ страни́цами лежа́ла ма́ленькая фотогра́фия. = Ikki sahifa orasida kichkina surat yotardi.
N: Мужчи́на с больши́ми уша́ми смотре́л на нас с улы́бкой. = Quloqlari katta bir erkak bizga jilmayib qarab turardi.
V: Э́то он. Над его́ уша́ми смея́лась вся у́лица. = Bu o'sha. Uning quloqlaridan butun ko'cha kulardi.
* пое́хать @1 = bormoq (transportda)
* ря́дом с @2 = yonida
* стро́гий @3 = qattiqqo'l
* во́лосы @3 = soch
* сле́сарь @4 = chilangar
* стать @4 = bo'lmoq (aylanmoq)
* инжене́р @4 = muhandis
* каранда́ш @5 = qalam
* молоко́ @5 = sut
* па́пка @6 = papka
* шкаф @6 = shkaf, javon
* соба́ка @6 = it
* лицо́ @8 = yuz
* страни́ца @9 = sahifa
* у́хо @10 = quloq
* улы́бка @10 = tabassum
G Vosita kelishigi: с братом, карандашом
> «bilan»: erkak va o'rta -ом/-ем: карандашом, с братом; ayol -ой/-ей: с сестрой, водой. Ko'plik: -ами: руками.
> Asbob с siz: пишу карандашом. Hamroh с bilan: с мамой. Kasb: работать врачом, стать инженером. Joy: перед, за, под, над, между, рядом с.
x Я пишу ___. | ручкой | с ручкой | ручку
x Она гуляет с ___. | дочкой | дочка | дочку
x Мой брат работает ___. | врачом | врач | врача
x Кот спит под ___. | столом | стол | стола
q Кем стал Карим? | Инженером | Врачом | Учителем
q Как Вера узнала брата? | По ушам | По имени | По письму
s Kasblar haqida gapiring: Мой муж работает ... Я хочу стать ... С кем вы любите пить чай?
w Tanishingizning ishi haqida 7 gap. => Моя сестра работает учительницей. Она ездит на работу автобусом. В классе она сидит рядом с окном. Она пишет красной ручкой. На перемене она пьёт чай с коллегами. После уроков она разговаривает с родителями. Она хочет стать директором.

# A2|Ertaga nima bo'ladi|📋|Kelajak rejalarimni aytaman
N: На сле́дующий день на двери́ появи́лось объявле́ние. = Ertasi kuni eshikda e'lon paydo bo'ldi.
D: Уважа́емые жильцы́! В ию́не здесь бу́дет парко́вка. Де́рево уберу́т. = Hurmatli aholi! Iyun oyida bu yerda avtoturargoh bo'ladi. Daraxt olib tashlanadi.
N: За́втра у нас бу́дет собра́ние, сказа́л Руста́м. = «Ertaga yig'ilishimiz bo'ladi», dedi Rustam.
N: Я бу́ду говори́ть по-ру́сски пе́ред все́ми? Нет, никогда́! = Hamma oldida ruscha gapiramanmi? Yo'q, hech qachon!
T: Ты бу́дешь говори́ть, а я бу́ду держа́ть тебя́ за ру́ку. = Sen gapirasan, men qo'lingdan ushlab turaman.
N: Ве́чером я до́лго учи́ла свою́ речь. = Kechqurun nutqimni uzoq yodladim.
N: Я скажу́: мы не отдади́м чина́ру. = Shunday deyman: biz chinorni bermaymiz.
N: Мы напи́шем письмо́, соберём по́дписи и позвони́м журнали́стам. = Xat yozamiz, imzo yig'amiz va jurnalistlarga qo'ng'iroq qilamiz.
A: А я нарису́ю де́рево и пове́шу на ка́ждую дверь! = Men esa daraxt rasmini chizib, har bir eshikka osaman!
V: Е́сли де́рева не бу́дет, где Кари́м бу́дет меня́ иска́ть? = Daraxt bo'lmasa, Karim meni qayerdan qidiradi?
N: По́сле э́тих слов я уже́ не боя́лась. = Bu so'zlardan keyin men endi qo'rqmadim.
* объявле́ние @1 = e'lon
* жиле́ц @2 = turarjoy egasi, istiqomat qiluvchi
* за́втра @3 = ertaga
* собра́ние @3 = yig'ilish
* никогда́ @4 = hech qachon
* держа́ть @5 = ushlab turmoq
* речь @6 = nutq
* отда́ть @7 = bermoq, topshirmoq
* собра́ть @8 = yig'moq
* по́дпись @8 = imzo
* журнали́ст @8 = jurnalist
* пове́сить @9 = osmoq
* е́сли @10 = agar
* боя́ться @11 = qo'rqmoq
G Kelasi zamon: буду читать va прочитаю
> Davomli yoki takroriy ish: буду, будешь, будет, будем, будете, будут + -ть: Я буду учить слова каждый день.
> Bir marta bajariladigan, natijali ish: tugallangan fe'lning hozirgi shakli: Я напишу письмо. Я скажу. Мы соберём.
x Завтра я ___ тебе. (bir marta) | позвоню | буду позвонить | звонила
x Каждый день мы ___ гулять. | будем | будет | быть
x Она ___ письмо и отдаст его. | напишет | пишет | будет написать
x Летом дети ___ играть во дворе. | будут | будем | буду
q Что хотят сделать с деревом? | Убрать | Посадить | Продать
q Что сделает Амина? | Нарисует дерево | Напишет речь | Позвонит журналистам
s Ertangi kuningizni ayting: Утром я буду ... Потом я куплю ... Вечером я напишу ...
w Kelasi hafta rejasi: 7 gap, ikkala kelasi zamon bilan. => На следующей неделе я буду учить русский каждый вечер. В понедельник я напишу письмо сестре. Во вторник мы поедем к врачу. В среду я куплю новую тетрадь. В четверг сын будет играть у соседей, а я буду отдыхать. В пятницу мы приготовим плов. В выходные мы будем гулять в парке.

# A2|Yig'ilish|📣|Tugagan va davom etgan ishni farqlayman
N: На собра́ние пришли́ все, да́же те, кто никогда́ не прихо́дит. = Yig'ilishga hamma keldi, hatto hech qachon kelmaydiganlar ham.
N: Лю́ди спо́рили це́лый час, но ничего́ не реши́ли. = Odamlar bir soat bahslashdi, lekin hech narsani hal qilmadi.
N: Я до́лго поднима́ла ру́ку, и наконе́ц мне да́ли сло́во. = Uzoq qo'l ko'tarib turdim, nihoyat menga so'z berishdi.
N: Я вста́ла, откры́ла рот и забы́ла всё. = O'rnimdan turdim, og'zimni ochdim va hammasini unutdim.
N: Ами́на ти́хо сказа́ла: Ма́ма, чина́ра. = Amina sekin dedi: «Oyi, chinor».
N: И я начала́ говори́ть про́сто, как уме́ла. = Va men bilganimcha, sodda gapira boshladim.
N: Э́та же́нщина ждала́ бра́та со́рок лет. Она́ ждала́ его́ под э́тим де́ревом. = Bu ayol akasini qirq yil kutgan. U uni shu daraxt tagida kutgan.
N: Когда́ я зако́нчила, никто́ не хло́пал. = Gapimni tugatganimda hech kim qarsak chalmadi.
N: Пото́м Руста́м встал и подписа́л лист. = Keyin Rustam turib, varaqqa imzo chekdi.
N: За ним подписа́ли студе́нты, сёстры Ли и Бори́с Ильи́ч. = Undan keyin talabalar, opa-singil Lilar va Boris Ilich imzo chekishdi.
D: Я подпи́сывал мно́го бума́г, — сказа́л он, — но пе́рвый раз я подписа́л с удово́льствием. = «Ko'p qog'ozga imzo chekkanman, — dedi u, — lekin birinchi marta mamnuniyat bilan imzo chekdim».
* прийти́ @1 = kelmoq
* да́же @1 = hatto
* спо́рить @2 = bahslashmoq
* реши́ть @2 = hal qilmoq
* поднима́ть @3 = ko'tarmoq
* наконе́ц @3 = nihoyat
* встать @4 = turmoq
* забы́ть @4 = unutmoq
* про́сто @6 = oddiy, sodda
* уме́ть @6 = uddalamoq, bilmoq
* зако́нчить @8 = tugatmoq
* подписа́ть @9 = imzolamoq
* лист @9 = varaq
* бума́га @11 = qog'oz
* удово́льствие @11 = mamnuniyat, zavq
* це́лый @2 = butun
G Fe'l turi (вид): делать va сделать
> Har ishning ikki fe'li bor. Tugallanmagan: jarayon, takror: решать, писать, подписывать. Tugallangan: natija, bir marta: решить, написать, подписать.
> Долго, часто, каждый день, целый час – tugallanmagan. Наконец, уже, вдруг – ko'pincha tugallangan.
x Я долго ___ это письмо. | писала | написала | напишу
x Наконец она ___ письмо! | написала | писала | пишет
x Каждый вечер он ___ книгу. | читал | прочитал | прочитает
x Вдруг телефон ___. | зазвонил | звонил | звонит часто
q Почему Зарина смогла говорить? | Амина ей помогла | Она читала по бумаге | Все хлопали
q Кто подписал первым? | Рустам | Борис Ильич | Тахир
s Bugun nimalar qildingiz, nimalarni tugatdingiz? Я читала ... Я прочитала ...
w Bir muhim kun haqida 8 gap: jarayon va natija fe'llari bilan. => Вчера я весь день готовила. Сначала я долго чистила овощи. Потом я поставила суп и начала печь хлеб. Сын помогал мне и разбил две чашки. Я не кричала, я просто засмеялась. К шести часам я приготовила всё. Гости пришли, поели и сказали спасибо. Вечером я легла и сразу уснула.

# A2|Yo'l|🚆|Borish-kelish fe'llarini to'g'ri tanlayman
N: Че́рез неде́лю позвони́ла Ли́дия Семёновна. = Bir haftadan keyin Lidiya Semyonovna qo'ng'iroq qildi.
D: Ваш Кари́м ка́ждый год е́здил в Самарка́нд. Пото́м он уе́хал туда́ жить. = Karimingiz har yili Samarqandga borib turgan. Keyin u yerga yashagani ketgan.
N: В суббо́ту мы е́хали на по́езде: я, Ами́на и Ве́ра Па́вловна. = Shanba kuni poyezdda ketayotgan edik: men, Amina va Vera Pavlovna.
N: За окно́м шёл дождь, по по́лю шли лю́ди с зонта́ми. = Deraza ortida yomg'ir yog'ardi, daladan soyabonli odamlar yurib borardi.
V: В де́тстве я ча́сто ходи́ла с Кари́мом на вокза́л смотре́ть на поезда́. = Bolaligimda Karim bilan ko'p vokzalga poyezd tomosha qilgani borardim.
V: Он говори́л: одна́жды мы пое́дем к мо́рю. = U aytardi: bir kun dengizga boramiz.
A: Вы пое́хали? = Bordingizmi?
V: Нет. Он ушёл в а́рмию, а пото́м мы перее́хали. = Yo'q. U armiyaga ketdi, keyin biz ko'chib o'tdik.
N: Колёса стуча́ли, Ами́на спала́, а Ве́ра Па́вловна смотре́ла в окно́, как де́вочка. = G'ildiraklar taqillar, Amina uxlar, Vera Pavlovna esa derazaga qiz boladek qarab o'tirardi.
N: В Самарка́нде мы шли по ста́рой у́лице и иска́ли дом но́мер де́вять. = Samarqandda eski ko'chadan yurib, to'qqizinchi uyni qidirdik.
N: Дверь была́ си́няя. На двери́ висе́л замо́к. = Eshik ko'k edi. Eshikda qulf osig'liq turardi.
* че́рез неде́лю @1 = bir haftadan keyin
* е́здить @2 = borib turmoq (transportda)
* уе́хать @2 = ketmoq (transportda)
* дождь @4 = yomg'ir
* по́ле @4 = dala
* зонт @4 = soyabon
* де́тство @5 = bolalik
* одна́жды @6 = bir kuni
* мо́ре @6 = dengiz
* уйти́ @8 = ketmoq (piyoda)
* перее́хать @8 = ko'chib o'tmoq
* колесо́ @9 = g'ildirak
* стуча́ть @9 = taqillamoq, taqillatmoq
* у́лица @10 = ko'cha
* висе́ть @11 = osilib turmoq
* замо́к @11 = qulf
G Harakat fe'llari: идти – ходить, ехать – ездить
> Piyoda: идти (hozir, bir tomonga), ходить (takror yoki borib kelish). Transportda: ехать va ездить xuddi shunday.
> Сейчас я иду в магазин. Каждый день я хожу в магазин. По- boshlanishni bildiradi: пойти, поехать.
x Каждый день сын ___ в школу. | ходит | идёт | пойдёт
x Смотри, вон ___ Рустам! | идёт | ходит | ездит
x Летом мы часто ___ на море. | ездили | ехали | поехали
x Завтра мы ___ в Самарканд на поезде. | поедем | пойдём | ездим
q Куда уехал Карим? | В Самарканд | К морю | В Харьков
q Что они увидели на двери? | Замок | Письмо | Номер телефона
s Har kuni qayerga borasiz va hozir qayerga ketyapsiz? Я хожу ... Я езжу ... Сейчас я иду ...
w Bir safar haqida 8 gap yozing. => Прошлым летом мы ездили в Самарканд. Мы ехали на поезде два часа. Сын всю дорогу смотрел в окно. В городе мы много ходили пешком. Когда мы шли по площади, начался дождь. Мы пошли в чайхану и пили чай. Вечером мы поехали домой. Теперь мы ездим туда каждый год.

# A2|Ko'k eshik ortida|🔵|Solishtiraman va eng yaxshisini tanlayman
N: Сосе́д оказа́лся разгово́рчивее, чем Бори́с Ильи́ч. = Qo'shnisi Boris Ilichdan ham gapdonroq chiqib qoldi.
K: Кари́м-ака́? Са́мый до́брый челове́к на у́лице! = Karim akami? Ko'chamizdagi eng mehribon odam!
K: Он ста́рше меня́, но хо́дит быстре́е. = U mendan katta, lekin tezroq yuradi.
N: Он жив? — спроси́ли мы почти́ хо́ром. = «U tirikmi?» deb deyarli baravariga so'radik.
K: Живе́е всех нас! Ле́том он живёт у вну́чки, там прохла́днее. = Hammamizdan tetikroq! Yozda nevarasinikida yashaydi, u yer salqinroq.
N: Ве́ра Па́вловна села́ на зе́млю, пря́мо у си́ней двери́. = Vera Pavlovna ko'k eshik oldida yerga o'tirib qoldi.
N: Э́то была́ са́мая дли́нная мину́та в мое́й жи́зни. = Bu hayotimdagi eng uzun daqiqa bo'ldi.
V: Со́рок лет я иска́ла да́льше и да́льше, а он был бли́же, чем я ду́мала. = Qirq yil uzoqroqdan, yana uzoqroqdan qidirdim, u esa men o'ylagandan yaqinroq ekan.
K: Вну́чка живёт в Ташке́нте, в Чиланзаре́. Вот её телефо́н. = Nevarasi Toshkentda, Chilonzorda yashaydi. Mana telefoni.
N: Мы прое́хали три́ста киломе́тров, что́бы узна́ть, что он живёт в пяти́ остано́вках от нас. = U bizdan besh bekat narida yashashini bilish uchun uch yuz kilometr yuribmiz.
A: Зна́чит, часы́ ско́ро пойду́т! — сказа́ла Ами́на. = «Demak, soat yaqinda yuradi!» dedi Amina.
* оказа́ться @1 = bo'lib chiqmoq
* разгово́рчивый @1 = gapdon
* до́брый @2 = mehribon
* ста́рше @3 = kattaroq (yoshi)
* бы́стро @3 = tez
* почти́ @4 = deyarli
* вну́чка @5 = nevara qiz
* прохла́дный @5 = salqin
* земля́ @6 = yer
* пря́мо @6 = to'g'ri, xuddi
* жизнь @7 = hayot
* да́льше @8 = uzoqroq
* бли́же @8 = yaqinroq
* узна́ть @10 = bilib olmoq
* остано́вка @10 = bekat
* ско́ро @11 = tez orada
G Solishtirish: быстрее, чем; самый добрый
> -ее: быстрый – быстрее, холодный – холоднее. Istisno: хороший – лучше, плохой – хуже, большой – больше, близкий – ближе, далёкий – дальше.
> «-dan»: чем yoki qaratqich kelishigi: старше, чем я = старше меня. Eng: самый, самая, самое.
x Поезд ___, чем автобус. | быстрее | быстрый | самый быстро
x Этот чай ___, чем тот. (yaxshiroq) | лучше | хорошее | хороший
x Она старше ___. | меня | я | мне
x Это ___ красивая улица. | самая | самый | более чем
q Где сейчас Карим? | У внучки в Ташкенте | В Самарканде | У моря
q Что сказал сосед о Кариме? | Он самый добрый на улице | Он не любит гостей | Он младше
s Ikki shaharni solishtiring: Ташкент больше, чем ... В Самарканде ... Самый ...
w Yoz va qishni solishtiring: 7 gap. => Лето длиннее, чем зима. Летом фрукты дешевле и вкуснее. Зимой ночи темнее, зато чай горячее. Дети любят лето больше, чем зиму. Мне лучше весной. Самый красивый месяц — апрель. Самое тихое утро — первое утро со снегом.


# B1|Qo'ng'iroq|☎️|Kelish-ketish va kirish-chiqishni aniq aytaman
N: Телефо́н лежа́л на столе́, и никто́ не реша́лся подойти́ к нему́. = Telefon stolda yotar, hech kim unga yaqinlashishga jur'at etmasdi.
N: Ве́ра Па́вловна вы́шла на балко́н, верну́лась, сно́ва вы́шла. = Vera Pavlovna balkonga chiqdi, qaytib kirdi, yana chiqdi.
V: Я переходи́ла че́рез войну́, че́рез го́лод, а че́рез э́ту ко́мнату перейти́ не могу́. = Urushdan, ochlikdan o'tganman, lekin mana shu xonadan o'ta olmayapman.
N: Наконе́ц она́ подошла́, набрала́ но́мер и отошла́ к окну́. = Nihoyat u kelib, raqamni terdi va deraza tomon chekindi.
N: Тру́бку взяла́ молода́я же́нщина. = Go'shakni yosh ayol ko'tardi.
R: Де́душка то́лько что ушёл в мече́ть. Он придёт че́рез час. = Bobom hozirgina masjidga ketdi. Bir soatdan keyin keladi.
N: Мы дое́хали до Чиланза́ра за два́дцать мину́т, хотя́ обы́чно э́то занима́ет со́рок. = Chilonzorga yigirma daqiqada yetib keldik, holbuki odatda qirq daqiqa ketadi.
N: Такси́ прое́хало ми́мо ну́жного до́ма, и мы вбежа́ли во двор с друго́й стороны́. = Taksi kerakli uy yonidan o'tib ketdi va biz hovliga boshqa tomondan yugurib kirdik.
N: Навстре́чу нам шёл высо́кий стари́к с па́лкой. = Bizga qarshi hassali novcha qariya kelayotgan edi.
N: У́ши у него́ бы́ли действи́тельно больши́е. = Quloqlari haqiqatan ham katta edi.
N: Он обошёл лу́жу, по́днял глаза́ и останови́лся. = U ko'lmakni aylanib o'tdi, ko'zini ko'tardi va to'xtadi.
K: Опозда́ла ты, сестрёнка, — сказа́л он. — Плов осты́л. = «Kechikding, singiljon, — dedi u. — Palov sovib qoldi».
* подойти́ @1 = yaqinlashmoq
* реша́ться @1 = jur'at etmoq
* вы́йти @2 = chiqmoq
* верну́ться @2 = qaytmoq
* го́лод @3 = ochlik
* набра́ть но́мер @4 = raqam termoq
* отойти́ @4 = nari ketmoq
* мече́ть @6 = masjid
* дое́хать @7 = yetib bormoq
* ми́мо @8 = yonidan
* навстре́чу @9 = qarshi, peshvoz
* па́лка @9 = hassa, tayoq
* действи́тельно @10 = haqiqatan ham
* обойти́ @11 = aylanib o'tmoq
* лу́жа @11 = ko'lmak
* опозда́ть @12 = kechikmoq
* осты́ть @12 = sovimoq
G Old qo'shimchali harakat fe'llari
> в- (ichkariga), вы- (tashqariga), при- (yetib kelish), у- (ketish), под- (yaqinlashish), от- (uzoqlashish), до- (yetib borish), пере- (kesib o'tish), про- (yonidan o'tish), об- (aylanib o'tish).
> Juftlik: прийти / приходить, уехать / уезжать, выйти / выходить.
x Она ___ из дома в восемь. | вышла | вошла | пришла
x Поезд ___ в шесть, мы его встретили. | пришёл | ушёл | вышел
x Он ___ к окну и посмотрел во двор. | подошёл | отошёл | вышел
x Мы ___ до центра за десять минут. | доехали | уехали | выехали
q Почему Карима не было дома? | Он ушёл в мечеть | Он уехал в Самарканд | Он спал
q Что сказал Карим первым делом? | Что плов остыл | Что он устал | Что не узнал её
s Uydan ishga (bog'chaga) yo'lingizni bosqichma-bosqich ayting: Я выхожу ... перехожу ... подхожу ...
w Shoshilgan kuningiz haqida 9 gap: 6 ta harakat fe'li bilan. => Утром я проспала и выбежала из дома без завтрака. Я перешла улицу и подошла к остановке. Автобус как раз отъехал. Я решила пойти пешком и прошла мимо рынка. Там я встретила соседку, и мы дошли до школы вместе. Когда я вошла в класс, урок уже начался. Учительница улыбнулась и показала на часы. После урока я вышла и купила себе кофе. Домой я пришла только в три.

# B1|Saksonta sovg'a|🎁|Odam va narsalarni «...gan» bilan tasvirlayman
N: В ко́мнате, куда́ нас привели́, стоя́л ста́рый деревя́нный шкаф. = Bizni olib kirishgan xonada eski yog'och shkaf turardi.
K: Откро́й, — сказа́л Кари́м сестре́. — Э́то всё твоё. = «Och, — dedi Karim singlisiga. — Bularning hammasi seniki».
N: В шкафу́ лежа́ли пода́рки, кото́рые он покупа́л ей ка́ждый год. = Shkafda u har yili singlisi uchun sotib olgan sovg'alar yotardi.
N: Там была́ ку́кла, у кото́рой не хвата́ло руки́, и ту́фли, кото́рые вы́шли из мо́ды полве́ка наза́д. = U yerda bir qo'li yo'q qo'g'irchoq va yarim asr oldin urfdan qolgan tufli bor edi.
N: Там бы́ли часы́, кото́рые шли, и айва́, кото́рую он купи́л вчера́. = U yerda yurib turgan soat va u kecha olgan behi bor edi.
V: Отку́да ты знал, что я приду́? = Kelishimni qayerdan bilding?
K: Не знал. Но челове́к, кото́рый ждёт, до́лжен быть гото́в. = Bilmasdim. Lekin kutgan odam tayyor turishi kerak.
N: Вну́чка, о кото́рой говори́л сосе́д, принесла́ горя́чий чай. = Qo'shni aytgan nevara issiq choy olib keldi.
N: Я смотре́ла на люде́й, с кото́рыми ещё весно́й не была́ знако́ма. = Bahorda hali tanimagan odamlarimga qarab o'tirardim.
N: Э́то был день, по́сле кото́рого я переста́ла счита́ть ру́сский язы́к чужи́м. = Bu shunday kun ediki, undan keyin rus tilini begona deb hisoblamay qo'ydim.
N: Ами́на спала́ на дива́не, обня́в ку́клу без руки́. = Amina qo'li yo'q qo'g'irchoqni quchoqlab, divanda uxlardi.
N: А дво́е старико́в всё спо́рили, кто из них пе́рвым уви́дел кота́, кото́рый жил у них до войны́. = Ikki qariya esa urushgacha o'zlarida yashagan mushukni kim birinchi ko'rgani haqida hamon bahslashardi.
* привести́ @1 = olib kirmoq, olib kelmoq
* деревя́нный @1 = yog'ochdan qilingan
* пода́рок @3 = sovg'a
* ку́кла @4 = qo'g'irchoq
* не хвата́ть @4 = yetishmaslik
* ту́фли @4 = tufli
* мо́да @4 = urf, moda
* полве́ка @4 = yarim asr
* гото́в @7 = tayyor
* кото́рый @3 = -gan (qaysiki)
* знако́м @9 = tanish
* переста́ть @10 = to'xtatmoq, qo'ymoq
* чужо́й @10 = begona
* дива́н @11 = divan
* обня́ть @11 = quchoqlamoq
* стари́к @12 = qariya
G Который: -gan
> Который jins va sonni o'zi bog'langan otdan, kelishikni esa o'z gapidagi vazifadan oladi: подарок, который он купил; кукла, которую он купил; люди, с которыми я говорила.
> Avval savol bering: «uni?» — которого / которую, «unda?» — в котором, «u bilan?» — с которым.
x Это книга, ___ я читаю. | которую | которая | которой
x Мужчина, ___ живёт рядом, врач. | который | которого | которому
x Подруга, с ___ я гуляю, учитель. | которой | которая | которую
x Дом, в ___ мы живём, старый. | котором | который | которого
q Что было в шкафу? | Подарки за много лет | Письма от мамы | Одежда внучки
q Что изменилось для Зарины? | Русский перестал быть чужим | Она нашла брата | Она купила часы
s Uyingizdagi beshta narsa haqida: Это ..., который (которая, которое) ...
w Hayotingizdagi muhim odam haqida 9 gap, который bilan. => Моя первая учительница, которую звали Марьям-опа, жила на нашей улице. У неё был сад, в котором росли гранаты. Она знала каждого ребёнка, который проходил мимо. Книги, которые она мне давала, я читала ночью. Однажды я потеряла книгу, которую она очень любила. Она не сердилась. Она сказала слова, которые я помню до сих пор: книга нашла нового друга. Теперь у меня есть полка, на которой стоят её книги. Их читает мой сын, которому скоро шесть.

# B1|Hujjatlar|📑|Taqiq, odat va natijani fe'l bilan ifodalayman
D: Не подпи́сывайте ничего́, пока́ не прочита́ете всё до конца́! = Hammasini oxirigacha o'qimaguningizcha hech narsaga imzo qo'ymang!
N: Э́то была́ подру́га Ли́дии Семёновны, адвока́т Ни́на Льво́вна. = Bu Lidiya Semyonovnaning dugonasi, advokat Nina Lvovna edi.
N: Она́ взяла́сь защища́ть на́шу чина́ру и не взяла́ ни сума́. = U chinorimizni himoya qilishga kirishdi va bir so'm ham olmadi.
D: Не забу́дьте паспорта́. И не опа́здывайте, коми́ссия э́того не лю́бит. = Pasportlarni unutmang. Kechikmang ham, komissiya buni yoqtirmaydi.
N: Мы собира́ли докуме́нты две неде́ли и собра́ли то́лстую па́пку. = Ikki hafta hujjat yig'ib, qalin papka to'pladik.
N: Я перепи́сывала заявле́ние пять раз, пока́ не переписа́ла без оши́бок. = Arizani xatosiz ko'chirgunimcha besh marta qayta yozdim.
N: Нам не́сколько раз отка́зывали, но оконча́тельно так и не отказа́ли. = Bizga bir necha bor rad javobi berishdi, lekin butunlay rad etishmadi.
N: Чино́вник листа́л бума́ги, вздыха́л и не смотре́л в глаза́. = Amaldor qog'ozlarni varaqlar, xo'rsinar va ko'zimizga qaramasdi.
D: Ско́лько лет э́тому де́реву? Вы мо́жете доказа́ть? = Bu daraxt necha yoshda? Isbotlay olasizmi?
K: Могу́, — сказа́л Кари́м. — Я его́ сажа́л. = «Men isbotlayman, — dedi Karim. — Uni o'zim ekkanman».
N: В кабине́те ста́ло так ти́хо, что слы́шно бы́ло, как ти́кают часы́. = Xonada shunday jimlik cho'kdiki, soatning chiqillashi eshitilib turardi.
K: В со́рок второ́м году́, вме́сте с ма́мой Саода́т. По одному́ де́реву на ка́ждого, кто не верну́лся. = Qirq ikkinchi yili, Saodat onam bilan. Qaytmagan har bir odam uchun bittadan daraxt.
* до конца́ @1 = oxirigacha
* адвока́т @2 = advokat
* защища́ть @3 = himoya qilmoq
* взя́ться @3 = kirishmoq
* докуме́нт @5 = hujjat
* то́лстый @5 = qalin
* заявле́ние @6 = ariza
* оши́бка @6 = xato
* отказа́ть @7 = rad etmoq
* оконча́тельно @7 = butunlay, uzil-kesil
* чино́вник @8 = amaldor
* листа́ть @8 = varaqlamoq
* вздыха́ть @8 = xo'rsinmoq
* доказа́ть @9 = isbotlamoq
* сажа́ть @10 = ekmoq
* кабине́т @11 = xona, kabinet
G Fe'l turi buyruq va inkorda
> Rad etish odatda tugallanmagan: Не открывайте! Не подписывайте! Ogohlantirish (tasodifdan saqlanish) tugallangan: Не забудьте! Не упадите!
> Пока не + tugallangan = «-maguncha»: Ждите, пока я не приду.
> Jarayon + natija: собирали две недели и собрали.
x Не ___ окно, холодно! | открывайте | откройте | открыть
x Осторожно, не ___ ! | упадите | падайте | падать
x Я ждала, пока он не ___. | пришёл | приходил | придёт бы
x Мы долго ___ и наконец решили задачу. | решали | решили | решим
q Почему Карим знает возраст дерева? | Он сам его сажал | Он читал документ | Ему сказала Нина Львовна
q Для кого сажали деревья? | Для тех, кто не вернулся | Для детей двора | Для завода
s Bolangizga 5 ta taqiq va 5 ta eslatma ayting: Не трогай! Не забудь!
w Hujjat yoki navbat bilan bog'liq voqea: 9 gap. => На прошлой неделе я оформляла паспорт сыну. Я собирала документы три дня и наконец собрала всё. Не забудьте фотографию, сказали мне по телефону. Конечно, я забыла. Пришлось вернуться домой. Когда я пришла снова, у окна стояла очередь. Мы ждали, пока не освободилось место. Сын рисовал на обратной стороне заявления. Мне пришлось переписывать его ещё раз.

# B1|Agar u bo'lmaganida|🌗|Xayoliy vaziyat va istakni aytaman
N: Ве́чером мы сиде́ли во дворе́ и говори́ли о том, чего́ не случи́лось. = Oqshom hovlida o'tirib, sodir bo'lmagan narsalar haqida gaplashdik.
V: Е́сли бы я оста́лась на той ста́нции, меня́ бы не бы́ло. = O'sha stansiyada qolganimda, men bo'lmasdim.
K: Е́сли бы ма́ма Саода́т испуга́лась ли́шнего рта, я был бы еди́нственным ребёнком и ужа́сно избало́ванным. = Saodat onam ortiqcha og'izdan qo'rqqanida, yolg'iz va juda erka bola bo'lardim.
N: А е́сли бы Ба́рсик не спал на пи́сьмах, мы бы ничего́ не узна́ли! = Barsik xatlar ustida uxlamaganida, hech narsani bilmasdik!
A: Зна́чит, Ба́рсику ну́жно дать меда́ль. = Demak, Barsikka medal berish kerak.
N: Мне хоте́лось бы, что́бы э́тот ве́чер не конча́лся. = Bu oqshom tugamasligini istardim.
K: Я бы вы́пил ещё ча́ю, — сказа́л Кари́м, — и послу́шал бы, как вы вы́учили ру́сский. = «Yana choy ichardim, — dedi Karim, — va ruschani qanday o'rganganingizni eshitardim».
N: Е́сли бы мне год наза́д сказа́ли, что я бу́ду шути́ть на э́том языке́, я бы не пове́рила. = Bir yil oldin bu tilda hazillashasan deyishsa, ishonmasdim.
V: Вы бы и сейча́с не пове́рили, е́сли бы слы́шали себя́ со стороны́. = O'zingizni chetdan eshitsangiz, hozir ham ishonmasdingiz.
N: Она́ сказа́ла э́то так ла́сково, что я не сра́зу поняла́: э́то была́ похвала́. = U buni shunday mehr bilan aytdiki, maqtov ekanini darrov tushunmadim.
N: На балко́не тре́тьего этажа́ кто́-то игра́л на гита́ре. = Uchinchi qavat balkonida kimdir gitara chalardi.
N: Лу́чше бы он игра́л поти́ше, но никто́ не сказа́л ни сло́ва. = Pastroq chalgani yaxshi edi, lekin hech kim bir og'iz so'z demadi.
* случи́ться @1 = sodir bo'lmoq
* оста́ться @2 = qolmoq
* испуга́ться @3 = qo'rqib ketmoq
* ли́шний @3 = ortiqcha
* еди́нственный @3 = yagona, yolg'iz
* ужа́сно @3 = juda, dahshatli
* избало́ванный @3 = erka
* меда́ль @5 = medal
* конча́ться @6 = tugamoq
* вы́учить @7 = o'rganib olmoq
* шути́ть @8 = hazillashmoq
* пове́рить @8 = ishonmoq
* со стороны́ @9 = chetdan
* ла́сково @10 = mehr bilan
* похвала́ @10 = maqtov
* сра́зу @10 = darrov
G Бы: shart va istak
> Real bo'lmagan shart: если бы + o'tgan zamon, ... бы + o'tgan zamon: Если бы я знала, я бы пришла. Zamon farqi yo'q: hozir ham, o'tmish ham bitta shakl.
> Yumshoq istak: Я бы выпила чаю. Maslahat: Вам бы отдохнуть. Afsus: Лучше бы я молчала.
x Если бы я ___, я бы сказала. | знала | знаю | буду знать
x Я бы с удовольствием ___ чаю. | выпила | выпью | выпить
x Если бы было тепло, мы ___ в парк. | пошли бы | пойдём | пошли
x Если завтра будет дождь, мы ___ дома. | останемся | остались бы | остались
q За что Барсику нужно дать медаль? | Он спал на письмах | Он нашёл Карима | Он поймал мышь
q Чем закончился разговор о русском? | Похвалой | Ссорой | Шуткой о гитаре
s Agar bir kunga ko'rinmas bo'lib qolsangiz? 2 daqiqa: Если бы я ..., я бы ...
w «Если бы у меня был свой сад...» 9 gap. => Если бы у меня был свой сад, я бы посадила три дерева. Первое дерево было бы для сына, и он сам бы его поливал. Под вторым я поставила бы стол, за которым помещалась бы вся семья. Третье росло бы у забора, чтобы соседские дети могли брать яблоки. Я бы не вешала табличку «не трогать». Если бы было жаркое лето, мы бы спали на улице. Мой муж, конечно, построил бы сарай и никогда бы его не закончил. Мама приезжала бы к нам каждую пятницу. А пока у меня есть только горшок с базиликом, и я ему рада.

# B1|O'zimni o'rgatyapman|💪|His va o'zgarishlarni -ся fe'llari bilan aytaman
N: Оказа́лось, что найти́ бра́та ле́гче, чем привы́кнуть к сча́стью. = Akani topish baxtga ko'nikishdan osonroq ekan.
N: Ве́ра Па́вловна волнова́лась, не высыпа́лась и серди́лась на ча́йник. = Vera Pavlovna hayajonlanar, uyqusi to'ymas va choynakdan jahli chiqardi.
V: Я бою́сь, что просну́сь и всё э́то исче́знет. = Uyg'onsam, bularning hammasi yo'qolib qoladi deb qo'rqaman.
N: Кари́м приезжа́л ка́ждый день и де́лал вид, что ему́ ну́жно почини́ть кран. = Karim har kuni kelar va jo'mrakni tuzatish kerakdek qilib ko'rsatardi.
N: Кран давно́ не лома́лся. = Jo'mrak anchadan beri buzilmagan edi.
N: Они́ учи́лись быть бра́том и сестро́й за́ново: ссо́рились, мири́лись, смея́лись. = Ular aka-singil bo'lishni qaytadan o'rganishardi: urishar, yarashar, kulishardi.
N: Я то́же меня́лась. Ра́ньше я стесня́лась своего́ акце́нта. = Men ham o'zgarayotgan edim. Ilgari talaffuzimdan uyalardim.
N: Тепе́рь я здоро́ваюсь пе́рвой, знако́млюсь в о́череди и торгу́юсь на ры́нке. = Endi birinchi bo'lib salomlashaman, navbatda tanishaman va bozorda savdolashaman.
D: Вы си́льно измени́лись, — заме́тил Бори́с Ильи́ч. — Ра́ньше с ва́ми бы́ло ти́ше. = «Siz ancha o'zgardingiz, — dedi Boris Ilich. — Ilgari siz bilan tinchroq edi».
N: Я не оби́делась. По-моему́, он ра́довался за меня́. = Xafa bo'lmadim. Menimcha, u men uchun xursand edi.
N: А кран всё-таки́ слома́лся. Кари́м был сча́стлив. = Jo'mrak esa baribir buzildi. Karim juda baxtli edi.
* привы́кнуть @1 = ko'nikmoq
* сча́стье @1 = baxt
* волнова́ться @2 = hayajonlanmoq
* серди́ться @2 = jahli chiqmoq
* просну́ться @3 = uyg'onmoq
* исче́знуть @3 = yo'qolib qolmoq
* де́лать вид @4 = o'zini ... qilib ko'rsatmoq
* кран @4 = jo'mrak
* лома́ться @5 = buzilmoq
* за́ново @6 = qaytadan
* ссо́риться @6 = urishmoq, janjallashmoq
* мири́ться @6 = yarashmoq
* меня́ться @7 = o'zgarmoq
* стесня́ться @7 = uyalmoq
* здоро́ваться @8 = salomlashmoq
* торгова́ться @8 = savdolashmoq
* оби́деться @10 = xafa bo'lmoq
* ра́доваться @10 = xursand bo'lmoq
G -ся fe'llari
> -ся (unlidan keyin -сь): o'zi haqida: одеваться, меняться; bir-biri bilan: ссориться, встречаться; his: волноваться, радоваться, бояться.
> Obyektli va obyektsiz: я меняю платье — я меняюсь; он сломал кран — кран сломался.
> Boshqaruvni birga yodlang: бояться чего, радоваться чему, гордиться чем, стесняться чего.
x Мы часто ___ с соседями. | встречаемся | встречаем | встречаться
x Кран ___. | сломался | сломал | сломать
x Она ___ своего акцента. | стесняется | стесняет | стеснялся
x Я ___ твоим успехом. | горжусь | боюсь | радуюсь за
q Зачем Карим приезжал каждый день? | Чтобы быть с сестрой | Чтобы чинить машину | Чтобы учить русский
q Как изменилась Зарина? | Стала смелее | Стала тише | Стала сердитой
s Bir yilda qanday o'zgardingiz? Раньше я стеснялась ... Теперь я ...
w Kayfiyatingiz va o'zgarishlaringiz haqida 9 gap, 6 ta -ся fe'li bilan. => Раньше я просыпалась и сразу бралась за телефон. Я волновалась из-за каждой новости и сердилась на детей без причины. Весной я решила измениться. Теперь я просыпаюсь на полчаса раньше и занимаюсь русским. Дети смеются над моими карточками, но сами по ним учатся. Мы с мужем реже ссоримся, потому что я чаще улыбаюсь. Иногда я ленюсь, и это нормально. Главное — вернуться на следующий день. Я горжусь собой, хотя раньше стеснялась это говорить.

# B1|Qarorni kutib|📬|Maqsad, istak va iltimosimni bog'lab aytaman
N: Коми́ссия попроси́ла, что́бы мы принесли́ ещё одно́ доказа́тельство. = Komissiya yana bitta dalil olib kelishimizni so'radi.
N: Что́бы найти́ его́, Кари́м переры́л весь свой дом. = Uni topish uchun Karim butun uyini ag'dar-to'ntar qildi.
K: Ма́ма хоте́ла, что́бы мы берегли́ бума́ги, а я храни́л их в коро́бке из-под о́буви. = Onam qog'ozlarni asrashimizni istagan, men esa ularni oyoq kiyim qutisida saqlaganman.
N: Там лежа́ла спра́вка, вы́данная в со́рок второ́м году́: за поса́дку ста дере́вьев. = Unda qirq ikkinchi yili yuzta daraxt ekkani uchun berilgan ma'lumotnoma yotardi.
D: Лу́чшего и жела́ть нельзя́! — воскли́кнула Ни́на Льво́вна. = «Bundan yaxshisini orzu ham qilib bo'lmaydi!» deb yubordi Nina Lvovna.
N: Она́ посове́товала, что́бы о де́реве рассказа́ли са́ми де́ти. = U daraxt haqida bolalarning o'zi gapirib berishini maslahat berdi.
N: Ами́на репети́ровала пе́ред зе́ркалом, что́бы не пла́кать. = Amina yig'lab yubormaslik uchun oyna oldida mashq qildi.
A: Я хочу́, что́бы де́рево жи́ло до́льше, чем парко́вка. = Daraxt avtoturargohdan uzoqroq yashashini istayman.
N: Чино́вник снял очки́ и до́лго протира́л их, хотя́ они́ бы́ли чи́стые. = Amaldor ko'zoynagini yechib, toza bo'lsa ham uzoq artdi.
D: Ну́жно, что́бы реше́ние подписа́л ещё оди́н челове́к, — сказа́л он. = «Qarorga yana bir kishi imzo chekishi kerak», dedi u.
N: Мы вы́шли на у́лицу. Не бы́ло челове́ка, кото́рый бы не посмотре́л на не́бо. = Ko'chaga chiqdik. Osmonga qaramagan odam qolmadi.
N: Шёл пе́рвый снег. = Birinchi qor yog'ayotgan edi.
* доказа́тельство @1 = dalil
* бере́чь @3 = asramoq
* храни́ть @3 = saqlamoq
* коро́бка @3 = quti
* о́бувь @3 = oyoq kiyim
* спра́вка @4 = ma'lumotnoma
* поса́дка @4 = ekish
* жела́ть @5 = tilamoq, istamoq
* посове́товать @6 = maslahat bermoq
* рассказа́ть @6 = aytib bermoq
* репети́ровать @7 = mashq qilmoq (takror)
* зе́ркало @7 = oyna
* снять @9 = yechmoq
* очки́ @9 = ko'zoynak
* чи́стый @9 = toza
* реше́ние @10 = qaror
* не́бо @11 = osmon
* снег @12 = qor
G Чтобы: maqsad va birovdan istak
> Bir kishi: чтобы + fe'lning asl shakli: Я учусь, чтобы читать книги.
> Ikki xil kishi: чтобы + o'tgan zamon shakli: Я хочу, чтобы ты пришёл. Сказать, просить, советовать, нужно fe'llari bilan ham shunday.
> O'zbekcha «kelishingni istayman» doim чтобы bilan.
x Я хочу, чтобы ты ___. | отдохнул | отдохнёшь | отдохнуть
x Я пришла, чтобы ___. | помочь | помогла | помогу
x Мама просит, чтобы мы ___ тише. | говорили | говорим | говорить
x Нужно, чтобы врач ___ ребёнка. | посмотрел | посмотрит | смотреть
q Какое доказательство нашёл Карим? | Справку 1942 года | Фотографию дерева | Письмо соседа
q Чего хочет Амина? | Чтобы дерево жило долго | Чтобы построили парковку | Чтобы пошёл снег
s Yaqinlaringizdan nimalarni istaysiz? Я хочу, чтобы муж ... чтобы дети ...
w Maktab yoki mahalla raisiga iltimosnoma: 9 gap. => Уважаемый Анвар Каримович! Пишу Вам, чтобы обратить внимание на переход у нашей школы. Каждое утро здесь проходит более двухсот детей. Мы хотим, чтобы наши дети чувствовали себя в безопасности. Для этого нужно, чтобы на переходе работал светофор. Просим Вас, чтобы вопрос решили до начала учебного года. Мы готовы помочь, чтобы работа шла быстрее. Приложены подписи ста двадцати родителей. С уважением, Зарина Рахимова.

# B1|Kim nima dedi|🗣️|Gap va savollarni birovga yetkazaman
N: Бори́с Ильи́ч узна́л но́вость ра́ньше почтальо́на. = Boris Ilich yangilikni pochtachidan oldin bilibdi.
D: Мне сказа́ли, что реше́ние уже́ есть, но не сказа́ли како́е! = Menga qaror bor deyishdi, lekin qandayligini aytishmadi!
N: Сёстры Ли спроси́ли, мо́жно ли уже́ ра́доваться. = Opa-singil Lilar endi xursand bo'lsak bo'ladimi, deb so'rashdi.
N: Руста́м отве́тил, что ра́доваться мо́жно всегда́, а пра́здновать ра́но. = Rustam xursand bo'lish har doim mumkin, lekin bayram qilishga hali erta, deb javob berdi.
N: Я позвони́ла Ни́не Льво́вне и спроси́ла, пра́вда ли э́то. = Nina Lvovnaga qo'ng'iroq qilib, shu rostmi deb so'radim.
D: Она́ сказа́ла, что́бы мы се́ли и слу́шали споко́йно. = U o'tirib, xotirjam tinglashimizni aytdi.
N: Пото́м она́ прочита́ла вслух: призна́ть де́рево па́мятником приро́ды. = Keyin ovoz chiqarib o'qidi: daraxt tabiat yodgorligi deb tan olinsin.
N: Я не была́ уве́рена, пра́вильно ли я поняла́ сло́во «призна́ть». = «Признать» so'zini to'g'ri tushundimmi, ishonchim komil emas edi.
N: Но Ве́ра Па́вловна уже́ обнима́ла чина́ру и что́-то ей шепта́ла. = Lekin Vera Pavlovna allaqachon chinorni quchoqlab, unga nimadir deb shivirlardi.
A: Интере́сно, что она́ говори́т? — спроси́ла Ами́на. = «Qiziq, nima deyapti ekan?» so'radi Amina.
K: Она́ спра́шивает, по́мнит ли де́рево на́ших, — ти́хо отве́тил Кари́м. = «Daraxt bizningkilarni eslaydimi deb so'rayapti», javob berdi Karim sekingina.
A: И что оно́ отвеча́ет? = Daraxt nima deb javob beryapti?
K: Говори́т, что́бы мы шли пить чай. = Borib choy ichinglar, deyapti.
* почтальо́н @1 = pochtachi
* спроси́ть @3 = so'ramoq
* пра́здновать @4 = bayram qilmoq, nishonlamoq
* пра́вда @5 = rost, haqiqat
* споко́йно @6 = xotirjam
* призна́ть @7 = tan olmoq
* па́мятник @7 = yodgorlik, haykal
* приро́да @7 = tabiat
* уве́рен @8 = ishonchi komil
* пра́вильно @8 = to'g'ri
* шепта́ть @9 = shivirlamoq
* интере́сно @10 = qiziq
* по́мнить @11 = eslamoq
* ра́доваться @3 = xursand bo'lmoq
* ра́но @4 = erta
* ра́ньше @1 = oldinroq
G Ko'chirma gapni yetkazish: что, ли, чтобы
> Darak: Он сказал, что придёт — zamon o'zgarmaydi (inglizchadan farqi shu).
> Ha/yo'q savol: ли so'ralayotgan so'zdan keyin: Она спросила, приду ли я. «Если» ishlatish xato!
> Buyruq: чтобы + o'tgan zamon: Он сказал, чтобы я подождала.
x Она спросила, ___ я дома. | буду ли | если буду | что буду
x Он сказал, ___ занят. | что он | чтобы он | ли он
x Врач сказал, ___ я пила воду. | чтобы | что | если
x Я не знаю, ___ он по-русски. | говорит ли | если говорит | что ли говорит
q Каким было решение? | Дерево стало памятником природы | Дерево уберут зимой | Решения нет
q Что делала Вера Павловна? | Обнимала дерево | Звонила адвокату | Плакала дома
s Kecha eshitgan bir suhbatni yetkazing: Она спросила, ... ли ... Я ответила, что ...
w Telefon suhbatini hikoya qilib yozing: 9 gap. => Вчера мне позвонила сестра. Она спросила, приедем ли мы в субботу. Я ответила, что ещё не знаю, потому что муж работает. Она сказала, чтобы мы не придумывали причин. Я спросила, что привезти. Она ответила, что нужен только торт и хорошее настроение. Потом она поинтересовалась, говорит ли мой сын по-русски. Я сказала, что он уже поправляет меня. Она засмеялась и сказала, чтобы я гордилась.

# B2|Gazetadagi rasm|📰|Yozma uslubdagi sifatdoshlarni tushunaman
N: Че́рез неде́лю в газе́те вы́шла статья́, занима́вшая це́лую страни́цу. = Bir haftadan keyin gazetada butun sahifani egallagan maqola chiqdi.
N: На сни́мке была́ чина́ра, раски́нувшая ве́тви над всем дворо́м, и лю́ди, стоя́щие под ней. = Suratda shoxlarini butun hovli uzra yoygan chinor va uning tagida turgan odamlar bor edi.
N: Журнали́ст, прие́хавший к нам накану́не, зада́л мне всего́ три вопро́са. = Bir kun oldin kelgan jurnalist menga atigi uchta savol bergan edi.
D: Как же́нщина, нача́вшая учи́ть ру́сский год наза́д, ста́ла го́лосом двора́? = Bir yil oldin rus tilini o'rgana boshlagan ayol qanday qilib hovlining ovoziga aylandi?
N: Я отве́тила, что го́лос был о́бщий, про́сто микрофо́н оказа́лся у меня́. = Ovoz umumiy edi, shunchaki mikrofon menda bo'lib qoldi, deb javob berdim.
N: В статье́ я преврати́лась в «бесстра́шную сосе́дку, не боя́щуюся нача́льства». = Maqolada men «boshliqlardan qo'rqmaydigan jasur qo'shni»ga aylanibman.
N: Мой муж, чита́вший э́то вслух за у́жином, два́жды остана́вливался от сме́ха. = Kechki ovqatda buni ovoz chiqarib o'qigan erim kulgidan ikki marta to'xtadi.
N: Зато́ внизу́ страни́цы бы́ло напеча́тано гла́вное. = Ammo sahifaning pastida eng muhimi bosilgan edi.
N: Про́сим откли́кнуться всех, по́мнящих Саода́т Кари́мову и дете́й, вы́росших в её до́ме. = Saodat Karimovani va uning uyida ulg'aygan bolalarni eslaydigan barchadan javob berishni so'raymiz.
N: Дете́й? — переспроси́ла я. — Ра́зве вас бы́ло не дво́е? = «Bolalarni? — qayta so'radim men. — Axir siz ikkita emasmidingiz?»
N: Кари́м перегляну́лся с сестро́й, ме́дленно скла́дывавшей газе́ту. = Karim gazetani sekin taxlayotgan singlisi bilan ko'z urishtirib oldi.
K: Нас бы́ло де́вять, — сказа́л он. = «Biz to'qqizta edik», dedi u.
* статья́ @1 = maqola
* занима́ть @1 = egallamoq
* сни́мок @2 = surat
* ветвь @2 = shox
* накану́не @3 = bir kun oldin, arafasida
* зада́ть вопро́с @3 = savol bermoq
* о́бщий @5 = umumiy
* преврати́ться @6 = -ga aylanmoq
* бесстра́шный @6 = qo'rqmas, jasur
* нача́льство @6 = boshliqlar
* смех @7 = kulgi
* зато́ @8 = ammo, evaziga
* напеча́тать @8 = bosib chiqarmoq
* гла́вное @8 = eng muhimi
* откли́кнуться @9 = javob bermoq
* вы́расти @9 = ulg'aymoq
* переспроси́ть @10 = qayta so'ramoq
* ра́зве @10 = nahotki, axir
* скла́дывать @11 = taxlamoq
G Faol sifatdoshlar: читающий, читавший
> Hozirgi: они чита-ют – читающий (o'qiyotgan). O'tgan: читал – читавший, приехал – приехавший (o'qigan, kelgan).
> который bilan bir xil: люди, которые стоят = люди, стоящие. Kelishigi otga moslashadi. -ся doim -ся qoladi: боящийся.
> Bu yozma uslub: gazeta, kitob, hujjat. Suhbatda который ishlating.
x Мальчик, ___ у окна, мой сын. | сидящий | сидевшая | сидеть
x Женщина, ___ вчера, моя тётя. | приехавшая | приезжающая | приехавший
x Дети, которые играют = дети, ___ | играющие | игравший | играемые
x Я поговорила с человеком, ___ эту статью. | написавшим | написавший | написавшего
q Как журналист описал Зарину? | Бесстрашной | Застенчивой | Сердитой
q Какой секрет открылся в конце? | В доме Саодат было девять детей | Карим писал статью | Дерево не настоящее
s Rasmdagi odamlarni sifatdosh bilan tasvirlang: мужчина, читающий газету; девочка, бегущая ...
w Mahalliy gazetaga xabar yozing: 130 so'z, kamida 5 sifatdosh. => В субботу жители дома номер четырнадцать, расположенного на улице Навои, провели во дворе праздник книги. Родители, принёсшие из дома более трёхсот книг, устроили обмен. Дети, участвующие в конкурсе рисунка, изображали любимых героев. Особое внимание привлёк восьмилетний Саид, прочитавший наизусть длинное стихотворение на трёх языках. Женщины, испёкшие пироги, отказались взять деньги и предложили покупать книги для школьной библиотеки. Учительница, работающая в школе тридцать лет, призналась, что впервые видит очередь за сказками. Соседи, жаловавшиеся раньше на шум, сами вынесли на улицу столы. Организаторы, не ожидавшие такого успеха, обещают повторить праздник осенью. Все желающие помочь могут обратиться в первую квартиру.

# B2|To'qqiz bola|🖼️|Passiv sifatdoshlar bilan holatni tasvirlayman
N: На дне чемода́на, под подкла́дкой, была́ спря́тана ещё одна́ фотогра́фия. = Jomadon tubida, astari ostiga yana bitta surat yashirilgan edi.
N: Она́ была́ сло́жена вче́тверо и подпи́сана де́тским по́черком. = U to'rtga buklangan va bolalarcha dastxat bilan imzolangan edi.
N: Де́вять дете́й, сня́тых на фо́не гли́няной стены́, смо́трят пря́мо в объекти́в. = Loy devor fonida suratga olingan to'qqiz bola to'g'ri obyektivga qarab turibdi.
V: Э́тот привезён из Ки́ева, э́та из Ми́нска, а близнецо́в нашли́ в ваго́не, — пока́зывала Ве́ра Па́вловна. = «Mana bu Kiyevdan olib kelingan, bu Minskdan, egizaklarni esa vagondan topishgan», ko'rsatardi Vera Pavlovna.
N: Все они́ бы́ли при́няты в оди́н дом, где бы́ло две ко́мнаты и одно́ одея́ло на трои́х. = Ularning hammasi ikki xonasi va uch kishiga bitta ko'rpasi bor bir uyga qabul qilingan edi.
K: Хлеб был поделён на де́сять часте́й, — сказа́л Кари́м. — Деся́тая остава́лась на столе́. = «Non o'n bo'lakka bo'linardi, — dedi Karim. — O'ninchisi dasturxonda qolardi».
N: Для кого́? — Для того́, кто ещё придёт. = Kimga? — Yana keladigan odamga.
N: Имена́ бы́ли напи́саны на оборо́те, но два из них стёрты вре́менем. = Ismlar orqasiga yozilgan, lekin ikkitasini vaqt o'chirib yuborgan edi.
N: У меня́ бы́ло чу́вство, что нам дове́рена чужа́я жизнь. = Bizga o'zganing hayoti ishonib topshirilgandek his qildim.
N: Статья́ была́ прочи́тана ты́сячами люде́й, и пи́сьма, при́сланные в реда́кцию, едва́ помеща́лись в мешо́к. = Maqolani minglab odam o'qidi va tahririyatga yuborilgan xatlar qopga zo'rg'a sig'ardi.
N: Большинство́ пи́сем бы́ло от незнако́мых люде́й, но одно́, напи́санное дрожа́щей руко́й, начина́лось так: Я была́ в том ваго́не. = Ko'p xatlar notanish odamlardan edi, lekin titroq qo'l bilan yozilgan bittasi shunday boshlanardi: «Men o'sha vagonda edim».
* дно @1 = tub
* подкла́дка @1 = astar
* спря́тать @1 = yashirmoq
* по́черк @2 = dastxat
* на фо́не @3 = fonida
* гли́няный @3 = loydan qilingan
* близнецы́ @4 = egizaklar
* ваго́н @4 = vagon
* приня́ть @5 = qabul qilmoq
* одея́ло @5 = ko'rpa
* подели́ть @6 = bo'lmoq
* часть @6 = qism, bo'lak
* стере́ть @8 = o'chirmoq
* чу́вство @9 = his
* дове́рить @9 = ishonib topshirmoq
* присла́ть @10 = yubormoq
* едва́ @10 = zo'rg'a
* мешо́к @10 = qop
* большинство́ @11 = ko'pchilik
* дрожа́ть @11 = titramoq
G Passiv sifatdoshlar: написан, написанный
> To'liq shakl: написать – написанный, принять – принятый, найти – найденный: письмо, написанное рукой.
> Qisqa shakl kesim bo'ladi: Письмо написано. Дверь закрыта. Дом построен. O'tmish: было написано.
> «Kim tomonidan» — vosita kelishigi: прочитана тысячами людей.
x Дверь ___. | закрыта | закрытая была | закрыл
x Это письмо ___ моей бабушкой. | написано | написанное | написала
x Мы живём в доме, ___ в 1960 году. | построенном | построен | построившем
x Все билеты уже ___. | проданы | проданные | продали бы
q Для кого была десятая часть хлеба? | Для того, кто ещё придёт | Для Карима | Для кота
q Что особенного было в одном письме? | Его автор был в том же вагоне | Оно было пустым | В нём были деньги
s Xonangizni qisqa sifatdoshlar bilan tasvirlang: окно открыто, стол накрыт, книги разбросаны ...
w Eski suratni tasvirlang: 140 so'z. => Передо мной фотография, сделанная летом 1968 года. Края её пожелтели, один угол оторван. На снимке изображена моя бабушка, сидящая на ступеньках дома, построенного дедом. Её волосы заплетены в две косы, платье сшито из ткани, подаренной сестрой. Рядом поставлена корзина, наполненная виноградом. Дверь за её спиной открыта, и в темноте видно лицо, наполовину скрытое занавеской. Долгое время никто не знал, кто это. Тайна была раскрыта случайно: в письме, найденном в прошлом году, бабушка упоминает мальчика, приютившегося у них на одну зиму. Его имя написано неразборчиво. Фотография вставлена теперь в новую рамку и повешена в коридоре. Угол я решила не восстанавливать: пусть будет видно, что её берегли, а не прятали.

# B2|Egizaklardan biri|🚃|Ish-harakatlarni ixcham bog'layman (-ib, -gach)
N: Прочита́в письмо́, Ве́ра Па́вловна сняла́ очки́ и до́лго молча́ла. = Xatni o'qib bo'lgach, Vera Pavlovna ko'zoynagini yechdi va uzoq jim qoldi.
N: Его́ а́втор, Ро́за, жила́ в Фергане́, не подозрева́я, что её и́щут. = Uning muallifi Roza o'zini qidirishayotganidan bexabar Farg'onada yashardi.
N: Держа́ фотогра́фию у са́мых глаз, она́ узна́ла на ней свою́ сестру́. = Suratni ko'ziga juda yaqin tutib, unda opasini tanibdi.
N: Не теря́я вре́мени, Тахи́р завёл маши́ну. = Vaqtni boy bermay, Tohir mashinani o't oldirdi.
N: Перее́хав перева́л, мы останови́лись у родника́ и пи́ли во́ду, сто́я в снегу́. = Dovondan oshib, buloq yonida to'xtadik va qorda turib suv ichdik.
V: Выходя́ из до́ма, я забы́ла вы́ключить утю́г, — вдруг сказа́ла Ве́ра Па́вловна. = «Uydan chiqayotib, dazmolni o'chirishni unutibman», dedi birdan Vera Pavlovna.
N: Бори́с Ильи́ч, вздыха́я и ворча́ в тру́бку, пошёл спаса́ть дом. = Boris Ilich go'shakka xo'rsinib, to'ng'illab, uyni qutqargani ketdi.
N: Ро́за встре́тила нас, опира́ясь на вну́ка, и, не сказа́в ни сло́ва, протяну́ла ру́ку. = Roza bizni nevarasiga suyanib kutib oldi va bir so'z demay qo'l uzatdi.
N: На ладо́ни лежа́ла пу́говица. = Kaftida tugma yotardi.
V: Э́то же с моего́ пальто́! — а́хнула Ве́ра Па́вловна. = «Bu mening paltomdan-ku!» deb yubordi Vera Pavlovna.
N: Уходя́ с той ста́нции во́семьдесят лет наза́д, ма́ленькая Ро́за подобрала́ её и храни́ла, сама́ не зна́я заче́м. = Sakson yil oldin o'sha stansiyadan ketayotib, kichkina Roza uni terib olgan va nega saqlayotganini o'zi ham bilmay asragan ekan.
N: Возвраща́ясь но́чью домо́й, мы почти́ не разгова́ривали. = Tunda uyga qaytarkanmiz, deyarli gaplashmadik.
N: Слова́, уста́в, спа́ли на за́днем сиде́нье ря́дом с Ами́ной. = So'zlar charchab, orqa o'rindiqda Aminaning yonida uxlardi.
* а́втор @2 = muallif
* подозрева́ть @2 = gumon qilmoq
* теря́ть вре́мя @4 = vaqtni boy bermoq
* завести́ маши́ну @4 = mashinani o't oldirmoq
* перева́л @5 = dovon
* родни́к @5 = buloq
* вы́ключить @6 = o'chirmoq
* утю́г @6 = dazmol
* ворча́ть @7 = to'ng'illamoq
* спаса́ть @7 = qutqarmoq
* опира́ться @8 = suyanmoq
* протяну́ть ру́ку @8 = qo'l uzatmoq
* ладо́нь @9 = kaft
* пу́говица @9 = tugma
* пальто́ @10 = palto
* подобра́ть @11 = terib olmoq
* возвраща́ться @12 = qaytmoq
* уста́ть @13 = charchamoq
* сиде́нье @13 = o'rindiq
G Ravishdosh: читая, прочитав
> Bir vaqtda: tugallanmagan fe'l + -я/-а: читая (o'qiyotib, o'qib turib). Oldin tugagan: tugallangan fe'l + -в: прочитав (o'qib bo'lgach); -ся bilan: вернувшись.
> Egasi asosiy gap bilan bitta bo'lishi shart. Xato: «Подъезжая к станции, у меня слетела шляпа».
> не + ravishdosh = «-may»: не сказав ни слова.
x ___ домой, она включила чайник. | Придя | Приходя | Пришедшая
x Он читал газету, ___ чай. | попивая | попив | пьющий
x ___ ни слова, он вышел. | Не сказав | Не говорить | Несказанный
x Xato gapni toping: | Читая книгу, у меня заболела голова. | Читая книгу, я уснула. | Прочитав книгу, я уснула.
q Что хранила Роза? | Пуговицу от пальто | Письмо | Фотографию сестры
q Почему Борис Ильич пошёл в квартиру? | Чтобы выключить утюг | Чтобы покормить кота | Чтобы найти письмо
s Ertalabgi harakatlaringizni ravishdosh bilan ayting: Проснувшись, я ... Готовя завтрак, я ...
w Yo'l hikoyasi: 140 so'z, 6 ta ravishdosh bilan. => Выехав из города до рассвета, мы надеялись добраться до гор к завтраку. Проехав половину пути, муж заметил, что закончился бензин. Оставив машину у дороги, он пошёл искать заправку. Дети, проснувшись, решили, что мы уже приехали. Не желая их расстраивать, я разложила на траве одеяло и достала лепёшки. Мы завтракали, глядя на пустую дорогу и придумывая истории о каждой проезжающей машине. Один водитель, увидев нас, остановился и предложил помощь. Отказавшись от денег, он налил нам полбака бензина. Вернувшись через час с пустыми руками, муж застал нас смеющимися. Добравшись наконец до гор, мы поняли, что лучшая часть дня уже была. Засыпая вечером, сын спросил, когда у нас снова кончится бензин.

# B2|Qarindosh topildimi?|🧬|Fe'l boshqaruvi va fikrimni asoslashni bilaman
N: Одни́ ра́довались на́шей исто́рии, други́е зави́довали, тре́тьи сомнева́лись в ней. = Birovlar hikoyamizdan xursand bo'ldi, birovlar havas qildi, uchinchilari unga shubha qildi.
N: На са́йте газе́ты кто́-то обвини́л нас в вы́думке. = Gazeta saytida kimdir bizni to'qib chiqarishda aybladi.
D: Восьмидесятиле́тняя пу́говица? Не ве́рю ни одному́ сло́ву. = Sakson yillik tugma emish? Bir so'ziga ham ishonmayman.
N: Я хоте́ла отве́тить на коммента́рий неме́дленно, но Тахи́р отговори́л меня́ от э́того. = Izohga darhol javob yozmoqchi edim, lekin Tohir meni bundan qaytardi.
T: Не спорь с челове́ком, кото́рый пита́ется спо́рами. = Bahs bilan oziqlanadigan odam bilan bahslashma.
N: Одна́ко сомне́ние каса́лось не то́лько нас: оно́ каса́лось Ро́зы, а она́ заслу́живала уваже́ния. = Biroq shubha faqat bizga emas, Rozaga ham tegishli edi, u esa hurmatga loyiq edi.
N: Мы обрати́лись к исто́рику, занима́ющемуся судьба́ми эвакуи́рованных дете́й. = Evakuatsiya qilingan bolalar taqdirini o'rganadigan tarixchiga murojaat qildik.
N: Он не стал ни убежда́ть нас, ни разочаро́вывать. = U bizni na ishontirishga, na hafsalamizni pir qilishga urindi.
D: Я отношу́сь к таки́м исто́риям осторо́жно, — призна́лся он. — Па́мять склонна́ к украше́ниям. = «Bunday hikoyalarga ehtiyot bo'lib qarayman, — tan oldi u. — Xotira bezashga moyil».
N: Он попроси́л у нас разреше́ния изучи́ть спи́ски по́езда. = U poyezd ro'yxatlarini o'rganishga bizdan ruxsat so'radi.
N: Мы согласи́лись на всё, кро́ме одного́: не пока́зывать Ро́зе коммента́рии. = Bittasidan tashqari hammasiga rozi bo'ldik: izohlarni Rozaga ko'rsatmaslik.
V: Я в ней уве́рена, — сказа́ла Ве́ра Па́вловна. — Но пусть и́щет. Пра́вда не бои́тся прове́рки. = «Men unga ishonaman, — dedi Vera Pavlovna. — Lekin qidirsin. Haqiqat tekshiruvdan qo'rqmaydi».
* зави́довать @1 = havas (hasad) qilmoq
* сомнева́ться @1 = shubhalanmoq
* обвини́ть @2 = ayblamoq
* вы́думка @2 = to'qima, uydirma
* неме́дленно @4 = darhol
* отговори́ть @4 = fikridan qaytarmoq
* пита́ться @5 = oziqlanmoq
* каса́ться @6 = tegishli bo'lmoq
* заслу́живать @6 = loyiq bo'lmoq
* уваже́ние @6 = hurmat
* обрати́ться @7 = murojaat qilmoq
* судьба́ @7 = taqdir
* убежда́ть @8 = ishontirmoq
* разочаро́вывать @8 = hafsalasini pir qilmoq
* осторо́жно @9 = ehtiyotkorlik bilan
* скло́нный @9 = moyil
* разреше́ние @10 = ruxsat
* согласи́ться @11 = rozi bo'lmoq
* прове́рка @12 = tekshiruv
* па́мять @9 = xotira
G Fe'l boshqaruvi
> Fe'lni predlogi va kelishigi bilan birga yodlang: сомневаться в чём, верить кому / во что, обвинить кого в чём, обратиться к кому, зависеть от чего, согласиться на что / с кем.
> заниматься чем, гордиться чем, завидовать кому, заслуживать чего, касаться чего, добиться чего.
x Я сомневаюсь ___ его словах. | в | на | о
x Всё зависит ___ погоды. | от | из | с
x Она занимается ___. | историей | история | историю
x Мы обратились ___ врачу. | к | у | до
q Почему Зарина не ответила на комментарий? | Муж её отговорил | Сайт не работал | Она согласилась с ним
q Как историк относится к таким рассказам? | Осторожно | С восторгом | С насмешкой
s Bahsli mavzu: «Internetdagi izohlarga javob berish kerakmi?» 2 daqiqa, 5 ta fe'l boshqaruvi bilan.
w Fikr-mulohaza: 150 so'z, ikki tomonni asoslang. => Стоит ли отвечать на грубые комментарии? Многие считают, что молчание равно согласию. Они уверены в том, что ложь надо опровергать, иначе люди поверят в неё. С этим трудно не согласиться, когда речь идёт о чужой репутации. С другой стороны, автор грубого комментария редко нуждается в аргументах. Он добивается внимания, и наш ответ лишь помогает ему. Кроме того, спор в интернете отнимает силы у того, что от нас действительно зависит. Я долго сомневалась в выборе и пришла к простому правилу. Если комментарий касается фактов, я отвечаю один раз, спокойно и со ссылкой на источник. Если он касается только моего характера, я благодарю судьбу за занятость. Уважения заслуживает не тот, кто победил в споре, а тот, кто вовремя из него вышел. Впрочем, на этом комментарии я не настаиваю.

# B2|Uyqusiz tun|🌃|Holat va kayfiyatni egasiz gaplar bilan ifodalayman
N: В ту ночь мне не спа́лось. = O'sha kecha uyqum kelmadi.
N: За стено́й кому́-то то́же не сиде́лось на ме́сте: скрипе́ли полови́цы. = Devor ortida ham kimdir joyida o'tirolmasdi: pol taxtalari g'ichirlardi.
N: Мне вдруг ста́ло не по себе́ от мы́сли, что исто́рик мо́жет оказа́ться прав. = Tarixchi haq bo'lib chiqishi mumkin degan o'ydan birdan ko'nglim g'ash bo'ldi.
N: Я наки́нула плато́к и вы́шла во двор. Па́хло дождём и ды́мом. = Ro'molni yelkamga tashlab, hovliga chiqdim. Yomg'ir va tutun hidi kelardi.
N: Под чина́рой сиде́л Кари́м. = Chinor tagida Karim o'tirardi.
K: Не спи́тся? — спроси́л он. — Старика́м вообще́ спать не́когда. = «Uyqu kelmayaptimi? — so'radi u. — Qariyalarning umuman uxlashga vaqti yo'q».
N: Мне хоте́лось зада́ть оди́н вопро́с, но бы́ло нело́вко. = Bitta savol bermoqchi edim, lekin noqulay edi.
N: Почему́ вы не иска́ли её че́рез газе́ты, че́рез ра́дио? = Nega uni gazeta, radio orqali qidirmadingiz?
N: До́лго не бы́ло слы́шно ничего́, кро́ме воды́ в ары́ке. = Uzoq vaqt ariqdagi suvdan boshqa hech narsa eshitilmadi.
K: Мне бы́ло сты́дно, — сказа́л он наконе́ц. — Я обеща́л верну́ться че́рез ме́сяц, а верну́лся че́рез четы́ре го́да. = «Uyalganman, — dedi u nihoyat. — Bir oyda qaytaman deb va'da berib, to'rt yildan keyin qaytdim».
K: Пото́м ста́ло по́здно. Пото́м ста́ло стра́шно, что по́здно. = Keyin kech bo'ldi. Keyin kech bo'lgani qo'rqinchli bo'lib qoldi.
N: Мне не́чего бы́ло сказа́ть, и я про́сто налила́ ему́ ча́ю. = Aytadigan gapim yo'q edi, shunchaki unga choy quyib berdim.
K: Ей об э́том говори́ть не на́до, — попроси́л он. — И́ли на́до? = «Unga buni aytish kerakmas, — so'radi u. — Yoki kerakmi?»
* не спи́тся @1 = uyqu kelmayapti
* скрипе́ть @2 = g'ichirlamoq
* не по себе́ @3 = ko'ngli g'ash, noqulay
* мысль @3 = fikr, o'y
* наки́нуть @4 = yelkasiga tashlamoq
* па́хнуть @4 = hidi kelmoq
* дым @4 = tutun
* не́когда @6 = vaqt yo'q
* нело́вко @7 = noqulay
* ары́к @9 = ariq
* сты́дно @10 = uyat, uyalmoq
* обеща́ть @10 = va'da bermoq
* по́здно @11 = kech
* стра́шно @11 = qo'rqinchli
* не́чего @12 = hech narsa yo'q (qilishga)
* нали́ть @12 = quymoq
* вообще́ @6 = umuman
* кро́ме @9 = -dan boshqa
G Egasiz gaplar: мне не спится, мне некогда
> Odam jo'nalish kelishigida, holat unga «kelgandek»: Мне не спится. Мне грустно. Мне стыдно. Мне хочется чаю.
> некогда, нечего, негде, некуда + fe'l: «-adigan ... yo'q»: Мне нечего сказать. Нам некуда идти.
> Hid va tabiat: Пахнет дождём. Темнеет. Tushum/vosita: Дорогу занесло снегом.
x ___ не спится. | Мне | Я | Меня
x Мне ___ сказать. | нечего | ничего | ничто
x На кухне пахнет ___. | хлебом | хлеб | хлеба
x Нам ___ сидеть, все стулья заняты. | негде | нигде | где-то
q Почему Карим не искал сестру через газеты? | Ему было стыдно | У него не было денег | Он забыл её имя
q О чём он просит Зарину? | Он сам не уверен, молчать или сказать | Написать статью | Вернуться в Самарканд
s Kayfiyatingizni egasiz gaplar bilan 2 daqiqa tasvirlang: мне хочется, мне лень, мне не работается ...
w «Uyqusiz tun»: 150 so'zli kayfiyat matni. => Не спится. В доме давно темно, только на кухне мигает зелёный огонёк чайника. За окном моросит, пахнет мокрой пылью. Хочется встать, но лень, хочется уснуть, но не получается. Вспоминается почему-то школьный коридор и запах мела. Мне было тогда девять лет, и мне казалось, что взрослым никогда не бывает страшно. Теперь мне тридцать, и страшно бывает, просто некогда об этом думать. Днём всё решается само: надо варить, надо вести, надо звонить. А ночью решать нечего, и становится слышно, как живёт дом. Скрипнуло наверху. Кому-то тоже не лежится. От этого вдруг делается теплее. Начинает светать. Ещё немного, и запахнет чужим кофе. Спать уже поздно, вставать ещё рано. Самое время посидеть и ничего не хотеть.

# B2|Haqiqat|🧾|Yon berish, qarshi fikr va murosani ifodalayman
N: Как бы осторо́жно исто́рик ни говори́л, мы ви́дели, что он взволно́ван. = Tarixchi qanchalik ehtiyotkor gapirmasin, hayajonlanganini ko'rib turardik.
D: Хотя́ спи́ски непо́лные, две фами́лии совпа́ли. = Ro'yxatlar to'liq bo'lmasa ham, ikki familiya mos keldi.
D: Несмотря́ на э́то, я обя́зан предупреди́ть: одно́й Ро́зы в по́езде не бы́ло. = Shunga qaramay, ogohlantirishim shart: poyezdda Roza degan bola bo'lmagan.
N: Ве́ра Па́вловна, вопреки́ мои́м стра́хам, не удиви́лась. = Vera Pavlovna, qo'rqqanimning aksicha, hayron bo'lmadi.
V: Разуме́ется, не бы́ло. Мы са́ми да́ли ей э́то и́мя. = Albatta bo'lmagan. Bu ismni unga o'zimiz berganmiz.
V: Она́ не говори́ла це́лый год, как мы её ни угова́ривали. = Qancha ko'ndirmaylik, u bir yil gapirmagan.
N: Каки́м бы стра́нным э́то ни каза́лось, оши́бка в спи́ске ста́ла лу́чшим доказа́тельством. = Qanchalik g'alati tuyulmasin, ro'yxatdagi xato eng yaxshi dalil bo'ldi.
N: В графе́ «и́мя» напро́тив но́мера се́мьдесят стоя́ло: де́вочка, молчи́т, пальто́ без пу́говицы. = Yetmishinchi raqam qarshisida, «ism» ustunida shunday yozilgan edi: qizcha, gapirmaydi, paltosi tugmasiz.
D: Но ведь пу́говица была́ от друго́го пальто́, — растеря́лся исто́рик. = «Lekin tugma boshqa paltodan edi-ku», dovdirab qoldi tarixchi.
V: Пра́вильно. Свою́ она́ отдала́ мне. Мы поменя́лись, что́бы не потеря́ться. = To'g'ri. U o'zinikini menga bergan. Yo'qolib qolmaslik uchun almashganmiz.
N: Она́ вы́нула из шкату́лки втору́ю пу́говицу и положи́ла её ря́дом с пе́рвой. = U qutichadan ikkinchi tugmani olib, birinchisining yoniga qo'ydi.
N: Ско́лько бы я ни прожила́, э́той тишины́ я не забу́ду. = Qancha yashamay, bu jimlikni unutmayman.
* взволно́ван @1 = hayajonlangan
* непо́лный @2 = to'liq emas
* совпа́сть @2 = mos kelmoq
* несмотря́ на @3 = -ga qaramay
* обя́зан @3 = majbur, shart
* предупреди́ть @3 = ogohlantirmoq
* вопреки́ @4 = -ga zid, aksicha
* удиви́ться @4 = hayron bo'lmoq
* разуме́ется @5 = albatta
* угова́ривать @6 = ko'ndirmoq
* стра́нный @7 = g'alati
* графа́ @8 = ustun (jadvalda)
* напро́тив @8 = qarshisida
* растеря́ться @9 = dovdirab qolmoq
* поменя́ться @10 = almashmoq
* шкату́лка @11 = quticha
* вы́нуть @11 = chiqarib olmoq
* прожи́ть @12 = yashab o'tmoq
G Yon berish: хотя, несмотря на, как бы ни
> хотя + gap; несмотря на + tushum kelishigi: несмотря на дождь; вопреки + jo'nalish: вопреки страхам.
> «Qancha ... -masin»: как бы ни + o'tgan zamon: Как бы трудно ни было, я продолжу. Что бы ни случилось — nima bo'lsa ham.
x ___ на дождь, мы пошли гулять. | Несмотря | Хотя | Вопреки
x Как бы трудно ___ было, не сдавайся. | ни | не | и
x ___ он устал, он продолжал работать. | Хотя | Несмотря | Вопреки
x Что бы ни ___, звони мне. | случилось | случится | случиться
q Что стало лучшим доказательством? | Ошибка в списке | Паспорт Розы | Фотография вагона
q Зачем девочки поменялись пуговицами? | Чтобы не потеряться | Для игры | Пуговица сломалась
s Bahsda yon berishni mashq qiling: Хотя вы правы в том, что ..., я всё же считаю ...
w Qiyinchilikka qaramay erishgan natijangiz: 150 so'z. => Как бы громко я ни обещала себе начать с понедельника, понедельник всегда побеждал. Хотя у меня были и учебники, и время по вечерам, я находила причины. Однажды сын спросил, почему я учу его не сдаваться, а сама сдаюсь. Что бы я ни ответила, это звучало бы глупо. Несмотря на усталость, в тот же вечер я открыла тетрадь. Вопреки ожиданиям, первые недели оказались не самыми трудными. Труднее было потом, когда исчезла новизна. Сколько бы слов я ни учила, казалось, что их всё равно мало. И всё же через полгода я поймала себя на том, что ругаю чайник по-русски. Каким бы смешным ни был этот успех, я запомнила дату. Теперь, что бы ни случилось, я занимаюсь десять минут. Понедельник больше не имеет значения.

# B2|Kimdir, nimadir|🌫️|Noaniqlik va ishorani nozik beraman
N: Кто́-то из сосе́дей предложи́л устро́ить пра́здник, и никто́ уже́ не по́мнит кто. = Qo'shnilardan kimdir bayram uyushtirishni taklif qildi, kimligini endi hech kim eslamaydi.
N: Ка́ждый до́лжен был принести́ что́-нибудь: еду́, стул и́ли хоро́шую исто́рию. = Har kim biror narsa olib kelishi kerak edi: ovqat, stul yoki yaxshi hikoya.
N: Бори́с Ильи́ч ко́е-что скрыва́л, э́то бы́ло ви́дно по его́ уса́м. = Boris Ilich allanimani yashirardi, bu mo'ylovidan bilinib turardi.
D: Ко́е-кто ско́ро узна́ет ко́е-что, — повторя́л он и подми́гивал. = «Ba'zilar tez orada ba'zi narsalarni biladi», der va ko'z qisardi.
N: Почему́-то чина́ру укра́сили не ла́мпочками, а ча́йниками. = Negadir chinorni chiroqlar bilan emas, choynaklar bilan bezashdi.
N: Ока́зывается, где́-то в Япо́нии так де́лают. И́ли нигде́ не де́лают. = Yaponiyaning qayeridadir shunday qilisharkan. Yoki hech qayerda qilishmaydi.
A: Ма́ма, е́сли кто́-нибудь спро́сит, э́то была́ моя́ иде́я! = Oyi, birortasi so'rasa, bu mening g'oyam edi!
N: Я пригласи́ла Ли́дию Семёновну, не сли́шком наде́ясь, что она́ когда́-нибудь вы́йдет из архи́ва. = Lidiya Semyonovnani taklif qildim, garchi arxivdan qachondir chiqishiga unchalik umid qilmasam ham.
N: Она́ пришла́ в кра́сном пла́тье, и како́й-то студе́нт от удивле́ния урони́л таре́лку. = U qizil ko'ylakda keldi, allaqaysi talaba hayratdan tarelkani tushirib yubordi.
N: Вдруг Бори́с Ильи́ч постуча́л ло́жкой по ча́йнику. = To'satdan Boris Ilich choynakni qoshiq bilan chertdi.
D: Я здесь живу́ пятьдеся́т лет и ни ра́зу никому́ не сказа́л, что в моём подва́ле ко́е-что стои́т. = Bu yerda ellik yil yashayman va yerto'lamda nimadir turganini biror marta hech kimga aytmaganman.
N: Он говори́л негро́мко, но ча́йники почему́-то переста́ли звене́ть. = U past ovozda gapirardi, lekin choynaklar negadir jiringlashdan to'xtadi.
* предложи́ть @1 = taklif qilmoq
* устро́ить @1 = uyushtirmoq
* скрыва́ть @3 = yashirmoq
* усы́ @3 = mo'ylov
* подми́гивать @4 = ko'z qismoq
* укра́сить @5 = bezamoq
* ла́мпочка @5 = chiroq, lampochka
* почему́-то @5 = negadir
* пригласи́ть @8 = taklif qilmoq (mehmonga)
* наде́яться @8 = umid qilmoq
* когда́-нибудь @8 = qachondir
* пла́тье @9 = ko'ylak
* удивле́ние @9 = hayrat
* урони́ть @9 = tushirib yubormoq
* таре́лка @9 = tarelka
* ло́жка @10 = qoshiq
* ни ра́зу @11 = biror marta ham
* звене́ть @12 = jiringlamoq
* ко́е-что @3 = ba'zi narsa
G -то, -нибудь, кое-
> кто-то: aniq bir odam, lekin kimligini bilmayman: Кто-то звонил. кто-нибудь: farqi yo'q, istagan: Позови кого-нибудь.
> Savol, buyruq, kelajakda ko'pincha -нибудь. кое-кто: bilaman, lekin aytmayman.
> Inkorda ikki inkor: никто ничего никому не сказал.
x ___ звонил, пока тебя не было. | Кто-то | Кто-нибудь | Никто
x Купи ___ к чаю, что хочешь. | что-нибудь | что-то | ничего
x Я ___ тебе купила, но это секрет! | кое-что | что-нибудь | ничего
x Он ___ никому не сказал. | ничего | что-то | чего-нибудь
q Чем украсили чинару? | Чайниками | Лампочками | Цветами
q Что скрывал Борис Ильич? | Что-то в своём подвале | Своё имя | Письмо Карима
s Bir sirni ishoralar bilan ayting: кое-кто, кое-что, где-то, почему-то. Suhbatdoshingiz topsin.
w Sirli voqea boshlanishi: 150 so'z. => Кто-то каждую ночь поливал мои цветы. Сначала я думала, что идёт дождь, но асфальт оставался сухим. Я расспросила соседей. Одни пожимали плечами, другие как-то странно улыбались, но никто ничего определённого не сказал. Кое-какие подозрения у меня, конечно, были. Старик с третьего этажа почему-то перестал здороваться и куда-то спешил всякий раз, когда я выходила во двор. Я решила поставить у окна стул и дождаться. В первую ночь я уснула. Во вторую что-то звякнуло, но пока я искала очки, всё стихло. На третью ночь я увидела кого-то маленького с огромной лейкой. Это была девочка лет шести, которую я когда-то угостила яблоком. Если кто-нибудь спросит, прошептала она, скажите, что это дождь. С тех пор я всем так и говорю.

# B2|Yerto'ladagi soat|🕰️|Sonlar va aniq ma'lumotlarni erkin ishlataman
N: В подва́ле, за тремя́ замка́ми и двумяста́ми пусты́ми ба́нками, стоя́л сунду́к. = Yerto'lada, uchta qulf va ikki yuzta bo'sh banka ortida sandiq turardi.
D: Мой оте́ц получи́л его́ в ты́сяча девятьсо́т со́рок шесто́м году́ от же́нщины, у кото́рой бы́ло де́вятеро дете́й. = Uni otam bir ming to'qqiz yuz qirq oltinchi yili to'qqiz bolali ayoldan olgan.
D: Она́ продала́ всё, что име́ла, что́бы прокорми́ть их, а сунду́к отдала́ да́ром, с усло́вием. = U bolalarini boqish uchun bor narsasini sotgan, sandiqni esa bir shart bilan tekinga bergan.
D: Не открыва́ть, пока́ за ним не приду́т дво́е. = Ikki kishi kelmaguncha ochilmasin.
N: Бори́с Ильи́ч ждал двои́х се́мьдесят с ли́шним лет, вме́сте с отцо́м. = Boris Ilich otasi bilan birga ikki kishini yetmish yildan ortiq kutgan.
N: Он ни ра́зу не спроси́л нас ни о чём, потому́ что не был уве́рен, что э́то те са́мые дво́е. = U bizdan biror marta so'ramagan, chunki aynan o'sha ikki kishi ekaniga ishonchi komil bo'lmagan.
N: Кари́м и Ве́ра Па́вловна откры́ли кры́шку в четы́ре руки́. = Karim va Vera Pavlovna qopqoqni to'rt qo'llab ochishdi.
N: Внутри́ лежа́ло де́вять пар ва́режек, свя́занных из одно́й и той же се́рой ше́рсти. = Ichida bir xil kulrang jundan to'qilgan to'qqiz juft qo'lqop yotardi.
N: Под ни́ми была́ тетра́дь с имена́ми: да́ты рожде́ния, рост, разме́р о́буви, кто чего́ бои́тся. = Ular ostida ismlar yozilgan daftar bor edi: tug'ilgan sanalar, bo'y, oyoq kiyim o'lchami, kim nimadan qo'rqishi.
N: На после́дней страни́це бы́ло полторы́ строки́. = Oxirgi sahifada bir yarim satr bor edi.
N: Е́сли вы чита́ете э́то вдвоём, зна́чит, я всё сде́лала пра́вильно. = «Agar buni ikkovlashib o'qiyotgan bo'lsangiz, demak, hammasini to'g'ri qilibman».
N: В тот ве́чер, без че́тверти де́вять, ста́рые часы́ на стене́ Ве́ры Па́вловны пошли́. = O'sha oqshom, soat o'n beshta kam to'qqizda, Vera Pavlovnaning devoridagi eski soat yurib ketdi.
A: Я их завела́, — призна́лась мне пото́м Ами́на. — Но ты никому́ не говори́. = «Uni men buragandim, — tan oldi keyin Amina. — Lekin hech kimga aytmang».
* ба́нка @1 = banka
* получи́ть @2 = olmoq (qabul qilmoq)
* прокорми́ть @3 = boqmoq
* да́ром @3 = tekinga
* усло́вие @3 = shart
* с ли́шним @5 = -dan ortiq
* тот са́мый @6 = aynan o'sha
* кры́шка @7 = qopqoq
* па́ра @8 = juft
* ва́режки @8 = qo'lqop (bir barmoqli)
* связа́ть @8 = to'qimoq
* шерсть @8 = jun
* рост @9 = bo'y
* разме́р @9 = o'lcham
* полтора́ @10 = bir yarim
* строка́ @10 = satr
* вдвоём @11 = ikkovlashib
* че́тверть @12 = chorak
* призна́ться @13 = tan olmoq, iqror bo'lmoq
G Sonlarning turlanishi va jamlovchi sonlar
> Sonlar ham turlanadi: три – трёх – трём – тремя; пять – пяти – пятью; двести – двумястами.
> Jamlovchi: двое, трое, четверо ... девятеро: bolalar, erkaklar va juft narsalar bilan: двое детей, трое суток.
> вдвоём, втроём — ikkovlashib. Yil: в тысяча девятьсот сорок шестом году: faqat oxirgi so'z turlanadi.
x У неё ___ детей. | трое | троих | тремя
x Мы говорили о ___ книгах. | трёх | три | тремя
x Это было в две тысячи ___ году. | десятом | десять | десятый
x Мы гуляли ___, я и сестра. | вдвоём | двое | двух
q Почему сундук нельзя было открывать? | Нужно было дождаться двоих | Потеряли ключ | Он был пустой
q Почему пошли часы? | Их завела Амина | Случилось чудо | Их починил Карим
s Oilangiz haqida raqamlar bilan: tug'ilgan yillar, yosh, bo'y, bolalar soni. To'liq o'qing.
w Raqamlarga boy qisqa hisobot: 150 so'z. => За прошедший год наш двор заметно изменился. По данным на первое января, в доме проживают сто сорок три человека, из них сорок один ребёнок. В течение года родилось трое малышей, а две семьи переехали. Собрание жильцов проводилось шесть раз, в среднем в нём участвовало около семидесяти человек, то есть примерно половина. На озеленение было потрачено четыре миллиона двести тысяч сумов. Посажено двенадцать деревьев, из которых прижились одиннадцать. Количество жалоб на шум сократилось с двадцати семи до девяти. Библиотека в первом подъезде пополнилась тремястами пятьюдесятью книгами, причём более двухсот из них подарены жильцами. К сожалению, не удалось решить вопрос с освещением: из восьми фонарей работают пять. В наступающем году планируется заменить оставшиеся три, а также провести праздник чайников, уже второй по счёту.


# C1|Rasmiy javob|📄|Rasmiy-idoraviy uslubni tushunaman va yozaman
N: Ра́дость дли́лась ро́вно до вто́рника. = Quvonch roppa-rosa seshanbagacha davom etdi.
D: В соотве́тствии с пу́нктом четы́ре вышеука́занного постановле́ния вам надлежи́т обеспе́чить до́ступ к террито́рии в тече́ние десяти́ рабо́чих дней. = Yuqorida ko'rsatilgan qarorning to'rtinchi bandiga muvofiq siz o'n ish kuni ichida hududga kirishni ta'minlashingiz lozim.
N: Я перечита́ла письмо́ три́жды и поняла́ то́лько сло́во «вам». = Xatni uch marta o'qib, faqat «sizga» so'zini tushundim.
N: Ни́на Льво́вна перевела́ его́ на челове́ческий: они́ хотя́т проложи́ть доро́гу в обхо́д реше́ния. = Nina Lvovna uni odam tiliga o'girib berdi: ular qarorni chetlab o'tib yo'l o'tkazishmoqchi.
D: Канцеля́рский язы́к, дорога́я моя́, — э́то дым. Где мно́го ды́ма, там пря́чут челове́ка. = Idora tili, azizam, bu tutun. Tutun ko'p joyda odamni yashirishadi.
N: Мы се́ли сочиня́ть отве́т, и она́ учи́ла меня́ надева́ть э́ту броню́. = Javob yozishga o'tirdik va u menga bu sovutni kiyishni o'rgatdi.
D: Не «мы про́тив», а «счита́ем приня́тие да́нного реше́ния преждевре́менным». = «Biz qarshimiz» emas, «ushbu qarorning qabul qilinishini barvaqt deb hisoblaymiz».
D: Не «вы забы́ли», а «про́сим обрати́ть внима́ние на отсу́тствие экспе́ртного заключе́ния». = «Unutibsiz» emas, «ekspert xulosasi mavjud emasligiga e'tibor qaratishingizni so'raymiz».
N: Ввиду́ изло́женного, а та́кже принима́я во внима́ние охра́нный ста́тус де́рева, про́сим приостанови́ть рабо́ты. = Bayon etilganlarni hamda daraxtning muhofaza maqomini inobatga olib, ishlarni to'xtatib turishni so'raymiz.
N: Во избежа́ние недоразуме́ний ко́пия была́ напра́влена ещё в три инста́нции. = Tushunmovchiliklarning oldini olish uchun nusxasi yana uchta idoraga yuborildi.
N: Перечи́тывая чернови́к, я с удивле́нием заме́тила, что мне э́то нра́вится. = Qoralamani qayta o'qirkanman, bu menga yoqayotganini hayrat bilan payqadim.
N: В э́тих ледяны́х фра́зах была́ своя́ му́зыка: тяжёлая, как шаги́ в пусто́м коридо́ре. = Bu muzdek iboralarning o'z musiqasi bor edi: bo'sh yo'lakdagi qadamlardek og'ir.
N: Отве́т пришёл че́рез де́вять дней и состоя́л из одного́ предложе́ния. = Javob to'qqiz kundan keyin keldi va bitta gapdan iborat edi.
D: Рабо́ты приостано́влены до выясне́ния обстоя́тельств. = Holatlar aniqlangunga qadar ishlar to'xtatib turiladi.
* в соотве́тствии с @2 = -ga muvofiq
* пункт @2 = band
* постановле́ние @2 = qaror
* надлежи́т @2 = lozim
* обеспе́чить @2 = ta'minlamoq
* до́ступ @2 = kirish imkoni
* в тече́ние @2 = davomida, ichida
* в обхо́д @4 = chetlab o'tib
* сочиня́ть @6 = to'qimoq, yozmoq
* преждевре́менный @7 = barvaqt
* отсу́тствие @8 = yo'qlik
* заключе́ние @8 = xulosa
* ввиду́ @9 = sababli
* принима́ть во внима́ние @9 = inobatga olmoq
* приостанови́ть @9 = to'xtatib turmoq
* во избежа́ние @10 = oldini olish uchun
* недоразуме́ние @10 = tushunmovchilik
* напра́вить @10 = yubormoq, yo'llamoq
* чернови́к @11 = qoralama
* выясне́ние @14 = aniqlash
* обстоя́тельство @14 = holat, vaziyat
G Rasmiy-idoraviy uslub
> Fe'l o'rniga ot: решить – принять решение, помочь – оказать помощь, проверить – провести проверку.
> Yasama predloglar: в соответствии с (vosita), в течение (qaratqich), ввиду, во избежание (qaratqich), согласно (jo'nalish!): согласно закону.
> Suhbatda bunday gapirish kulgili: «осуществляю приготовление супа».
x Согласно ___, парковка запрещена. | закону | закона | законом
x В ___ десяти дней (yozilishi): | течение | течении | течений
x Rasmiy variant: мы проверим | мы проведём проверку | мы глянем | мы посмотрим что там
x Во ___ ошибок прочитайте инструкцию. | избежание | избежании | избегать
q Чего на самом деле хотели чиновники? | Проложить дорогу в обход решения | Наградить жильцов | Посадить деревья
q Чем кончилась переписка? | Работы приостановили | Дерево срубили | Ответа не было
s Oddiy iltimosni ikki xil ayting: qo'shniga va hokimiyatga.
w Rasmiy ariza yozing: 180 so'z. => Начальнику управления благоустройства Каримову А. Р. от жильцов дома № 14 по улице Навои. Заявление. Настоящим доводим до Вашего сведения, что в период с 3 по 17 марта на прилегающей к дому территории проводились земляные работы, в результате которых было повреждено ограждение детской площадки. Согласно договору, подрядчик обязан был восстановить ограждение в течение пяти рабочих дней после завершения работ. Однако по состоянию на сегодняшний день восстановление не произведено, ответственное лицо не назначено. Ввиду того, что площадку ежедневно посещают дети дошкольного возраста, отсутствие ограждения создаёт угрозу их безопасности. В связи с изложенным просим: первое, обязать подрядчика устранить нарушение в кратчайшие сроки; второе, до завершения работ установить временное ограждение; третье, сообщить о принятых мерах в письменной форме. Во избежание несчастных случаев жильцы организовали дежурство, однако эта мера не может быть постоянной. Приложение: фотографии на четырёх листах, копия договора, список жильцов с подписями. Выражаем надежду на Ваше содействие и конструктивное сотрудничество. С уважением, по поручению жильцов, Рахимова З. Т. Дата, подпись.

# C1|Oshxonadagi janjal|🍵|Yuklamalar va ohang bilan jonli gaplashaman
N: Поссо́рились они́, коне́чно, из-за ерунды́. Из-за чего́ же ещё ссо́рятся родны́е лю́ди? = Albatta, arzimas narsadan urishib qolishdi. Yaqin odamlar yana nimadan ham urishardi?
V: Ты же обеща́л позвони́ть! = Qo'ng'iroq qilaman degan eding-ku!
K: Ну забы́л я, забы́л! Что ж тепе́рь, казни́ть меня́? = Xo'p, unutibman, unutibman! Endi nima, meni qatl qilasanmi?
V: Да ра́зве в звонке́ де́ло? Ты и тогда́ так говори́л: че́рез ме́сяц. = Gap qo'ng'iroqdami axir? O'shanda ham shunday degan eding: bir oydan keyin.
N: Ста́ло слы́шно, как ка́пает тот са́мый кран. = O'sha jo'mrakning tomchilashi eshitilib qoldi.
N: Вот оно́, поду́мала я. Вот о чём они́ молча́ли с са́мого ле́та. = «Mana, — deb o'yladim. — Yozdan beri nima haqida jim yurishgan ekan».
K: Ведь я писа́л тебе́, что задержу́сь. Неуже́ли не дошло́? = Kechikaman deb yozgan edim-ku. Nahotki yetib bormagan bo'lsa?
V: Письмо́-то дошло́. Э́то ты не дошёл. = Xat-ku yetib keldi. O'zing yetib kelmading.
N: Он хоте́л что́-то возрази́ть, да так и оста́лся с откры́тым ртом. = U nimadir demoqchi bo'ldi-yu, og'zi ochiq qolaverdi.
K: Сты́дно мне бы́ло, Ве́рочка. Четы́ре го́да! С каки́ми глаза́ми приду́? = Uyaldim, Verajon. To'rt yil-a! Qaysi yuz bilan boraman?
V: Да хоть бы и с таки́ми! Лишь бы пришёл. = Qaysi yuz bilan bo'lsa ham! Kelsang bo'ldi edi.
N: И́менно в э́ту мину́ту Ами́на вошла́ на ку́хню и попроси́ла бутербро́д. = Xuddi shu daqiqada Amina oshxonaga kirib, buterbrod so'radi.
N: Хлеб ре́зали вдвоём, мо́лча, и, по-мо́ему, наре́зали челове́к на де́сять. = Nonni ikkovlashib, indamay kesishdi va, menimcha, o'n kishilik kesib tashlashdi.
V: Ешь уж, го́ре моё, — сказа́ла она́ бра́ту. И э́то бы́ло проще́ние. = «Yeb ol endi, sho'rim, — dedi u akasiga. Bu esa kechirim edi».
* ерунда́ @1 = arzimas narsa
* родны́е лю́ди @1 = yaqin odamlar
* казни́ть @3 = qatl qilmoq
* в чём де́ло @4 = gap nimada
* ка́пать @5 = tomchilamoq
* ведь @7 = axir, -ku
* неуже́ли @7 = nahotki
* задержа́ться @7 = kechikib qolmoq
* возрази́ть @9 = e'tiroz bildirmoq
* с каки́ми глаза́ми @10 = qaysi yuz bilan
* хоть бы и @11 = bo'lsa ham
* лишь бы @11 = -sa bo'ldi
* и́менно @12 = aynan
* бутербро́д @12 = buterbrod
* ре́зать @13 = kesmoq
* го́ре @14 = g'am, qayg'u
* проще́ние @14 = kechirim
* мо́лча @6 = indamay
* дойти́ @7 = yetib bormoq
G Yuklamalar: же, ведь, -то, разве, неужели, уж
> же = -ku, axir (e'tiroz, ravshan narsa): Ты же обещал! ведь = axir (sabab, eslatma). разве = shubha, неужели = kuchli hayrat.
> -то ajratib ko'rsatadi: Письмо-то дошло (xat-ku yetdi, lekin...). лишь бы = faqat ... bo'lsa bo'ldi.
> So'z tartibi ham ma'no beradi: eng muhim axborot gap oxirida: Забыл я — Я забыл.
x Ты ___ знаешь, что я не люблю кофе! | же | ли | бы
x ___ ты сам это сделал? Не может быть! | Неужели | Ведь | Уж
x Не важно как, ___ приехал. | лишь бы | ведь | разве
x Деньги-___ есть, времени нет. | то | же | ли
q Из-за чего на самом деле была ссора? | Из-за старой обиды | Из-за хлеба | Из-за Амины
q Как Вера Павловна простила брата? | Накормила его | Написала письмо | Заплакала
s Oilaviy bahs sahnasini ikki ovozda o'ynang: же, ведь, разве, неужели yuklamalarini ishlating.
w Dialog yozing: 180 so'z, jonli so'zlashuv uslubida. => — Ты опять купил дыню? — Ну купил. А что такого? — Так ведь на балконе ещё три лежат! — Так те были вчерашние, а эта сегодняшняя. — Сафар, у нас же двое детей, а не футбольная команда. — Да ты понюхай сначала! Понюхай! — Не буду я ничего нюхать. Куда я её положу, скажи на милость? — Да хоть под кровать. — Под кроватью арбуз. — Какой ещё арбуз? — Твой. Прошлогодний, наверное. — Неужели забыли? — Не забыли, а кое-кто обещал отнести соседям. — Ну вот, опять я виноват. Дыню-то возьмёшь? — Давай уж сюда. Тяжёлая какая... И пахнет-то как! — Вот! А я что говорил? — Говорил он. Нож подай. И детей зови. И соседей заодно. — Всех? — А кто всё это есть будет, я, что ли? — Мам, а почему папа дыню купил, у нас же есть! — Потому что папа твой, сынок, человек широкой души и узкого балкона. — Так я пошёл за хлебом? — Иди. И чтобы никаких дынь! — А если маленькую? — Сафар!

# C1|Aytilmagan gap|🌉|Infinitiv va fe'l turlarining nozik ma'nolarini farqlayman
N: Быть беде́, говори́ла моя́ ба́бушка, когда́ молоко́ убега́ло два́жды за у́тро. = «Kulfat bo'ladi», derdi buvim, sut bir tongda ikki marta toshsa.
N: Молоко́ убежа́ло два́жды, и ро́вно в де́сять позвони́ла Ро́за. = Sut ikki marta toshdi va roppa-rosa soat o'nda Roza qo'ng'iroq qildi.
N: Она́ проси́ла не приезжа́ть. Не «не прие́хать», а и́менно не приезжа́ть, и я услы́шала ра́зницу. = U kelmasligimizni so'radi. Bir martalik emas, umuman kelmaslikni, va men farqini eshitdim.
R: Я всю жизнь прожила́ сестро́й челове́ка, кото́рого не по́мню, — сказа́ла она́. — Мне бы само́й с э́тим разобра́ться. = «Umr bo'yi eslay olmaydigan odamimga singil bo'lib yashadim, — dedi u. — Avval o'zim buni anglab olsam».
N: Ве́ра Па́вловна собрала́сь бы́ло е́хать, но села́ на чемода́н и сняла́ плато́к. = Vera Pavlovna yo'lga chiqmoqchi bo'lib turgan edi-yu, jomadonga o'tirib, ro'molini yechdi.
V: Не догна́ть нам её сейча́с. И не на́до догоня́ть. = Hozir unga yetolmaymiz. Yetish ham kerak emas.
K: Что же, ждать? Опя́ть ждать? = Nima, kutamizmi? Yana kutamizmi?
V: Ждать мы уме́ем. Нам не привыка́ть. = Kutishni bilamiz. Birinchi marta emas.
N: В ру́сском языке́ мо́жно не сде́лать, а мо́жно не де́лать, и ме́жду ни́ми це́лая про́пасть. = Rus tilida «qilolmay qolish» ham, «qilmaslik» ham bor va ular orasida butun bir jarlik yotadi.
N: Не позвони́л: хоте́л, но не вы́шло. Не звони́л: и не собира́лся. = «Не позвонил» — xohlagan, lekin bo'lmagan. «Не звонил» — niyati ham bo'lmagan.
N: Я поду́мала о Кари́ме, кото́рый четы́ре го́да не то не писа́л, не то не написа́л. = To'rt yil yozmagani yo «yozolmay qolgani» noma'lum bo'lgan Karim haqida o'yladim.
N: Мы посла́ли Ро́зе ва́режки, одну́ па́ру из девяти́, и не приложи́ли ни стро́чки. = Rozaga to'qqiz juft qo'lqopdan bittasini yubordik va bir satr ham qo'shib yozmadik.
N: Чего́ тут объясня́ть? = Nimasini tushuntirasan?
N: В ма́рте пришла́ посы́лка: в ней лежа́ла тре́тья пу́говица. = Martda posilka keldi: ichida uchinchi tugma bor edi.
* беда́ @1 = kulfat
* ро́вно @2 = roppa-rosa
* ра́зница @3 = farq
* разобра́ться @4 = anglab olmoq, hal qilmoq
* собра́ться @5 = otlanmoq, niyat qilmoq
* догна́ть @6 = yetib olmoq
* не привыка́ть @8 = birinchi marta emas
* про́пасть @9 = jarlik
* не вы́шло @10 = bo'lmadi, uddalanmadi
* посла́ть @12 = yubormoq
* приложи́ть @12 = qo'shib yubormoq
* стро́чка @12 = satr
* объясня́ть @13 = tushuntirmoq
* посы́лка @14 = posilka
* и́менно @3 = aynan
* бы́ло @1 = -moqchi edi-yu (yuklama)
* це́лый @9 = butun
* два́жды @1 = ikki marta
G Infinitiv ohangi va inkorda fe'l turi
> Мне не уснуть = uxlay olmayman (imkonsiz, tugallangan). Мне не спать = uxlamasligim kerak. Быть беде — muqarrarlik.
> Не звонил — umuman qilmagan. Не позвонил — kutilgan edi, lekin qilmadi.
> было: niyat uzilib qoldi: Он пошёл было, но вернулся.
x Kutilgan qo'ng'iroq bo'lmadi: Я ждала, а он так и не ___. | позвонил | звонил | позвонит
x Я ___ было уйти, но начался дождь. | собралась | собираюсь | соберусь
x Нам его уже не ___. (yetolmaymiz) | догнать | догонять | догоним
x Просьба ne tugallanmagan bo'ladi: Прошу вас не ___. | беспокоиться | побеспокоиться | беспокойтесь
q Почему Роза просила не приезжать? | Ей нужно было время | Она обиделась на Карима | Она переезжала
q Что ответила Роза на подарок? | Прислала третью пуговицу | Вернула варежки | Приехала сама
s Vaqt so'rab turgan yaqin odamga nima deysiz? Ehtiyotkor javobni 2 daqiqa mashq qiling.
w Aytilmagan gap haqida xat (yubormasangiz ham bo'ladi): 180 so'z. => Дорогая Саида! Пишу тебе письмо, которое, возможно, не отправлю. Три года назад ты не пришла на мой праздник, а я не спросила почему. Не спросить ведь проще, чем не спрашивать годами, но я как-то справилась и с тем, и с другим. Я собиралась было позвонить весной. Набрала номер, послушала гудки и положила трубку раньше, чем ты успела бы ответить. Мне казалось, что первой должна заговорить ты. Теперь мне кажется, что в ссорах нет очереди. Помнишь, как мы в детстве делили мандарин и ты всегда отдавала мне лишнюю дольку? Я тогда не благодарила, думала, так и положено. Не вернуть тех зим и того мандаринового запаха, да и не надо возвращать. Но чай-то выпить мы ещё можем. Я не прошу ничего объяснять. Мне бы только услышать, как ты смеёшься над моей пунктуацией. Если письмо всё-таки дойдёт, не отвечай сразу. Лучше приходи. Дверь у нас та же, синяя, а звонок сломан, так что стучи, как раньше: два раза коротко, один раз длинно. Твоя Зарина.

# C1|Tilning cho'ntagi|🧦|Ibora va maqollarni o'rinli ishlataman
N: Бори́с Ильи́ч утвержда́ет, что без фразеологи́змов челове́к говори́т, а с ни́ми бесе́дует. = Boris Ilichning ta'kidlashicha, iborasiz odam gapiradi, ibora bilan esa suhbat quradi.
N: Понача́лу я понима́ла их буква́льно и потому́ ча́сто попада́ла впроса́к. = Avvaliga ularni so'zma-so'z tushunardim, shuning uchun ko'p noqulay ahvolga tushardim.
D: Возьми́те себя́ в ру́ки, сказа́л он одна́жды, и я посмотре́ла на свои́ ру́ки. = Bir kuni u «O'zingizni qo'lga oling» dedi, men esa qo'llarimga qaradim.
N: Когда́ он пожа́ловался, что ему́ пове́сили лапшу́ на у́ши, Ами́на ве́жливо отвела́ глаза́. = U «quloqlarimga lag'mon osishdi» deb shikoyat qilganida, Amina odob bilan ko'zini olib qochdi.
N: Зато́ тепе́рь мы с ним не разле́й вода́. = Lekin endi u bilan juda qalinmiz.
D: Но́вая коми́ссия спустя́ рукава́ прочита́ла де́ло и пыта́ется води́ть нас за нос. = Yangi komissiya ishni nomiga o'qib chiqibdi va bizni laqillatishga urinyapti.
D: Но мы то́же не лы́ком ши́ты! = Lekin biz ham anoyi emasmiz!
N: Он был в уда́ре: за ве́чер ни ра́зу не поле́з за сло́вом в карма́н. = U juda ilhomlangan edi: butun oqshom biror marta so'z topolmay qolmadi.
N: Я запи́сывала за ним в тетра́дь, деля́ страни́цу на две коло́нки. = Uning gaplarini daftarimni ikki ustunga bo'lib yozib borardim.
N: Сле́ва: де́лать из му́хи слона́. Спра́ва: на́ша иго́лка, из кото́рой де́лают верблю́да. = Chapda: «pashshadan fil yasamoq». O'ngda: biz igna ko'rib tuya deymiz.
N: Сле́ва: цыпля́т по о́сени счита́ют. Спра́ва: то же са́мое по-узбе́кски, сло́во в сло́во. = Chapda: «jo'jani kuzda sanaydilar». O'ngda: xuddi shuning o'zbekchasi, so'zma-so'z.
N: Оказа́лось, наро́ды века́ми подгля́дывали друг у дру́га в кладо́вку. = Ma'lum bo'lishicha, xalqlar asrlar davomida bir-birining omboriga mo'ralab kelgan ekan.
N: После́дней в спи́ске стои́т фра́за, кото́рую я сочини́ла сама́, но выдаю́ за стари́нную. = Ro'yxatning oxirida o'zim to'qigan, lekin qadimiy deb ko'rsatadigan ibora turibdi.
N: Чужо́й язы́к что гость: снача́ла стесня́ется, пото́м мо́ет посу́ду. = Begona til mehmonga o'xshaydi: avval tortinadi, keyin idish yuvadi.
* утвержда́ть @1 = ta'kidlamoq
* бесе́довать @1 = suhbatlashmoq
* буква́льно @2 = so'zma-so'z
* попа́сть впроса́к @2 = noqulay ahvolga tushmoq
* взять себя́ в ру́ки @3 = o'zini qo'lga olmoq
* ве́шать лапшу́ на у́ши @4 = laqillatmoq, yolg'on gapirmoq
* ве́жливо @4 = odob bilan
* не разле́й вода́ @5 = juda qalin (do'st)
* спустя́ рукава́ @6 = nomiga, chala
* води́ть за нос @6 = laqillatmoq
* не лы́ком шит @7 = anoyi emas
* быть в уда́ре @8 = ilhomi kelgan bo'lmoq
* не лезть за сло́вом в карма́н @8 = gapga usta bo'lmoq
* коло́нка @9 = ustun
* де́лать из му́хи слона́ @10 = oshirib yubormoq
* цыпля́т по о́сени счита́ют @11 = jo'jani kuzda sanaydilar
* кладо́вка @12 = omborxona
* выдава́ть за @13 = deb ko'rsatmoq
* стари́нный @13 = qadimiy
* мыть посу́ду @14 = idish yuvmoq
G Iboralar: qachon va qanday
> Ibora bo'linmaydi va so'zma-so'z o'girilmaydi: спустя рукава = nomiga. Fe'li esa turlanadi: он водит нас за нос.
> Uslubiga qarang: вешать лапшу, не лыком шит — so'zlashuv; rasmiy xatda ishlatilmaydi.
> Bitta gapda bitta ibora yetadi: ortiqchasi kulgili bo'ladi.
x Он сделал работу ___ : везде ошибки. | спустя рукава | не покладая рук | в ударе
x Не волнуйся, ___! | возьми себя в руки | возьми руки | держи руки себе
x Ты преувеличиваешь, не делай из мухи ___. | слона | верблюда | комара
x Они всегда вместе, просто ___. | не разлей вода | как вода | вода водой
q Почему Зарина сначала попадала впросак? | Понимала фразы буквально | Плохо слышала | Не любила шутки
q Какое наблюдение она сделала? | У народов много общих образов | Русские фразы лучше | Пословицы бесполезны
s Oxirgi hafta voqealarini 5 ta ibora bilan hikoya qiling, lekin ortiqcha qo'llamang.
w Ibora haqida esse: 180 so'z. => Говорят, цыплят по осени считают. Моя мама, прожившая жизнь в городе, понимает эту пословицу как совет не торопиться. Бабушка, у которой действительно были цыплята, понимала её как арифметику. Летом их двадцать, осенью тринадцать, а планировать надо на тринадцать. По-моему, в этом и состоит сила пословицы: она даёт каждому столько, сколько он готов унести. Сегодня нас окружают советы попроще: верь в себя, думай о хорошем, двигайся вперёд. Спорить с ними невозможно, но и опереться на них нельзя, они гладкие, как витрина. Пословица же шершавая. В ней есть двор, погода, чья-то ошибка. Разумеется, пословицами можно и злоупотреблять: человек, говорящий одними поговорками, похож на дом, построенный из одних дверей. И всё-таки я завела тетрадь, куда записываю их парами, русскую и узбекскую. Иногда они совпадают слово в слово, иногда спорят. Работа и труд всё перетрут, обещает одна. Терпение, уточняет другая, это золото. Хорошо, соглашаюсь я и иду считать своих цыплят. До осени ещё далеко.

# C1|Verochka, Karimjon|🧶|So'z yasalishi orqali his va munosabatni o'qiyman
N: Ру́сские уме́ют сде́лать сло́во ма́леньким, что́бы оно́ помести́лось в ладо́нь. = Ruslar so'zni kaftga sig'adigan qilib kichraytira oladi.
N: Рука́, ру́чка, ру́ченька: одна́ рабо́тает, втора́я пи́шет, тре́тью целу́ют. = Qo'l, qo'lcha, qo'lchagina: biri ishlaydi, biri yozadi, uchinchisini o'pishadi.
N: Ве́ра Па́вловна для нача́льства, Ве́ра для по́чты, Ве́рочка для бра́та. = Boshliqlar uchun Vera Pavlovna, pochta uchun Vera, akasi uchun Verochka.
N: А когда́ она́ се́рдится на него́, он стано́вится Кари́мом Саидови́чем. = Undan jahli chiqqanda esa u «Karim Saidovich»ga aylanadi.
N: Мы де́лаем то же са́мое: Кари́мджон, Верахо́н, болажо́ним. = Biz ham xuddi shunday qilamiz: Karimjon, Veraxon, bolajonim.
N: Но береги́тесь: оди́н и тот же су́ффикс мо́жет погла́дить и уколо́ть. = Lekin ehtiyot bo'ling: bitta qo'shimcha silashi ham, sanchishi ham mumkin.
D: Ну и доми́шко, — сказа́л оди́н инспе́ктор, огля́дывая наш двор. = «Uycha ham uycha ekan», dedi bir inspektor hovlimizga ko'z yugurtirib.
N: Я уже́ доста́точно зна́ла язы́к, что́бы оби́деться. = Men tilni xafa bo'ladigan darajada bilib qolgan edim.
N: Не доми́шко, а до́мик, попра́вила я. Для кого́-то и доми́ще. = «Domishko emas, uychagina, — deb to'g'riladim. — Kimgadir ulkan uy ham».
N: Бори́с Ильи́ч пото́м неде́лю расска́зывал всем об э́том сраже́нии су́ффиксов. = Boris Ilich keyin bir hafta hammaga bu qo'shimchalar jangini aytib yurdi.
N: В тетра́ди Саода́т, на́йденной в сундуке́, я иска́ла ру́сские слова́ и нашла́ то́лько одно́. = Sandiqdan topilgan Saodatning daftaridan ruscha so'zlarni izlab, faqat bittasini topdim.
N: Ря́дом с и́менем ка́ждого из девяти́ дете́й ара́бскими бу́квами бы́ло стара́тельно вы́ведено: до́ченька, сыно́чек. = To'qqiz bolaning har birining ismi yoniga arab harflari bilan astoydil yozilgan edi: «доченька», «сыночек».
N: Еди́нственное ру́сское сло́во, кото́рое ей пона́добилось, она́ вы́учила в уменьши́тельной фо́рме. = O'ziga kerak bo'lgan yagona ruscha so'zni u erkalash shaklida o'rgangan ekan.
* помести́ться @1 = sig'moq
* целова́ть @2 = o'pmoq
* су́ффикс @6 = qo'shimcha
* погла́дить @6 = silamoq
* уколо́ть @6 = sanchmoq
* бере́чься @6 = ehtiyot bo'lmoq
* до́мик @9 = uycha
* инспе́ктор @7 = inspektor
* огля́дывать @7 = ko'z yugurtirmoq
* доста́точно @8 = yetarlicha
* сраже́ние @10 = jang
* стара́тельно @12 = astoydil
* до́ченька @12 = qizalog'im
* сыно́чек @12 = o'g'ilginam
* пона́добиться @13 = kerak bo'lib qolmoq
* уменьши́тельный @13 = kichraytirish, erkalash
* фо́рма @13 = shakl
* попра́вить @9 = to'g'rilamoq
* то же са́мое @5 = xuddi shu narsa
G Kichraytirish, erkalash va kamsitish qo'shimchalari
> Erkalash: -очк-, -еньк-, -ик, -ок: ручка, доченька, домик, сынок. Kamsitish: -ишк-: домишко, городишко. Kattalashtirish: -ищ-: домище.
> Sifatlarda ham: маленький, тёпленький, простоватый (biroz soddaroq).
> Ismlar munosabatni ko'rsatadi: Вера Павловна (hurmat), Верочка (mehr), Верка (qo'pol yoki juda yaqin).
x Mehr bilan: мама — ___ | мамочка | мамище | мамишка
x Kamsitib: город — ___ | городишко | городок милый | городище
x Juda katta uy: | домище | домик | домишко
x Hurmat bilan murojaat: | Вера Павловна | Верка | Верунчик
q Почему Зарина обиделась на инспектора? | Он пренебрежительно назвал дом | Он не поздоровался | Он сфотографировал двор
q Какое русское слово выучила Саодат? | Ласковое обращение к детям | Слово «хлеб» | Своё имя
s Oilangiz a'zolarining ismini uch xil ohangda ayting: rasmiy, oddiy, erkalab.
w «Ismim menga nima deydi»: esse, 180 so'z. => У меня пять имён, и все они одно. В паспорте я Зарина Тахировна, и там мне всегда немного холодно, как в новом пальто. Для учительницы сына я Зариночка, что означает: сейчас меня о чём-то попросят. Муж зовёт меня Зар, коротко, как свистят голубям. Мама говорит «қизим», и это даже не имя, а место, куда можно вернуться в любое время суток. А соседка Вера Павловна однажды, забывшись, назвала меня Заринушкой. Я потом искала этот суффикс в учебнике. Там было написано: ласкательный, устаревающий. Мне стало жалко, что он устаревает. Говорят, имя ничего не значит, назови хоть горшком, только в печь не ставь. Не соглашусь. По тому, как нас окликают на улице, мы за долю секунды понимаем, радоваться или бежать. Имя можно произнести так, что расправятся плечи, а можно так, что захочется его сменить. Поэтому, знакомясь с детьми, я всегда спрашиваю, как их называют дома, когда всё хорошо. Они сразу понимают вопрос. Взрослые обычно задумываются. Некоторые долго.

# C1|Harakatdagi fikr|🌀|Ko'chma ma'no va mavhum fikrni ifodalayman
N: К весне́ исто́рия вы́шла из-под на́шего контро́ля и пошла́ свое́й доро́гой. = Bahorga kelib voqea nazoratimizdan chiqib, o'z yo'lidan ketdi.
N: О на́шем дворе́ заговори́ли там, где мы никогда́ не бы́ли. = Hovlimiz haqida biz hech qachon bo'lmagan joylarda gapira boshlashdi.
N: Пи́сьма приходи́ли па́чками: кто́-то нашёл тётю, кто́-то сошёлся с бра́том по́сле двадцати́ лет молча́ния. = Xatlar taxlam-taxlam kelardi: kimdir xolasini topibdi, kimdir yigirma yillik jimlikdan keyin akasi bilan yarashibdi.
N: Оди́н режиссёр загоре́лся иде́ей снять фильм и носи́лся с ней, как ребёнок с возду́шным зме́ем. = Bir rejissyor film olish g'oyasi bilan yonib, varrak uchirgan boladek yugurib yurardi.
D: Предста́вьте: снег, по́езд, кру́пный план пу́говицы! = Tasavvur qiling: qor, poyezd, tugmaning yirik plani!
N: Ве́ра Па́вловна вы́слушала его́ и свела́ разгово́р к одному́ вопро́су. = Vera Pavlovna uni tinglab, suhbatni bitta savolga olib keldi.
V: А тишину́ вы как сни́мете? = Jimlikni qanday suratga olasiz?
N: Режиссёр ушёл в себя́, пото́м вы́шел из до́ма, пото́м верну́лся и попроси́л ча́ю. = Rejissyor o'yga cho'mdi, keyin uydan chiqdi, keyin qaytib kelib choy so'radi.
N: Мне пришло́ в го́лову, что ру́сские мы́сли всё вре́мя куда́-то хо́дят. = Xayolimga keldiki, ruslarning fikrlari doim qayergadir yuradi.
N: Прихо́дят в го́лову, вылета́ют из неё, наво́дят на други́е мы́сли, заво́дят в тупи́к. = Boshga keladi, undan uchib chiqadi, boshqa fikrlarga yetaklaydi, boshi berk ko'chaga olib kiradi.
N: Узбе́кская мысль скоре́е сиди́т и пьёт чай, пока́ её не позову́т. = O'zbekcha fikr esa ko'proq o'tirib, chaqirishguncha choy ichadi.
N: Я изложи́ла э́то Ли́дии Семёновне, ожида́я, что она́ подни́мет меня́ на смех. = Buni Lidiya Semyonovnaga aytdim, ustimdan kuladi deb kutdim.
N: Она́ же сняла́ очки́ и сказа́ла: Напиши́те об э́том. Вы перево́дите не слова́, а похо́дку. = U esa ko'zoynagini yechib, dedi: «Shu haqda yozing. Siz so'zlarni emas, yurishni tarjima qilyapsiz».
* контро́ль @1 = nazorat
* заговори́ть @2 = gapira boshlamoq
* па́чка @3 = taxlam, pachka
* сойти́сь @3 = yarashmoq, til topishmoq
* режиссёр @4 = rejissyor
* загоре́ться иде́ей @4 = g'oya bilan yonmoq
* возду́шный змей @4 = varrak
* предста́вить @5 = tasavvur qilmoq
* кру́пный план @5 = yirik plan
* вы́слушать @6 = oxirigacha tinglamoq
* свести́ к @6 = -ga olib kelmoq
* уйти́ в себя́ @8 = o'yga cho'mmoq
* прийти́ в го́лову @9 = xayolga kelmoq
* навести́ на мысль @10 = fikrga olib kelmoq
* тупи́к @10 = boshi berk ko'cha
* скоре́е @11 = ko'proq, aniqrog'i
* изложи́ть @12 = bayon qilmoq
* подня́ть на смех @12 = ustidan kulmoq
* переводи́ть @13 = tarjima qilmoq
* похо́дка @13 = yurish
G Old qo'shimchali harakat fe'llarining ko'chma ma'nosi
> Прийти к выводу (xulosaga kelmoq), выйти из себя (jahli chiqib ketmoq), войти в положение (ahvolini tushunmoq), сойти с ума, перейти к делу, обойтись без чего.
> за- boshlanish: заговорить, запеть, засмеяться. рас- ... -ся kuchayish: разговориться.
> Bular mavhum fikrning tayanchi: ilmiy va publitsistik matnda har qadamda uchraydi.
x Мы ___ к выводу, что пора уезжать. | пришли | вышли | зашли
x Он так разозлился, что вышел из ___. | себя | дома себя | ума
x Мы прекрасно ___ без машины. | обошлись | перешли | вошли
x Все вдруг ___ одновременно. (gapira boshladi) | заговорили | поговорили | договорили
q Какой вопрос задала Вера Павловна режиссёру? | Как он снимет тишину | Сколько стоит фильм | Кто сыграет её
q Что, по словам Лидии Семёновны, переводит Зарина? | Походку мысли | Документы | Чужие письма
s Til fikrlashga ta'sir qiladimi? 3 daqiqalik mulohaza: приходить к выводу, наводить на мысль, перейти к ...
w Publitsistik esse: 200 so'z, «Tilning yurishi». => Мы редко замечаем, что говорим о мыслях как о путешественниках. Идея приходит, доводы ведут, спор заходит в тупик, а докладчик, наконец, переходит к делу. В русском языке ум похож на вокзал: там всё время кто-то прибывает и отправляется. Эта картина навела меня на вопрос: одинаково ли думают люди, говорящие на разных языках? Учёные расходятся во мнениях. Одни полагают, что язык лишь одевает готовую мысль. Другие уверены, что он её кроит. Я далека от того, чтобы разрешить этот спор за одну страницу. Однако мой собственный опыт подводит меня к осторожному выводу. Когда я говорю по-узбекски, я чаще начинаю с обстоятельств и подхожу к главному кругами, как подходят к старшим. По-русски я вхожу сразу и только потом прошу разрешения. Содержание одно, но походка разная. Можно ли обойтись одним языком? Безусловно, и большинство людей живёт именно так. Но, переходя с одного на другой, замечаешь то, мимо чего проходил годами: порог, ступеньку, скрип двери. Возможно, ради этого и стоит учиться. Не для того, чтобы думать иначе, а для того, чтобы однажды услышать, как ты думаешь.

# C1|Nutq|🎙️|Ommaviy nutq so'zlayman va e'tiroz bilan ishlayman
N: Меня́ попроси́ли вы́ступить на конфере́нции, посвящённой па́мяти и го́роду. = Meni xotira va shahar mavzusiga bag'ishlangan anjumanda nutq so'zlashga taklif qilishdi.
N: В програ́мме зна́чилось: Рахи́мова, жи́тельница. Остальны́е бы́ли доктора́ нау́к. = Dasturda «Rahimova, shahar aholisi» deb yozilgan edi. Qolganlar fan doktorlari edi.
N: Уважа́емые колле́ги, начала́ я, и по за́лу прошёл лёгкий шо́рох. = «Hurmatli hamkasblar», deb boshladim, zalda yengil shivir-shivir o'tdi.
N: Позво́льте мне сра́зу оговори́ться: я не исто́рик. Я сосе́дка. = «Avvalo shuni aytib o'tay: men tarixchi emasman. Men qo'shniman».
N: Во-пе́рвых, я хоте́ла бы напо́мнить, что го́род состои́т не из зда́ний, а из обеща́ний встре́титься. = «Birinchidan, shahar binolardan emas, uchrashish va'dalaridan iborat ekanini eslatmoqchiman».
N: Во-вторы́х, и э́то, пожа́луй, гла́вное, де́рево нельзя́ пересади́ть вме́сте с те́нью. = «Ikkinchidan, va, ehtimol, eng muhimi, daraxtni soyasi bilan birga ko'chirib bo'lmaydi».
D: Прости́те, переби́л меня́ господи́н в пе́рвом ряду́, но не ка́жется ли вам, что вы подменя́ете фа́кты чу́вствами? = «Kechirasiz, — gapimni bo'ldi birinchi qatordagi janob, — sizningcha, faktlarni his-tuyg'u bilan almashtirib qo'ymayapsizmi?»
N: Благодарю́ за вопро́с. Отча́сти вы пра́вы. = «Savol uchun rahmat. Qisman haqsiz».
N: Факт тако́в: де́реву во́семьдесят три го́да, диа́метр ствола́ метр два́дцать. = «Fakt shunday: daraxt sakson uch yoshda, tanasining diametri bir metru yigirma».
N: Чу́вство таково́: под ним помеща́ются де́вять дете́й. Каку́ю из э́тих величи́н вы предлага́ете вы́черкнуть? = «His esa shunday: uning tagiga to'qqiz bola sig'adi. Shu o'lchamlardan qaysi birini o'chirib tashlashni taklif qilasiz?»
N: Кто́-то засмея́лся, кто́-то записа́л, господи́н в пе́рвом ряду́ развёл рука́ми. = Kimdir kuldi, kimdir yozib oldi, birinchi qatordagi janob qo'lini yoydi.
N: Ины́ми слова́ми, зако́нчила я, мы сохрани́ли не де́рево. Мы сохрани́ли ме́сто, где мо́жно ждать. = «Boshqacha aytganda, — deb yakunladim, — biz daraxtni emas, kutish mumkin bo'lgan joyni saqlab qoldik».
N: Аплоди́ровали недо́лго, но подняли́сь все. = Uzoq qarsak chalishmadi, lekin hamma o'rnidan turdi.
N: В коридо́ре профе́ссор попроси́л у меня́ реце́пт айво́вого варе́нья, и я поняла́, что докла́д уда́лся. = Yo'lakda professor mendan behi murabbosining tayyorlanishini so'radi va ma'ruza muvaffaqiyatli chiqqanini tushundim.
* вы́ступить @1 = nutq so'zlamoq
* посвящённый @1 = bag'ishlangan
* остальны́е @2 = qolganlar
* колле́га @3 = hamkasb
* позво́льте @4 = ruxsat bering
* оговори́ться @4 = oldindan aytib o'tmoq
* во-пе́рвых @5 = birinchidan
* напо́мнить @5 = eslatmoq
* зда́ние @5 = bino
* пожа́луй @6 = ehtimol
* тень @6 = soya
* переби́ть @7 = gapini bo'lmoq
* подменя́ть @7 = almashtirib qo'ymoq
* отча́сти @8 = qisman
* ствол @9 = tana (daraxt)
* вы́черкнуть @10 = o'chirib tashlamoq
* развести́ рука́ми @11 = qo'lini yoymoq (ilojsiz)
* ины́ми слова́ми @12 = boshqacha aytganda
* сохрани́ть @12 = saqlab qolmoq
* докла́д @14 = ma'ruza
* уда́ться @14 = muvaffaqiyatli chiqmoq
G Ommaviy nutq tuzilishi
> Ochish: Позвольте начать с ..., Сразу оговорюсь ... Tartib: во-первых, во-вторых, наконец. Izoh: иными словами, то есть. Xulosa: таким образом, подводя итог.
> E'tirozga javob: Благодарю за вопрос. Отчасти вы правы, однако ... Rad etishdan oldin tan oling.
> Ritorik savol va qarama-qarshi juftlik (не дерево, а место) fikrni esda qoldiradi.
x ___, можно сделать следующий вывод. | Таким образом | Во-первых | Однако
x Xushmuomala e'tiroz: | Отчасти вы правы, однако... | Вы ничего не понимаете. | Глупости!
x Мы сохранили не дерево, ___ память. | а | но | и
x ___ итог, хочу поблагодарить всех. | Подводя | Подвести | Подводящий
q Как Зарина ответила на критику? | Признала часть правды и задала вопрос | Обиделась и ушла | Прочитала закон
q Почему она решила, что доклад удался? | Профессор попросил рецепт | Ей дали премию | Все плакали
s 5 daqiqalik nutq so'zlang: mavzu, oldindan izoh, ikki dalil, bitta e'tirozga javob, xulosa.
w Nutq matni: 200 so'z, «Shaharga nima uchun soya kerak». => Уважаемые друзья! Позвольте начать с признания: я пришла сюда пешком и потому знаю предмет не понаслышке. От остановки до этого зала семьсот метров, и на всём пути я насчитала четыре дерева. Во-первых, тень — это здоровье. Врачи подтвердят, что летом число обмороков на открытых улицах возрастает. Во-вторых, тень — это экономика: там, где прохладно, люди останавливаются, разговаривают и покупают. Наконец, и об этом говорят реже всего, тень — это вежливость. Город, в котором негде присесть старику, плохо воспитан. Мне могут возразить, что деревья мешают транспорту, пачкают машины и требуют ухода. Отчасти это справедливо. Однако ухода требуют и дороги, но никому не приходит в голову их не строить. Иными словами, вопрос не в деньгах, а в том, кого мы считаем главным: того, кто едет, или того, кто идёт. Что же можно сделать? Не так уж мало: включить посадку деревьев в каждый строительный проект, назначить ответственных за полив и, главное, спросить жителей. Подводя итог, скажу просто: дерево, посаженное сегодня, даст тень не нам. Именно поэтому его и стоит посадить. Благодарю за внимание. Кстати, четыре дерева уже спилены наполовину. Поспешим.

# C1|Chinor ostida|🌳|Badiiy sintaksisni his qilaman va o'z uslubimda yozaman
N: Ию́нь. Ве́чер. Двор. = Iyun. Oqshom. Hovli.
N: Стол, соста́вленный из оди́ннадцати столо́в, накры́тый оди́ннадцатью скатертя́ми, ни одна́ из кото́рых не совпада́ет с сосе́дней. = O'n bitta stoldan yig'ilgan stol, ustida o'n bitta dasturxon, birortasi ham yonidagisiga o'xshamaydi.
N: Плов. Ды́ни. Ча́йники, сня́тые наконе́ц с ветве́й и верну́вшиеся к прямы́м обя́занностям. = Palov. Qovunlar. Nihoyat shoxlardan tushirilib, o'z vazifasiga qaytgan choynaklar.
N: Из девяти́ за столо́м бы́ло тро́е: Кари́м, Ве́ра и Ро́за, прие́хавшая без предупрежде́ния. = To'qqiztadan dasturxonda uchtasi bor edi: Karim, Vera va ogohlantirmay kelgan Roza.
N: Она́ вошла́ во двор, посмотре́ла на де́рево сни́зу вверх и сказа́ла пе́рвое, что пришло́ в го́лову. Не нам. Ему́. = U hovliga kirdi, daraxtga pastdan yuqoriga qaradi va xayoliga kelgan birinchi gapni aytdi. Bizga emas. Unga.
R: Вы́росло. = «O'sibdi».
N: И не бы́ло в тот ве́чер рече́й, потому́ что каки́е уж тут ре́чи. = O'sha oqshom nutqlar bo'lmadi, bunday paytda nutqqa balo bormi.
N: Был хлеб, разло́мленный на де́сять часте́й. Де́вять разобра́ли, деся́тая оста́лась лежа́ть. = O'nga bo'lingan non bor edi. To'qqiztasini olishdi, o'ninchisi qoldi.
N: Я смотре́ла на неё и ду́мала: ведь э́то обо мне. Полтора́ го́да наза́д я пришла́ в э́тот двор без еди́ного сло́ва, и мне оста́вили кусо́к. = Men unga qarab o'yladim: axir bu men haqimda-ku. Bir yarim yil oldin bu hovliga bitta so'zsiz keldim va menga bir bo'lak qoldirishgan edi.
N: Язы́к, ду́мала я, не кре́пость, кото́рую беру́т. Язы́к — э́то стол, за кото́рым подви́гаются. = «Til, — deb o'yladim, — zabt etiladigan qal'a emas. Til bu atrofida surilib joy beriladigan dasturxon».
N: Стемне́ло. Кто́-то зажёг ла́мпу. Ба́рсик, потолсте́вший и безнака́занный, спал в чемода́не. = Qorong'i tushdi. Kimdir chiroqni yoqdi. Semirib, jazosiz qolgan Barsik jomadonda uxlardi.
N: Вдруг скри́пнула кали́тка, и на поро́ге двора́ останови́лась молода́я же́нщина с ребёнком и двумя́ су́мками. = To'satdan darvozacha g'ichirladi va hovli ostonasida bola ko'targan, ikki sumkali yosh ayol to'xtadi.
N: Прости́те, сказа́ла она́ с трудо́м, подбира́я слова́. Мы но́вые. Кварти́ра де́вять. Я пло́хо говорю́ по-ру́сски. = «Kechirasiz, — dedi u so'zlarni zo'rg'a topib. — Biz yangi. To'qqizinchi kvartira. Ruschani yomon gapiraman».
N: И весь стол, все оди́ннадцать столо́в, подви́нулись. = Va butun dasturxon, o'n bitta stolning hammasi surilib joy berdi.
* соста́вить @2 = tuzmoq, yig'moq
* ска́терть @2 = dasturxon
* накры́ть @2 = dasturxon yozmoq, yopmoq
* обя́занность @3 = vazifa
* предупрежде́ние @4 = ogohlantirish
* сни́зу вверх @5 = pastdan yuqoriga
* разломи́ть @8 = sindirmoq (non)
* разобра́ть @8 = olib ketmoq, bo'lib olmoq
* кусо́к @9 = bo'lak
* кре́пость @10 = qal'a
* подви́нуться @14 = surilib joy bermoq
* стемне́ть @11 = qorong'i tushmoq
* заже́чь @11 = yoqmoq
* потолсте́ть @11 = semirmoq
* безнака́занный @11 = jazosiz qolgan
* кали́тка @12 = darvozacha
* поро́г @12 = ostona
* с трудо́м @13 = zo'rg'a, qiyinchilik bilan
* подбира́ть слова́ @13 = so'z tanlamoq
* еди́ный @9 = bitta, yagona
G Badiiy sintaksis: nominativ gaplar va parsellyatsiya
> Nominativ gaplar kadr kabi: Июнь. Вечер. Двор. Parsellyatsiya gapni bo'lib, urg'u beradi: Не нам. Ему.
> Inversiya xalqona ohang beradi: И не было в тот вечер речей.
> Ta'rif orqali metafora: Язык — это стол. Halqa: oxiri boshini takrorlaydi, faqat endi eshik ichkaridan ochiladi.
x Nominativ gap qaysi? | Ночь. Улица. Фонарь. | Ночью горит фонарь. | Наступила ночь.
x Parsellyatsiya qaysi? | Она ушла. Навсегда. | Она ушла навсегда. | Она навсегда ушла, и всё.
x Метафора qaysi? | Язык — это стол. | Язык трудный. | Язык похож на другие.
x И не ___ в тот вечер речей. | было | были | был
q Что общего у начала и конца истории? | Новая соседка приходит без языка | Дерево падает | Пропадает кот
q Чем, по мнению Зарины, является язык? | Столом, за которым подвигаются | Крепостью | Экзаменом
s Hikoyaning yakunini o'zgartirib, 3 daqiqada aytib bering: yangi kelgan ayol siz bo'lsangiz-chi?
w Badiiy tasvir: 200 so'z, nominativ gaplar va parsellyatsiya bilan. => Утро. Кухня. Свет ещё не решил, каким ему быть. Чайник молчит. Пока. На столе хлеб под полотенцем, как спящий ребёнок: дышит, если долго смотреть. Я люблю этот час за то, что от меня ничего не хотят. Ни дом. Ни телефон. Ни я сама. За стеной повернулся сын и что-то сказал во сне на своём, ещё не учебном языке. На подоконнике базилик. Три листа, четвёртый в пути. Когда-то на этом подоконнике лежал словарь, и я открывала его, как открывают дверь к незнакомым: боком, извиняясь. Теперь он стоит на полке. Стоит и скучает. Мы с ним разговариваем реже, зато на равных. Чайник вздохнул. Сейчас начнётся. Сейчас побегут минуты, носки, портфели, чья-то пропавшая тетрадь, моё вечное «быстрее». И не будет в этом дне ничего особенного. Ни подвига. Ни катастрофы. Просто день, который я проживу на трёх языках и ни на одном из них не сумею объяснить, почему мне так хорошо сейчас, у окна, с холодными ногами. А надо ли объяснять? Закипело.
`;
