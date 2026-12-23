// "Moviy daftar": one serial story from A0 to C1. Format: see parse.ts. The first option of every x and q line is the right one.
export default `
# A0|Buvimning qutisi|📦|Salomlashaman, ismimni va kimligimni aytaman
N: Hello! I am Madina. = Salom! Men Madinaman.
N: I am a mother. = Men onaman.
N: This is my son. His name is Umar. = Bu mening o'g'lim. Uning ismi Umar.
N: This is my grandmother's box. = Bu buvimning qutisi.
N: The box is old. = Quti eski.
L: Mum, what is this? = Oyi, bu nima?
N: It is a blue notebook. = Bu moviy daftar.
N: It is in English! = U ingliz tilida!
* box = quti
* old = eski, keksa
* grandmother = buvi
* notebook = daftar
* blue = moviy, ko'k
* English = ingliz tili, inglizcha
G am / is / are
> O'zbekchada «Men onaman» deymiz, inglizchada orada albatta am, is yoki are turadi: I am a mother.
> I am, he / she / it is, we / you / they are. Tezroq aytganda qisqaradi: I'm, it's, we're.
x I ___ Madina. | am | is | are
x This ___ my son. | is | am | are
x We ___ from Tashkent. | are | is | am
x The box ___ old. | is | are | am
q What is in the box? | A notebook | A cat | A cup
q What colour is the notebook? | Blue | Red | Green
s Bugun uch marta ovoz chiqarib ayting: «Hello! I am ...» va ismingizni qo'shing.
w O'zingizni 3 gapda tanishtiring: ism, kimsiz, qayerdansiz. => Hello! I am Madina. I am a mother. I am from Tashkent.

# A0|Kalit|🗝️|Narsalarni ko'rsatib, nomini aytaman
N: I open the notebook. = Men daftarni ochaman.
N: This is a page. That is a picture. = Bu sahifa. Anavi rasm.
N: The picture is small. = Rasm kichkina.
L: Mum, look! A key! = Oyi, qarang! Kalit!
N: Yes, it is an old key. = Ha, bu eski kalit.
N: The key is small and yellow. = Kalit kichkina va sariq.
L: Is it for a door? = U eshik uchunmi?
N: I don't know. = Bilmayman.
* open = ochmoq
* page = sahifa, bet
* picture = rasm
* key = kalit
* look = qaramoq
* door = eshik
* small = kichkina
G a, an, the
> Bitta, hali notanish narsa: a key. Unli tovushdan oldin: an old key.
> Ikkalamiz biladigan aniq narsa: the key. O'zbekchada bunga ko'pincha «-ni» yoki «o'sha» to'g'ri keladi.
> Yaqindagi narsa this, uzoqdagisi that.
x It is ___ old key. | an | a | are
x This is ___ page. | a | an | is
x I see a key. ___ key is small. | The | A | An
x ___ is my book here. | This | An | Are
q What is in the notebook? | A key | A pen | A letter
q Is the key big? | No, it is small | Yes, it is big | It is a door
s Uyda 5 ta narsani ko'rsatib ayting: This is a door. This is a cup.
w Stolingizdagi 3 narsani yozing. => This is a book. This is an apple. The apple is red.

# A0|Ikki qiz|📷|Oilam haqida gapira olaman
N: I have a photo. = Menda bir fotosurat bor.
N: It is a photo of two girls. = Bu ikki qizning surati.
N: One girl is my grandmother, Zaynab. = Bir qiz mening buvim, Zaynab.
N: She is twenty years old here. = Bu yerda u yigirma yoshda.
L: Who is she? = Anavi kim?
N: I don't know. She has red hair and a kind face. = Bilmayman. Uning sochi malla, yuzi mehribon.
N: They have flowers in their hands. = Ularning qo'lida gullar bor.
N: They are friends. = Ular dugona.
* photo = fotosurat
* girl = qiz
* hair = soch
* kind = mehribon
* face = yuz
* hand = qo'l
* friend = do'st, dugona
G have / has va ko'plik
> «Menda ... bor» inglizchada «I have ...»: I have a photo. She yoki he bilan has: She has red hair.
> Ko'plikda so'zga -s qo'shiladi: one girl, two girls. O'zbekchada sondan keyin ko'plik bo'lmaydi, inglizchada bo'ladi.
x I ___ a son. | have | has | am
x She ___ red hair. | has | have | is
x Two ___ | girls | girl | a girl
x We have three ___. | books | book | a book
q Who is in the photo? | Two girls | Two boys | One man
q What do they have in their hands? | Flowers | Books | Keys
s Bitta oilaviy suratni oling va uchta gap ayting: This is my ... She has ...
w Oilangiz haqida 4 gap yozing: have, has bilan. => I have a son and a daughter. My son is five. My daughter has long hair. We have a small house.

# A0|Birinchi sahifa|✉️|Oddiy gapni to'g'ri tartibda tuzaman
N: Today I read the first page. = Bugun birinchi sahifani o'qiyman.
S: My name is Eleanor. = Mening ismim Eleanor.
S: I live in Edinburgh, in Scotland. = Men Shotlandiyada, Edinburg shahrida yashayman.
S: I love tea, rain and books. = Men choyni, yomg'irni va kitoblarni yaxshi ko'raman.
S: Zaynab is my best friend. = Zaynab mening eng yaqin dugonam.
S: We make one beautiful thing together. = Biz birga bitta chiroyli narsa yasayapmiz.
N: What thing? The next page is empty! = Qanday narsa? Keyingi sahifa bo'sh!
N: I want to know. I want to learn English. = Bilishni istayman. Ingliz tilini o'rganmoqchiman.
* read = o'qimoq
* live = yashamoq
* love = yaxshi ko'rmoq, sevmoq
* rain = yomg'ir
* beautiful = chiroyli
* thing = narsa
* together = birga
* empty = bo'sh
* learn = o'rganmoq
G So'z tartibi: kim + nima qiladi + nimani
> O'zbekchada fe'l oxirida: «Men kitob o'qiyman». Inglizchada fe'l egadan keyin darrov keladi: I read a book.
> Joy va vaqt odatda oxirida: I read a book at home today.
x Men choyni yaxshi ko'raman: | I love tea. | I tea love. | Love I tea.
x Biz Toshkentda yashaymiz: | We live in Tashkent. | We in Tashkent live. | Live we in Tashkent.
x I ___ a book every day. | read | am | is
x To'g'ri gapni toping: | She makes bread at home. | She bread makes at home. | At home bread she makes.
q Where does Eleanor live? | In Edinburgh | In Tashkent | In London
q Why does Madina want to learn English? | She wants to know the secret | She has an exam | She is a teacher
s Bugun uchta narsa haqida ayting: I love ... Bolangizga ham bitta gap ayting: I love you.
w Nimani yaxshi ko'rasiz va qayerda yashaysiz? 4 gap. => I live in Tashkent. I love tea and flowers. I read books at home. I want to learn English.

# A1|Har kuni bir sahifa|☕|Kundalik ishlarimni aytib beraman
N: Every day I read one page of the blue notebook. = Har kuni moviy daftarning bir sahifasini o'qiyman.
N: I get up at six and make tea. = Soat oltida turaman va choy damlayman.
N: My husband Jasur goes to work at eight. = Erim Jasur soat sakkizda ishga ketadi.
N: Umar goes to kindergarten. = Umar bog'chaga boradi.
N: Then the house is quiet, and I sit at the kitchen table. = Keyin uy jim bo'ladi, men oshxona stoliga o'tiraman.
N: I write new words on small cards. = Yangi so'zlarni kichik kartochkalarga yozaman.
N: Sometimes I understand everything, sometimes only three words. = Ba'zan hammasini tushunaman, ba'zan faqat uchta so'zni.
N: But I never stop before the end of the page. = Lekin sahifa tugamaguncha hech qachon to'xtamayman.
N: In the evening Umar asks: What does Eleanor say today? = Kechqurun Umar so'raydi: Eleanor bugun nima deydi?
* get up = o'rnidan turmoq
* husband = er
* kindergarten = bog'cha
* quiet = jim, sokin
* sit = o'tirmoq
* word = so'z
* understand = tushunmoq
* sometimes = ba'zan
* never = hech qachon
* evening = kechqurun, oqshom
G Present Simple: odatlar
> Har doim, har kuni bo'ladigan ish: I read, we read, they read. He, she, it bilan fe'lga -s qo'shiladi: Jasur goes, Umar asks.
> Always (doim), sometimes (ba'zan), never (hech qachon) fe'ldan oldin turadi: I never stop.
x Jasur ___ to work at eight. | goes | go | going
x I ___ tea every morning. | make | makes | making
x Umar ___ a question every evening. | asks | ask | asking
x She ___. | never stops | stops never | never stop
q When does Madina get up? | At six | At seven | At eight
q What does she write on cards? | New words | Her name | Letters to Umar
s Kun tartibingizdan 4 gap ayting: I get up at ... I make ...
w Oddiy kuningizni 5 gapda yozing. => I get up at six. I pray and drink tea. My son goes to kindergarten at eight. I cook lunch. In the evening we read a book.

# A1|Nodira xola biladi|☎️|Savol beraman va javobini tushunaman
N: I call my aunt Nodira. She is my grandmother's little sister. = Nodira xolamga qo'ng'iroq qilaman. U buvimning singlisi.
N: Do you know a woman from Scotland? = Shotlandiyalik bir ayolni taniysizmi?
A: From Scotland? No, I don't. = Shotlandiyalik? Yo'q, tanimayman.
N: Her name is Eleanor. She has red hair. = Ismi Eleanor. Sochi malla.
A: Oh! Ella! Of course! = Ha-a! Ella! Albatta!
N: Where does she live now? = U hozir qayerda yashaydi?
A: I don't know, dear. But your grandmother has a big chest in my house. = Bilmayman, jonim. Lekin buvingning uyimda katta sandig'i bor.
N: A chest? What does it have inside? = Sandiq? Ichida nima bor?
A: Nobody knows. It doesn't open. We don't have the key. = Hech kim bilmaydi. U ochilmaydi. Bizda kaliti yo'q.
N: I look at the small yellow key. = Men kichkina sariq kalitga qarayman.
* call = qo'ng'iroq qilmoq, chaqirmoq
* aunt = xola, amma
* woman = ayol
* know = bilmoq, tanimoq
* of course = albatta
* dear = azizim, jonim
* chest = sandiq
* inside = ichida
* nobody = hech kim
G Savol va inkor: do / does
> Savol: Do you know her? Does she live here? Inkor: I don't know. It doesn't open.
> Does yoki doesn't kelsa, -s fe'ldan tushadi: She lives, lekin Does she live?
x ___ you know her? | Do | Does | Are
x Where ___ she live? | does | do | is
x It ___ open. | doesn't | don't | isn't
x Does she ___ tea? | like | likes | liking
q Who is Ella? | Eleanor | Nodira | Zaynab
q Why doesn't the chest open? | They don't have the key | It is empty | It is very old
s Kimgadir uchta savol bering: Do you like ...? Where do you ...? What do you ...?
w Yangi tanishingizga 4 ta savol yozing. => What is your name? Where do you live? Do you have children? Do you like tea?

# A1|Yo'lda|🚌|Hozir nima bo'layotganini aytaman
N: It is Saturday morning, and it is raining. = Shanba tongi, yomg'ir yog'yapti.
N: We are going to Aunt Nodira's house by bus. = Nodira xolaning uyiga avtobusda ketyapmiz.
N: Umar is sitting by the window and counting cars. = Umar deraza yonida o'tirib, mashinalarni sanayapti.
N: An old man is sleeping. A girl is listening to music. = Bir keksa kishi uxlayapti. Bir qiz musiqa tinglayapti.
L: Mum, what are you reading? = Oyi, nima o'qiyapsiz?
N: I am reading page nine. Listen! = To'qqizinchi sahifani o'qiyapman. Eshit!
S: Zaynab is sewing a red sun, and I am sewing a blue moon. = Zaynab qizil quyosh tikyapti, men esa moviy oy tikyapman.
N: They are making a suzani! = Ular so'zana tikishyapti!
L: Mum, the bus is stopping. We are here! = Oyi, avtobus to'xtayapti. Yetib keldik!
* window = deraza
* count = sanamoq
* sleep = uxlamoq
* listen = tinglamoq
* sew = tikmoq
* sun = quyosh
* moon = oy
* suzani = so'zana
* stop = to'xtamoq
G Present Continuous: ayni hozir
> Hozir bo'layotgan ish: am / is / are + fe'l + -ing. O'zbekcha «-yapti»: It is raining.
> Solishtiring: I read every day (odat), I am reading now (hozir).
x It ___ now. | is raining | rains | rain
x We ___ to Aunt Nodira's house. | are going | going | goes
x Look! The bus ___. | is stopping | stops | stop
x Umar ___ milk every day. | drinks | is drinking | drinking
q What is Umar doing? | He is counting cars | He is sleeping | He is reading
q What are Zaynab and Eleanor making? | A suzani | A cake | A box
s Atrofga qarang va 4 gap ayting: My son is playing. I am standing.
w Hozir uyda kim nima qilyapti? 4 gap. => I am writing. My son is playing with cars. My husband is reading. The cat is sleeping.

# A1|Deraza ostidagi sandiq|🪟|Narsa qayerda turganini aytaman
N: The chest is in the small room, under the window. = Sandiq kichik xonada, deraza ostida.
N: There is a carpet on it, and there are books next to it. = Ustida gilam, yonida kitoblar bor.
A: Be careful. It is older than me! = Ehtiyot bo'l. U mendan katta!
N: I put the key in the lock. = Kalitni qulfga solaman.
N: I turn it to the left. Nothing. = Chapga burayman. Hech narsa.
N: I turn it to the right. Click! = O'ngga burayman. Shiq!
L: It works! = Bo'ldi!
N: There is a smell of soap and old paper. = Sovun va eski qog'oz hidi keladi.
N: Between two white scarves there is something red. = Ikki oq ro'mol orasida qizil narsa bor.
N: It is half of a suzani. Only half. = Bu so'zananing yarmi. Faqat yarmi.
* under = ostida
* carpet = gilam
* next to = yonida
* careful = ehtiyotkor
* lock = qulf
* turn = buramoq, burilmoq
* left = chap
* right = o'ng, to'g'ri
* smell = hid
* between = orasida
* half = yarim
G There is / there are va joy so'zlari
> Bir joyda nimadir borligini aytish: There is a chest in the room. Ko'plikda: There are books.
> in (ichida), on (ustida), under (ostida), next to (yonida), between (orasida). Ular otdan oldin turadi.
x There ___ a carpet on the chest. | is | are | has
x There ___ books on the table. | are | is | have
x The chest is ___ the window. (ostida) | under | on | between
x The scarf is ___ two books. (orasida) | between | next | in
q Where is the chest? | Under the window | In the kitchen | Next to the door
q What does Madina find? | Half of a suzani | A new carpet | Money
s Oshxonangizni tasvirlang: There is ... There are ... kamida 4 gap.
w Bitta xonani 5 gapda tasvirlang. => There is a big window in my kitchen. There is a table under the window. There are four chairs. The tea is on the table. My phone is next to the tea.

# A1|Xatlar|💌|Miqdor va xarid haqida gaplashaman
N: There are some letters in the chest too. = Sandiqda bir nechta xat ham bor.
L: Are there any sweets? = Shirinlik bormi?
N: No, there aren't any sweets, Umar! = Yo'q, shirinlik yo'q, Umar!
A: Come and have some tea. I have bread, honey and some apricots. = Kelinglar, choy ichinglar. Non, asal va o'rik bor.
N: How many letters are there? = Nechta xat bor?
A: Twenty-three. They are all from Eleanor. = Yigirma uchta. Hammasi Eleanordan.
N: How much time do we have? = Qancha vaqtimiz bor?
A: All day, dear. Read! = Butun kun, jonim. O'qi!
S: Dear Zaynab, I don't have any red thread. Please send me some. = Aziz Zaynab, menda qizil ip yo'q. Iltimos, menga ozroq yubor.
S: The red of your market is the best red in the world. = Sizlarning bozoringizdagi qizil dunyodagi eng yaxshi qizil.
* letter = xat, harf
* sweets = shirinliklar
* honey = asal
* apricot = o'rik
* how many = nechta
* how much = qancha
* thread = ip
* send = yubormoq
* market = bozor
* world = dunyo
G some / any, much / many
> Darak gapda some: some tea. Savol va inkorda any: Are there any sweets? I don't have any thread.
> Sanaladigan narsaga how many: how many letters. Sanalmaydiganga how much: how much time, how much money.
x I have ___ apricots. | some | any | much
x There isn't ___ milk. | any | some | many
x How ___ letters are there? | many | much | any
x How ___ time do we have? | much | many | some
q How many letters are there? | Twenty-three | Thirteen | Two
q What does Eleanor need? | Red thread | Honey | A new key
s Bozorga chiqqandek ayting: How much is it? I need some ... Do you have any ...?
w Muzlatkichda nima bor, nima yo'q? 4 gap. => There is some milk. There are some eggs. There isn't any meat. I need some onions.

# A1|Maxfiy cho'ntak|🧵|Iltimos qilaman, mumkin yoki shart ekanini aytaman
A: Can you see this? There is a small pocket at the back. = Buni ko'ryapsanmi? Orqasida kichik cho'ntak bor.
N: Can I open it? = Ochsam maylimi?
A: You can, but you must be gentle. The cloth is very old. = Mayli, lekin ehtiyotkor bo'lishing kerak. Mato juda eski.
N: Inside there is one more letter. = Ichida yana bitta xat bor.
N: It is from my grandmother. She didn't send it. = U buvimdan. U buni jo'natmagan.
Z: Dear Eleanor, I can't find you. = Aziz Eleanor, seni topa olmayapman.
Z: My half is finished. = Mening yarmim tayyor.
Z: You must keep your half, and one day we must join them. = Sen o'z yarmingni saqlashing shart, bir kuni ularni birlashtirishimiz kerak.
N: I can't speak. My aunt is crying. = Gapira olmayman. Xolam yig'layapti.
N: We must find Eleanor. = Biz Eleanorni topishimiz shart.
* pocket = cho'ntak
* back = orqa
* gentle = ehtiyotkor, muloyim
* cloth = mato
* find = topmoq
* finish = tugatmoq
* keep = saqlamoq
* join = birlashtirmoq
* cry = yig'lamoq
* must = kerak, shart
G can / can't / must
> Can: qila olaman yoki mumkin. Must: shart. Ulardan keyin fe'l to siz va -s siz keladi: She can read.
> Savol: Can I open it? Can you help me? Bu xushmuomala iltimos ham.
x She ___ read English now. | can | cans | can to
x You ___ be careful! | must | musts | must to
x ___ I open the window? | Can | Must to | Am
x I ___ find my key. Where is it? | can't | mustn't | don't
q Who wrote the letter in the pocket? | Zaynab | Eleanor | Nodira
q What must they join? | Two halves of the suzani | Two letters | Two houses
s Bugun uch marta inglizcha iltimos qiling: Can you help me, please? Can I have some tea?
w Farzandingiz uchun 4 ta uy qoidasi yozing: can, can't, must. => You must wash your hands. You can play after dinner. You can't watch cartoons at night. You must be kind to your friends.

# A2|1974-yil yozi|☀️|O'tgan voqeani hikoya qilaman
N: That week I read all twenty-three letters. = O'sha hafta yigirma uchta xatning hammasini o'qidim.
N: Eleanor came to Tashkent in the summer of 1974 with a group of students. = Eleanor 1974-yil yozida bir guruh talabalar bilan Toshkentga kelgan ekan.
N: She got lost in the old town on her first day. = Birinchi kuniyoq eski shaharda adashib qolibdi.
N: A girl with two long plaits found her near a tea house. = Ikki uzun sochi o'rilgan bir qiz uni choyxona yonida topibdi.
N: They didn't have a common language, so they drew pictures. = Umumiy tillari yo'q edi, shuning uchun rasm chizishibdi.
N: Zaynab took her home, and her mother gave them hot bread. = Zaynab uni uyiga olib bordi, onasi ularga issiq non berdi.
N: Eleanor saw a suzani on the wall and fell in love with it. = Eleanor devordagi so'zanani ko'rib, unga mahliyo bo'lib qoldi.
N: They decided to make one together. = Ular birga bittasini tikishga qaror qilishdi.
N: They sat under the mulberry tree every evening and talked with their needles. = Har oqshom tut daraxti tagida o'tirib, igna bilan suhbatlashishdi.
N: At the end of August, Eleanor went home with her half. = Avgust oxirida Eleanor o'z yarmi bilan uyiga qaytdi.
* get lost = adashib qolmoq
* near = yaqinida
* common = umumiy
* draw @5 = chizmoq
* wall = devor
* decide = qaror qilmoq
* mulberry = tut
* needle = igna
* summer = yoz
* student = talaba
G Past Simple: o'tgan zamon
> Oddiy fe'llarga -ed: decided, talked. Eng ko'p ishlatiladiganlari esa o'zgaradi: come – came, go – went, see – saw, take – took, give – gave, find – found.
> Shakl hamma shaxsda bir xil: I went, she went, they went. Faqat be: I was, we were.
x She ___ to Tashkent in 1974. | came | come | comed
x They ___ pictures. | drew | draw | drawed
x Zaynab ___ her in the old town. | found | finded | find
x We ___ happy that summer. | were | was | did
q How did the girls talk at first? | They drew pictures | They spoke Russian | They wrote letters
q What did Eleanor take home? | Her half of the suzani | The whole suzani | A tree
s Kechagi kuningizdan 5 gap ayting: Yesterday I went ... I saw ...
w Bolaligingizdagi bir yoz haqida 6 gap yozing. => When I was ten, I spent the summer in the village. We got up early. I helped my grandfather in the garden. We ate apricots from the tree. In the evening he told us stories. I was very happy.

# A2|Qaytgan xat|📮|O'tmish haqida savol beraman
N: I had so many questions for my aunt. = Xolamga savollarim juda ko'p edi.
N: Did Grandmother ever talk about her? = Buvim u haqida hech gapirganmi?
A: She did, but only once. She didn't like to talk about it. = Gapirgan, lekin faqat bir marta. Bu haqda gapirishni yoqtirmasdi.
N: Why did the letters stop? = Nega xatlar to'xtab qoldi?
A: I was a child then. I remember one morning in 1979. = O'shanda bola edim. 1979-yilning bir tongini eslayman.
A: The postman brought back her own letter. There was a stamp on it. = Pochtachi uning o'z xatini qaytarib keldi. Ustida muhr bor edi.
N: What did it say? = Unda nima deb yozilgan edi?
A: It said: address unknown. She waited all winter, but nothing came. = «Manzil noma'lum». Butun qish kutdi, lekin hech narsa kelmadi.
N: Did she try again? = Yana urinib ko'rdimi?
A: She wrote four more letters. They all came back. = Yana to'rtta xat yozdi. Hammasi qaytib keldi.
A: After that she locked the chest and hid the key. = Shundan keyin sandiqni qulfladi va kalitni yashirdi.
* question = savol
* remember = eslamoq
* postman = pochtachi
* bring @6 = olib kelmoq
* stamp = muhr, marka
* address = manzil
* unknown = noma'lum
* wait = kutmoq
* winter = qish
* try = urinib ko'rmoq
* hide = yashirmoq
G Did: o'tgan zamonda savol va inkor
> Savolda did oldinga chiqadi, fe'l esa asl holiga qaytadi: She waited, lekin Did she wait? Why did it stop?
> Inkor: didn't + fe'lning asl shakli: She didn't like it. Be fe'lida did kerak emas: Was she sad?
x ___ she wait for a letter? | Did | Was | Does
x Why did the letters ___? | stop | stopped | stopping
x She ___ talk about it. | didn't | wasn't | doesn't
x What ___ on the envelope? | was | did | were
q What happened in 1979? | Zaynab's letter came back | Eleanor visited Tashkent | Zaynab lost the key
q How many more letters did she write? | Four | One | Twenty-three
s Onangiz yoki xolangizdan yoshligi haqida so'rang, avval savollarni inglizcha aytib ko'ring: Where did you ...? What did you ...?
w Keksa qarindoshingizga 5 ta savol yozing, o'tgan zamonda. => Where did you grow up? What did you play? Did you like school? When did you meet Grandfather? Were you happy?

# A2|Reja|📝|Rejalarim va va'dalarimni aytaman
N: That night I told Jasur everything. = O'sha kecha Jasurga hammasini aytib berdim.
N: I'm going to find her, I said. = «Men uni topaman», dedim.
J: How? The world is big. = Qanday qilib? Dunyo katta.
N: I'm going to look for her family on the internet. = Oilasini internetdan qidirmoqchiman.
N: I'm going to write to museums and libraries in Edinburgh. = Edinburgdagi muzey va kutubxonalarga yozmoqchiman.
J: You'll need good English for that. = Buning uchun yaxshi ingliz tili kerak bo'ladi.
N: Then I'll study every day. Ten minutes, but every day. = Unda har kuni o'qiyman. O'n daqiqa, lekin har kuni.
J: I'll put Umar to bed, and you'll have a quiet hour. = Umarni men uxlataman, senda jim bir soat bo'ladi.
L: I will help too! I'll be the postman! = Men ham yordam beraman! Men pochtachi bo'laman!
N: What will happen? Maybe nothing. Maybe everything. = Nima bo'ladi? Balki hech narsa. Balki hammasi.
* tell @1 = aytib bermoq
* look for = qidirmoq
* library = kutubxona
* museum = muzey
* need = kerak bo'lmoq
* study = o'qimoq, o'rganmoq
* hour = soat
* happen = sodir bo'lmoq
* maybe = balki
* everything = hamma narsa
G going to va will
> Oldindan qilingan reja: am / is / are going to: I'm going to write to the museum.
> Hozirgina qilingan qaror, va'da yoki taxmin: will: I'll help you! You'll need good English.
x I decided yesterday: I ___ write to a museum. | am going to | will to | go to
x The phone is ringing. I ___ answer it! | 'll | am going | going
x She ___ going to study every day. | is | will | are
x Don't worry, everything ___ fine. | will be | will | is going
q What is Madina going to do? | Write to museums and libraries | Travel tomorrow | Sell the suzani
q How will Jasur help? | He will put Umar to bed | He will write the letters | He will buy a ticket
s Yaqin kishingizga shu haftalik rejangizni ayting: This week I'm going to ...
w Til o'rganish rejangizni 5 gapda yozing. => I'm going to study every morning. I'll read one page a day. My husband will help me. On Fridays I'm going to rest. In a year I will speak English.

# A2|Qaysi biri yorqinroq?|🎨|Narsalarni solishtiraman
N: I took our half to a teacher of embroidery, Mrs Rahima. = Biz tomondagi yarmini kashtachilik ustozi Rahima opaga olib bordim.
N: She was older than my aunt, but her eyes were sharper than mine. = U xolamdan katta edi, lekin ko'zi menikidan o'tkir edi.
R: This is the finest work I have in my hands this year. = Bu yil qo'limga tushgan eng nafis ish shu.
R: Look, the red is brighter than the blue. The red is ours, the blue is foreign. = Qarang, qizil ko'kdan yorqinroq. Qizili o'zimizniki, ko'ki chetdan.
N: Is it more valuable than a new one? = Yangisidan qimmatroqmi?
R: Much more valuable. And the most interesting thing is here, in the corner. = Ancha qimmat. Eng qizig'i mana bu yerda, burchakda.
R: Most women leave a small mistake. Only God is perfect, they say. = Ko'p ayollar kichik bir xato qoldiradi. Mukammallik faqat Allohga xos, deyishadi.
R: But this mistake is as big as my hand. It is not a mistake. = Lekin bu xato kaftimdek katta. Bu xato emas.
N: Then what is it? = Unda nima?
R: Letters, my dear. English letters. E and Z. = Harflar, qizim. Inglizcha harflar. E va Z.
* embroidery = kashtachilik, kashta
* eye = ko'z
* sharp = o'tkir
* fine = nafis, yaxshi
* bright = yorqin
* foreign = chet elga oid
* valuable = qimmatli
* corner = burchak
* mistake = xato
* perfect = mukammal
* leave = qoldirmoq, ketmoq
G Solishtirish: -er, more, the most
> Qisqa so'z: old – older – the oldest. Uzun so'z: valuable – more valuable – the most valuable.
> «-dan» o'rnida than: older than my aunt. Tenglik: as big as my hand. Istisno: good – better – best, bad – worse – worst.
x The red is ___ than the blue. | brighter | more bright | brightest
x It is the ___ interesting thing here. | most | more | much
x She is older ___ me. | than | from | as
x My tea is ___ than yours. (yaxshiroq) | better | gooder | more good
q What did Mrs Rahima find in the corner? | The letters E and Z | A hole | A date
q Which colour is brighter? | Red | Blue | They are the same
s Ikki narsani solishtiring: bozor va supermarket. Kamida 4 gap: cheaper than, better than.
w Shahar va qishloqni 5 gapda solishtiring. => The city is noisier than the village. The air in the village is cleaner. Houses in the city are more expensive. The village is the quietest place I know. But the city is more interesting for me.

# A2|Birinchi elektron xat|💻|Xat yozaman, yo'l-yo'riq so'rayman
N: There were too many Eleanors in Edinburgh and too little information. = Edinburgda Eleanorlar haddan tashqari ko'p, ma'lumot esa juda oz edi.
N: I had a first name, a few letters and an old photo. = Menda faqat ism, bir nechta xat va eski surat bor edi.
N: So I wrote to a small museum of textiles. = Shuning uchun kichik to'qimachilik muzeyiga yozdim.
N: It took me three evenings and a lot of tea. = Bunga uch oqshom va ko'p choy ketdi.
N: Dear Sir or Madam, my English is not very good yet, but my question is important. = Hurmatli janob yoki xonim, inglizcham hali unchalik yaxshi emas, lekin savolim muhim.
N: I am looking for a woman called Eleanor. = Men Eleanor ismli ayolni qidiryapman.
N: In 1974 she made half of a suzani with my grandmother. = 1974-yilda u buvim bilan so'zananing yarmini tikkan.
N: I have enough photos to show you. I can send a few if you like. = Ko'rsatish uchun yetarlicha suratim bor. Istasangiz, bir nechtasini yuboraman.
N: Thank you for your time. Yours faithfully, Madina. = Vaqtingiz uchun rahmat. Hurmat bilan, Madina.
N: I read it one more time, closed my eyes and pressed Send. = Yana bir bor o'qib chiqdim, ko'zimni yumdim va «Yuborish»ni bosdim.
* information = ma'lumot
* a few = bir nechta
* a lot of = ko'p
* textile = to'qimachilik, mato
* important = muhim
* called = ismli, deb ataladigan
* enough = yetarli
* show = ko'rsatmoq
* close = yopmoq
* press = bosmoq
* yet = hali
G too, enough, a few, a little
> Too: haddan tashqari: too many people, too little time. Enough: yetarli: enough photos; sifatdan keyin: good enough.
> Sanaladigan: a few letters, many. Sanalmaydigan: a little time, much.
x There were too ___ names. | many | much | few of
x I have ___ letters. (bir nechta) | a few | a little | much
x My English isn't good ___. | enough | too | many
x Can I have ___ water? (ozgina) | a little | a few | many
q Who did Madina write to? | A textile museum | Eleanor | The police
q How long did the letter take? | Three evenings | Ten minutes | A month
s Biror joyga qo'ng'iroq qilayotgandek ayting: Hello, I am looking for ... Can you help me?
w Muzeyga yoki do'konga qisqa rasmiy xat yozing: savol bering. => Dear Sir or Madam, I am looking for a book about old embroidery. Do you have one in your shop? How much is it? Thank you for your help. Yours faithfully, Madina.

# A2|Palov kuygan kuni|🍲|Voqea paytidagi manzarani tasvirlayman
N: Two weeks passed, and there was no answer. = Ikki hafta o'tdi, javob yo'q edi.
N: On Sunday I was cooking plov for twelve guests. = Yakshanba kuni o'n ikki mehmonga palov pishirayotgan edim.
N: The children were running around, and my mother-in-law was cutting carrots. = Bolalar chopishib yurishgan, qaynonam sabzi to'g'rayotgan edi.
N: While I was washing the rice, my phone made a sound. = Guruch yuvayotganimda telefonim ovoz chiqardi.
N: It was an email from Scotland. = Bu Shotlandiyadan kelgan xat edi.
N: My hands were wet, and I dropped the phone in the rice! = Qo'llarim ho'l edi, telefonni guruchga tushirib yubordim!
N: Umar was laughing, and I was shouting: Don't touch anything! = Umar kulardi, men esa «Hech narsaga tegma!» deb baqirardim.
N: When I finally opened the message, the onions were already burning. = Nihoyat xatni ochganimda, piyoz allaqachon kuyayotgan edi.
H: Dear Madina, my name is Helen. I work at the museum on Saturdays. = Aziz Madina, ismim Helen. Shanba kunlari muzeyda ishlayman.
H: I was looking at your photos when my hands began to shake. = Suratlaringizni ko'rayotganimda qo'llarim titray boshladi.
H: I know that blue moon. It hangs above my grandmother's bed. = Men o'sha moviy oyni bilaman. U buvimning karavoti tepasida osig'liq turibdi.
* pass = o'tmoq
* answer = javob
* guest = mehmon
* carrot = sabzi
* wash = yuvmoq
* rice = guruch
* wet = ho'l
* drop = tushirib yubormoq
* laugh = kulmoq
* shout = baqirmoq
* touch = tegmoq
* burn = kuymoq
* shake = titramoq
* hang = osilib turmoq
G Past Continuous: o'sha paytda nima bo'layotgan edi
> was / were + -ing: davom etayotgan manzara. Past Simple: uni bo'lgan voqea: I was washing the rice when my phone rang.
> While (… paytida) odatda uzun ish bilan, when qisqa voqea bilan keladi.
x I ___ plov when the email came. | was cooking | cooked | cook
x The children ___ in the yard. | were running | was running | run
x While I was washing rice, the phone ___. | rang | was ringing | rings
x She ___ the phone because her hands were wet. | dropped | was dropping | drops
q Why did Madina drop the phone? | Her hands were wet | She was angry | Umar took it
q What hangs above Helen's grandmother's bed? | The blue moon suzani | A photo of Zaynab | A clock
s Kecha soat sakkizda uyda kim nima qilayotgan edi? 4 gap ayting.
w Kulgili bir voqeani 6 gapda yozing: was -ing va when bilan. => Last week I was making bread. My son was helping me. While I was talking on the phone, he put salt in the tea. My husband came home and drank it. His face was very funny. We laughed all evening.

# A2|Ellik yil saqlangan|🌙|Hayotiy tajribam haqida gapiraman
H: I have already told my grandmother about you. = Buvimga siz haqingizda allaqachon aytdim.
N: Has she read my letter? = U xatimni o'qidimi?
H: She has read it five times. She has kept her half for fifty years. = Besh marta o'qidi. U o'z yarmini ellik yildan beri saqlab keladi.
N: I have never been so happy. = Hech qachon bunchalik baxtli bo'lmaganman.
H: Have you ever seen the other half? = Siz boshqa yarmini hech ko'rganmisiz?
N: No, I haven't. Have you got a picture? = Yo'q, ko'rmaganman. Surati bormi?
H: I have just sent you one. = Hozirgina yubordim.
N: I opened it. A blue moon, white stars and one red thread at the edge. = Ochdim. Moviy oy, oq yulduzlar va chetida bitta qizil ip.
N: Our half has the same red thread at its edge. = Bizning yarmimizning chetida ham xuddi shunday qizil ip bor.
H: She has asked me one thing: is Zaynab there? = U mendan bitta narsani so'radi: Zaynab yoningizdami?
N: I haven't answered yet. = Hali javob bermadim.
* ever = hech qachon, biror marta
* happy = baxtli
* just = hozirgina
* star = yulduz
* edge = chet, qirra
* same = xuddi shu, bir xil
* already = allaqachon
* other = boshqa
* fifty = ellik
* times = marta
G Present Perfect: natijasi hozir muhim
> have / has + fe'lning 3-shakli. Qachonligi aytilmaydi, natijasi muhim: She has read your letter.
> ever (biror marta), never (hech qachon), just (hozirgina), yet (hali). Aniq vaqt bo'lsa, Past Simple: I read it yesterday.
x I ___ never been to Scotland. | have | has | did
x She ___ your letter five times. | has read | have read | reading
x ___ you ever made a suzani? | Have | Did | Are
x I ___ her yesterday. | called | have called | has called
q How long has Eleanor kept her half? | Fifty years | Five years | Fifteen years
q What hasn't Madina answered yet? | Is Zaynab there? | Where is the key? | Who is Umar?
s Tajribangiz haqida 5 gap ayting: I have ... I have never ... Suhbatdoshingizdan so'rang: Have you ever ...?
w Hayotingizda nima qilgansiz va nima qilmagansiz? 6 gap. => I have visited Bukhara twice. I have never flown on a plane. I have learned to sew. I have read many books about history. I haven't seen the sea yet. I have just started to write in English.

# B1|Ekrandagi chehra|📱|Qachondan beri davom etayotganini aytaman
N: We agreed to have a video call on Sunday evening. = Yakshanba oqshomi videoqo'ng'iroq qilishga kelishdik.
N: I had been awake since four in the morning, although the call was at seven. = Qo'ng'iroq soat yettida bo'lsa ham, tonggi to'rtdan beri uyg'oq edim.
N: Helen's face appeared first, then an old lady in a green cardigan. = Avval Helenning yuzi, keyin yashil kofta kiygan keksa ayol ko'rindi.
E: Hello, my dear. You have her eyes. = Salom, qizim. Ko'zlaring xuddi unikidek.
N: I had prepared ten sentences, and I forgot all of them. = O'nta gap tayyorlab qo'ygandim, hammasini unutdim.
E: I have lived in this care home for three years, but I have been waiting for this call for much longer. = Bu qariyalar uyida uch yildan beri yashayman, lekin bu qo'ng'iroqni ancha uzoqroq kutdim.
N: I told her the truth, slowly and simply. = Unga haqiqatni sekin va sodda qilib aytdim.
N: Grandmother Zaynab died two years ago. = Zaynab buvim ikki yil oldin vafot etgan.
N: For a while nobody spoke. = Bir muddat hech kim gapirmadi.
E: I have been angry with her since 1979, she said at last. I thought she had stopped writing. = «Men undan 1979-yildan beri xafa edim, — dedi u nihoyat. — U yozishni to'xtatgan deb o'ylagandim».
N: She wrote to you five times. Every letter came back. = U sizga besh marta yozgan. Har bir xat qaytib kelgan.
E: Then we have both been waiting, my dear. = Unda ikkalamiz ham kutgan ekanmiz, qizim.
N: Umar put his head in front of the camera and waved. = Umar boshini kameraga suqib, qo'l siltadi.
E: And who is this gentleman? = Bu janob kim bo'ladi?
* agree = kelishmoq, rozi bo'lmoq
* awake = uyg'oq
* although = -sa ham, garchi
* appear = paydo bo'lmoq, ko'rinmoq
* prepare = tayyorlamoq
* sentence = gap
* forget = unutmoq
* care home = qariyalar uyi
* truth = haqiqat
* slowly = sekin
* die = vafot etmoq
* angry = xafa, jahli chiqqan
* at last = nihoyat
* both = ikkalasi ham
* wave = qo'l siltamoq
G since, for va Present Perfect Continuous
> Boshlangan nuqta: since 1979, since four o'clock. Davomiylik: for three years, for a long time.
> O'tmishda boshlanib, hozir ham davom etayotgan ish: have been + -ing: I have been waiting for an hour.
> Know, have, live kabi holat fe'llarida ko'pincha oddiy shakl: I have known her for years.
x I have lived here ___ 2015. | since | for | from
x She has been waiting ___ three hours. | for | since | during
x How long ___ English? | have you been learning | are you learning | do you learn
x I ___ her since we were children. | have known | know | have been knowing
q Why was Eleanor angry? | She thought Zaynab had stopped writing | Zaynab lost the suzani | Helen told her a lie
q How long has Eleanor lived in the care home? | Three years | Since 1979 | Ten years
s Ikki daqiqa gapiring: til o'rganishni qachondan beri qilyapsiz, nima o'zgardi? For ... Since ...
w Ko'pdan beri davom etayotgan bir odatingiz haqida 7-8 gap yozing. => I have been learning English for eight months. Since the spring I have read one page almost every day. At first I understood very little. Now I can follow a simple story. I have been using small cards, and they really help. My son has started to learn too. We have both become braver.

# B1|Agar yuborsak|📦|Shart va oqibat haqida gaplashaman
N: The next question was what to do with the two halves. = Keyingi savol ikki yarmi bilan nima qilish edi.
H: If you post your half, we will be able to join them here. = Agar o'z yarmingizni pochtadan yuborsangiz, bu yerda birlashtira olamiz.
A: And if it gets lost? The post has already lost five letters in this family! = Yo'qolib qolsa-chi? Pochta bu oilaning beshta xatini yo'qotib bo'lgan!
N: My aunt had a point. = Xolam haq edi.
J: Unless someone carries it by hand, I won't sleep at night. = Birov qo'lida olib bormasa, kechasi uxlay olmayman.
N: If I go, it will cost more than our car. = Men borsam, mashinamizdan ham qimmatga tushadi.
H: As soon as you decide, I will talk to the museum. = Qaror qilishingiz bilan muzey bilan gaplashaman.
H: They sometimes pay for travel if the object is important enough. = Buyum yetarlicha muhim bo'lsa, ba'zan yo'l pulini to'lashadi.
N: Before I say yes, I need to ask one person. = «Ha» deyishdan oldin bir odamdan so'rashim kerak.
N: I sat on Umar's bed that night. = O'sha kecha Umarning karavotiga o'tirdim.
N: If Mum goes far away for a week, will you be sad? = Oying bir haftaga uzoqqa ketsa, xafa bo'lasanmi?
L: I'll be sad until you come back. Then I'll be happy. = Qaytib kelguningizcha xafa bo'laman. Keyin xursand bo'laman.
N: It was the most reasonable answer I had heard all week. = Bu hafta davomida eshitgan eng oqilona javobim shu edi.
* post = pochtadan yubormoq
* be able to = qila olmoq
* have a point = haq bo'lmoq
* unless = agar ... -masa
* carry = ko'tarib olib bormoq
* cost = turmoq (narx)
* as soon as = -shi bilanoq
* pay for = pulini to'lamoq
* travel = sayohat, safar
* object = buyum
* far away = uzoqda
* until = -guncha
* reasonable = oqilona
G Birinchi shart gap va vaqt ergash gaplari
> Kelajakda real bo'lishi mumkin: If + Present, will: If you post it, we will join them.
> When, until, as soon as, before dan keyin ham will ishlatilmaydi: As soon as you decide, I will call.
> Unless = if not: Unless we hurry, we'll be late.
x If it ___, we will stay at home. | rains | will rain | rained
x I'll call you as soon as I ___. | arrive | will arrive | arrived
x ___ you study, you won't pass. | Unless | If | Until
x Wait here ___ I come back. | until | unless | while
q Why doesn't Aunt Nodira want to post the suzani? | The post has lost their letters before | It is too heavy | She wants to sell it
q When does the museum pay for travel? | If the object is important enough | Always | Never
s Farzandingizga 4 ta shartli va'da bering: If you ..., I will ...
w Rejangizdagi xavflar haqida yozing: nima bo'lsa, nima qilasiz? 7 gap. => If I have time in the evening, I will read. If my son gets ill, I will study only five minutes. Unless I plan my day, I forget. As soon as he sleeps, I open my notebook. If I miss two days, I won't be angry with myself. I will simply start again. When I finish this level, we will celebrate.

# B1|Muzeydagi noto'g'ri yozuv|🏷️|Odam va narsalarni aniqlab tasvirlayman
N: Helen, who studies history, sent me a photo that made me angry. = Tarix o'qiydigan Helen jahlimni chiqargan bir surat yubordi.
N: It showed a glass case which was full of embroidery from Central Asia. = Unda O'rta Osiyo kashtalariga to'la shisha javon bor edi.
N: In the middle there was a suzani that looked exactly like ours. = O'rtada xuddi biznikiga o'xshagan so'zana turardi.
N: The label said: Turkish bed cover, maker unknown. = Yorliqda «Turk choyshabi, ustasi noma'lum» deb yozilgan edi.
H: The man who wrote that label retired twenty years ago. = O'sha yorliqni yozgan kishi yigirma yil oldin nafaqaga chiqqan.
H: The person you need to convince is Dr Reid, whose office is next to mine. = Ishontirishingiz kerak bo'lgan odam doktor Reid, uning xonasi menikining yonida.
N: What does he need? = Unga nima kerak?
H: Evidence. Names, dates, places where such patterns were made. = Dalil. Ismlar, sanalar, bunday naqshlar qilingan joylar.
N: I went back to Mrs Rahima, whose family had sewn for five generations. = Oilasi besh avloddan beri kashta tikkan Rahima opaning oldiga yana bordim.
R: That red circle is a pomegranate. It is something we sew for a bride. = O'sha qizil doira anor. Uni kelinga atab tikamiz.
R: A bed cover? This is a wish that you can hang on a wall! = Choyshab emish! Bu devorga osiladigan tilak-ku!
N: That sentence became the title of my very first article. = Shu gap mening birinchi maqolamning sarlavhasi bo'ldi.
* history = tarix
* case = javon, quti
* exactly = aynan, xuddi
* label = yorliq
* cover = yopqich, muqova
* retire = nafaqaga chiqmoq
* convince = ishontirmoq
* evidence = dalil
* pattern = naqsh
* generation = avlod
* circle = doira
* pomegranate = anor
* bride = kelin
* wish = tilak
* title = sarlavha
G who, which, that, whose, where
> O'zbekchada «maktubni yozgan kishi», inglizchada teskari: the man who wrote the letter. Odam: who, narsa: which yoki that.
> Whose = kimningki: a woman whose family sews. Where = qaysi joydaki.
> Ot to'ldiruvchi bo'lsa, who / that tushishi mumkin: the person (that) you need.
x The woman ___ lives next door is a doctor. | who | which | whose
x This is the town ___ I was born. | where | which | who
x She has a son ___ name is Ali. | whose | who | which
x The letters ___ came back are in the chest. | that | who | where
q What was wrong with the label? | It said the suzani was Turkish | It had no price | It was too small
q What does the red circle mean? | A pomegranate, a wish for a bride | The sun over Turkey | Nothing special
s Uyingizdagi qadrli buyumni tasvirlang: This is something that ... The person who gave it to me ...
w Oilangizdagi bir buyumning tarixini 8 gapda yozing. => This is a teapot that belonged to my great-grandmother. She was a woman who never sat still. The man who made it lived in Rishton, where the clay is red. It has a small crack which nobody repairs. My mother, whose hands are always busy, keeps it on the top shelf. We use it on days when the whole family is together.

# B1|Qanday tikiladi|🪡|Jarayonni tushuntiraman
N: To write my article, I had to understand how a suzani is made. = Maqola yozish uchun so'zana qanday tikilishini tushunishim kerak edi.
R: First the pattern is drawn on the cloth with a thin pen. = Avval naqsh matoga ingichka qalam bilan chiziladi.
R: In the old days it was drawn by one respected woman, the kalamkash. = Ilgari uni bitta hurmatli ayol, qalamkash chizgan.
R: Then the cloth is cut into strips, and each strip is given to a different relative. = Keyin mato bo'laklarga bo'linadi va har bo'lak alohida qarindoshga beriladi.
N: So the parts are never sewn by the same person? = Demak, qismlarini bitta odam tikmaydimi?
R: Almost never. That is why the flowers don't always meet at the edges. = Deyarli hech qachon. Shuning uchun chetlarda gullar doim ham mos tushmaydi.
R: The threads were coloured with onion skin, walnut and madder root. = Iplar piyoz po'sti, yong'oq va ro'yan ildizi bilan bo'yalgan.
N: And who joins the strips? = Bo'laklarni kim ulaydi?
R: They are joined by the bride's mother, just before the wedding. = Ularni to'ydan oldin kelinning onasi ulaydi.
N: I looked at the empty edge of our half. = Biz tomondagi yarmining ochiq chetiga qaradim.
N: It had been left open on purpose. = U ataylab ochiq qoldirilgan edi.
N: It was not broken. It was still being made. = U buzilgan emas edi. U hali tikilayotgan edi.
* thin = ingichka
* respected = hurmatli
* strip = bo'lak, tasma
* relative = qarindosh
* almost = deyarli
* colour = bo'yamoq, rang
* skin = po'st, teri
* walnut = yong'oq
* root = ildiz
* wedding = to'y
* on purpose = ataylab
* broken = buzilgan
* article = maqola
G Passive: ish kim qilgani emas, nima qilingani muhim
> be + fe'lning 3-shakli. O'zbekcha «-il, -in»: is made — qilinadi, was drawn — chizilgan, will be sent — yuboriladi.
> Kim qilgani by bilan: by the bride's mother.
x The pattern ___ on the cloth. | is drawn | draws | is drawing
x The letters ___ in 1979. | were returned | returned by | was returned
x This soup is made ___ my mother. | by | from | with
x The article will ___ next week. | be published | publish | published
q Why don't the flowers always meet? | Different people sew the strips | The cloth is old | The pattern is wrong
q Why was the edge left open? | Zaynab planned to join it later | She had no thread | It was cut by a thief
s Bitta milliy taomni qanday tayyorlashni passiv bilan tushuntiring: First the meat is cut ...
w Non yoki palov qanday qilinishini 7-8 gapda yozing. => Bread is a serious matter in our house. First, the flour is mixed with water, salt and yeast. The dough is covered and left for an hour. Then it is divided into small balls. A pattern is pressed into the middle of each one. The bread is baked in a hot tandoor. It is never cut with a knife; it is broken by hand and shared.

# B1|Sening o'rningda bo'lsam|🤔|Xayoliy vaziyat va maslahat haqida gapiraman
N: The museum answered: they would pay for one ticket. = Muzey javob berdi: bitta chiptaga pul to'lasharkan.
N: Suddenly it was not a dream but a date in the calendar. = To'satdan bu orzu emas, taqvimdagi sana bo'lib qoldi.
N: If I spoke better English, I wouldn't be so afraid, I told Jasur. = «Inglizchani yaxshiroq gapirganimda, bunchalik qo'rqmasdim», dedim Jasurga.
J: If you waited for perfect English, you would never leave the kitchen. = Mukammal inglizchani kutsang, oshxonadan hech qachon chiqmasding.
N: What would you do if you were me? = Mening o'rnimda bo'lsang, nima qilarding?
J: I would buy a warm coat. = Issiq palto sotib olardim.
N: My mother-in-law surprised me most of all. = Hammadan ko'p qaynonam hayron qoldirdi.
N: She had never said a word about my lessons. = U darslarim haqida bir og'iz ham gapirmagan edi.
N: If I were thirty years younger, I would go with you, she said. = «O'ttiz yosh yoshroq bo'lganimda, sen bilan borardim», dedi u.
N: Then she brought a white scarf from her room. = Keyin xonasidan oq ro'mol olib chiqdi.
N: Give this to that woman. A guest should not come with empty hands. = «Buni o'sha ayolga ber. Mehmon quruq qo'l bilan bormasligi kerak».
N: I counted the days on the kitchen wall. There were forty-one. = Oshxona devorida kunlarni sanadim. Qirq bir kun qolgan edi.
* ticket = chipta
* suddenly = to'satdan
* dream = orzu, tush
* afraid = qo'rqqan
* coat = palto
* surprise = hayron qoldirmoq
* mother-in-law = qaynona
* lesson = dars
* young = yosh
* scarf = ro'mol
* should = kerak (maslahat)
* calendar = taqvim
G Ikkinchi shart gap: If I were you
> Hozir real bo'lmagan vaziyat: If + Past, would + fe'l: If I spoke better, I wouldn't be afraid.
> Be fe'li hamma shaxsda were: If I were you, I would go. Bu eng ko'p ishlatiladigan maslahat shakli.
x If I ___ you, I would rest. | were | am | will be
x If she had more time, she ___ a book. | would write | will write | wrote
x What would you do if you ___ a million? | won | win | would win
x I ___ be happier if you came. | would | will | am
q Why is Madina afraid? | She thinks her English is not good enough | She hates flying | Jasur is angry
q What did her mother-in-law give? | A white scarf | A coat | Money
s Dugonangizga 3 ta maslahat bering: If I were you, I would ...
w «Agar bir yil bo'sh vaqtim bo'lsa...» 8 gap. => If I had one free year, I would travel with my family. First we would go to Samarkand by train. If my son were older, I would teach him to draw maps. I would read a book every week. I wouldn't check my phone in the morning. If it were possible, I would open a small embroidery club. Perhaps I could start it now, without waiting for a free year.

# B1|Bir ish boshlashga jur'at|✂️|Odat, istak va qarorlarimni tabiiy aytaman
N: I decided to learn to sew before the journey. = Safardan oldin kashta tikishni o'rganishga qaror qildim.
N: Mrs Rahima agreed to teach me, but she refused to go easy on me. = Rahima opa o'rgatishga rozi bo'ldi, lekin menga yon berishdan bosh tortdi.
R: Stop looking at the clock. The needle knows when you are in a hurry. = Soatga qarashni bas qil. Shoshayotganingni igna biladi.
N: I kept making the same mistake, and she kept taking out my thread. = Men bir xil xatoni qilaverdim, u esa ipimni so'kaverdi.
N: On the fifth day I felt like giving up. = Beshinchi kuni tashlab ketgim keldi.
R: Do you enjoy cooking? = Ovqat pishirish yoqadimi?
N: Yes, I do. = Ha, yoqadi.
R: Did you enjoy cooking your first plov? = Birinchi palovingni pishirish ham yoqqanmidi?
N: I remembered crying over that plov, and I started to laugh. = O'sha palov ustida yig'laganimni eslab, kula boshladim.
R: Remember to breathe. And don't be afraid of undoing your work. = Nafas olishni unutma. Ishingni so'kishdan qo'rqma.
N: It was the same with English. I had been trying to avoid mistakes instead of using them. = Ingliz tilida ham xuddi shunday edi. Xatolardan foydalanish o'rniga ulardan qochishga urinardim.
N: By the end of the month I had managed to finish one small leaf. = Oy oxirida bitta kichik bargni tugatishga muvaffaq bo'ldim.
N: It was crooked, and I was proud of it. = U qiyshiq edi, men esa u bilan faxrlanardim.
* journey = safar
* refuse = rad etmoq
* in a hurry = shoshib
* keep = -avermoq (davom etmoq)
* feel like = xohlamoq, -gisi kelmoq
* give up = taslim bo'lmoq, tashlamoq
* enjoy = zavqlanmoq
* breathe = nafas olmoq
* avoid = qochmoq, saqlanmoq
* instead of = o'rniga
* manage = uddalamoq
* leaf = barg
* crooked = qiyshiq
* proud = faxrlanadigan
G -ing yoki to + fe'l
> -ing: enjoy, stop, keep, avoid, give up, feel like va predloglardan keyin: afraid of making mistakes.
> to: decide, agree, refuse, want, hope, manage, learn: I decided to learn.
> Ma'no farqi: remember to do (qilishni unutmaslik), remember doing (qilganini eslash).
x I enjoy ___ with my son. | reading | to read | read
x She decided ___ English. | to learn | learning | learn
x Please remember ___ the door tonight. | to lock | locking | lock
x He is afraid of ___ mistakes. | making | to make | make
q What did Madina want to do on the fifth day? | Give up | Buy a new needle | Travel
q What did she understand about English? | Mistakes are useful | It is easier than sewing | She needs a new teacher
s 2 daqiqa: nimani tashlab ketgingiz kelgan, lekin tashlamagansiz? I felt like ... but I kept ...
w Yangi mahoratni qanday o'rganganingiz haqida 8 gap. => Last year I decided to learn to drive. At first I avoided going out on busy streets. My husband offered to help, but we kept arguing. So I agreed to take lessons with a teacher. She never stopped smiling. I remember hitting a small tree. After two months I managed to park without crying. Now I enjoy driving, and I always remember to check the mirror.

# B1|Nega xatlar qaytgan|🕯️|Boshqalarning gapini yetkazaman
N: One evening Helen called me alone. Her voice was different. = Bir oqshom Helen o'zi yolg'iz qo'ng'iroq qildi. Ovozi boshqacha edi.
H: I asked my grandmother why the letters had come back. = Buvimdan xatlar nega qaytganini so'radim.
H: She said that she had moved to another street in the autumn of 1978. = U 1978-yil kuzida boshqa ko'chaga ko'chganini aytdi.
H: She told me she had left her new address with her father. = Yangi manzilini otasiga qoldirganini aytdi.
N: And her father didn't pass it on? = Otasi uni yetkazmaganmi?
H: She asked him many times if anything had come from Tashkent. = U Toshkentdan biror narsa kelganmi deb ko'p marta so'ragan.
H: He always said that there was nothing. = U doim hech narsa yo'q degan.
H: Last night she told me he had not liked her writing to the Soviet Union. = Kecha u otasi Sovet Ittifoqiga xat yozishini yoqtirmaganini aytdi.
N: I asked Helen not to blame him in front of her. = Helendan buvisining oldida uni ayblamaslikni so'radim.
H: She doesn't. She said that fear makes people do small, terrible things. = U ayblamaydi. Qo'rquv odamlarni mayda, dahshatli ishlar qilishga majbur etadi, dedi.
N: Then Helen asked me what I wanted to do with the last letter. = Keyin Helen oxirgi xat bilan nima qilmoqchi ekanimni so'radi.
N: I told her that I would bring it with me and read it aloud. = Uni o'zim bilan olib borib, ovoz chiqarib o'qishimni aytdim.
* alone = yolg'iz
* voice = ovoz
* different = boshqacha
* move = ko'chmoq
* autumn = kuz
* pass on = yetkazmoq
* blame = ayblamoq
* fear = qo'rquv
* terrible = dahshatli
* aloud = ovoz chiqarib
* street = ko'cha
* in front of = oldida
G Boshqaning gapini yetkazish
> Zamon bir qadam orqaga suriladi: «I moved» — She said she had moved. «I will come» — I said I would come.
> say + gap, tell + kimga: She said that..., She told me that...
> Savolda oddiy so'z tartibi: She asked where I lived. Iltimos: She asked me not to wait.
x She said she ___ tired. | was | is | be
x He ___ me that he was busy. | told | said | asked
x I asked her where she ___. | lived | did live | does live
x She asked me ___ late. | not to be | don't be | to not
q Why didn't Eleanor get the letters? | Her father hid the truth | The post was slow | She never moved
q What will Madina do with the last letter? | Bring it and read it aloud | Send it by post | Burn it
s Bugun kimdir sizga aytgan gapni inglizcha yetkazing: She said that ... He asked me ...
w Bir suhbatni o'zlashtirma gap bilan 8 gapda yozing. => Yesterday my son's teacher called me. She said that he had been very quiet that week. She asked me if anything had happened at home. I told her that his friend had moved to another city. She said she would put him next to a cheerful boy. She asked me to read with him every night. In the evening I asked him how he felt. He told me that he already had a new friend.

# B2|Agar bilganimda|🌧️|O'tmishdagi afsus va imkoniyatlarni muhokama qilaman
N: The more I learned, the more I thought about what might have been. = Qancha ko'p bilsam, nima bo'lishi mumkinligi haqida shuncha ko'p o'ylardim.
N: If Eleanor's father had passed on a single letter, the two women would have met again. = Eleanorning otasi birgina xatni yetkazganida, ikki ayol yana uchrashgan bo'lardi.
N: My mother would have grown up with a Scottish aunt who sent her strange biscuits. = Onam g'alati pechenyelar yuboradigan shotlandiyalik xola bilan ulg'aygan bo'lardi.
N: Aunt Nodira listened to all this with little patience. = Nodira xola bularning hammasini unchalik sabr qilmay tingladi.
A: If the moon had been bread, we would have eaten it. What is the use of such talk? = Oy non bo'lganida, yegan bo'lardik. Bunday gapdan nima foyda?
N: Don't you ever regret anything? = Siz hech nimadan afsuslanmaysizmi?
N: She folded a towel very carefully before she answered. = Javob berishdan oldin sochiqni juda avaylab taxladi.
A: I regret one thing. I knew where the key was. = Bir narsadan afsuslanaman. Kalit qayerdaligini bilardim.
A: I saw her hide it in the notebook, and I should have told you years ago. = Uni daftarga yashirganini ko'rganman, buni sizlarga yillar oldin aytishim kerak edi.
A: But she had asked me to keep quiet, and I was more loyal than wise. = Lekin u jim turishimni so'ragan edi, men dono bo'lishdan ko'ra ko'proq sodiq edim.
N: I didn't know whether to be furious or to hug her, so I did both. = Jahlim chiqsinmi yoki uni quchoqlaymi, bilmadim, shuning uchun ikkalasini ham qildim.
N: If she had told me then, I would not have opened the box with my own son beside me. = O'shanda aytganida, qutini o'z o'g'lim yonimda turganda ochmagan bo'lardim.
N: Perhaps some things arrive late because we are not ready to read them. = Balki ba'zi narsalar biz ularni o'qishga tayyor emasligimiz uchun kech kelar.
* grow up = ulg'aymoq
* strange = g'alati
* patience = sabr
* regret = afsuslanmoq
* fold = taxlamoq
* towel = sochiq
* loyal = sodiq
* wise = dono
* whether = -mi yoki (... -ligini)
* furious = g'azablangan
* hug = quchoqlamoq
* beside = yonida
* what is the use of = nima foyda
* ready = tayyor
* single = birgina, yakka
G Uchinchi shart gap va should have
> O'tmishda bo'lmagan ish: If + had + 3-shakl, would have + 3-shakl: If he had told her, they would have met.
> should have + 3-shakl: qilish kerak edi, lekin qilinmadi: I should have told you.
> Might have: balki bo'lgan bo'lardi: what might have been.
x If I had known, I ___ earlier. | would have come | would come | had come
x You ___ me! I was so worried. | should have called | should call | must call
x If she ___ the letter, she would have answered. | had received | received | would receive
x We ___ lost without your map. | might have got | might got | may get
q What does Aunt Nodira regret? | Not saying where the key was | Losing the letters | Selling the chest
q What does Madina think in the end? | Late things may come at the right time | Her aunt is cruel | The box was better closed
s Hayotingizdagi bir burilish haqida gapiring: If I had(n't) ..., I would(n't) have ... 2 daqiqa.
w «Boshqacha bo'lishi mumkin edi»: 120 so'zli hikoya yozing. => If my father had accepted the job in Samarkand, we would have moved there when I was six. I would have gone to a different school, and I would never have met Dilnoza, who has been my friend for twenty years. I sometimes think I should have asked him why he refused. He might have told me a story I still don't know. On the other hand, if we had left, my grandmother would have been alone during her last winter. Looking back, I believe he made the right choice, even though it must have been difficult for him.

# B2|Kim qaytargan bo'lishi mumkin|🔎|Taxmin va xulosalarimni daraja bilan aytaman
N: I couldn't stop thinking about the envelopes, so I spread them on the floor. = Konvertlar xayolimdan ketmasdi, shuning uchun ularni polga yoyib chiqdim.
N: All five had been returned, but only four carried the official stamp. = Beshalasi ham qaytarilgan, lekin faqat to'rttasida rasmiy muhr bor edi.
N: The fifth must have been sent back by hand, since the writing on it was private. = Beshinchisi qo'lda qaytarilgan bo'lsa kerak, chunki undagi yozuv shaxsiy edi.
H: It can't have been my great-grandfather. He had a doctor's handwriting, and this is neat. = Bu katta bobom bo'lishi mumkin emas. Uning yozuvi shifokornikidek edi, bu esa chiroyli.
N: Could a neighbour have written it? = Qo'shni yozgan bo'lishi mumkinmi?
H: Someone who felt sorry for them might have done it secretly. = Ularga achingan kimdir yashirincha qilgan bo'lishi mumkin.
N: I held the envelope up to the light, as they do in films. = Konvertni kinolardagidek yorug'ga tutdim.
N: Behind the stamp there was one tiny line in pencil. = Marka orqasida qalam bilan yozilgan mittigina satr bor edi.
N: She has not forgotten. Try the school. = «U unutmagan. Maktabga yozib ko'ring».
N: My grandmother can't have noticed it, or she would have written to the school at once. = Buvim buni payqamagan bo'lishi kerak, aks holda darhol maktabga yozgan bo'lardi.
H: Eleanor taught at a primary school all her life. Everybody knew that. = Eleanor umr bo'yi boshlang'ich maktabda dars bergan. Buni hamma bilardi.
N: So one stranger had tried to repair what another person had broken. = Demak, bir begona boshqa birov buzgan narsani tuzatishga uringan ekan.
N: We never found out who it was, and I must admit it still bothers me. = Kimligini bila olmadik va tan olishim kerak, bu hali ham menga tinchlik bermaydi.
* envelope = konvert
* spread = yoymoq
* official = rasmiy
* private = shaxsiy
* handwriting = dastxat
* neat = tartibli, chiroyli
* neighbour = qo'shni
* feel sorry for = achinmoq
* secretly = yashirincha
* tiny = mitti
* notice = payqamoq
* at once = darhol
* primary school = boshlang'ich maktab
* stranger = begona, notanish odam
* repair = tuzatmoq
* find out = bilib olmoq
* admit = tan olmoq
* bother = bezovta qilmoq
G must have, might have, can't have: o'tmish haqida taxmin
> Deyarli aminman: must have + 3-shakl: It must have been sent by hand.
> Balki: might / could have + 3-shakl. Bo'lishi mumkin emas: can't have + 3-shakl.
x The lights are off. They ___ gone to bed. | must have | can't have | should
x She ___ seen me, or she would have waved. | can't have | must have | might
x I'm not sure, but he ___ missed the bus. | might have | must | can't have
x It ___ expensive: it was made of gold. | must have been | must be been | can have been
q Why does Madina think the fifth letter came back by hand? | It had private writing, not an official stamp | It was wet | It was heavier
q What did the message behind the stamp suggest? | Writing to the school | Forgetting Eleanor | Calling the police
s Eski oilaviy suratga qarab taxmin qiling: They must have ... He might have ... She can't have ...
w Uydagi kichik «sir» haqida detektiv uslubda 120 so'z. => Somebody had eaten the last piece of cake. It can't have been my husband, because he was still at work. My mother-in-law might have taken it, but she avoids sugar. There were crumbs on the floor, and they led to the sofa. The thief must have been in a hurry, since the plate was still on the table. Then I noticed a small chocolate hand on the wall. It could have belonged to only one person in our family. When I asked my son, he said that the cat must have done it. We don't have a cat.

# B2|Birinchi parvoz|✈️|Voqealar ketma-ketligini aniq beraman
N: By the time the plane took off, I had checked the bag on my knees eleven times. = Samolyot ko'tarilguncha, tizzamdagi sumkani o'n bir marta tekshirib bo'lgan edim.
N: I had never flown before, and I had not admitted this to anyone. = Oldin hech uchmaganman va buni hech kimga aytmagan edim.
N: The woman beside me had already fallen asleep with her shoes off. = Yonimdagi ayol tuflisini yechib, allaqachon uxlab qolgan edi.
N: Somewhere above the Caspian Sea I took out the blue notebook. = Kaspiy dengizi ustida qayerdadir moviy daftarni chiqardim.
N: I had read it so often that I knew most pages by heart. = Uni shunchalik ko'p o'qigandimki, ko'p sahifalarini yod bilardim.
N: Yet I had always skipped the pages that contained only lists. = Lekin faqat ro'yxatlardan iborat sahifalarni doim o'tkazib yuborardim.
N: Now, with nothing else to do, I read them properly. = Endi, boshqa ish bo'lmagani uchun, ularni diqqat bilan o'qidim.
N: Eleanor had been collecting words: Uzbek on the left, English on the right. = Eleanor so'z yig'gan ekan: chapda o'zbekcha, o'ngda inglizcha.
N: Bread, needle, patience, mulberry, homesick. = Non, igna, sabr, tut, vatan sog'inchi.
N: It struck me that fifty years earlier she had been doing exactly what I was doing. = Ellik yil oldin u xuddi men qilayotgan ishni qilganini birdan anglab qoldim.
N: By the last page her list had reached four hundred words. = Oxirgi sahifada ro'yxati to'rt yuz so'zga yetgan edi.
N: The final one was a word I had been looking for all year. = Oxirgisi men yil bo'yi izlagan so'z edi.
N: Sog'inmoq: to miss somebody so much that the missing becomes a kind of company. = Sog'inmoq: birovni shunchalik sog'inishki, sog'inchning o'zi hamrohga aylanadi.
N: When we landed, my cheeks were dry, but my scarf was not. = Qo'nganimizda yuzim quruq edi, ro'molim esa yo'q.
* take off = havoga ko'tarilmoq
* knee = tizza
* fall asleep = uxlab qolmoq
* take out = chiqarmoq
* by heart = yoddan
* skip = o'tkazib yubormoq
* contain = o'z ichiga olmoq
* properly = to'g'ri, tuzukroq
* collect = yig'moq
* homesick = uyini sog'ingan
* it struck me that = birdan angladimki
* reach = yetmoq
* miss = sog'inmoq
* company = hamrohlik, davra
* land = qo'nmoq
* cheek = yonoq
* anyone = hech kim, biror kim
G Past Perfect: o'tmishdan ham oldin
> Ikki o'tgan voqeadan oldingisi: had + 3-shakl: When I arrived, they had already left.
> By the time (… guncha) bilan juda ko'p keladi. Davom etgan ish: had been + -ing.
x When we got there, the train ___. | had left | has left | leaves
x She was tired because she ___ all night. | had been working | has been working | works
x By the time I was ten, I ___ three languages. | had learned | have learned | learn
x I ___ never flown before that day. | had | have | was
q What did Madina find on the pages she had skipped? | Lists of Uzbek and English words | Eleanor's address | Drawings of planes
q What did she realise? | Eleanor had learned in the same way | The notebook was a copy | She had lost the bag
s Birinchi marta qilgan bir ishingizni voqealar tartibini aralashtirib hikoya qiling: By the time ... I had already ...
w «Birinchi marta»: 130 so'zli hikoya, Past Perfect bilan. => By the time my sister called, I had already packed the car. I had never driven outside the city before, and I had told nobody how nervous I was. My son, who had been asking about the mountains for months, was singing in the back seat. After an hour we stopped, because I had forgotten to fill the tank. A farmer who had been watching us from his garden brought a bottle of petrol and refused to take money. When we finally reached Chimgan, the sun had almost gone down. We had missed lunch, the walk and the good weather. Still, my son says it was the best day of his life.

# B2|Edinburgdagi kichik xona|🫖|Istak, afsus va norozilikni nozik ifodalayman
N: Helen was holding a sign with my name on it, spelled correctly, which touched me. = Helen ismim to'g'ri yozilgan lavha ushlab turardi, bu ko'nglimni yumshatdi.
N: The care home smelled of toast and floor polish. = Qariyalar uyidan qovurilgan non va pol mumining hidi kelardi.
N: Eleanor was much smaller than the voice I had got used to. = Eleanor men o'rganib qolgan ovozidan ancha kichkina ekan.
E: I wish you had seen me with red hair. It frightened people. = Koshki meni malla sochim bilan ko'rganingda edi. Odamlar qo'rqardi.
N: I gave her the white scarf, and she put it to her face and said nothing. = Oq ro'molni berdim, u yuziga bosib, hech narsa demadi.
E: I wish I could remember the word for this. She taught it to me. = Buning so'zini eslay olsam edi. U menga o'rgatgan edi.
N: Ro'mol, I said. = «Ro'mol», dedim.
E: Ro'mol. If only she were here to correct my accent. = Ro'mol. Koshki u shu yerda bo'lib, talaffuzimni to'g'rilasa edi.
N: Then I took out the last letter, the one that had never been sent. = Keyin hech jo'natilmagan oxirgi xatni chiqardim.
N: I had practised it at home, but my voice let me down at the second line. = Uni uyda mashq qilgandim, lekin ikkinchi satrda ovozim pand berdi.
N: Eleanor took the page from my hands and read the rest herself. = Eleanor sahifani qo'limdan olib, qolganini o'zi o'qidi.
E: One day we must join them. Well, Zaynab, you took your time. = «Bir kuni ularni birlashtirishimiz kerak». Xo'sh, Zaynab, shoshilmading-a.
N: She was laughing and crying, and I wished the whole kitchen in Tashkent could see us. = U ham kulib, ham yig'lardi, Toshkentdagi butun oshxona bizni ko'rsa edi, deb orzu qildim.
* sign = lavha, belgi
* spell = harflab yozmoq
* correctly = to'g'ri
* touch = ta'sirlantirmoq, tegmoq
* polish = mum, yaltiratgich
* get used to = o'rganib qolmoq
* frighten = qo'rqitmoq
* correct = to'g'rilamoq
* accent = talaffuz, urg'u
* practise = mashq qilmoq
* let down = pand bermoq
* the rest = qolgani
* take your time = shoshilmaslik
* whole = butun
* if only = koshki
G I wish, if only
> Hozirgi holatdan afsus: wish + Past: I wish I knew. I wish she were here.
> O'tmishdan afsus: wish + had + 3-shakl: I wish you had seen it.
> Boshqaning odatidan norozilik: wish + would: I wish it would stop raining.
x I wish I ___ more time. | had | have | will have
x I wish you ___ me yesterday. | had told | told | would tell
x I wish the neighbours ___ so much noise! | wouldn't make | don't make | didn't made
x If only my mother ___ here now. | were | is | has been
q What word did Eleanor want to remember? | Ro'mol | Suzani | Salom
q What happened when Madina read the letter? | She couldn't go on, and Eleanor finished it | She read it perfectly | Helen translated it
s Uchta «wish» ayting: hozir haqida, o'tmish haqida va birovning odati haqida.
w Yo'q bo'lgan yoki uzoqdagi yaqin kishingizga maktub: 130 so'z. => Dear Grandfather, I wish you could see our street now. They have planted trees where the old factory stood, and I think you would have complained about the workers and then brought them tea. I wish I had written down your stories. I remember the one about the horse, but I have forgotten how it ended. My son has your hands. He takes everything apart, and if only you were here, you could teach him to put things together again. Mother misses you most on Fridays. I wish she would talk about it, but she just washes the dishes twice. We are well. I am learning English, which would have made you laugh. Your granddaughter, Madina.

# B2|Doktor Reid|🧐|Qarama-qarshi fikrlarni bog'lab bahslashaman
N: Dr Reid was polite, precise and, as Helen had warned me, difficult to impress. = Doktor Reid xushmuomala, aniq va Helen ogohlantirganidek, hayron qoldirish qiyin odam edi.
D: Although the story is moving, a story is not evidence. = Hikoya ta'sirli bo'lsa-da, hikoya dalil emas.
N: While I respect that, twenty-three dated letters are more than a story. = Buni hurmat qilsam-da, sanasi qo'yilgan yigirma uchta xat hikoyadan ko'proq narsa.
D: Letters prove a friendship. They don't prove where a pattern comes from. = Xatlar do'stlikni isbotlaydi. Naqsh qayerdan kelganini isbotlamaydi.
N: I had expected this, so I opened Mrs Rahima's drawings. = Buni kutgandim, shuning uchun Rahima opaning chizmalarini ochdim.
N: Despite the noise in the corridor, the room seemed to become very quiet. = Yo'lakdagi shovqinga qaramay, xona juda jim bo'lib qolgandek tuyuldi.
N: Every stitch in your glass case is explained here, by a woman whose family has used it since 1870. = Javoningizdagi har bir chok shu yerda, oilasi uni 1870-yildan beri ishlatadigan ayol tomonidan tushuntirilgan.
N: Turkish work is beautiful; however, it is built differently, whereas these are identical. = Turk ishi chiroyli, biroq u boshqacha quriladi, bular esa bir xil.
N: He compared the drawings with the photographs for a long time. = U chizmalarni suratlar bilan uzoq solishtirdi.
D: In spite of thirty years in this job, I have never asked who drew the lines. = Bu ishda o'ttiz yil ishlaganimga qaramay, chiziqlarni kim chizganini hech so'ramaganman.
D: Nevertheless, I cannot change a label because of one conversation. = Shunga qaramay, bitta suhbat uchun yorliqni o'zgartira olmayman.
N: I'm not asking you to. I'm asking you to call her. = Buni so'ramayapman. Unga qo'ng'iroq qilishingizni so'rayapman.
N: He looked at the telephone as if it were a new kind of animal. = U telefonga xuddi yangi turdagi hayvondek qaradi.
* polite = xushmuomala
* precise = aniq
* warn = ogohlantirmoq
* impress = hayratga solmoq, taassurot qoldirmoq
* moving = ta'sirli
* prove = isbotlamoq
* expect = kutmoq
* despite = -ga qaramay
* corridor = yo'lak
* seem = tuyulmoq
* stitch = chok
* however = biroq
* whereas = holbuki, esa
* identical = bir xil
* compare = solishtirmoq
* nevertheless = shunga qaramay
* conversation = suhbat
* as if = xuddi ... -dek
G Zidlik: although, despite, however, whereas
> although + gap: Although it was late, we stayed. Despite / in spite of + ot yoki -ing: Despite the noise, Despite being late.
> However, nevertheless yangi gap boshlaydi va vergul bilan ajraladi. Whereas / while ikki narsani solishtiradi.
x ___ it was raining, we went out. | Although | Despite | However
x ___ the rain, we went out. | Despite | Although | Whereas
x The room is small. ___, it is very bright. | However | Although | Despite
x My sister loves tea, ___ I prefer coffee. | whereas | despite | nevertheless
q What did Dr Reid say letters could prove? | A friendship | The origin of the pattern | The price
q What did Madina finally ask him to do? | Call Mrs Rahima | Change the label at once | Pay her
s Bahs: «Bolalarga telefon kerakmi?» 2 daqiqa, although, however, despite ishlating.
w 150 so'zli fikr-mulohaza: ikki tomonni bering, keyin o'z xulosangizni ayting. => Many parents believe that small children should not use phones at all. Although I understand their fear, I do not fully agree. Children who watch videos alone for hours often become restless and sleep badly. However, a short story in a foreign language, watched together with a parent, can open a new world. Despite the attractive colours, it is not the screen that teaches but the conversation around it. Some people say that a complete ban is simpler, whereas rules need patience every day. That is true; nevertheless, children will meet technology sooner or later, and it is better if they meet it with us. In my view, twenty minutes a day with a clear purpose is reasonable, while a phone given only to keep a child quiet is not.

# B2|Ustaxona|🧤|Xizmat va shartlarni kelishaman
D: Before anything is joined, we should have both halves examined. = Birlashtirishdan oldin ikkala yarmini ham tekshirtirishimiz kerak.
N: The museum had the cloth photographed, cleaned and measured by a team in white gloves. = Muzey matoni oq qo'lqopli guruhga suratga oldirdi, tozalatdi va o'lchatdi.
N: They wouldn't let me touch my own family's work without gloves. = Menga o'z oilamning ishiga qo'lqopsiz tegishga ruxsat berishmadi.
N: At first I found this funny, then I found it a little sad. = Avvaliga bu kulgili, keyin biroz g'amgin tuyuldi.
N: A specialist called Ruth got the machine to show us what lay under the threads. = Ruth ismli mutaxassis apparat yordamida iplar ostida nima borligini ko'rsatdi.
N: On the back of the moon somebody had sewn a row of crosses in grey. = Oyning orqasiga kimdir kulrang ip bilan qator xochsimon chok tikkan ekan.
U: They aren't decoration. She had her cloth repaired, or she repaired it herself, several times. = Bular bezak emas. U matosini tuzattirgan yoki o'zi bir necha bor tuzatgan.
N: Eleanor had never mentioned this to anybody. = Eleanor bu haqda hech kimga aytmagan edi.
N: When I asked, she made me wait until the tea was ready. = So'raganimda, choy tayyor bo'lguncha kuttirdi.
E: My father threw it in the fire once. I got it out, and I had my hands bandaged for a month. = Otam bir marta uni olovga tashlagan. Men olib chiqdim va bir oy qo'lim bog'langan holda yurdim.
E: I didn't want Zaynab to be made sad by that. So I am telling you instead. = Bu Zaynabni xafa qilishini istamaganman. Shuning uchun buni senga aytyapman.
N: I asked her to let me write it down, and she nodded. = Buni yozib qo'yishga ruxsat so'radim, u bosh irg'adi.
* examine = tekshirmoq
* measure = o'lchamoq
* glove = qo'lqop
* specialist = mutaxassis
* row = qator
* cross = xoch, ko'ndalang chok
* grey = kulrang
* decoration = bezak
* several = bir necha
* mention = tilga olmoq
* throw = otmoq, tashlamoq
* fire = olov
* bandage = bint bilan bog'lamoq
* nod = bosh irg'amoq
* let = ruxsat bermoq, qo'ymoq
* write down = yozib qo'ymoq
G have something done, make, let, get
> O'zbekcha «-tir»: ishni boshqaga qildirish: have + narsa + 3-shakl: I had my phone repaired — telefonimni tuzattirdim.
> make somebody do (majbur qilmoq), let somebody do (ruxsat bermoq), get somebody to do (ko'ndirmoq).
x I need to have my hair ___. | cut | to cut | cutting
x She made me ___. | wait | to wait | waiting
x We got him ___ the truth. | to tell | tell | telling
x My parents let me ___ late. | stay up | to stay up | staying up
q What was on the back of the moon? | Signs of repair | A secret address | Decoration only
q What had Eleanor's father done? | Thrown the cloth in the fire | Sold the suzani | Written to Zaynab
s Uyingizda nimalarni ustalarga qildirasiz, nimalarni o'zingiz qilasiz? 2 daqiqa.
w Do'kon yoki ustaxonaga shikoyat xati: 140 so'z. => Dear Sir or Madam, I am writing about a coat which I had cleaned at your shop on 4 March. When I collected it, I noticed that two buttons were missing and that the lining had been torn. I pointed this out immediately; however, the assistant made me sign a form before she would let me speak to the manager. He promised to have the coat repaired within a week. Three weeks have now passed, and nobody has contacted me. I would like you either to have the lining replaced by Friday or to return the full price of the coat. I have attached the receipt and two photographs. I have been a customer for six years and hope we can settle this politely. Yours faithfully, Madina Karimova.

# B2|Eleanorning bog'i|🌿|Manzara va kayfiyatni jonli tasvirlayman
N: Having slept badly, I walked to the care home early, passing gardens still white with frost. = Yomon uxlagan holda, hali qirov bosgan bog'lar yonidan o'tib, qariyalar uyiga erta bordim.
N: Eleanor was already outside, wrapped in two blankets, giving orders to the gardener. = Eleanor ikki adyolga o'ralib, bog'bonga buyruq berib, allaqachon tashqarida o'tirardi.
E: Sit down. Having come so far, you may as well see my failure. = O'tir. Shuncha uzoqdan kelibsan, muvaffaqiyatsizligimni ham ko'rib qo'y.
N: She pointed at a thin tree standing against the wall. = U devor yonida turgan ingichka daraxtni ko'rsatdi.
E: Planted in 1975, watered every summer, loved beyond reason, and not one single mulberry. = 1975-yilda ekilgan, har yoz sug'orilgan, aql bovar qilmas darajada sevilgan, lekin bitta ham tut bermagan.
N: Not knowing what to say, I touched the bark. = Nima deyishni bilmay, po'stlog'iga tegdim.
N: Zaynab had sent her the seeds hidden in the fold of a letter. = Zaynab unga urug'larni xat buklami ichiga yashirib yuborgan ekan.
E: Knowing Scottish weather, I should have grown potatoes. = Shotlandiya ob-havosini bilib turib, kartoshka eksam bo'lardi.
N: But looking closely, I saw buds, dozens of them, dark and tight as knots. = Lekin yaqindan qarab, o'nlab kurtaklarni ko'rdim, tugundek qora va qattiq.
N: Asked about it later, the gardener said that the last three winters had been unusually mild. = Keyin so'rashganda, bog'bon so'nggi uch qish g'ayrioddiy iliq kelganini aytdi.
E: Fifty years, she said, laughing until she coughed. That tree is as stubborn as your grandmother. = «Ellik yil-a, — dedi u yo'talguncha kulib. — Bu daraxt buvingdek qaysar».
N: We sat there, saying very little, until the frost had gone from the grass. = Maysadagi qirov ketguncha, deyarli gapirmay o'tirdik.
* frost = qirov, ayoz
* wrap = o'ramoq
* blanket = adyol
* order = buyruq
* failure = muvaffaqiyatsizlik
* may as well = -sa ham bo'laveradi
* point at = ko'rsatmoq
* plant = ekmoq
* beyond reason = aql bovar qilmas
* bark = daraxt po'stlog'i
* seed = urug'
* bud = kurtak
* dozens of = o'nlab
* tight = zich, qattiq
* knot = tugun
* mild = yumshoq, iliq
* cough = yo'talmoq
* stubborn = qaysar
* closely = yaqindan
G Ravishdosh va sifatdosh oborotlari: -ing, having, -ed
> O'zbekcha «-ib, -gach»: Not knowing what to say, I waited. Oldin tugagan ish: Having slept badly, I got up early.
> Passiv ma'noda 3-shakl: Planted in 1975, the tree never gave fruit.
> Ikkala qismning egasi bitta bo'lishi shart.
x ___ the letter, she began to cry. | Having read | Having been read | To reading
x ___ in 1975, the tree is now tall. | Planted | Planting | Having planted
x ___ what to do, I called my mother. | Not knowing | Not known | Don't knowing
x She sat by the window, ___ a scarf. | knitting | knitted | to knit
q What was special about the tree that morning? | It had buds for the first time | It had died | It was full of fruit
q How did the seeds reach Scotland? | Hidden in a letter | In Eleanor's pocket | From a shop
s Bir manzarani 2 daqiqa tasvirlang: rang, hid, tovush, harakat. -ing oborotlaridan uchtasini ishlating.
w Tong yoki bozor manzarasi: 150 so'z. => Arriving before sunrise, I found the bazaar already awake. Men pushing iron carts shouted warnings that nobody obeyed. Behind a mountain of melons an old woman sat counting her money, her lips moving silently. Having bought our bread, still too hot to hold, we stopped to watch a boy arranging pomegranates. Cut in half and placed in the front row, the best one shone like a small lamp. The air smelled of cumin, wet dust and smoke. Not wanting to lose my son in the crowd, I tied my scarf to his wrist, which made the sellers laugh. By eight o'clock the magic had thinned. The light grew hard, prices were argued over, and the city, fully dressed, took the market back.

# B2|Gazetadagi xabar|📰|Yangilikni tanqidiy o'qiyman va muhokama qilaman
N: It is said that nothing spreads faster than fire, but whoever said that had never met a local journalist. = Olovdan tez tarqaladigan narsa yo'q deyishadi, lekin buni aytgan odam mahalliy jurnalistni ko'rmagan ekan.
N: On Thursday morning the story was on the front page. = Payshanba tongida voqea birinchi sahifada edi.
D: Two halves of a priceless Silk Road treasure are believed to have been reunited, he read, in a flat voice. = «Buyuk Ipak yo'lining bebaho xazinasining ikki yarmi birlashgani taxmin qilinmoqda», deb o'qidi u hissiz ovozda.
N: Priceless? Silk Road? It was made in a yard in 1974, next to a washing line. = Bebaho? Ipak yo'li? U 1974-yilda hovlida, kir arqoni yonida tikilgan-ku.
D: Miss Karimova is reported to be the owner of a large private collection. = «Xabarlarga ko'ra, Karimova xonim yirik shaxsiy kolleksiya egasi».
N: I own two saucepans and a sewing machine! = Mening ikkita qozoncham va tikuv mashinam bor, xolos!
N: Half of the facts were wrong, yet the article was thought to be good for the museum. = Faktlarning yarmi noto'g'ri edi, shunga qaramay maqola muzey uchun foydali deb hisoblandi.
D: Visitor numbers are expected to double. I am told I should be pleased. = Tashrif buyuruvchilar ikki baravar ko'payishi kutilmoqda. Xursand bo'lishim kerak emish.
N: That evening I received messages from two people who claimed to be Zaynab's lost relatives. = O'sha oqshom o'zini Zaynabning yo'qolgan qarindoshi deb da'vo qilgan ikki kishidan xabar oldim.
N: A dealer in London offered a sum that made Jasur sit down on the floor. = Londonlik savdogar shunday pul taklif qildiki, Jasur polga o'tirib qoldi.
N: I read the article once more, underlining each verb that hid a person. = Maqolani yana o'qib, odamni yashirgan har bir fe'lning tagiga chizdim.
N: It is believed. It is reported. By whom? = Taxmin qilinadi. Xabar beriladi. Kim tomonidan?
N: That night I began to write the story myself. = O'sha kecha voqeani o'zim yoza boshladim.
* local = mahalliy
* journalist = jurnalist
* front page = birinchi sahifa
* priceless = bebaho
* treasure = xazina
* reunite = qayta birlashtirmoq
* flat = hissiz, tekis
* yard = hovli
* owner = ega
* collection = to'plam, kolleksiya
* saucepan = qozoncha, kastryulka
* fact = fakt
* double = ikki baravar ko'paymoq
* pleased = mamnun
* claim = da'vo qilmoq
* dealer = savdogar
* sum = summa
* underline = tagiga chizmoq
* visitor = tashrif buyuruvchi
G It is said that... / He is believed to...
> Manba aytilmaydi: It is said that ..., It is believed that ...
> Ega oldinga chiqadi: The treasure is believed to be priceless. O'tmish: is believed to have been lost.
> Tanqidiy o'quvchi doim so'raydi: kim aytgan?
x It ___ that the letter is false. | is believed | believes | is believing
x She is said ___ five languages. | to speak | speaking | speak
x The painting is thought ___ stolen in 1990. | to have been | to be been | having
x He is expected ___ tomorrow. | to arrive | arriving | arrive
q What annoyed Madina about the article? | It exaggerated and hid its sources | It forgot Dr Reid | It was too short
q What did the dealer do? | Offered a lot of money | Wrote the article | Claimed to be a relative
s Bugungi bitta yangilikni ayting, keyin tanqid qiling: manba kim, nima yashirilgan?
w Bir xabarni ikki xil yozing: avval shov-shuvli, keyin xolis. Jami 150 so'z. => Sensational version: A mysterious illness is believed to be sweeping through the city's kindergartens! Parents are said to be terrified, and doctors are reported to have no answers. Neutral version: According to the city health department, twelve children from two kindergartens were absent this week with a common cold. Dr Aliyeva, who examined them, said that all twelve were recovering at home. The kindergartens remain open. The department advises parents to keep children with a fever at home. What changed? In the first text nobody speaks: illness is believed, parents are said, doctors are reported. In the second, every statement has an owner and a number. The facts may be the same, but only one of the two texts allows the reader to check them.

# C1|Kimniki?|⚖️|Murakkab masalada nozik va ta'sirli gapiraman
N: No sooner had the last visitor left than Dr Reid closed the door and asked for the suzani. = Oxirgi tashrifchi ketishi bilanoq doktor Reid eshikni yopib, so'zanani so'radi.
N: He did not ask to borrow it, mind you; he asked the museum to be given both halves for good. = E'tibor bering, vaqtincha emas, ikkala yarmi muzeyga butunlay berilishini so'radi.
D: Under no circumstances would it be sold or lent, and it would be kept at a constant temperature. = U hech qanday sharoitda sotilmaydi yoki berib turilmaydi va doimiy haroratda saqlanadi.
N: Rarely have I heard a kinder offer that felt so much like a theft. = O'g'irlikka bunchalik o'xshab ketadigan mehribon taklifni kamdan-kam eshitganman.
N: Not only was he sincere, he was also, in his own terms, right. = U nafaqat samimiy, balki o'z nuqtai nazaricha haq ham edi.
N: Cloth decays; light, moths and small boys with jam on their fingers are its natural enemies. = Mato chiriydi; yorug'lik, kuya va barmog'i murabboli bolakaylar uning tabiiy dushmani.
N: And yet a suzani was never meant to outlive a family by being kept away from it. = Shunday bo'lsa-da, so'zana oiladan uzoqda saqlanib, undan uzoq yashashi uchun yaratilmagan.
D: Should you refuse, I will understand, but I shall lose sleep over it. = Rad etsangiz, tushunaman, lekin uyqum qochadi.
N: Little did he know that I had not slept since Thursday. = U mening payshanbadan beri uxlamaganimni bilmasdi.
N: Only when Eleanor rang the next morning did I see what was wrong with the question. = Faqat ertasi tongda Eleanor qo'ng'iroq qilgandagina savolning nimasi noto'g'riligini angladim.
E: You are both asking who should own it. Never once did Zaynab and I talk about owning. = Ikkalangiz ham kim ega bo'lishini so'rayapsiz. Zaynab ikkimiz egalik haqida biror marta gaplashmaganmiz.
E: We talked about whose turn it was. = Biz kimning navbati ekani haqida gaplashardik.
* for good = butunlay
* mind you = e'tibor bering, aytgancha
* under no circumstances = hech qanday sharoitda
* lend = qarzga, vaqtincha bermoq
* constant = doimiy, o'zgarmas
* rarely = kamdan-kam
* theft = o'g'irlik
* sincere = samimiy
* in his own terms = o'z nuqtai nazaricha
* decay = chirimoq, yemirilmoq
* moth = kuya
* enemy = dushman
* be meant to = uchun mo'ljallangan
* outlive = -dan uzoq yashamoq
* lose sleep over = tashvishidan uyqusi qochmoq
* no sooner ... than = -shi bilanoq
* whose turn = kimning navbati
G Inversiya: urg'u uchun so'z tartibini almashtirish
> Never, rarely, not only, no sooner, only when, under no circumstances gap boshida kelsa, yordamchi fe'l egadan oldin turadi: Never have I seen ...
> Rasmiy shart: Should you refuse = If you refuse. Had I known = If I had known.
> Bu yozma va tantanali uslub. Oddiy suhbatda ko'p ishlatmang.
x Never ___ such a beautiful garden. | have I seen | I have seen | I saw
x No sooner ___ than the phone rang. | had I sat down | I had sat down | did I sat down
x ___ you need help, call this number. | Should | Would | Had
x Only then ___ the truth. | did she understand | she understood | understood she
q What was wrong with the question, in Eleanor's view? | It was about owning, not sharing | It was impolite | It came too late
q How does Madina judge Dr Reid's offer? | Sincere, yet it felt like theft | Dishonest | Too cheap
s Bahs: «Milliy boyliklar xorijiy muzeylarda qolishi kerakmi?» Ikki tomon pozitsiyasini 3 daqiqada himoya qiling.
w 200 so'zli esse: muzeylar buyumlarni kelgan joyiga qaytarishi kerakmi? Kamida ikkita inversiya. => Rarely does a museum label tell us how an object left home. We are given a date, a material and a country, and we are invited to admire. Those who defend great collections argue that they protect fragile things and bring them to millions of people. That is a serious argument, and I do not dismiss it. Never before have so many people been able to stand in front of so many cultures in a single afternoon. Nevertheless, protection is not the same as possession. Not only do objects lose their use when they are moved; the people who made them lose a page of their own memory. A bridal embroidery behind glass teaches a visitor about colour, but it no longer teaches a girl how to sew. I would therefore distinguish between what was given, what was bought and what was taken. Objects taken by force should be returned without conditions. For the rest, sharing seems wiser than ownership: long loans, joint exhibitions and labels written by both sides. Should this sound naive, let us remember that borders have moved more often than most suzanis. Only when both communities can touch the story, if not the cloth, will the word heritage mean what it says.

# C1|Asosiysi navbat|🤝|Muzokarada fikrni aniq nishonga uraman
N: What Eleanor proposed was absurdly simple. = Eleanor taklif qilgan narsa kulgili darajada sodda edi.
N: It was not the cloth that the museum needed; it was the crowd the cloth would bring. = Muzeyga kerak bo'lgani mato emas, mato olib keladigan odamlar edi.
N: And what we needed was not the money but a promise. = Bizga kerak bo'lgani esa pul emas, va'da edi.
N: So I went back with a single sheet of paper, and it was Jasur who had chosen the title: A Shared Year. = Shunday qilib, bir varaq qog'oz bilan qaytdim, «Umumiy yil» degan sarlavhani Jasur tanlagan edi.
D: Let me make sure I have grasped this. Six months here, six months in Tashkent? = To'g'ri tushundimmi, aniqlab olay. Olti oy bu yerda, olti oy Toshkentdami?
N: With all due respect, that is how the moon works too. = Hurmatim cheklanmagan holda aytsam, oy ham shunday ishlaydi.
D: What worries me is the insurance. = Meni tashvishga soladigani sug'urta.
N: I see where you are coming from. What if the travelling costs were split and the risk covered by both ministries? = Fikringizni tushunyapman. Yo'l xarajati bo'linib, xavfni ikkala vazirlik qoplasa-chi?
D: You have done your homework. = Puxta tayyorlanibsiz.
N: All I did was ask three librarians and one very patient lawyer. = Qilganim uchta kutubxonachi va bitta juda sabrli yuristdan so'rash bo'ldi, xolos.
N: The thing I had been dreading was the silence, but silence, I had learned from Mrs Rahima, is also a tool. = Men qo'rqqan narsa jimlik edi, lekin Rahima opadan o'rganganimdek, jimlik ham qurol.
N: I counted seven stitches in my head. = Ichimda yettita chok sanadim.
D: On one condition, he said at last. The label is to be written by you. = «Bitta shart bilan, — dedi u nihoyat. — Yorliqni siz yozasiz».
* propose = taklif qilmoq
* absurdly = kulgili darajada
* crowd = olomon
* promise = va'da
* grasp = tushunib yetmoq
* with all due respect = hurmatim baland, lekin
* insurance = sug'urta
* I see where you are coming from = fikringizni tushunyapman
* split = bo'lmoq
* cover the risk = xavfni qoplamoq
* ministry = vazirlik
* do your homework = puxta tayyorlanmoq
* lawyer = yurist
* dread = juda qo'rqmoq
* silence = jimlik
* tool = asbob, vosita
* on one condition = bir shart bilan
* make sure = ishonch hosil qilmoq
G Cleft gaplar: urg'uni kerakli joyga qo'yish
> What + gap + be: What worries me is the price. It + be + kim/nima + that/who: It was Jasur who chose the title.
> All + gap + be: All I want is an answer. Bu qurilmalar nutqda ohang o'rnini bosadi.
x ___ I need is a good night's sleep. | What | That | Which
x It was my aunt ___ told me the truth. | who | what | whom did
x All she did ___ smile. | was | were | did
x ___ in 1974 that they met. | It was | There was | That was
q What did the museum really need? | The visitors | The cloth itself | A new building
q What condition did Dr Reid set? | Madina must write the label | The museum keeps the moon | Jasur must sign
s Muzokara mashqi: xonadon egasi bilan ijara narxini kelishing. «What worries me is...», «I see where you're coming from» ni ishlating.
w Hamkorlik taklifini yozing: 200 so'z, rasmiy, lekin iliq. => Dear Ms Yusupova, Thank you for meeting us last Tuesday. What impressed our group most was your belief that a library should be noisy at least once a week. It is precisely this idea that we would like to build on. We propose a joint reading club for mothers and children, held every Saturday from October to May. What we can offer is a team of six volunteers, a collection of two hundred picture books in three languages and a detailed plan for thirty sessions. What we lack is a warm room. All we would ask of the library is a space for two hours and help with announcing the first meeting. We understand that your main concern is safety, and we see where you are coming from: every volunteer will provide references, and parents will remain present throughout. The costs of tea and paper would be covered by us. Should the trial period prove successful, we could discuss extending the club to a second branch. It was a librarian who gave me my first English book, and it would mean a great deal to return the favour. We look forward to your thoughts and are happy to adjust the plan. Yours sincerely, Madina Karimova.

# C1|Agar qutini ochmaganimda|🪞|O'tmish va hozirni bir gapda bog'layman
N: On my last free afternoon I sat on a hill above the city and did something I normally avoid: I added things up. = Oxirgi bo'sh kunim shahar tepasidagi adirda o'tirib, odatda qochadigan ishimni qildim: hisob-kitob qildim.
N: Had I not opened a box, I would still be a person who reads only the labels on medicine. = Quti ochmaganimda, hali ham faqat dori yorlig'ini o'qiydigan odam bo'lib yurgan bo'lardim.
N: If my grandmother had been less proud, I would have a different surname in my phone book. = Buvim kamroq mag'rur bo'lganida, telefon daftarimda boshqa familiya turgan bo'lardi.
N: If I weren't so stubborn, I would have given up at the second page. = Bunchalik qaysar bo'lmaganimda, ikkinchi sahifadayoq tashlab ketgan bo'lardim.
N: It is tempting to call this fate, and my aunt does, loudly. = Buni taqdir deb atagisi keladi odamning, xolam shunday deydi ham, baland ovozda.
N: I would rather call it attention. = Men buni e'tibor deb atashni afzal ko'raman.
N: The box had stood in our house for years, and all of us had dusted it. = Quti uyimizda yillab turgan, hammamiz uning changini artganmiz.
N: Were it not for a five-year-old with sticky fingers, we would be dusting it still. = Barmoqlari yopishqoq besh yashar bola bo'lmaganida, haliyam changini artib yurgan bo'lardik.
N: That thought is comforting and slightly alarming, for how many other boxes do we polish without opening? = Bu fikr ham tasalli beradi, ham biroz xavotirga soladi: yana qancha qutini ochmay turib artamiz?
N: A child ran past me, chased by a dog, chased by an exhausted father, and somehow it cheered me up enormously. = Yonimdan bola, uning orqasidan it, itning orqasidan holdan toygan ota yugurib o'tdi, bu negadir kayfiyatimni juda ko'tardi.
N: I took out a pen and wrote on my hand, as I had not done since school: ask Mother about the green suitcase. = Ruchka oldim va maktabdan beri qilmagan ishimni qildim, qo'limga yozdim: «Onamdan yashil jomadon haqida so'rash».
* add up = hisoblab chiqmoq
* normally = odatda
* surname = familiya
* proud = mag'rur
* tempting = havasni keltiradigan
* fate = taqdir
* attention = e'tibor
* would rather = afzal ko'rmoq
* dust = changini artmoq
* sticky = yopishqoq
* comforting = tasalli beruvchi
* slightly = biroz
* alarming = xavotirli
* chase = quvmoq
* exhausted = holdan toygan
* cheer up = kayfiyatini ko'tarmoq
* enormously = nihoyatda
* suitcase = jomadon
* were it not for = agar ... bo'lmaganida
G Aralash shart gaplar
> O'tmishdagi sabab, hozirgi natija: If I had studied then, I would speak well now.
> Hozirgi xususiyat, o'tmishdagi natija: If I weren't stubborn, I would have given up.
> If siz: Had I known ..., Were it not for ...
x If I had slept, I ___ so tired now. | wouldn't be | wouldn't have been | am not
x If she ___ so shy, she would have spoken to him. | weren't | hadn't | isn't
x ___ for my sister, I would still be lost. | Were it not | Was not | Had not
x ___ I known, I would have waited. | Had | If | Were
q What does Madina prefer to call it instead of fate? | Attention | Luck | Work
q Why is the thought alarming? | There may be other unopened boxes | The box was dusty | Her aunt was loud
s 3 daqiqa: hayotingizdagi bitta qaror hozirgi kuningizni qanday belgilagan? Aralash shart gaplar bilan.
w «Ochilmagan quti»: shaxsiy esse, 200 so'z. => There is a cassette in our kitchen drawer, between the spare keys and the birthday candles. It has no label. Had it been thrown away, nobody would have noticed; since it wasn't, nobody mentions it. If we owned a player, I would have heard it by now, or so I tell myself. The truth is less flattering. If I weren't afraid of what might be on it, I would have borrowed a player years ago. My uncle recorded letters on cassettes when he served in the army. He came back, he is alive, he grows tomatoes and complains about his knees. He is not a mystery. And yet, were it not for that cassette, I might never have wondered what his voice sounded like at nineteen. We tend to imagine that the past is locked. More often it is lying in a drawer, unlabelled, and we are the ones holding the door closed because the kettle is boiling and there is so much to do. Last Friday I bought a player at the flea market. It is still in its bag. If I had any courage, you would be reading a different ending. Perhaps next Friday you will.

# C1|Ilmiy hisobot|🔬|Akademik matnni tushunaman va ehtiyotkor xulosa yozaman
N: Ruth's report ran to forty pages, and I read it with a dictionary, a highlighter and growing admiration. = Ruthning hisoboti qirq bet edi, uni lug'at, marker va ortib borayotgan hayrat bilan o'qidim.
U: The two textiles appear to have been produced from a single length of cotton. = Ikki mato, ko'rinishidan, bitta paxta matodan tayyorlangan.
U: The dyes are broadly consistent with materials available in Tashkent in the early 1970s. = Bo'yoqlar 1970-yillar boshida Toshkentda mavjud bo'lgan materiallarga umuman mos keladi.
U: It seems likely, though by no means certain, that the two makers worked side by side. = Ikki usta yonma-yon ishlagan bo'lishi ehtimoldan xoli emas, garchi bu mutlaqo aniq bo'lmasa-da.
N: By no means certain! They were sitting under the same tree! = Aniq emas emish! Ular bitta daraxt tagida o'tirgan-ku!
N: Ruth explained, with great patience, that a scientist is somebody who refuses to say more than she knows. = Ruth katta sabr bilan tushuntirdi: olim bilganidan ortig'ini aytmaydigan odam.
U: The evidence tends to support the account given in the letters. That sentence took me a day. = «Dalillar xatlarda bayon qilingan voqeani tasdiqlashga moyil». Shu gapga bir kunim ketdi.
N: I began to hear the caution not as coldness but as a form of respect. = Bu ehtiyotkorlikni sovuqlik emas, hurmatning bir turi sifatida eshita boshladim.
N: There was one passage, however, that she had marked in the margin. = Biroq u chetiga belgi qo'ygan bir parcha bor edi.
U: The final row on both pieces, arguably the least skilful, shares an irregular stitch found nowhere else. = Ikkala bo'lakdagi oxirgi qator, aytish mumkinki, eng mohirona bo'lmagani, boshqa hech yerda uchramaydigan notekis chokka ega.
U: One possible interpretation is that each woman completed the last row of the other's half. = Mumkin bo'lgan talqinlardan biri: har bir ayol ikkinchisining yarmidagi oxirgi qatorni tugatgan.
N: I put the highlighter down. Science had just handed me the most beautiful sentence of the year, wrapped in a perhaps. = Markerni qo'ydim. Fan menga yilning eng go'zal gapini «balki»ga o'rab uzatgan edi.
* admiration = hayrat, qoyil qolish
* appear = ko'rinmoq, tuyulmoq
* cotton = paxta
* dye = bo'yoq
* broadly = umuman olganda
* consistent with = -ga mos
* available = mavjud
* likely = ehtimoli bor
* by no means = mutlaqo emas
* side by side = yonma-yon
* tend to = moyil bo'lmoq
* account = bayon, hisob
* caution = ehtiyotkorlik
* passage = parcha
* margin = chet, hoshiya
* arguably = aytish mumkinki
* skilful = mohirona
* irregular = notekis
* interpretation = talqin
* hand = uzatmoq
G Hedging: ehtiyotkor da'vo
> Ilmiy va rasmiy uslubda qat'iy gap yumshatiladi: appear to, seem to, tend to, is likely to, may, arguably, broadly.
> Kuchli da'vo: This proves ... Ehtiyotkor: This suggests ..., This is consistent with ...
> Haddan oshirmang: bitta gapda bitta yumshatish yetadi.
x The results ___ that sleep helps memory. | suggest | prove for sure maybe | are suggest
x Children ___ to learn faster through play. | tend | may | likely
x It is ___ that prices will rise. | likely | probably | maybe
x The two samples ___ to be identical. | appear | suggest | seem like
q Why does Ruth write so carefully? | She refuses to claim more than she knows | She doubts Madina | She dislikes the letters
q What did the last rows suggest? | Each woman finished the other's half | A machine was used | The cloth was a copy
s Bir kundalik kuzatuvingizni avval qat'iy, keyin ilmiy ehtiyotkorlik bilan ayting.
w Kichik uy tajribasi hisoboti: 200 so'z, akademik uslub. => Aim. The purpose of this small study was to examine whether reading aloud before bed affects how quickly a five-year-old falls asleep. Method. Over fourteen evenings, bedtime was kept at nine o'clock. On seven evenings, chosen at random, a story was read for ten minutes; on the others, the light was simply turned off. The time until sleep was estimated by the mother from the doorway. Results. On reading evenings the child fell asleep after approximately sixteen minutes, compared with twenty-seven minutes on the remaining evenings. On two occasions the difference was negligible. Discussion. The findings appear to support the view that a quiet routine shortens the time needed to fall asleep. However, the sample consisted of one child, and the observer, who was herself tired, can hardly be described as neutral. It is also possible that the voice, rather than the story, was responsible. Conclusion. While no general claim can be made, reading aloud seems unlikely to do harm and may well be beneficial. Further research, preferably with a less talkative participant, would be welcome.

# C1|Yorliq|🏛️|Uslubni almashtiraman: suhbatdan rasmiy matngacha
N: Sixty words. That was all Dr Reid would allow me for fifty years. = Oltmish so'z. Doktor Reid ellik yil uchun bergan joy shu edi, xolos.
N: My first attempt was a letter to a friend; my second was a police report. = Birinchi urinishim dugonaga xat, ikkinchisi militsiya bayonnomasi bo'lib chiqdi.
N: In conversation I would say: two girls sewed this together and then they lost each other. = Suhbatda shunday derdim: ikki qiz buni birga tikkan, keyin bir-birini yo'qotgan.
N: In a museum the same thing becomes: the collaboration was interrupted by the loss of correspondence. = Muzeyda bu shunday bo'ladi: hamkorlik yozishmalarning yo'qolishi tufayli uzilib qolgan.
N: Notice what happens: the verbs turn into nouns, and the girls disappear. = Nima bo'lganiga e'tibor bering: fe'llar otga aylandi, qizlar esa g'oyib bo'ldi.
N: Formal language has its uses, but it is a coat, and one should be able to take it off indoors. = Rasmiy tilning o'z foydasi bor, lekin u palto, uni uy ichida yechib qo'yishni bilish kerak.
E: Read me the third version, said Eleanor, who had been pretending to be asleep. = «Uchinchi variantini o'qib ber», dedi o'zini uxlaganga solgan Eleanor.
N: Suzani, a wedding embroidery. Cotton and silk. Tashkent, 1974. = «So'zana, to'y kashtasi. Paxta va ipak. Toshkent, 1974».
N: The sun was sewn by Zaynab Karimova, the moon by Eleanor Grant, each of whom finished the other's last row. = «Quyoshni Zaynab Karimova, oyni Eleanor Grant tikkan, har biri ikkinchisining oxirgi qatorini tugatgan».
N: Separated for fifty years. Joined by their families. It is still in use. = «Ellik yil ajralib turgan. Oilalari tomonidan birlashtirilgan. Hozir ham ishlatiladi».
N: Nobody said anything for a while. = Bir muddat hech kim gapirmadi.
E: It is still in use, she repeated. You will have trouble with that line. = «Hozir ham ishlatiladi, — takrorladi u. — Shu satr bilan boshing og'riydi».
N: I did have trouble with that line. I fought for it for nine days, and it is still there. = Haqiqatan ham boshim og'ridi. U uchun to'qqiz kun kurashdim va u hali ham o'sha yerda.
* attempt = urinish
* report = bayonnoma, hisobot
* collaboration = hamkorlik
* interrupt = uzib qo'ymoq
* loss = yo'qotish
* correspondence = yozishma
* disappear = g'oyib bo'lmoq
* formal = rasmiy
* indoors = uy ichida
* pretend = o'zini ... qilib ko'rsatmoq
* silk = ipak
* separate = ajratmoq
* in use = ishlatiladigan
* repeat = takrorlamoq
* have trouble with = qiynalmoq
* fight for = uchun kurashmoq
* turn into = -ga aylanmoq
* allow = ruxsat bermoq
G Nominalizatsiya va uslub
> Rasmiy uslub fe'lni otga aylantiradi: they lost letters — the loss of letters; we decided — a decision was made.
> Natija qisqa va xolis, lekin odamlar yo'qoladi. Usta yozuvchi qaysi biri kerakligini tanlaydi.
> Rasmiy: receive, require, assist. Suhbatda: get, need, help.
x Rasmiy variantini toping: we decided to close | The decision was made to close | We went for closing | Closing it is
x The sudden ___ of the ship is a mystery. | disappearance | disappear | disappeared
x Rasmiy xatga mos so'z: We ___ your letter. | received | got | grabbed
x Their ___ to help was welcome. | willingness | will | willing
q What happens when verbs become nouns? | The people disappear from the sentence | The text becomes warmer | It gets longer
q Which line caused trouble? | It is still in use | Cotton and silk | Tashkent, 1974
s Bir voqeani uch xil ayting: farzandingizga, dugonangizga, rasmiy yig'ilishda.
w Bitta voqeani ikki uslubda yozing: do'stga xabar va rasmiy ariza. Jami 200 so'z. => Message. Hi Dilnoza! You won't believe it, the lift's broken AGAIN. I've just carried Umar, the shopping and a watermelon up to the seventh floor. The guy from the office keeps saying he'll come tomorrow. If he says tomorrow once more, I'll drop the watermelon on him! Anyway, come over later, there's plenty of watermelon. Formal letter. Dear Mr Saidov, I am writing on behalf of the residents of Building 14 regarding the repeated failure of the lift. Since 2 June the lift has been out of service on four occasions, the most recent of which began on Monday. Despite several requests, no repair has been carried out and no explanation has been provided. The situation causes considerable difficulty for elderly residents and for families with young children. We would therefore request a full inspection of the equipment within five working days, together with written confirmation of the date of completion. In the absence of a response, the matter will be referred to the housing department. We trust that this will not be necessary, and we thank you in advance for your cooperation. Yours sincerely, Madina Karimova.

# C1|So'nggi iltimos|🍂|Talab, qat'iylik va hamdardlikni ifodalayman
N: Helen's message came in October: it is important that you ring tonight. = Helenning xabari oktabrda keldi: bugun kechqurun albatta qo'ng'iroq qiling.
N: Eleanor had caught a cold, and in her state a cold is not a small word. = Eleanor shamollab qolibdi, uning ahvolida esa shamollash kichik so'z emas.
N: She insisted that the last seam be sewn by hand, and that it be sewn in Tashkent. = U oxirgi chok qo'lda va aynan Toshkentda tikilishini qat'iy talab qildi.
N: The doctors recommended that she rest; she recommended that they mind their own business. = Shifokorlar dam olishni tavsiya qilishdi, u esa ularga o'z ishi bilan shug'ullanishni tavsiya qildi.
E: I would rather you didn't cry, dear. It is terribly bad for the microphone. = Yig'lamaganing ma'qul, qizim. Mikrofonga juda yomon ta'sir qiladi.
N: I said I wasn't, and she said she was, and that we should get on with it. = Yig'layotganim yo'q dedim, u esa «men yig'layapman» dedi va ishga o'taylik dedi.
E: It's high time somebody taught that boy to thread a needle. = O'sha bolaga igna saplashni o'rgatish vaqti allaqachon keldi.
N: I already have. = O'rgatib qo'yganman.
E: Have you? Good. Then he can do the first stitch, and you the last. = Rostdanmi? Yaxshi. Unda birinchi chokni u, oxirgisini sen tikasan.
N: And yours? = Siznikini-chi?
E: Mine is in there already. So is hers. = Meniki allaqachon o'sha yerda. Unikiyam.
N: She died nine days later, in her sleep, on the first morning of snow. = To'qqiz kundan keyin, qorning birinchi tongida, uyqusida vafot etdi.
N: On the wall above her bed, Helen told me, there was a paler square where the moon had been. = Helenning aytishicha, karavoti tepasidagi devorda oy turgan joyda oqishroq to'rtburchak qolibdi.
N: They have asked that it not be painted over. = Uni bo'yab yubormasliklarini so'rashibdi.
* ring = qo'ng'iroq qilmoq
* catch a cold = shamollab qolmoq
* insist = qat'iy turib olmoq
* seam = chok, tikuv joyi
* recommend = tavsiya qilmoq
* mind your own business = o'z ishi bilan shug'ullanmoq
* terribly = dahshatli darajada, juda
* get on with = davom ettirmoq, ishga kirishmoq
* it's high time = allaqachon vaqti kelgan
* thread a needle = igna saplamoq
* snow = qor
* pale = oqish, rangsiz
* square = to'rtburchak
* paint over = ustidan bo'yab yubormoq
G Subjunktiv, would rather, ellipsis
> insist, recommend, demand, it is important that + fe'lning asl shakli, hamma shaxsda: She insisted that it be sewn.
> would rather + boshqa ega + Past: I'd rather you didn't smoke. It's high time + Past: It's high time we left.
> Takrorni tashlab ketish: I already have. So is hers. Neither do I.
x She insisted that he ___ present. | be | is | was being
x I'd rather you ___ tomorrow. | came | come | will come
x It's high time we ___. | left | leave | will leave
x — I don't like it. — ___ | Neither do I. | So don't I. | Neither I do.
q What did Eleanor insist on? | The last seam should be sewn by hand in Tashkent | The museum should keep the moon | Madina should fly back
q What remained on the wall? | A paler square | A nail | A letter
s Ta'ziya va qo'llab-quvvatlash so'zlarini ovoz chiqarib mashq qiling: I'm so sorry for your loss. If there is anything I can do ...
w Ta'ziyanoma yoki xotira so'zi: 180 so'z, samimiy, dabdabasiz. => Dear Helen, There is no word in English that does what our word does here, so I will simply say that everyone in this house is thinking of you. I would rather have told you this at your kitchen table. Your grandmother once asked that nobody call her sweet, and I shall respect that. She was funny, exact and brave, and she corrected my commas until the last week. What I keep returning to is not the great moment when the two halves met but a small one: she noticed that I was cold, said nothing and moved her chair so that I had the sun. I have been trying to do the same for people ever since. Please don't feel that you have to answer. We have set aside a cup for you here, and it is important to us that you know it is yours, whenever you come. My son has asked me to tell you that he can thread a needle without looking. She would have told him not to show off. With love from all of us, Madina.

# C1|Ma'ruza|🎤|Auditoriya oldida gapiraman, savolga hazil bilan javob beraman
N: An audience of three hundred, one glass of water and a microphone that whistled whenever I moved. = Uch yuz odam, bir stakan suv va qimirlasam hushtak chaladigan mikrofon.
N: Good evening. I was told to begin with a joke, but my English teacher was a notebook, so please be kind. = Xayrli oqshom. Hazildan boshlashni aytishgan edi, lekin ingliz tili o'qituvchim daftar bo'lgan, shuning uchun mehribon bo'ling.
N: Somebody laughed, and the floor came back under my feet. = Kimdir kuldi va oyog'im ostiga yer qaytdi.
N: I'd like to look at three things tonight: how this cloth was made, how it was divided and, above all, who gets to tell its story. = Bugun uch narsaga to'xtalmoqchiman: bu mato qanday tikilgan, qanday bo'lingan va eng muhimi, uning hikoyasini aytish huquqi kimda.
N: Let me put it another way. A label is the shortest story in the world, and somebody always holds the pen. = Boshqacha aytsam: yorliq dunyodagi eng qisqa hikoya va qalam doim kimningdir qo'lida.
N: Which brings me to my second point. = Bu meni ikkinchi fikrimga olib keladi.
N: I had rehearsed the talk so many times that Umar could give it, and at breakfast he had. = Nutqni shunchalik ko'p mashq qilgandimki, uni Umar ham ayta olardi, nonushtada aytib ham berdi.
N: The questions were another matter. = Savollar esa boshqa gap edi.
D: Forgive me for playing devil's advocate, said a gentleman in the front row, but isn't this just one family's sentimental tale? = «Ataylab e'tiroz bildirayotganim uchun uzr, — dedi birinchi qatordagi janob, — lekin bu shunchaki bir oilaning hissiy ertagi emasmi?»
N: That's a fair question, and the honest answer is yes. = Bu o'rinli savol va halol javob: ha.
N: Mind you, so is most of history; it's just that some families had better printers. = Darvoqe, tarixning ko'pi ham shunday; faqat ba'zi oilalarning bosmaxonasi yaxshiroq bo'lgan.
N: The laughter rolled from the front to the back, and I saw Dr Reid write something down, which, for him, is practically dancing. = Kulgi oldingi qatordan orqagacha yetdi, doktor Reidning nimadir yozib olganini ko'rdim, bu esa u uchun deyarli raqsga tushishdek.
N: To sum up, I would invite you to go home and find out who made something you own. = Xulosa qilib aytsam, uyga borib, o'zingizdagi biror buyumni kim yasaganini bilib olishga taklif qilaman.
* whistle = hushtak chalmoq
* joke = hazil
* above all = eng muhimi
* get to = -ish imkoniga ega bo'lmoq
* let me put it another way = boshqacha aytsam
* which brings me to = bu meni ... ga olib keladi
* rehearse = takror mashq qilmoq
* another matter = boshqa gap
* play devil's advocate = bahs uchun ataylab qarshi chiqmoq
* sentimental = hissiyotga berilgan
* tale = ertak, hikoya
* fair = o'rinli, adolatli
* honest = halol
* practically = amalda, deyarli
* to sum up = xulosa qilib aytganda
* invite = taklif qilmoq
* audience = tomoshabinlar
* divide = bo'lmoq
G Nutqni boshqarish: discourse markers va kinoya
> Yo'l ko'rsatkichlar: I'd like to look at ..., Which brings me to ..., Let me put it another way, To sum up.
> Qiyin savolga vaqt yutish: That's a fair question. I'm glad you asked.
> Ingliz hazili ko'pincha kamaytirib aytadi (understatement): not bad = juda yaxshi; which, for him, is practically dancing.
x ___, there are three reasons for this. | To sum up | Which brings | By the matter
x Fikrni qayta ifodalash: | Let me put it another way. | Let me put another. | I put you a way.
x Mavzuni o'zgartirish: ___, have you seen Helen? | By the way | Above all | To sum up
x «It's not bad» inglizlarda ko'pincha: | Bu ancha yaxshi | Bu juda yomon | Bu qimmat
q How did Madina answer the hostile question? | She agreed and turned it round with humour | She got angry | She ignored it
q What does Dr Reid's writing show? | He was very impressed | He was bored | He wanted to leave
s 5 daqiqalik nutq: o'zingiz yaxshi biladigan mavzu. Kirish, uchta fikr, xulosa. Ovozingizni yozib, qayta tinglang.
w Nutq matnini yozing: 220 so'z, yo'l ko'rsatkichlar va bitta hazil bilan. => Good morning, everyone. I have been asked to speak about patience, which is odd, because I burned my breakfast today while looking for my shoes. I'd like to look at two kinds of patience, and then, if there is time, to complain briefly about a third. The first kind is waiting. We stand in queues, we wait for answers, we boil eggs. This patience is mostly a matter of not shouting. The second kind is more interesting. It is the patience of someone who practises: a pianist, a surgeon, a child learning to tie a shoelace. Let me put it another way. The first kind lets time pass; the second kind uses it. Which brings me to language learning. For months nothing seems to happen. You repeat, you forget, you repeat. Then one ordinary afternoon you laugh at a joke in another language, and only later do you realise that nobody translated it. You might say, and it is a fair objection, that some people are simply talented. Perhaps they are. I have never met one before breakfast. As for the third kind, patience with ourselves, it is by far the hardest, and I am still working on it. To sum up: wait politely, practise stubbornly and forgive yourself quickly. Thank you, and please, somebody check the kitchen.

# C1|Oxirgi chok|🌅|Badiiy matnni his qilaman va o'z uslubimda yozaman
N: We did it in April, under the mulberry tree, because that was where it had begun. = Buni aprelda, tut daraxti tagida qildik, chunki hammasi shu yerda boshlangan edi.
N: There were too many people, too much food and not enough chairs, which is to say that everything was in order. = Odam haddan ko'p, ovqat haddan ko'p, stul esa yetishmasdi, ya'ni hammasi joyida edi.
N: Helen had brought a twig from Edinburgh, wrapped in wet cotton; Mrs Rahima had brought her own needle and her own opinion. = Helen Edinburgdan ho'l paxtaga o'ralgan novda, Rahima opa esa o'z ignasi va o'z fikrini olib kelgan edi.
N: Umar made the first stitch, breathing through his mouth, as people do when the world depends on them. = Birinchi chokni Umar tikdi, dunyo o'ziga bog'liq odamlardek og'zidan nafas olib.
N: Then the needle went from hand to hand: Helen, my aunt, my mother, my mother-in-law, who had said she was only there to watch. = Keyin igna qo'ldan qo'lga o'tdi: Helen, xolam, onam va faqat tomosha qilgani kelganini aytgan qaynonam.
N: Sun met moon the way two shores meet when a bridge is finished, quietly, without a trumpet. = Quyosh oy bilan ko'prik bitganda ikki qirg'oq uchrashgandek, jimgina, karnaysiz uchrashdi.
N: The flowers did not match perfectly at the edge. They never do. That is how you can tell that people were here. = Chetidagi gullar mukammal mos tushmadi. Hech qachon tushmaydi. Odamlar bo'lganini shundan bilasan.
N: When my turn came, I found that I had nothing profound to think, only that the thread was a very good red. = Navbatim kelganda, hech qanday chuqur o'y yo'qligini, faqat ipning qizili juda yaxshi ekanini payqadim.
N: I tied the knot twice, as I had been taught. = O'rgatishganidek, tugunni ikki marta bog'ladim.
N: That evening I opened a new blue notebook and wrote the date, and under the date, slowly, in a language that had once been a locked box: = O'sha oqshom yangi moviy daftar ochib, sanani yozdim, sana tagiga esa bir paytlar qulflangan quti bo'lgan tilda sekin yozdim:
N: My name is Madina. I am from Tashkent. I have a story to tell, and I am not in a hurry. = Mening ismim Madina. Men Toshkentdanman. Aytadigan hikoyam bor va men shoshilmayapman.
L: Mum, what is this? Umar asked, climbing on my knees. = «Oyi, bu nima?» — so'radi Umar tizzamga chiqib.
N: It's a blue notebook, I said. It's in English. Would you like to read the first page? = «Bu moviy daftar, — dedim. — U ingliz tilida. Birinchi sahifasini o'qiysanmi?»
* twig = novda
* opinion = fikr
* depend on = -ga bog'liq bo'lmoq
* shore = qirg'oq
* bridge = ko'prik
* trumpet = karnay
* match = mos kelmoq
* you can tell = bilsa bo'ladi
* profound = chuqur
* tie = bog'lamoq
* climb = chiqmoq, tirmashmoq
* which is to say = ya'ni
* in order = joyida, tartibda
* from hand to hand = qo'ldan qo'lga
* breathe = nafas olmoq
* locked = qulflangan
* date = sana
G Badiiy uslub: ritm, o'xshatish, kamaytirib aytish
> Uchlik ritm: too many people, too much food and not enough chairs. O'xshatish: the way two shores meet.
> Qisqa gap uzunidan keyin kuch beradi: They never do.
> Aylanma kompozitsiya: oxirgi gap birinchisini takrorlaydi, lekin ma'nosi o'zgargan.
x Uchlik ritmni to'ldiring: She came, she listened, ___. | she stayed | and staying | to stay
x O'xshatishni toping: | Her voice was like warm bread. | Her voice was warm. | Her voice warmed.
x He was tired, hungry and, ___, happy. | above all | all above | over all
x Kamaytirib aytish (understatement): 40 daraja issiqda: | It's a little warm today. | It's extremely hot! | It's snowing.
q Why did the flowers not match? | Handmade things never match perfectly | Helen made a mistake | The cloth was washed
q How does the ending mirror the beginning? | Umar asks the same question about a blue notebook | Madina loses the key | Eleanor returns
s Butun hikoyani 5 daqiqada inglizcha aytib bering: kimga bo'lsa ham, telefonga bo'lsa ham.
w O'z «moviy daftaringiz»ning birinchi sahifasini yozing: 250 so'z, erkin. => My name is Madina, and this is a page I was afraid to write. For a long time I believed that stories belonged to people with desks. I have a kitchen table. It has a burn in the shape of Italy, a drawer that opens only for my mother-in-law, and, most evenings, a small boy underneath it who is being a train. I began to learn English there, one page a day, between the soup and the washing-up. I should like to say that it was a noble decision. In fact I was curious, and I am a little stubborn, and those two together will get you further than nobility. What have I learned? That a verb is a small engine. That the English apologise when you step on their feet. That there is a word for missing your home and no word for sog'inch, so I use ours, and people lean forward to hear it. I have learned that understanding arrives like bread: nothing, nothing, nothing, and then the smell. If you are reading this because you too have a closed box in the house, let me tell you what I wish somebody had told me. You do not need the right desk, or the right age, or a year without interruptions. You need a key, which is usually nearer than you think, and ten minutes, and tomorrow ten minutes more. The train has just asked for juice. I shall continue after the next station.
`;
