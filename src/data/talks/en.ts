// Conversations that go different ways. The format is in parse.ts.
export default `
# A0|Yangi qo'shni|👋|sara|Qo'shni|Zinada yangi qo'shningizni uchratdingiz.
@a
- Hello! I'm Sara. I'm your new neighbour. = Salom! Men Saraman. Men sizning yangi qo'shningizman.
> Hello, Sara! Nice to meet you. = Salom, Sara! Tanishganimdan xursandman. -> b
> Hi! Welcome to our house. = Salom! Uyimizga xush kelibsiz. -> b
> Goodbye! = Xayr! -> x
@x
- Oh, wait! Are you busy? = Voy, to'xtang! Bandmisiz?
> Sorry! Nice to meet you, Sara. = Kechirasiz! Tanishganimdan xursandman, Sara. -> b
> I'm sorry, I'm late. = Uzr, kechikyapman. -> late
@b
- Thank you! Do you have children? = Rahmat! Farzandlaringiz bormi?
> Yes, I have a son. = Ha, bir o'g'lim bor. -> son
> Yes, but I have no time now. = Ha, lekin hozir vaqtim yo'q. -> late
@son
- I have a son too! Do you want some tea? = Mening ham o'g'lim bor! Choy ichasizmi?
> Yes, please. I like tea. = Ha, iltimos. Men choyni yaxshi ko'raman. -> tea
> No, thank you. Come to my home! = Yo'q, rahmat. Mening uyimga keling! -> home
@tea
- Great! Come in, please. = Ajoyib! Kiring, marhamat.
! Siz Saranikiga choyga kirdingiz. Bolalar birga o'ynayapti.
@home
- Oh, thank you! You are very kind. = Voy, rahmat! Siz juda mehribonsiz.
! Siz Sarani uyingizga taklif qildingiz. Bugun mehmoningiz bor!
@late
- No problem. See you soon! = Hechqisi yo'q. Ko'rishguncha!
! Siz shoshib ketdingiz. Sara bilan boshqa safar gaplashasiz.

# A0|Choy yoki qahva?|☕|helen|Mehmon|Uyingizga mehmon keldi. Uni kuting.
@a
- Good morning! Is this your home? It is beautiful! = Xayrli tong! Bu sizning uyingizmi? Juda chiroyli!
> Thank you! Come in, please. = Rahmat! Kiring, marhamat. -> b
> Yes, it is. Sit down, please. = Ha, meniki. O'tiring, marhamat. -> b
@b
- Thank you. I am cold and thirsty. = Rahmat. Sovqotdim va chanqadim.
> Do you want hot tea? = Issiq choy ichasizmi? -> tea
> Do you want cold water? = Sovuq suv ichasizmi? -> water
@water
- Cold water? No, thank you. I am cold! = Sovuq suv? Yo'q, rahmat. Men sovqotyapman!
> Sorry! Do you want hot tea? = Kechirasiz! Issiq choy ichasizmi? -> tea
> Sorry! Here is hot coffee. = Kechirasiz! Mana issiq qahva. -> coffee
@tea
- Yes, please! With sugar or with milk? = Ha, iltimos! Shakar bilanmi yoki sut bilanmi?
> With sugar. And here is some bread. = Shakar bilan. Mana bu non. -> bread
> We have no sugar. We have honey. = Shakarimiz yo'q. Asalimiz bor. -> honey
@coffee
- Coffee? I don't drink coffee. But it's OK! = Qahvami? Men qahva ichmayman. Lekin mayli!
! Mehmon qahva ichmas ekan. Keyingi safar avval nima ichishini so'rang.
@bread
- Mmm, the bread is very good! = Mmm, non juda mazali!
! Mehmon choy va issiq non bilan isindi.
@honey
- I love honey! Thank you, my friend. = Men asalni juda yaxshi ko'raman! Rahmat, do'stim.
! Mehmonga asal yoqdi. U ertaga yana kelmoqchi.

# A0|Meva do'konida|🍎|james|Sotuvchi|Do'konga meva olgani kirdingiz.
@a
- Hello! Can I help you? = Salom! Yordam beraymi?
> Yes, please. I want apples. = Ha, iltimos. Menga olma kerak. -> apples
> Yes. Do you have bananas? = Ha. Bananingiz bormi? -> bananas
@apples
- Red apples or green apples? = Qizil olmami yoki yashil olmami?
> Red apples, please. = Qizil olma, iltimos. -> red
> Green apples, please. = Yashil olma, iltimos. -> green
@red
- Good! They are sweet. How many? = Yaxshi! Ular shirin. Nechta?
> Five, please. = Beshta, iltimos. -> pay
> How much is one apple? = Bitta olma qancha turadi? -> price
@green
- They are not sweet. Is that OK? = Ular shirin emas. Bo'ladimi?
> Yes, that's OK. = Ha, bo'ladi. -> pay
> No. Red apples, please. = Yo'q. Qizil olma bering, iltimos. -> red
@price
- One apple is one dollar. = Bitta olma bir dollar.
> OK. Five apples, please. = Xo'p. Beshta olma bering, iltimos. -> pay
> It's too much. Thank you, goodbye. = Bu juda qimmat. Rahmat, xayr. -> no
@bananas
- Sorry, no bananas today. We have apples. = Kechirasiz, bugun banan yo'q. Olma bor.
> OK. Red apples, please. = Xo'p. Qizil olma bering, iltimos. -> red
> No, thank you. Goodbye! = Yo'q, rahmat. Xayr! -> no
@pay
- Here you are. Have a nice day! = Marhamat. Kuningiz yaxshi o'tsin!
! Siz inglizcha gapirib olma sotib oldingiz.
@no
- No problem. Goodbye! = Hechqisi yo'q. Xayr!
! Siz hech narsa olmadingiz, lekin muloyim xayrlashdingiz.

# A0|Park qayerda?|🗺️|nora|O'tkinchi|Siz shahardasiz. Parkni topishingiz kerak.
@a
- Hello! Are you OK? = Salom! Hammasi joyidami?
> Excuse me, where is the park? = Kechirasiz, park qayerda? -> park
> No. I don't know this city. = Yo'q. Men bu shaharni bilmayman. -> city
@city
- I can help! Where do you want to go? = Men yordam beraman! Qayerga bormoqchisiz?
> To the park, please. = Parkka, iltimos. -> park
> To my hotel. I am tired. = Mehmonxonamga. Charchadim. -> hotel
@park
- It is not far. Do you see the big school? = Uzoq emas. Katta maktabni ko'ryapsizmi?
> Yes, I see the school. = Ha, maktabni ko'ryapman. -> see
> No, I don't see it. = Yo'q, ko'rmayapman. -> with
@see
- Go left at the school. The park is there. = Maktab oldida chapga yuring. Park o'sha yerda.
> Left at the school. Thank you! = Maktab oldida chapga. Rahmat! -> found
> Right at the school? = Maktab oldida o'nggami? -> right
@right
- No, not right. Go left! = Yo'q, o'ngga emas. Chapga yuring!
> OK, left. Thank you very much! = Xo'p, chapga. Katta rahmat! -> found
> Can you go with me, please? = Men bilan bora olasizmi, iltimos? -> with
@found
- You are welcome! = Arzimaydi!
! Siz parkni o'zingiz topdingiz.
@with
- Come with me. I go to the park too! = Men bilan yuring. Men ham parkka ketyapman!
! Siz parkka birga bordingiz va yangi tanish orttirdingiz.
@hotel
- Your hotel is here, behind you! = Mehmonxonangiz shu yerda, orqangizda!
! Mehmonxona yoningizda ekan. Yaxshi dam oling!

# A1|Taksida|🚕|dmitriy|Haydovchi|Taksiga o'tirdingiz. Haydovchi gaplashishni yoqtiradi.
@a
- Good evening! Where are you going? = Xayrli kech! Qayerga ketyapsiz?
> To the airport, please. = Aeroportga, iltimos. -> air
> To the train station, please. = Vokzalga, iltimos. -> train
@air
- What time is your flight? = Parvozingiz soat nechada?
> At nine o'clock. I'm in a hurry! = Soat to'qqizda. Shoshyapman! -> fast
> At midnight. I have a lot of time. = Yarim tunda. Vaqtim ko'p. -> slow
@train
- The road to the station is closed today. = Bugun vokzalga boradigan yo'l yopiq.
> Can you go another way? = Boshqa yo'ldan bora olasizmi? -> other
> Then I can walk. Stop here, please. = Unda piyoda boraman. Shu yerda to'xtating. -> walk
@fast
- I know a quick way, but it costs more. = Tez yo'lni bilaman, lekin u qimmatroq.
> That's fine. Please go the quick way. = Mayli. Iltimos, tez yo'ldan yuring. -> intime
> No, thank you. The usual way, please. = Yo'q, rahmat. Odatdagi yo'ldan, iltimos. -> usual
@slow
- Then I can show you the old city! = Unda sizga eski shaharni ko'rsataman!
> Great idea! I love old streets. = Ajoyib fikr! Eski ko'chalarni yaxshi ko'raman. -> tour
> No, thanks. I want to wait at the airport. = Yo'q, rahmat. Aeroportda kutmoqchiman. -> usual
@other
- Yes, but it takes twenty minutes. = Ha, lekin yigirma daqiqa ketadi.
> Twenty minutes is fine. = Yigirma daqiqa, mayli. -> usual
> That's too long. I can walk. = Bu juda uzoq. Piyoda boraman. -> walk
@intime
- Here we are! It's only half past seven. = Mana, yetib keldik! Endi yetti yarim bo'ldi.
! Ko'proq to'ladingiz, lekin samolyotga bemalol ulgurdingiz.
@usual
- No problem. Relax and listen to the radio. = Muammo yo'q. Dam oling, radio tinglang.
! Siz tinch va arzon yetib bordingiz.
@tour
- Look! This tower is five hundred years old. = Qarang! Bu minora besh yuz yillik.
! Siz yo'l-yo'lakay eski shaharni ko'rdingiz.
@walk
- OK. Be careful, it's raining! = Xo'p. Ehtiyot bo'ling, yomg'ir yog'yapti!
! Siz piyoda bordingiz va yomg'irda ozgina ho'l bo'ldingiz.

# A1|Kafeda|🍽️|james|Ofitsiant|Kafega ovqatlangani kirdingiz.
@a
- Good afternoon! A table for one? = Xayrli kun! Bir kishilik stolmi?
> For two, please. My friend is coming. = Ikki kishilik, iltimos. Dugonam kelyapti. -> two
> Yes, near the window, please. = Ha, deraza yonida, iltimos. -> menu
@two
- Would you like to order now or wait? = Hozir buyurtma berasizmi yoki kutasizmi?
> I'll wait for my friend. = Dugonamni kutaman. -> wait
> I'd like to order now. = Hozir buyurtma bermoqchiman. -> menu
@menu
- Here is the menu. Today we have chicken soup. = Mana menyu. Bugun tovuqli sho'rva bor.
> Is there any pork in the soup? = Sho'rvada cho'chqa go'shti bormi? -> pork
> I don't eat meat. What do you have? = Men go'sht yemayman. Nima bor? -> veg
@pork
- No, only chicken and vegetables. = Yo'q, faqat tovuq va sabzavot.
> Good. I'd like the soup, please. = Yaxshi. Sho'rva bering, iltimos. -> bill
> Is the chicken halal? = Tovuq halolmi? -> halal
@halal
- I'm not sure. But the fish is very good. = Aniq bilmayman. Lekin baliq juda yaxshi.
> Then I'd like the fish, please. = Unda baliq bering, iltimos. -> fish
> Can you ask the cook, please? = Oshpazdan so'ray olasizmi, iltimos? -> cook
@cook
- I asked him. Yes, it is halal! = So'radim. Ha, halol ekan!
> Thank you! The soup, please. = Rahmat! Sho'rva bering, iltimos. -> bill
> Great! The soup and some bread, please. = Ajoyib! Sho'rva va non bering, iltimos. -> bill
@veg
- We have rice, salad and grilled vegetables. = Guruch, salat va qovurilgan sabzavot bor.
> Rice and salad, please. = Guruch va salat, iltimos. -> bill
> Do you have any fish? = Baliq bormi? -> fish
@wait
- Your friend is here! She has flowers for you. = Dugonangiz keldi! Sizga gul olib kelibdi.
! Dugonangiz bilan birga ovqatlandingiz. Gul ham oldingiz!
@bill
- Enjoy your meal! = Yoqimli ishtaha!
! Siz savol berib, o'zingizga mos taomni tanladingiz.
@fish
- Good choice! It's fresh from the river. = Yaxshi tanlov! Daryodan yangi tutilgan.
! Siz yangi baliq yedingiz. Ofitsiantning maslahati to'g'ri chiqdi.

# A1|Dugonangiz telefonda|📱|sara|Dugona|Dugonangiz ertaga ko'rishmoqchi.
@a
- Hi! Are you free tomorrow? = Salom! Ertaga bo'shmisan?
> Yes, I am. What's the plan? = Ha, bo'shman. Reja qanday? -> plan
> In the morning I'm busy. Why? = Ertalab bandman. Nega so'rading? -> busy
@plan
- Let's go to the zoo with the children! = Bolalar bilan hayvonot bog'iga boraylik!
> Great! My son loves animals. = Ajoyib! O'g'lim hayvonlarni juda yaxshi ko'radi. -> time
> It's too cold for the zoo. = Hayvonot bog'i uchun havo juda sovuq. -> cold
@busy
- I want to go to the zoo. What about the afternoon? = Hayvonot bog'iga bormoqchiman. Tushdan keyin-chi?
> The afternoon is good for me. = Tushdan keyin menga qulay. -> time
> Sorry, I need to rest tomorrow. = Uzr, ertaga dam olishim kerak. -> rest
@cold
- You're right. Come to my house, then! = To'g'ri aytasan. Unda mening uyimga kel!
> Thanks! I'll make a cake. = Rahmat! Men tort pishiraman. -> cake
> Why don't you come to us? = Nega sizlar biznikiga kelmaysizlar? -> us
@time
- Let's meet at two o'clock near the gate. = Soat ikkida darvoza yonida ko'rishaylik.
> Two o'clock is fine. See you! = Soat ikki, yaxshi. Ko'rishguncha! -> zoo
> Can we meet at three? = Soat uchda ko'rishsak bo'ladimi? -> three
@three
- The zoo closes at four. Is one hour enough? = Hayvonot bog'i to'rtda yopiladi. Bir soat yetadimi?
> No. Two o'clock is better. = Yo'q. Soat ikki yaxshiroq. -> zoo
> Yes, one hour is enough for children. = Ha, bolalarga bir soat yetadi. -> short
@zoo
- Perfect! Don't forget your camera. = Zo'r! Fotoapparatingni unutma.
! Bolalar ayiqni ham, maymunni ham ko'rib ulgurdi.
@short
- OK, three o'clock then. See you! = Xo'p, unda soat uchda. Ko'rishguncha!
! Vaqt kam edi, lekin bolalar filni ko'rdi va xursand bo'ldi.
@cake
- Yummy! The children will be happy. = Mazza! Bolalar xursand bo'ladi.
! Siz issiq uyda tort yeb, uzoq gaplashdingiz.
@us
- With pleasure! What can I bring? = Jonim bilan! Nima olib boray?
! Dugonangiz bolalari bilan siznikiga keladi. Uyni tayyorlang!
@rest
- Of course. Call me when you feel better. = Albatta. O'zingni yaxshi his qilganingda qo'ng'iroq qil.
! Siz dam olasiz. Yaxshi dugona buni tushunadi.

# A1|Bog'cha tarbiyachisi|🧸|helen|Tarbiyachi|O'g'lingizni bog'chadan olgani keldingiz.
@a
- Hello! Your son was very quiet today. = Salom! O'g'lingiz bugun juda jim edi.
> Is he sick? = U kasalmi? -> sick
> He went to bed late yesterday. = U kecha kech yotdi. -> late
@sick
- He is a little hot, and he didn't eat lunch. = Uning biroz isitmasi bor, tushlik ham qilmadi.
> Thank you. I'll take him to the doctor. = Rahmat. Uni shifokorga olib boraman. -> doc
> Did he play with the other children? = U boshqa bolalar bilan o'ynadimi? -> play
@late
- I see. He slept for two hours after lunch. = Tushunarli. Tushlikdan keyin ikki soat uxladi.
> That's good. Tonight he'll sleep early. = Yaxshi. Bugun erta uxlaydi. -> early
> Did he play with the other children? = U boshqa bolalar bilan o'ynadimi? -> play
@play
- Yes, a little. He has a new friend, Tom. = Ha, ozgina. Uning yangi do'sti bor, Tom.
> How nice! Tom can visit us on Sunday. = Qanday yaxshi! Tom yakshanba kuni biznikiga kelsin. -> tom
> And does he speak English with Tom? = U Tom bilan inglizcha gaplashadimi? -> english
@english
- Yes! Today he said: "Give me the ball, please." = Ha! Bugun u: «To'pni bering, iltimos», dedi.
> I'm so proud of him! = U bilan juda faxrlanaman! -> proud
> We practise at home every day. = Biz har kuni uyda mashq qilamiz. -> proud
@doc
- Good idea. I hope he feels better soon. = Yaxshi fikr. Tezroq tuzalib ketsin.
! Shifokor: oddiy shamollash, dedi. Ikki kun uyda dam oladi.
@early
- Good. A tired child can't learn. = To'g'ri. Charchagan bola o'rgana olmaydi.
! O'g'lingiz erta uxladi va ertalab quvnoq uyg'ondi.
@tom
- I'll tell his mother. She'll be happy! = Onasiga aytaman. U xursand bo'ladi!
! Yakshanba kuni uyingizga kichkina mehmon keladi.
@proud
- You are a great family! = Sizlar ajoyib oilasiz!
! O'g'lingiz inglizcha gapira boshladi. Uydagi mashq ish berdi.

# A1|Bozorda|🧣|nora|Sotuvchi|Bozorda chiroyli ro'mol ko'rdingiz.
@a
- This scarf is very beautiful. Try it! = Bu ro'mol juda chiroyli. O'rab ko'ring!
> How much is it? = Bu qancha turadi? -> price
> Do you have it in blue? = Ko'k rangi bormi? -> blue
@blue
- Yes, but blue is more expensive. = Ha, lekin ko'ki qimmatroq.
> How much is the blue one? = Ko'ki qancha turadi? -> price
> Then I'll look in another shop. = Unda boshqa do'konni ko'raman. -> wait
@price
- It's thirty dollars. It's real silk. = O'ttiz dollar. Bu haqiqiy ipak.
> It's too expensive. Is twenty OK? = Juda qimmat. Yigirmaga bo'ladimi? -> twenty
> OK, I'll take it. = Mayli, olaman. -> full
@twenty
- Twenty? No! Twenty-five, for you. = Yigirma? Yo'q! Sizga yigirma beshga.
> Two scarves for forty? = Ikkita ro'mol qirqqa-chi? -> two
> Fine. Twenty-five is good. = Yaxshi. Yigirma besh, bo'ladi. -> deal
> No, thank you. Goodbye. = Yo'q, rahmat. Xayr. -> wait
@wait
- Wait, wait! Twenty-two. My last price! = To'xtang, to'xtang! Yigirma ikki. Oxirgi narxim!
> OK! I'll take it. = Xo'p! Olaman. -> best
> No, I don't need a scarf today. = Yo'q, bugun menga ro'mol kerak emas. -> no
@two
- You are good at this! OK, two for forty. = Siz savdoga ustasiz! Mayli, ikkitasi qirqqa.
! Ikkita ro'mol oldingiz: biri o'zingizga, biri onangizga.
@full
- Thank you! It looks great on you. = Rahmat! Sizga juda yarashdi.
! Ro'molni to'liq narxda oldingiz. Keyingi safar savdolashib ko'ring!
@deal
- It's a deal! = Kelishdik!
! Savdolashib, besh dollar tejadingiz.
@best
- You are a smart lady! = Siz aqlli ayolsiz!
! Ketmoqchi bo'lganingiz ish berdi: sakkiz dollar tejadingiz.
@no
- Maybe next time. Have a nice day! = Balki keyingi safar. Kuningiz yaxshi o'tsin!
! Ro'molsiz ketdingiz, pulingiz esa cho'ntagingizda qoldi.

# A2|Bolalar shifokori|🩺|dmitriy|Shifokor|O'g'lingiz ikki kundan beri yo'talyapti.
@a
- Come in, please. What's the matter with your son? = Kiring, marhamat. O'g'lingizga nima bo'ldi?
> He has had a cough for two days. = U ikki kundan beri yo'talyapti. -> cough
> He has a fever and doesn't want to eat. = Isitmasi bor va ovqat yegisi kelmayapti. -> fever
@cough
- Is it worse at night or in the morning? = Kechasi kuchliroqmi yoki ertalab?
> It's worse at night. He can't sleep. = Kechasi kuchliroq. Uxlay olmayapti. -> listen
> It's the same all day. = Kun bo'yi bir xil. -> listen
@fever
- How high is his temperature? = Harorati qancha?
> Thirty-eight and a half this morning. = Ertalab o'ttiz sakkiz yarim edi. -> listen
> I'm not sure. We don't have a thermometer. = Aniq bilmayman. Bizda termometr yo'q. -> measure
@measure
- Don't worry, I'll check it now. It's thirty-eight. = Xavotir olmang, hozir o'lchayman. O'ttiz sakkiz.
> Is that dangerous? = Bu xavflimi? -> calm
> Does he need any medicine? = Unga dori kerakmi? -> listen
@calm
- Not very, but watch him carefully tonight. = Unchalik emas, lekin bugun kechasi yaxshi kuzating.
> What should I do if it goes up? = Ko'tarilsa, nima qilishim kerak? -> up
> OK. Does he need any medicine? = Xo'p. Unga dori kerakmi? -> listen
@listen
- His chest is clear. Is he allergic to anything? = O'pkasi toza. Biror narsaga allergiyasi bormi?
> Yes, he's allergic to honey. = Ha, asalga allergiyasi bor. -> honey
> No, he isn't allergic to anything. = Yo'q, hech narsaga allergiyasi yo'q. -> syrup
@honey
- Good that you told me! This syrup has honey in it. = Aytganingiz yaxshi bo'ldi! Bu siropda asal bor ekan.
! Shifokor boshqa dori yozdi. Allergiyani aytish juda muhim.
@syrup
- Give him this syrup and lots of warm drinks. = Unga shu siropni va ko'p iliq ichimlik bering.
! Retsept oldingiz. Uch kundan keyin yana ko'rsatasiz.
@up
- If it goes over thirty-nine, call me at once. = O'ttiz to'qqizdan oshsa, darhol menga qo'ng'iroq qiling.
! Kechasi harorat tushdi. Siz nima qilishni aniq bilardingiz.

# A2|Dorixonada|💊|helen|Dorixonachi|Boshingiz og'riyapti. Dorixonaga kirdingiz.
@a
- Hello. How can I help you? = Salom. Qanday yordam beray?
> I have a terrible headache. = Boshim qattiq og'riyapti. -> how
> I need something for a headache, without a prescription. = Bosh og'rig'iga retseptsiz biror narsa kerak. -> how
@how
- How long have you had it? = Qachondan beri og'riyapti?
> Since this morning. = Bugun ertalabdan beri. -> today
> For about a week. = Bir haftacha bo'ldi. -> week
@week
- A week is a long time. You should see a doctor. = Bir hafta uzoq muddat. Shifokorga ko'rinishingiz kerak.
> You're right. Is there a clinic near here? = To'g'ri aytasiz. Yaqin atrofda klinika bormi? -> clinic
> I will, but I need something for today. = Boraman, lekin bugunga biror narsa kerak. -> today
@today
- Are you taking any other medicine? = Boshqa dori ichyapsizmi?
> Yes, I am. Here is the name. = Ha, ichyapman. Mana nomi. -> other
> No, I'm not. = Yo'q, ichmayapman. -> pills
> I'm not, but I'm breastfeeding. = Yo'q, lekin bola emizyapman. -> baby
@other
- Oh, you can't take these two together. = Voy, bu ikkisini birga ichib bo'lmaydi.
> Is there anything else I can take? = Boshqa ichsa bo'ladigan narsa bormi? -> baby
> Then I'd better ask my doctor. = Unda shifokorimdan so'raganim ma'qul. -> clinic
@pills
- Take one after a meal, and drink plenty of water. = Ovqatdan keyin bittadan iching va ko'p suv iching.
! Yo'riqnomani tushundingiz: ovqatdan keyin, bittadan, ko'p suv bilan.
@baby
- Then this one is safer. Read the leaflet, please. = Unda manavinisi xavfsizroq. Varaqasini o'qing, iltimos.
! Muhim ma'lumotni aytdingiz va sizga mos dori berildi.
@clinic
- There's a clinic across the road. It's open until six. = Yo'lning narigi tomonida klinika bor. Oltigacha ochiq.
! Siz shifokorga bordingiz. Uzoq og'riqda eng to'g'ri qaror shu.

# A2|Ko'ylakni qaytarish|👗|nora|Sotuvchi|Kecha olgan ko'ylagingiz kichik kelibdi.
@a
- Hi there! Do you need any help? = Salom! Yordam kerakmi?
> I bought this dress yesterday, but it's too small. = Bu ko'ylakni kecha olgandim, lekin kichik ekan. -> small
> I'd like to return this dress. = Bu ko'ylakni qaytarmoqchi edim. -> why
@why
- I see. What's wrong with it? = Tushunarli. Unga nima bo'lgan?
> It's too small for me. = U menga kichik. -> small
> There is a hole in the sleeve. = Yengida teshik bor. -> hole
@small
- Do you have the receipt? = Chekingiz bormi?
> Yes, here it is. = Ha, mana. -> yes
> I'm afraid I've lost it. = Afsuski, yo'qotib qo'ydim. -> lost
@hole
- Oh no, I'm so sorry! We can give you a new one. = Voy, uzr so'rayman! Sizga yangisini bera olamiz.
> A new one would be great, thank you. = Yangisi bo'lsa ajoyib, rahmat. -> new
> I'd rather have my money back. = Pulimni qaytarib olganim ma'qul. -> money
@yes
- Would you like a bigger size or your money back? = Kattaroq o'lcham kerakmi yoki pulingizni qaytaraymi?
> A bigger size, please. = Kattaroq o'lcham, iltimos. -> new
> My money back, please. = Pulimni qaytaring, iltimos. -> money
@lost
- Without a receipt I can only change it. = Cheksiz faqat almashtirib bera olaman.
> OK, can I try a bigger one? = Xo'p, kattarog'ini kiyib ko'rsam bo'ladimi? -> new
> I paid by card. Can you check? = Karta bilan to'laganman. Tekshira olasizmi? -> card
@card
- Good idea! Yes, I can see your payment here. = Yaxshi fikr! Ha, to'lovingizni ko'ryapman.
> Great! My money back, please. = Ajoyib! Pulimni qaytaring, iltimos. -> money
> Great! A bigger size, please. = Ajoyib! Kattaroq o'lcham bering, iltimos. -> new
@new
- Here you are. It fits you perfectly! = Marhamat. Sizga quyib qo'ygandek!
! Ko'ylak endi loyiq. Muammoni xotirjam hal qildingiz.
@money
- The money will be on your card in three days. = Pul uch kunda kartangizga tushadi.
! Pulingizni qaytarib oldingiz.

# A2|Mehmonxonada|🏨|james|Administrator|Uzoq yo'ldan keyin mehmonxonaga keldingiz.
@a
- Welcome! Do you have a reservation? = Xush kelibsiz! Joy band qilganmisiz?
> Yes, I booked a room for two nights. = Ha, ikki kechaga xona band qilganman. -> book
> No, I don't. Are there any free rooms? = Yo'q. Bo'sh xona bormi? -> free
@book
- I'm sorry, I can't find your booking. = Kechirasiz, buyurtmangizni topa olmayapman.
> Here is the confirmation on my phone. = Mana, telefonimda tasdig'i bor. -> found
> Could you look again, please? = Yana bir qarab bera olasizmi, iltimos? -> again
@again
- Oh, here it is! There was a mistake in your name. = Ha, mana! Ismingizda xato bor ekan.
> No problem. Is breakfast included? = Hechqisi yo'q. Nonushta narxga kiradimi? -> food
> I'm tired. Can I have the key, please? = Charchadim. Kalitni bera olasizmi, iltimos? -> key
@found
- I'm so sorry! We'll give you a better room. = Uzr so'rayman! Sizga yaxshiroq xona beramiz.
> Thank you! Does it have a view? = Rahmat! Derazasidan manzara ko'rinadimi? -> view
> That's very kind. The key, please. = Katta rahmat. Kalitni bering, iltimos. -> key
@free
- There's one, but it's next to the lift. = Bittasi bor, lekin lift yonida.
> Is it noisy at night? = Kechasi shovqin bo'ladimi? -> noisy
> That's fine. I'll take it. = Mayli. Olaman. -> food
@noisy
- To be honest, it is a little. I can make it cheaper. = Rostini aytsam, biroz. Arzonroq qilib bera olaman.
> Cheaper is good. I'll take it. = Arzoni yaxshi. Olaman. -> cheap
> No, thanks. I need a quiet place. = Yo'q, rahmat. Menga tinch joy kerak. -> leave
@food
- Breakfast is from seven to ten on the first floor. = Nonushta yettidan o'ngacha, birinchi qavatda.
! Xona ham, nonushta ham bor. Yaxshi dam oling!
@key
- Here you are. Room twelve. Sleep well! = Marhamat. O'n ikkinchi xona. Yaxshi uxlang!
! Kalitni oldingiz va darhol dam olishga ketdingiz.
@view
- Yes, you can see the sea from the balcony! = Ha, balkondan dengiz ko'rinadi!
! Administratorning xatosi sizga dengiz manzarasini sovg'a qildi.
@cheap
- Great. Here are some earplugs, just in case! = Ajoyib. Har ehtimolga, mana quloq tiqini!
! Arzon xona va quloq tiqini. Yaxshi savdo!
@leave
- I understand. Try the small hotel by the park. = Tushunaman. Park yonidagi kichik mehmonxonaga qarang.
! Park yonida tinch mehmonxona topdingiz.

# A2|Tug'ilgan kun rejasi|🎂|sara|Singil|Singlingiz bilan onangizning tug'ilgan kunini rejalashtiryapsiz.
@a
- Mum's birthday is on Saturday. What shall we do? = Shanba kuni oyimning tug'ilgan kuni. Nima qilamiz?
> Let's have a surprise party at home. = Uyda kutilmagan bayram qilaylik. -> party
> Let's take her somewhere special. = Uni biror alohida joyga olib boraylik. -> trip
@party
- She'll love it! Who's going to cook? = Unga juda yoqadi! Kim ovqat pishiradi?
> I'll cook if you clean the house. = Uyni sen yig'ishtirsang, men pishiraman. -> cook
> Let's order food. It's easier. = Ovqatni buyurtma qilaylik. Osonroq. -> order
@trip
- The mountains or a nice restaurant? = Tog'gami yoki yaxshi restoranga?
> The mountains! She hasn't been there for years. = Tog'ga! U yerga ko'p yildan beri bormagan. -> weather
> A restaurant. She gets tired quickly. = Restoranga. U tez charchaydi. -> rest
@cook
- Deal! But how do we keep it a secret? = Kelishdik! Lekin buni qanday sir saqlaymiz?
> Dad can take her shopping. = Dadam uni bozorga olib chiqadi. -> dad
> Let's just tell her. I can't lie. = Shunchaki aytaylik. Yolg'on gapira olmayman. -> tell
@order
- OK, but she likes homemade cake. = Xo'p, lekin u uyda pishgan tortni yaxshi ko'radi.
> Then I'll bake the cake myself. = Unda tortni o'zim pishiraman. -> dad
> You bake better than me! = Sen mendan yaxshiroq pishirasan! -> sis
@weather
- They say it will rain on Saturday. = Shanba kuni yomg'ir yog'adi deyishyapti.
> Then let's go on Sunday. = Unda yakshanba kuni boraylik. -> sunday
> Then a restaurant is safer. = Unda restoran ishonchliroq. -> rest
@dad
- Perfect! I can already see her face! = Zo'r! Uning yuzi ko'z oldimda!
! Onangiz eshikni ochdi, hamma baravar tabrikladi. U quvonchdan yig'lab yubordi.
@tell
- You're right. She can help choose the music! = To'g'ri. Qo'shiqlarni o'zi tanlaydi!
! Kutilmagan bayram bo'lmadi, lekin onangiz tayyorgarlikdan ham zavq oldi.
@sis
- All right, all right. I'll do it! = Bo'pti, bo'pti. Men qilaman!
! Tortni singlingiz pishiradi. Maqtov ish berdi!
@sunday
- Sunday, then. I'll pack some hot tea. = Unda yakshanba. Issiq choy olaman.
! Yakshanba kuni quyosh chiqdi. Onangiz tog'da qo'shiq aytdi.
@rest
- I'll book a table for eight people. = Sakkiz kishilik stol band qilaman.
! Butun oila restoranda yig'ildi.

# B1|Shovqinli qo'shni|🔊|james|Qo'shni|Tepadagi qo'shni kechasi musiqani baland qo'yadi.
@a
- Oh, hi. Is something wrong? = E, salom. Biror narsa bo'ldimi?
> I'm sorry to bother you, but the music is quite loud. = Bezovta qilganim uchun uzr, lekin musiqa ancha baland. -> polite
> Turn it down right now! = Hoziroq pasaytiring! -> rude
@rude
- Hey, there's no need to shout at me. = Hey, menga baqirishning hojati yo'q.
> You're right, I'm sorry. My baby can't sleep. = To'g'ri, uzr. Chaqalog'im uxlay olmayapti. -> baby
> If you don't stop, I'll call the landlord. = To'xtatmasangiz, uy egasiga qo'ng'iroq qilaman. -> war
@polite
- Really? I had no idea you could hear it. = Rostdanmi? Sizga eshitilishini bilmasdim.
> I hear every word, and my baby can't sleep. = Har bir so'zi eshitiladi, chaqalog'im uxlay olmayapti. -> baby
> The walls are very thin in this building. = Bu binoda devorlar juda yupqa. -> thin
@baby
- Oh no, I feel terrible. I'll use headphones from now on. = Voy, juda xijolatman. Endi quloqchin taqaman.
> Thank you. I really appreciate it. = Rahmat. Buni juda qadrlayman. -> friend
> You can still play it in the daytime. = Kunduzi bemalol qo'yavering. -> rule
@thin
- That's true. What time do you usually go to bed? = Rost. Odatda soat nechada yotasiz?
> Around ten. Could it be quiet after that? = O'nlarda. Shundan keyin tinch bo'lsa bo'ladimi? -> rule
> Very early, so any noise is a problem. = Juda erta, shuning uchun har qanday shovqin muammo. -> hard
@hard
- Any noise? But I have to live here too! = Har qandaymi? Lekin men ham shu yerda yashashim kerak-ku!
> Of course. Shall we agree on ten o'clock? = Albatta. Soat o'nga kelishsak-chi? -> rule
> Then I'll have to talk to the landlord. = Unda uy egasi bilan gaplashishga majburman. -> war
@friend
- And if you ever need any help, just knock. = Yordam kerak bo'lsa, bemalol taqillating.
! Musiqa tindi, siz esa yaxshi qo'shni orttirdingiz.
@rule
- Quiet after ten. That's fair. = O'ndan keyin tinchlik. Adolatli.
! Ikkovingizga ham qulay qoida topildi.
@war
- Fine, call him! Good night. = Mayli, qo'ng'iroq qiling! Xayrli tun.
! Musiqa to'xtadi, lekin qo'shni siz bilan salomlashmay qo'ydi. Boshqa yo'lni sinab ko'ring.

# B1|Ish suhbati|💼|helen|Menejer|Yarim kunlik ishga suhbatga keldingiz.
@a
- Thanks for coming. Could you tell me about yourself? = Kelganingiz uchun rahmat. O'zingiz haqingizda gapirib bera olasizmi?
> I've worked with children for three years. = Uch yil bolalar bilan ishlaganman. -> exp
> I haven't had a job before, but I learn quickly. = Ilgari ishlamaganman, lekin tez o'rganaman. -> new
@exp
- What was the most difficult part of that job? = O'sha ishning eng qiyin tomoni nima edi?
> Staying calm when everyone was crying at once! = Hamma baravar yig'laganda xotirjam turish! -> laugh
> Nothing was difficult for me. = Men uchun hech narsa qiyin bo'lmagan. -> nothing
@nothing
- Nothing at all? Every job has its problems. = Hech narsami? Har bir ishning muammosi bo'ladi.
> You're right. Talking to angry parents was hard. = To'g'ri. Jahldor ota-onalar bilan gaplashish qiyin edi. -> laugh
> Well, I'm just very good at it. = Shunchaki men bu ishga juda ustaman. -> proud
@new
- That's honest. Why did you choose us? = Rostgo'ylik. Nega aynan bizni tanladingiz?
> My son loved your centre, and I saw how kind the staff were. = O'g'limga markazingiz yoqqan, xodimlar qanchalik mehribonligini ko'rganman. -> laugh
> Because it's close to my house. = Chunki uyimga yaqin. -> close
@close
- I see. Is there any other reason? = Tushunarli. Boshqa sabab ham bormi?
> Yes, I'd like to become a teacher one day. = Ha, bir kun o'qituvchi bo'lmoqchiman. -> laugh
> Not really. = Unchalik emas. -> proud
@laugh
- I like that answer! When could you start? = Bu javob menga yoqdi! Qachon boshlay olasiz?
> I could start next Monday. = Kelasi dushanbadan boshlay olaman. -> job
> I'd need to arrange childcare first. = Avval bolamga qarovchi topishim kerak. -> care
@care
- Bring him along! Staff children come here for free. = Uni ham olib keling! Xodimlarning bolalari bu yerga bepul keladi.
> That changes everything. I'll start on Monday! = Bu hammasini o'zgartiradi. Dushanbadan boshlayman! -> son
> That's kind. May I think about it until tomorrow? = Rahmat. Ertagacha o'ylab ko'rsam maylimi? -> think
@job
- Excellent. Welcome to the team! = Ajoyib. Jamoamizga xush kelibsiz!
! Ishga qabul qilindingiz!
@son
- Wonderful. We'll be waiting for both of you. = Ajoyib. Ikkovingizni ham kutamiz.
! Ishga qabul qilindingiz, o'g'lingiz ham yoningizda bo'ladi.
@think
- Of course. Give me a call when you decide. = Albatta. Qaror qilsangiz, qo'ng'iroq qiling.
! Taklif oldingiz va shoshmasdan o'ylab ko'rasiz.
@proud
- Thank you for your time. We'll be in touch. = Vaqtingiz uchun rahmat. Xabar beramiz.
! Bu odatda «yo'q» degani. Suhbatda misol va qiziqish ko'rsating, keyin yana urinib ko'ring.

# B1|Yo'qolgan chamadon|🧳|dmitriy|Aeroport xodimi|Samolyotdan tushdingiz, chamadoningiz esa yo'q.
@a
- Next, please. What seems to be the problem? = Keyingi, marhamat. Qanday muammo bor?
> My suitcase hasn't arrived. = Chamadonim kelmadi. -> flight
> You've lost my suitcase! This is terrible! = Chamadonimni yo'qotibsizlar! Bu dahshat! -> angry
@angry
- I understand you're upset. I'm here to help you. = Xafaligingizni tushunaman. Men sizga yordam berish uchun shu yerdaman.
> Sorry, it's been a long day. = Kechirasiz, og'ir kun bo'ldi. -> flight
> My son's medicine is in it! = O'g'limning dorisi uning ichida! -> med
@flight
- Which flight were you on, and what does it look like? = Qaysi reysda edingiz va chamadon qanday ko'rinadi?
> The flight from Istanbul. It's big and green. = Istanbuldan kelgan reys. U katta va yashil. -> look
> It's just a normal black suitcase. = Oddiy qora chamadon. -> black
@black
- Half of the suitcases here are black. Anything special? = Bu yerdagi chamadonlarning yarmi qora. Biror belgisi bormi?
> Yes, there's a red ribbon on the handle. = Ha, tutqichida qizil lenta bor. -> look
> No, but I still have the luggage tag. = Yo'q, lekin yuk yorlig'i menda. -> tag
@look
- Let me check. It was put on a later plane by mistake. = Tekshirib beray. Xato qilib keyingi samolyotga ortishgan ekan.
> When will it get here? = Qachon yetib keladi? -> when
> Could you send it to my address? = Manzilimga yuborib bera olasizmi? -> send
@tag
- Perfect, the number says it's still in Istanbul. = Zo'r, raqamiga ko'ra u hali Istanbulda.
> Could you send it to my address? = Manzilimga yuborib bera olasizmi? -> send
> And who will pay for the things I need today? = Bugun kerakli narsalarning pulini kim to'laydi? -> pay
@med
- That's urgent. Our doctor can give you some right away. = Bu shoshilinch. Shifokorimiz hoziroq bera oladi.
! Dorini darhol oldingiz. Eng muhimini birinchi aytganingiz to'g'ri bo'ldi.
@when
- In about two hours. You can wait in the café for free. = Ikki soatlarda. Kafeda bepul kutishingiz mumkin.
! Choy ichib kutdingiz va chamadonni o'zingiz oldingiz.
@send
- Certainly. It will be at your door tomorrow morning. = Albatta. Ertaga ertalab eshigingiz oldida bo'ladi.
! Uyga ketdingiz, chamadon esa ertalab o'zi keldi.
@pay
- We will. Keep the receipts and fill in this form. = Biz. Cheklarni saqlang va mana bu arizani to'ldiring.
! Huquqingizni bilib so'radingiz: xarajatlaringiz qoplanadi.

# B1|Maktabga bormayman!|🎒|lily|Qizaloq|Jiyaningiz ertalab maktabga borgisi kelmayapti.
@a
- I'm not going to school today. My stomach hurts. = Bugun maktabga bormayman. Qornim og'riyapti.
> Oh dear. Show me where it hurts. = Voy. Qayering og'riyapti, ko'rsat-chi. -> where
> You're not ill. Get dressed! = Sen kasal emassan. Kiyin! -> strict
@where
- Um, here. No, here. = Hmm, bu yer. Yo'q, mana bu yer.
> Is it really your stomach, or are you worried? = Rostdan qorningmi yoki xavotirdamisan? -> truth
> Then you should stay in bed, with no cartoons. = Unda yotishing kerak, multfilmsiz. -> bed
@strict
- You never listen to me! = Siz meni hech qachon eshitmaysiz!
> You're right. I'm listening now. = Haqsan. Mana, eshityapman. -> truth
> We'll talk in the evening. Let's go. = Kechqurun gaplashamiz. Ketdik. -> silent
@bed
- No cartoons? Well, it hurts a little less now. = Multfilmsizmi? Unda endi ozroq og'riyapti.
> I thought so! What's really going on? = O'zim ham shunday deb o'ylagandim! Aslida nima bo'ldi? -> truth
> Wonderful! Then let's get dressed. = Ajoyib! Unda kiyinamiz. -> silent
@truth
- I have to speak in front of the class, and I'm scared. = Butun sinf oldida gapirishim kerak, qo'rqyapman.
> Let's practise together. Tell it to me first. = Birga mashq qilaylik. Avval menga gapirib ber. -> practise
> Everyone gets scared. Even I do. = Hamma qo'rqadi. Hatto men ham. -> even
@even
- Really? What do you do when you're scared? = Rostdanmi? Qo'rqsangiz nima qilasiz?
> I breathe slowly and look at a friendly face. = Sekin nafas olaman va mehribon yuzga qarayman. -> brave
> I practise until it becomes easy. = Oson bo'lguncha mashq qilaman. -> practise
@practise
- OK. "My favourite animal is the elephant." Was that good? = Xo'p. «Mening sevimli hayvonim fil». Yaxshi chiqdimi?
! U sizga uch marta gapirib berdi va maktabga kulib ketdi.
@brave
- Then I'll look at my best friend. Let's go! = Unda eng yaqin dugonamga qarayman. Ketdik!
! U qo'rquvni yengish yo'lini bilib oldi.
@silent
- Fine. = Mayli.
! U maktabga bordi, lekin nima bezovta qilayotganini aytmadi. Boshqacha gaplashib ko'ring.

# B2|Bolaga telefon kerakmi?|📵|sara|Dugona|Dugonangiz olti yoshli o'g'liga telefon olib bermoqchi.
@a
- I'm thinking of buying my six-year-old a phone. What do you reckon? = Olti yoshli o'g'limga telefon olib bermoqchiman. Nima deysan?
> What made you think about it now? = Nega aynan hozir o'ylab qolding? -> why
> Honestly, I think six is far too young. = Rostini aytsam, olti yosh juda erta. -> young
@why
- Everyone in his class has one, and he feels left out. = Sinfida hammada bor, u o'zini chetda qolgandek his qilyapti.
> That must be hard for him. But is it really everyone? = Unga qiyin bo'lsa kerak. Lekin rostdan hammasidami? -> all
> If I were you, I'd worry about what he'd watch. = O'rningda bo'lsam, nima ko'rishidan xavotir olardim. -> watch
@young
- That's easy to say. You're not the one he cries to every evening. = Aytish oson. Har oqshom senga yig'lab kelmaydi-da.
> Fair enough. I didn't mean to judge you. = Haqsan. Seni ayblamoqchi emas edim. -> why
> But giving in now will only make it harder later. = Lekin hozir yon bossang, keyin yanada qiyinlashadi. -> cold
@cold
- I came for support, not for a lecture. = Men ma'ruzaga emas, dalda uchun kelgandim.
> You're right, I'm sorry. Tell me what happened. = Haqsan, uzr. Nima bo'lganini aytib ber. -> why
> I only say it because I care about you both. = Ikkovingni o'ylaganim uchun aytyapman-da. -> agree
@all
- Now that you mention it, I've only seen two or three. = O'zing aytganday, faqat ikki-uchtasida ko'rganman.
> Why not talk to those parents and agree on a rule? = Nega o'sha ota-onalar bilan gaplashib, qoida kelishib olmaysan? -> parents
> Perhaps he needs friends rather than a phone. = Balki unga telefon emas, do'stlar kerakdir. -> friends
@watch
- I could lock the internet, couldn't I? = Internetni bloklab qo'ysam bo'ladi-ku, to'g'rimi?
> You could, or get a simple phone that only makes calls. = Bo'ladi, yoki faqat qo'ng'iroq qiladigan oddiy telefon ol. -> simple
> Children find a way round it sooner than you'd expect. = Bolalar buni aylanib o'tish yo'lini kutganingdan tez topadi. -> agree
@parents
- That's actually brilliant. I'd never have thought of it. = Bu haqiqatan ham zo'r fikr. O'zim hech o'ylab topmasdim.
! Beshta oila kelishdi: o'n yoshgacha telefon yo'q. Endi hech kim o'zini chetda his qilmaydi.
@friends
- You may have a point. Shall we take the boys to football? = Gaping to'g'ri bo'lishi mumkin. Bolalarni futbolga olib boramizmi?
! O'g'illaringiz futbolga qatnay boshladi. Telefon haqidagi gap unutildi.
@simple
- So he could call me, but not disappear into videos. I like it. = Demak, menga qo'ng'iroq qiladi, lekin videolarga sho'ng'ib ketmaydi. Yoqdi.
! Oddiy tugmali telefon ikki tomonga ham ma'qul bo'ldi.
@agree
- I know you do. Let me sleep on it. = Bilaman. Yaxshilab o'ylab ko'ray.
! Dugonangiz qarorni keyinga qoldirdi. So'zingiz uni o'ylantirdi.

# B2|Ota-onalar majlisi|🏫|james|Direktor|Maktab rasm darslarini olib tashlamoqchi. So'z sizga berildi.
@a
- We're planning to replace art lessons with extra maths. Any objections? = Rasm darslari o'rniga qo'shimcha matematika qo'ymoqchimiz. E'tirozlar bormi?
> I see the reasoning, but I have some concerns. = Mantiqini tushunaman, lekin ba'zi xavotirlarim bor. -> concern
> With respect, I believe that would be a mistake. = Hurmat bilan aytaman, bu xato bo'ladi deb o'ylayman. -> mistake
@concern
- Go ahead. What worries you most? = Marhamat. Sizni eng ko'p nima xavotirga soladi?
> Some children only feel successful in art. = Ba'zi bolalar faqat rasmda o'zini uddaburon his qiladi. -> children
> Has anyone looked at the evidence for this? = Buning dalillarini kimdir o'rganib chiqdimi? -> proof
@mistake
- Those are strong words. Our maths results are falling, you know. = Bu qattiq gap. Matematika natijalarimiz tushyapti, bilasiz.
> I don't doubt it. But is art really the cause? = Bunga shubham yo'q. Lekin sababi rostdan rasmmi? -> proof
> Then perhaps the teaching needs to change, not the timetable. = Unda jadval emas, o'qitish usuli o'zgarishi kerakdir. -> teach
@children
- That's a fair point, though we can't add hours to the day. = To'g'ri fikr, lekin kunga soat qo'sha olmaymiz.
> What if we taught maths through art once a week? = Haftada bir marta matematikani rasm orqali o'qitsak-chi? -> both
> Couldn't it become a free club after school? = Uni darsdan keyingi bepul to'garak qilib bo'lmaydimi? -> club
@proof
- To be frank, we haven't studied it in detail. = Ochig'ini aytsam, buni batafsil o'rganmaganmiz.
> Then may I suggest a trial for one term? = Unda bir chorakka sinov taklif qilsam maylimi? -> trial
> In that case, I'd urge you to wait. = Unday bo'lsa, shoshilmaslikka chaqiraman. -> wait
@teach
- Are you saying our teachers aren't good enough? = O'qituvchilarimiz yaxshi emas demoqchimisiz?
> Not at all. I'm saying they need more support. = Aslo. Ularga ko'proq yordam kerak demoqchiman. -> both
> Well, the results speak for themselves. = Xo'sh, natijalar o'zi gapirib turibdi. -> cold
@both
- Maths and art together? I'd like to see that lesson myself! = Matematika va rasm birgami? Bunday darsni o'zim ham ko'rmoqchiman!
! Rasm darslari qoldi. Bolalar endi naqsh chizib, geometriya o'rganadi.
@club
- If the parents help to run it, why not? = Ota-onalar yordam bersa, nega yo'q?
! To'garak ochildi. Siz birinchi darsga yordamga borasiz.
@trial
- A trial sounds sensible. We'll compare the results in spring. = Sinov oqilona ko'rinadi. Bahorda natijalarni solishtiramiz.
! Taklifingiz qabul qilindi: qaror dalilga qarab chiqariladi.
@wait
- Very well. We'll come back to this next month. = Yaxshi. Bunga kelasi oy qaytamiz.
! Vaqt yutdingiz. Endi dalil to'plang.
@cold
- I think we should move on to the next question. = Menimcha, keyingi masalaga o'tishimiz kerak.
! O'qituvchilar xafa bo'ldi va taklifingiz eshitilmadi. Yumshoqroq ibora bilan qayta urinib ko'ring.
`;
