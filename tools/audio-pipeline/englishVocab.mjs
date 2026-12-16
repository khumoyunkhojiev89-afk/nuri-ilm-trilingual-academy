const enDecks = [
  { id: "en-numbers", title: "Sonlar", emoji: "\u{1F522}" },
  { id: "en-days", title: "Hafta kunlari va oylar", emoji: "\u{1F4C5}" },
  { id: "en-family", title: "Oila va yaqinlar", emoji: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}" },
  { id: "en-food", title: "Ovqat va mahsulotlar", emoji: "\u{1F34E}" },
  { id: "en-home", title: "Uy va xonalar", emoji: "\u{1F3E0}" },
  { id: "en-body", title: "Tana va salomatlik", emoji: "\u{1FA7A}" },
  { id: "en-clothes", title: "Kiyim-kechak", emoji: "\u{1F457}" },
  { id: "en-time", title: "Vaqt", emoji: "\u23F0" },
  { id: "en-places", title: "Joylar", emoji: "\u{1F4CD}" },
  { id: "en-verbs", title: "Asosiy fe'llar", emoji: "\u{1F3C3}\u200D\u2640\uFE0F" },
  { id: "en-adjectives", title: "Sifatlar", emoji: "\u{1F3A8}" },
  { id: "en-shopping", title: "Xarid va pul", emoji: "\u{1F6CD}\uFE0F" },
  { id: "en-travel", title: "Sayohat", emoji: "\u2708\uFE0F" },
  { id: "en-feelings", title: "His-tuyg'ular", emoji: "\u{1F60A}" },
  { id: "en-work", title: "Ish va ta'lim", emoji: "\u{1F4DA}" },
  { id: "en-nature", title: "Ob-havo va tabiat", emoji: "\u{1F324}\uFE0F" }
];
const RAW = {
  "en-numbers": `
zero|nol|zirou|My phone has zero battery.|Telefonimning quvvati nol.
one|bir|van|I have one son.|Mening bitta o'g'lim bor.
two|ikki|tu|Two cups of tea, please.|Iltimos, ikki piyola choy.
three|uch|sri|We have three children.|Bizning uchta farzandimiz bor.
four|to'rt|fo|The table has four chairs.|Stolda to'rtta stul bor.
five|besh|fayv|Wait five minutes, please.|Iltimos, besh daqiqa kuting.
six|olti|siks|She is six years old.|U olti yoshda.
seven|yetti|seven|There are seven days in a week.|Haftada yetti kun bor.
eight|sakkiz|eyt|I wake up at eight.|Men soat sakkizda uyg'onaman.
nine|to'qqiz|nayn|Nine students are here.|To'qqiz talaba shu yerda.
ten|o'n|ten|I need ten eggs.|Menga o'nta tuxum kerak.
twelve|o'n ikki|tuelv|There are twelve months in a year.|Yilda o'n ikki oy bor.
twenty|yigirma|tventi|My sister is twenty years old.|Singlim yigirma yoshda.
thirty|o'ttiz|serti|The class has thirty students.|Sinfda o'ttiz o'quvchi bor.
fifty|ellik|fifti|The bag costs fifty dollars.|Sumka ellik dollar turadi.
hundred|yuz|handred|One hundred people came.|Yuz kishi keldi.
thousand|ming|sauzend|The bread costs one thousand sums.|Non ming so'm turadi.
half|yarim|haf|Half a kilo of rice, please.|Iltimos, yarim kilo guruch.
first|birinchi|ferst|This is my first lesson.|Bu mening birinchi darsim.
twice|ikki marta|tuays|I call my mother twice a week.|Men onamga haftada ikki marta qo'ng'iroq qilaman.`,
  "en-days": `
Monday|dushanba|mandey|On Monday I go to class.|Dushanba kuni men darsga boraman.
Tuesday|seshanba|tyuzdey|Tuesday is a busy day.|Seshanba band kun.
Wednesday|chorshanba|venzdey|We visit grandma on Wednesday.|Chorshanba kuni biz buvimnikiga boramiz.
Thursday|payshanba|sorzdey|The market is open on Thursday.|Bozor payshanba kuni ochiq.
Friday|juma|fraydey|Friday is a family day.|Juma oilaviy kun.
Saturday|shanba|saterdey|I clean the house on Saturday.|Men shanba kuni uyni tozalayman.
Sunday|yakshanba|sandey|We rest on Sunday.|Yakshanba kuni biz dam olamiz.
weekend|dam olish kunlari|vikend|We cook together at the weekend.|Dam olish kunlari biz birga ovqat pishiramiz.
January|yanvar|dzhenyuari|It is cold in January.|Yanvarda sovuq bo'ladi.
February|fevral|febyuari|February is a short month.|Fevral qisqa oy.
March|mart|march|Spring begins in March.|Bahor martda boshlanadi.
April|aprel|eypril|It rains in April.|Aprelda yomg'ir yog'adi.
May|may|mey|Flowers bloom in May.|Mayda gullar ochiladi.
June|iyun|dzhun|School ends in June.|Maktab iyunda tugaydi.
July|iyul|dzhulay|July is very hot.|Iyul juda issiq.
August|avgust|ogest|We pick fruit in August.|Biz avgustda meva teramiz.
September|sentyabr|september|Lessons start in September.|Darslar sentyabrda boshlanadi.
October|oktyabr|oktouber|October is a golden month.|Oktyabr oltin oy.
November|noyabr|november|It is windy in November.|Noyabrda shamol bo'ladi.
December|dekabr|disember|My birthday is in December.|Mening tug'ilgan kunim dekabrda.`,
  "en-family": `
mother|ona|mazer|My mother cooks very well.|Onam juda yaxshi ovqat pishiradi.
father|ota|fazer|My father works in a bank.|Otam bankda ishlaydi.
parents|ota-ona|peyrents|My parents live in Samarkand.|Ota-onam Samarqandda yashaydi.
husband|er|hazbend|My husband is at work.|Erim ishda.
wife|xotin|vayf|His wife is a teacher.|Uning xotini o'qituvchi.
son|o'g'il|san|My son likes football.|O'g'lim futbolni yaxshi ko'radi.
daughter|qiz farzand|dotir|My daughter reads a book.|Qizim kitob o'qiyapti.
brother|aka yoki uka|brazer|My brother is a doctor.|Akam shifokor.
sister|opa yoki singil|sister|My sister lives near us.|Singlim bizning yaqinimizda yashaydi.
grandmother|buvi|grenmazer|My grandmother tells nice stories.|Buvim chiroyli ertaklar aytib beradi.
grandfather|bobo|grenfazer|My grandfather drinks green tea.|Bobom ko'k choy ichadi.
uncle|amaki yoki tog'a|ankl|My uncle has a big garden.|Amakimning katta bog'i bor.
aunt|xola yoki amma|ent|My aunt visits us on Friday.|Xolam juma kuni bizga keladi.
cousin|amakivachcha|kazn|My cousin is my best friend.|Amakivachcham mening eng yaqin do'stim.
child|bola|chayld|The child is sleeping.|Bola uxlayapti.
baby|chaqaloq|beybi|The baby smiles at me.|Chaqaloq menga jilmayadi.
family|oila|femili|I love my family.|Men oilamni yaxshi ko'raman.
neighbor|qo'shni|neybor|Our neighbor is very kind.|Qo'shnimiz juda mehribon.
friend|do'st|frend|She is my good friend.|U mening yaxshi do'stim.
guest|mehmon|gest|We have a guest today.|Bugun bizda mehmon bor.`,
  "en-food": `
bread|non|bred|I buy fresh bread every day.|Men har kuni yangi non olaman.
rice|guruch|rays|We eat rice with meat.|Biz guruchni go'sht bilan yeymiz.
meat|go'sht|mit|This meat is very soft.|Bu go'sht juda yumshoq.
chicken|tovuq|chikin|I cook chicken soup.|Men tovuq sho'rva pishiraman.
fish|baliq|fish|Fish is good for children.|Baliq bolalar uchun foydali.
egg|tuxum|eg|I eat an egg for breakfast.|Men nonushtada tuxum yeyman.
milk|sut|milk|The baby drinks milk.|Chaqaloq sut ichadi.
tea|choy|ti|Would you like some tea?|Choy ichasizmi?
water|suv|voter|Please give me some water.|Iltimos, menga suv bering.
apple|olma|epl|The apple is red.|Olma qizil.
banana|banan|banena|Children love bananas.|Bolalar bananni yaxshi ko'radi.
orange|apelsin|orinj|I want an orange.|Men apelsin xohlayman.
grape|uzum|greyp|These grapes are sweet.|Bu uzumlar shirin.
potato|kartoshka|poteytou|I peel the potatoes.|Men kartoshkani artaman.
tomato|pomidor|tomeytou|Add a tomato to the salad.|Salatga pomidor qo'shing.
onion|piyoz|anyen|I cut an onion.|Men piyoz to'g'rayman.
carrot|sabzi|kerat|Carrots are good for your eyes.|Sabzi ko'zlar uchun foydali.
cheese|pishloq|chiz|I put cheese on the bread.|Men nonga pishloq qo'yaman.
soup|sho'rva|sup|The soup is hot.|Sho'rva issiq.
salt|tuz|solt|Pass me the salt, please.|Iltimos, tuzni uzating.
sugar|shakar|shugar|I take tea without sugar.|Men choyni shakarsiz ichaman.
butter|saryog'|bater|Butter is on the table.|Saryog' stolda turibdi.`,
  "en-home": `
house|uy (bino)|haus|Our house is near the park.|Bizning uyimiz parkning yonida.
room|xona|rum|This room is warm.|Bu xona iliq.
kitchen|oshxona|kichin|I am in the kitchen.|Men oshxonadaman.
bathroom|hammom|batrum|The bathroom is clean.|Hammom toza.
bedroom|yotoqxona|bedrum|The bedroom is upstairs.|Yotoqxona yuqorida.
door|eshik|do'r|Please close the door.|Iltimos, eshikni yoping.
window|deraza|vindou|Open the window, please.|Iltimos, derazani oching.
table|stol|teybl|The food is on the table.|Ovqat stolda.
chair|stul|cheyr|Sit on this chair.|Mana shu stulga o'tiring.
bed|karavot|bed|The child is in bed.|Bola karavotda.
sofa|divan|soufa|We sit on the sofa.|Biz divanda o'tiramiz.
carpet|gilam|karpet|The carpet is very old.|Gilam juda eski.
lamp|chiroq|lemp|Turn on the lamp.|Chiroqni yoqing.
key|kalit|ki|Where is my key?|Kalitim qayerda?
wall|devor|vol|The wall is white.|Devor oq.
floor|pol|flo'r|The floor is wet.|Pol ho'l.
roof|tom|ruf|The roof is high.|Tom baland.
garden|bog'|gardn|We grow flowers in the garden.|Biz bog'da gul o'stiramiz.
fridge|muzlatgich|fridj|The milk is in the fridge.|Sut muzlatgichda.
stove|plita|stouv|Do not touch the stove.|Plitaga tegmang.`,
  "en-body": `
head|bosh|hed|My head hurts.|Boshim og'riyapti.
face|yuz (aft)|feys|Wash your face.|Yuzingizni yuving.
eye|ko'z|ay|She has beautiful eyes.|Uning go'zal ko'zlari bor.
ear|quloq|ier|My ear hurts.|Qulog'im og'riyapti.
nose|burun|nouz|The baby has a small nose.|Chaqaloqning kichkina burni bor.
mouth|og'iz|mauz|Open your mouth, please.|Iltimos, og'zingizni oching.
tooth|tish|tus|My tooth hurts.|Tishim og'riyapti.
hand|qo'l (kaft)|hend|Wash your hands.|Qo'llaringizni yuving.
finger|barmoq|fingger|I cut my finger.|Men barmog'imni kesib oldim.
arm|qo'l (yelka)|arm|My arm is tired.|Qo'lim charchagan.
leg|oyoq (son)|leg|My leg hurts.|Oyog'im og'riyapti.
foot|oyoq (kaft)|fut|My foot is cold.|Oyog'im sovuq.
heart|yurak|hart|Her heart is strong.|Uning yuragi baquvvat.
stomach|oshqozon, qorin|stamak|My stomach hurts.|Qornim og'riyapti.
back|orqa|bek|My back hurts.|Belim og'riyapti.
throat|tomoq|srout|I have a sore throat.|Tomog'im og'riyapti.
doctor|shifokor|doktr|The doctor is kind.|Shifokor mehribon.
medicine|dori|medsin|Take this medicine twice a day.|Bu dorini kuniga ikki marta iching.
pain|og'riq|peyn|I have a pain here.|Mening shu yerimda og'riq bor.
fever|isitma|fiver|The child has a fever.|Bolaning isitmasi bor.
cough|yo'tal|kof|I have a bad cough.|Mening qattiq yo'talim bor.
health|salomatlik|helz|Health is important.|Salomatlik muhim.`,
  "en-clothes": `
dress|ko'ylak (ayollar)|dres|She wears a long dress.|U uzun ko'ylak kiyadi.
shirt|ko'ylak (erkaklar)|shert|He wears a white shirt.|U oq ko'ylak kiyadi.
trousers|shim|trauzerz|These trousers are new.|Bu shimlar yangi.
skirt|yubka|skert|I like this skirt.|Menga bu yubka yoqadi.
coat|palto|kout|Take your coat.|Paltongizni oling.
jacket|kurtka|dzhakit|The jacket is warm.|Kurtka iliq.
shoes|poyabzal|shuz|My shoes are black.|Poyabzallarim qora.
socks|paypoq|soks|Put on your socks.|Paypoqingizni kiying.
hat|shlyapa|het|The child wears a hat.|Bola shlyapa kiyadi.
scarf|ro'mol|skarf|She has a silk scarf.|Uning ipak ro'moli bor.
gloves|qo'lqop|glavz|Wear gloves in winter.|Qishda qo'lqop kiying.
belt|kamar|belt|This belt is too long.|Bu kamar juda uzun.
bag|sumka|beg|My bag is heavy.|Sumkam og'ir.
pocket|cho'ntak|pokit|The key is in my pocket.|Kalit cho'ntagimda.
button|tugma|batn|A button is missing.|Bitta tugma yo'q.
sweater|sviter|sveter|I knit a sweater for my son.|Men o'g'lim uchun sviter to'qiyman.
pajamas|pijama|pidzhamaz|The baby is in pajamas.|Chaqaloq pijamada.
umbrella|soyabon|ambrela|Take an umbrella today.|Bugun soyabon oling.
watch|qo'l soati|voch|My watch is on the table.|Qo'l soatim stolda.
ring|uzuk|ring|She wears a gold ring.|U tilla uzuk taqadi.`,
  "en-time": `
morning|ertalab|morning|I drink tea in the morning.|Men ertalab choy ichaman.
afternoon|tushdan keyin|afternun|We rest in the afternoon.|Biz tushdan keyin dam olamiz.
evening|kechqurun|ivning|We eat dinner in the evening.|Biz kechqurun kechki ovqat yeymiz.
night|tun|nayt|The children sleep at night.|Bolalar tunda uxlaydi.
hour|soat (vaqt birligi)|auer|The lesson is one hour.|Dars bir soat.
minute|daqiqa|minit|Wait one minute.|Bir daqiqa kuting.
second|soniya|sekend|Just a second, please.|Bir soniya, iltimos.
week|hafta|vik|I study every week.|Men har hafta o'qiyman.
month|oy (davr)|mans|The course takes three months.|Kurs uch oy davom etadi.
year|yil|yier|This year I learn English.|Bu yil men ingliz tilini o'rganaman.
now|hozir|nau|I am busy now.|Men hozir bandman.
today|bugun|tudey|Today is a good day.|Bugun yaxshi kun.
tomorrow|ertaga|tumorou|Tomorrow we visit grandma.|Ertaga biz buvimnikiga boramiz.
yesterday|kecha|yesterdey|Yesterday I cooked plov.|Kecha men osh pishirdim.
early|erta|erli|I get up early.|Men erta turaman.
late|kech|leyt|Do not be late.|Kech qolmang.
always|doim|olveyz|She always smiles.|U doim jilmayadi.
never|hech qachon|never|I never drink coffee.|Men hech qachon qahva ichmayman.
sometimes|ba'zan|samtaymz|Sometimes we walk in the park.|Ba'zan biz parkda sayr qilamiz.
soon|tez orada|sun|The bus will come soon.|Avtobus tez orada keladi.`,
  "en-places": `
city|shahar|siti|Tashkent is a big city.|Toshkent katta shahar.
village|qishloq|vilidzh|My grandmother lives in a village.|Buvim qishloqda yashaydi.
street|ko'cha|strit|Our street is quiet.|Bizning ko'cha tinch.
school|maktab|skul|My son goes to school.|O'g'lim maktabga boradi.
hospital|kasalxona|hospital|The hospital is near.|Kasalxona yaqin.
market|bozor|market|I go to the market on Sunday.|Men yakshanba kuni bozorga boraman.
shop|do'kon|shop|The shop is closed.|Do'kon yopiq.
bank|bank|benk|The bank opens at nine.|Bank to'qqizda ochiladi.
pharmacy|dorixona|farmasi|Is there a pharmacy here?|Bu yerda dorixona bormi?
park|park|park|We walk in the park.|Biz parkda sayr qilamiz.
library|kutubxona|laybreri|I read in the library.|Men kutubxonada o'qiyman.
restaurant|restoran|restront|This restaurant is clean.|Bu restoran toza.
post office|pochta|poust ofis|The post office is on the left.|Pochta chap tomonda.
station|bekat, vokzal|steyshn|Where is the station?|Vokzal qayerda?
airport|aeroport|eyrport|The airport is far.|Aeroport uzoq.
office|ofis|ofis|My husband is in the office.|Erim ofisda.
kindergarten|bolalar bog'chasi|kindergartn|My daughter goes to kindergarten.|Qizim bog'chaga boradi.
bakery|novvoyxona|beykeri|The bakery smells nice.|Novvoyxonadan yoqimli hid keladi.
bridge|ko'prik|bridzh|The bridge is old.|Ko'prik eski.
country|mamlakat|kantri|Uzbekistan is a beautiful country.|O'zbekiston go'zal mamlakat.`,
  "en-verbs": `
go|bormoq|gou|I go to the market.|Men bozorga boraman.
come|kelmoq|kam|Please come in.|Iltimos, kiring.
eat|yemoq|it|We eat dinner at seven.|Biz kechki ovqatni yettida yeymiz.
drink|ichmoq|drink|I drink green tea.|Men ko'k choy ichaman.
sleep|uxlamoq|slip|The baby sleeps now.|Chaqaloq hozir uxlayapti.
read|o'qimoq|rid|I read a book every night.|Men har kecha kitob o'qiyman.
write|yozmoq|rayt|Write your name here.|Ismingizni bu yerga yozing.
speak|gapirmoq|spik|I speak a little English.|Men ozgina inglizcha gapiraman.
listen|tinglamoq|lisn|Listen to the teacher.|O'qituvchini tinglang.
see|ko'rmoq|si|I see a bird.|Men qush ko'ryapman.
know|bilmoq|nou|I know this word.|Men bu so'zni bilaman.
want|xohlamoq|vont|I want some water.|Men suv xohlayman.
like|yoqtirmoq|layk|I like this song.|Menga bu qo'shiq yoqadi.
love|yaxshi ko'rmoq|lav|I love my children.|Men bolalarimni yaxshi ko'raman.
give|bermoq|giv|Give me the book, please.|Iltimos, menga kitobni bering.
take|olmoq|teyk|Take this medicine.|Bu dorini iching.
buy|sotib olmoq|bay|I buy vegetables.|Men sabzavot sotib olaman.
cook|pishirmoq|kuk|I cook dinner for my family.|Men oilam uchun kechki ovqat pishiraman.
wash|yuvmoq|vosh|I wash the dishes.|Men idish-tovoqni yuvaman.
help|yordam bermoq|help|Can you help me?|Menga yordam bera olasizmi?
open|ochmoq|oupn|Open the door, please.|Iltimos, eshikni oching.
close|yopmoq|klouz|Close the window.|Derazani yoping.`,
  "en-adjectives": `
big|katta|big|We have a big family.|Bizning katta oilamiz bor.
small|kichik|smol|It is a small room.|Bu kichik xona.
good|yaxshi|gud|This is a good book.|Bu yaxshi kitob.
bad|yomon|bed|The weather is bad.|Ob-havo yomon.
new|yangi|nyu|I have a new phone.|Menda yangi telefon bor.
old|eski, keksa|ould|My car is old.|Mashinam eski.
hot|issiq|hot|The soup is hot.|Sho'rva issiq.
cold|sovuq|kould|The water is cold.|Suv sovuq.
fast|tez|fest|The train is fast.|Poyezd tez.
slow|sekin|slou|The bus is slow.|Avtobus sekin.
easy|oson|izi|This lesson is easy.|Bu dars oson.
difficult|qiyin|difikalt|English is difficult, but nice.|Ingliz tili qiyin, lekin yoqimli.
beautiful|go'zal|byutiful|Your garden is beautiful.|Bog'ingiz go'zal.
clean|toza|klin|The kitchen is clean.|Oshxona toza.
dirty|iflos|derti|The shoes are dirty.|Poyabzal iflos.
cheap|arzon|chip|These apples are cheap.|Bu olmalar arzon.
expensive|qimmat|ikspensiv|The coat is expensive.|Palto qimmat.
long|uzun|long|She has long hair.|Uning uzun sochlari bor.
short|qisqa|short|The lesson is short.|Dars qisqa.
heavy|og'ir|hevi|The bag is heavy.|Sumka og'ir.
light|yengil|layt|The box is light.|Quti yengil.
delicious|mazali|dilishes|The plov is delicious.|Osh juda mazali.`,
  "en-shopping": `
price|narx|prays|What is the price?|Narxi qancha?
money|pul|mani|I have no money today.|Bugun menda pul yo'q.
cash|naqd pul|kesh|I pay in cash.|Men naqd pul bilan to'layman.
card|karta|kard|Do you take cards?|Karta qabul qilasizmi?
discount|chegirma|diskaunt|Is there a discount?|Chegirma bormi?
change|qaytim|cheynj|Here is your change.|Mana qaytimingiz.
receipt|chek|risit|Please keep the receipt.|Iltimos, chekni saqlang.
kilogram|kilogramm|kilogram|One kilogram of apples, please.|Iltimos, bir kilogramm olma.
package|paket, o'ram|pekidzh|I need a package.|Menga paket kerak.
basket|savat|baskit|Put it in the basket.|Uni savatga soling.
customer|xaridor|kastemer|The customer is waiting.|Xaridor kutayapti.
seller|sotuvchi|seler|The seller is friendly.|Sotuvchi xushmuomala.
sell|sotmoq|sel|They sell fresh bread.|Ular yangi non sotadi.
pay|to'lamoq|pey|Where do I pay?|Qayerda to'layman?
cost|turmoq (narxi)|kost|How much does it cost?|U qancha turadi?
gift|sovg'a|gift|I buy a gift for my mother.|Men onam uchun sovg'a olaman.
coin|tanga|koyn|I have one coin.|Menda bitta tanga bor.
bargain|savdolashmoq|bargin|We bargain at the bazaar.|Biz bozorda savdolashamiz.
wallet|hamyon|volit|My wallet is in my bag.|Hamyonim sumkamda.
list|ro'yxat|list|I have a shopping list.|Menda xarid ro'yxati bor.`,
  "en-travel": `
trip|safar|trip|We plan a trip to Bukhara.|Biz Buxoroga safar rejalashtiryapmiz.
ticket|chipta|tikit|I need two tickets.|Menga ikkita chipta kerak.
passport|pasport|pasport|Here is my passport.|Mana pasportim.
luggage|yuk|lagidzh|My luggage is heavy.|Yukim og'ir.
suitcase|chamadon|syutkeys|The suitcase is blue.|Chamadon ko'k.
train|poyezd|treyn|The train leaves at nine.|Poyezd to'qqizda jo'naydi.
bus|avtobus|bas|The bus is full.|Avtobus to'la.
taxi|taksi|teksi|Let us take a taxi.|Keling, taksi olaylik.
car|mashina|kar|Our car is white.|Bizning mashinamiz oq.
plane|samolyot|plein|The plane is late.|Samolyot kechikdi.
hotel|mehmonxona|houtel|The hotel is very clean.|Mehmonxona juda toza.
map|xarita|mep|Show me on the map.|Menga xaritada ko'rsating.
road|yo'l|roud|The road is long.|Yo'l uzun.
driver|haydovchi|drayver|The driver is polite.|Haydovchi xushmuomala.
tourist|sayyoh|turist|Many tourists visit Samarkand.|Ko'p sayyohlar Samarqandga keladi.
arrive|yetib kelmoq|araiv|We arrive at noon.|Biz tushda yetib boramiz.
leave|jo'namoq|liv|The train leaves soon.|Poyezd tez orada jo'naydi.
visa|viza|viza|Do I need a visa?|Menga viza kerakmi?
guide|yo'lboshchi|gayd|The guide speaks English.|Yo'lboshchi inglizcha gapiradi.
address|manzil|adres|What is your address?|Manzilingiz qanday?`,
  "en-feelings": `
happy|xursand|hepi|I am happy today.|Men bugun xursandman.
sad|xafa|sed|The child is sad.|Bola xafa.
angry|jahli chiqqan|enggri|Do not be angry.|Jahlingiz chiqmasin.
afraid|qo'rqqan|afreyd|The baby is afraid.|Chaqaloq qo'rqyapti.
surprised|hayron|serpraizd|I am surprised.|Men hayronman.
proud|g'ururlangan|praud|I am proud of my son.|Men o'g'lim bilan faxrlanaman.
worried|xavotirli|varid|My mother is worried.|Onam xavotirda.
calm|xotirjam|kam|Stay calm, please.|Iltimos, xotirjam bo'ling.
tired|charchagan|tayrd|I am tired after work.|Ishdan keyin charchadim.
hungry|och|hangri|The children are hungry.|Bolalar och.
thirsty|chanqagan|serstii|I am thirsty.|Men chanqadim.
sick|kasal|sik|My husband is sick.|Erim kasal.
lonely|yolg'iz|lounli|She feels lonely.|U o'zini yolg'iz his qiladi.
excited|hayajonlangan|iksaytid|We are excited about the trip.|Biz safardan hayajondamiz.
bored|zerikkan|bord|The child is bored.|Bola zerikdi.
grateful|minnatdor|greytful|I am grateful to you.|Men sizdan minnatdorman.
shy|uyatchan|shay|My daughter is shy.|Qizim uyatchan.
patient|sabrli|peyshnt|A good mother is patient.|Yaxshi ona sabrli bo'ladi.
kind|mehribon|kaynd|Your neighbor is kind.|Qo'shningiz mehribon.
polite|xushmuomala|polayt|The boy is polite.|O'g'il bola xushmuomala.`,
  "en-work": `
work|ish, ishlamoq|verk|I work every day.|Men har kuni ishlayman.
job|kasb, ish joyi|dzhob|She has a good job.|Uning yaxshi ishi bor.
teacher|o'qituvchi|tichr|My teacher is kind.|O'qituvchim mehribon.
student|talaba, o'quvchi|styudnt|He is a good student.|U yaxshi o'quvchi.
lesson|dars|lesn|Today's lesson is easy.|Bugungi dars oson.
book|kitob|buk|I read a book.|Men kitob o'qiyman.
pen|ruchka|pen|Can I use your pen?|Ruchkangizni olsam bo'ladimi?
notebook|daftar|noutbuk|Write it in your notebook.|Buni daftaringizga yozing.
exam|imtihon|igzem|The exam is tomorrow.|Imtihon ertaga.
homework|uy vazifasi|houmverk|I do my homework at night.|Men uy vazifamni kechqurun qilaman.
question|savol|kvesn|I have a question.|Menda savol bor.
answer|javob|anser|Your answer is correct.|Javobingiz to'g'ri.
word|so'z|verd|I learn ten new words.|Men o'nta yangi so'z o'rganaman.
sentence|gap|sentns|Read this sentence.|Bu gapni o'qing.
language|til|lengvidzh|English is a world language.|Ingliz tili dunyo tilidir.
nurse|hamshira|ners|The nurse is very gentle.|Hamshira juda muloyim.
farmer|dehqon|farmer|The farmer grows cotton.|Dehqon paxta yetishtiradi.
engineer|muhandis|endjinir|My brother is an engineer.|Akam muhandis.
salary|maosh|selari|The salary is good.|Maosh yaxshi.
study|o'qimoq, o'rganmoq|stadi|I study English.|Men ingliz tilini o'rganaman.`,
  "en-nature": `
weather|ob-havo|vezr|The weather is nice.|Ob-havo yaxshi.
sun|quyosh|san|The sun is bright.|Quyosh yorqin.
rain|yomg'ir|reyn|It is a rainy day.|Yomg'irli kun.
snow|qor|snou|Children play in the snow.|Bolalar qorda o'ynaydi.
wind|shamol|vind|The wind is strong.|Shamol kuchli.
cloud|bulut|klaud|I see a big cloud.|Men katta bulutni ko'ryapman.
sky|osmon|skay|The sky is blue.|Osmon ko'k.
moon|oy (samoviy)|mun|The moon is full tonight.|Bugun kechasi oy to'lin.
star|yulduz|star|I see a star.|Men yulduzni ko'ryapman.
tree|daraxt|tri|There is a tree in our garden.|Bog'imizda daraxt bor.
flower|gul|flauer|She gives me a flower.|U menga gul beradi.
river|daryo|river|The river is wide.|Daryo keng.
mountain|tog'|mauntin|The mountain is high.|Tog' baland.
sea|dengiz|si|The sea is calm.|Dengiz sokin.
spring|bahor|spring|Spring is my favorite season.|Bahor mening sevimli faslim.
summer|yoz|samer|Summer is hot in Uzbekistan.|O'zbekistonda yoz issiq.
autumn|kuz|otm|Autumn brings fruit.|Kuz meva keltiradi.
winter|qish|vinter|Winter is cold.|Qish sovuq.
animal|hayvon|animl|The cat is a small animal.|Mushuk kichik hayvon.
bird|qush|berd|A bird sings in the tree.|Qush daraxtda sayraydi.`
};
let n = 0;
const enWords = Object.entries(RAW).flatMap(
  ([deck, block]) => block.trim().split("\n").map((line) => {
    const [term, uz, phon, example, exampleUz] = line.split("|").map((s) => s.trim());
    n += 1;
    return { id: `en-${String(n).padStart(3, "0")}`, deck, term, uz, phon, example, exampleUz };
  })
);
export {
  enDecks,
  enWords
};
