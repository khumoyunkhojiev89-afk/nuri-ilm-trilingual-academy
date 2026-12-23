import type { Lang } from './kids';
/** Graded texts used by both Listening and Reading. One recording per sentence. */
export interface Text { id: string; lang: Lang; level: 'A0' | 'A1' | 'A2' | 'B1'; title: string; lines: [string, string][]; qs: { q: string; options: string[]; answer: number }[] }
export const texts: Text[] = [
  { id: 'en-t1', lang: 'en', level: 'A0', title: 'Mening oilam', lines: [
    ['My name is Madina.', 'Mening ismim Madina.'], ['I am from Tashkent.', 'Men Toshkentdanman.'], ['I have one son.', "Mening bitta o'g'lim bor."], ['He is five years old.', 'U besh yoshda.'], ['We love books.', 'Biz kitoblarni yaxshi ko\'ramiz.']],
    qs: [{ q: 'How old is her son?', options: ['Four', 'Five', 'Six'], answer: 1 }, { q: 'What do they love?', options: ['Books', 'Cars', 'Cats'], answer: 0 }] },
  { id: 'en-t2', lang: 'en', level: 'A1', title: 'Bizning ertalab', lines: [
    ['I wake up at six every morning.', "Men har kuni ertalab soat oltida uyg'onaman."], ['First, I pray and drink a cup of tea.', 'Avval namoz o\'qiyman va bir piyola choy ichaman.'], ['Then I cook breakfast for my family.', 'Keyin oilamga nonushta tayyorlayman.'], ['My daughter likes eggs, but my son likes porridge.', "Qizim tuxumni, o'g'lim esa bo'tqani yoqtiradi."], ['At eight o\'clock we walk to the kindergarten.', "Soat sakkizda bog'chaga piyoda boramiz."]],
    qs: [{ q: 'What does she do first?', options: ['She cooks breakfast', 'She prays and drinks tea', 'She goes to work'], answer: 1 }, { q: 'Who likes porridge?', options: ['The son', 'The daughter', 'The mother'], answer: 0 }, { q: 'How do they go to the kindergarten?', options: ['By bus', 'By car', 'On foot'], answer: 2 }] },
  { id: 'en-t3', lang: 'en', level: 'A2', title: "Bozordagi kun", lines: [
    ['Last Saturday we went to Chorsu market.', "O'tgan shanba Chorsu bozoriga bordik."], ['It was hot, and there were many people.', "Havo issiq edi va odam ko'p edi."], ['I wanted to buy melons, but they were too expensive.', 'Qovun olmoqchi edim, lekin juda qimmat ekan.'], ['An old man saw my little boy and gave him a peach.', "Bir keksa odam o'g'ilchamni ko'rib, unga shaftoli berdi."], ['My son said thank you and smiled all the way home.', "O'g'lim rahmat dedi va uygacha jilmayib bordi."]],
    qs: [{ q: 'Why didn\'t she buy melons?', options: ['They were bad', 'They were too expensive', 'There were none'], answer: 1 }, { q: 'What did the old man give the boy?', options: ['A melon', 'Money', 'A peach'], answer: 2 }] },
  { id: 'en-t4', lang: 'en', level: 'B1', title: "Nega til o'rganaman", lines: [
    ['When my child started asking questions in English, I decided to learn it myself.', "Bolam inglizcha savol bera boshlagach, o'zim ham o'rganishga qaror qildim."], ['At first I was afraid of making mistakes.', "Avvaliga xato qilishdan qo'rqardim."], ['However, I noticed that children are never ashamed of their mistakes.', 'Biroq bolalar xatolaridan hech uyalmasligini payqadim.'], ['If I had been afraid forever, I would not have learned anything.', "Agar doim qo'rqib yurganimda, hech narsa o'rganmagan bo'lardim."], ['Now we read one story together every evening, and he often corrects me.', "Endi har oqshom birga bitta ertak o'qiymiz va u meni tez-tez to'g'rilaydi."]],
    qs: [{ q: 'Why did she start learning?', options: ['For her job', 'Because of her child\'s questions', 'For an exam'], answer: 1 }, { q: 'What did she notice about children?', options: ['They learn slowly', 'They dislike stories', 'They are not ashamed of mistakes'], answer: 2 }] },
  { id: 'ru-t1', lang: 'ru', level: 'A0', title: 'Mening oilam', lines: [
    ['Меня́ зову́т Мади́на.', 'Mening ismim Madina.'], ['Я живу́ в Ташке́нте.', 'Men Toshkentda yashayman.'], ['У меня́ есть сын.', "Mening o'g'lim bor."], ['Ему́ пять лет.', 'U besh yoshda.'], ['Мы лю́бим кни́ги.', "Biz kitoblarni yaxshi ko'ramiz."]],
    qs: [{ q: 'Где живёт Мадина?', options: ['В Москве', 'В Ташкенте', 'В Бухаре'], answer: 1 }, { q: 'Сколько лет сыну?', options: ['Пять', 'Шесть', 'Семь'], answer: 0 }] },
  { id: 'ru-t2', lang: 'ru', level: 'A1', title: 'Bizning ertalab', lines: [
    ['Ка́ждое у́тро я встаю́ в шесть часо́в.', 'Har kuni ertalab soat oltida turaman.'], ['Я пью чай и гото́влю за́втрак.', 'Choy ichaman va nonushta tayyorlayman.'], ['До́чка лю́бит я́йца, а сын лю́бит ка́шу.', "Qizim tuxumni, o'g'lim esa bo'tqani yaxshi ko'radi."], ['В во́семь часо́в мы идём в де́тский сад.', "Soat sakkizda bog'chaga boramiz."], ['Пото́м я иду́ домо́й и учу́ ру́сский язы́к.', "Keyin uyga boraman va rus tilini o'rganaman."]],
    qs: [{ q: 'Кто любит кашу?', options: ['Дочка', 'Сын', 'Мама'], answer: 1 }, { q: 'Куда они идут в восемь часов?', options: ['В детский сад', 'На рынок', 'В больницу'], answer: 0 }] },
  { id: 'ru-t3', lang: 'ru', level: 'A2', title: 'Shifokorda', lines: [
    ['Вчера́ у моего́ сы́на была́ температу́ра.', "Kecha o'g'limning isitmasi chiqdi."], ['Я позвони́ла в поликли́нику и записа́лась к врачу́.', "Poliklinikaga qo'ng'iroq qilib, shifokorga yozildim."], ['Врач посмотре́л го́рло и дал нам реце́пт.', "Shifokor tomog'ini ko'rib, bizga retsept berdi."], ['Мы купи́ли лека́рство в апте́ке ря́дом с до́мом.', 'Dorini uy yonidagi dorixonadan oldik.'], ['Сего́дня сы́ну уже́ лу́чше.', "Bugun o'g'limning ahvoli ancha yaxshi."]],
    qs: [{ q: 'Что дал врач?', options: ['Лекарство', 'Рецепт', 'Чай'], answer: 1 }, { q: 'Как сын сегодня?', options: ['Ему лучше', 'Ему хуже', 'Он в больнице'], answer: 0 }] },
  { id: 'ru-t4', lang: 'ru', level: 'B1', title: "Yangi qo'shni", lines: [
    ['В на́шем до́ме появи́лась но́вая сосе́дка, кото́рая не говори́т по-узбе́кски.', "Uyimizda o'zbekcha gapirmaydigan yangi qo'shni paydo bo'ldi."], ['Снача́ла я стесня́лась говори́ть с ней по-ру́сски.', 'Avvaliga u bilan ruscha gaplashishga uyalardim.'], ['Но одна́жды она́ попроси́ла меня́ показа́ть, как гото́вят плов.', "Lekin bir kuni u palov qanday tayyorlanishini ko'rsatishimni so'radi."], ['Пока́ мы гото́вили, я забы́ла о свои́х оши́бках.', 'Pishirayotganimizda xatolarim haqida unutib ham yubordim.'], ['Тепе́рь мы встреча́емся ка́ждую неде́лю, и я говорю́ намно́го свобо́днее.', 'Endi har hafta uchrashamiz va men ancha erkin gapiraman.']],
    qs: [{ q: 'О чём попросила соседка?', options: ['Показать, как готовят плов', 'Дать денег', 'Помочь с ремонтом'], answer: 0 }, { q: 'Почему рассказчица теперь говорит свободнее?', options: ['Она уехала в Москву', 'Они встречаются каждую неделю', 'Она купила учебник'], answer: 1 }] },
];

/** Placement: easiest first; the level is where answers stop being right. */
export const placement: Record<Lang, { level: string; q: string; options: string[]; answer: number }[]> = {
  en: [
    { level: 'A0', q: 'I ___ a mother.', options: ['am', 'is', 'are'], answer: 0 }, { level: 'A0', q: '«Kitob» inglizcha:', options: ['bread', 'book', 'bed'], answer: 1 },
    { level: 'A1', q: 'She ___ tea every day.', options: ['drink', 'drinks', 'drinking'], answer: 1 }, { level: 'A1', q: '___ you like coffee?', options: ['Do', 'Does', 'Are'], answer: 0 },
    { level: 'A2', q: 'We ___ to Bukhara last year.', options: ['go', 'have gone', 'went'], answer: 2 }, { level: 'A2', q: 'This bag is ___ than that one.', options: ['cheap', 'cheaper', 'cheapest'], answer: 1 },
    { level: 'B1', q: 'I have lived here ___ 2015.', options: ['since', 'for', 'from'], answer: 0 }, { level: 'B1', q: 'If it rains, we ___ at home.', options: ['stayed', 'would stay', 'will stay'], answer: 2 },
    { level: 'B2', q: 'The letter ___ yesterday.', options: ['was sent', 'has sent', 'is sending'], answer: 0 }, { level: 'B2', q: 'He denied ___ the window.', options: ['to break', 'breaking', 'break'], answer: 1 },
    { level: 'C1', q: 'Hardly ___ home when the phone rang.', options: ['I had got', 'had I got', 'did I get'], answer: 1 }, { level: 'C1', q: 'Her argument was ___; nobody could disagree.', options: ['compelling', 'tentative', 'redundant'], answer: 0 } ],
  ru: [
    { level: 'A0', q: '«Non» ruscha:', options: ['хлеб', 'чай', 'дом'], answer: 0 }, { level: 'A0', q: 'Это ___ мама.', options: ['мой', 'моя', 'моё'], answer: 1 },
    { level: 'A1', q: 'Я ___ книгу.', options: ['читаю', 'читает', 'читать'], answer: 0 }, { level: 'A1', q: 'Мы живём ___ Ташкенте.', options: ['на', 'в', 'к'], answer: 1 },
    { level: 'A2', q: 'У меня нет ___.', options: ['время', 'времени', 'временем'], answer: 1 }, { level: 'A2', q: 'Вчера она ___ на рынке.', options: ['был', 'было', 'была'], answer: 2 },
    { level: 'B1', q: 'Я уже ___ это письмо, вот оно.', options: ['писал', 'написал', 'пишу'], answer: 1 }, { level: 'B1', q: 'Он каждый день ___ на работу на метро.', options: ['едет', 'поехал', 'ездит'], answer: 2 },
    { level: 'B2', q: 'Книга, ___ я читаю, очень интересная.', options: ['которую', 'которая', 'которой'], answer: 0 }, { level: 'B2', q: 'Если бы я знала, я бы ___.', options: ['приду', 'пришла', 'прихожу'], answer: 1 },
    { level: 'C1', q: '___ работу, он пошёл домой.', options: ['Закончив', 'Заканчивая бы', 'Законченный'], answer: 0 }, { level: 'C1', q: '«Спустя рукава» значит:', options: ['очень быстро', 'небрежно', 'бесплатно'], answer: 1 } ],
};
export const writingPrompts: Record<Lang, { level: string; uz: string; model: string }[]> = {
  en: [
    { level: 'A0', uz: "O'zingiz haqingizda 3 gap: ism, shahar, oila.", model: 'My name is Madina. I live in Tashkent. I have one child.' },
    { level: 'A1', uz: 'Ertalabingizni 4 gapda yozing.', model: 'I get up at six. I drink tea. I cook breakfast. Then we go to the kindergarten.' },
    { level: 'A2', uz: "O'tgan dam olish kunini 5 gapda yozing.", model: 'Last Sunday we visited my mother. We cooked plov. The children played outside. It was a sunny day. We came home late.' },
    { level: 'B1', uz: "Bolalarga til o'rgatish haqida fikringiz: 6-8 gap.", model: 'In my opinion, children should start early. They are not afraid of mistakes. However, lessons must be short and fun.' } ],
  ru: [
    { level: 'A0', uz: "O'zingiz haqingizda 3 gap: ism, shahar, oila.", model: 'Меня зовут Мадина. Я живу в Ташкенте. У меня один ребёнок.' },
    { level: 'A1', uz: 'Ertalabingizni 4 gapda yozing.', model: 'Я встаю в шесть часов. Я пью чай. Я готовлю завтрак. Потом мы идём в детский сад.' },
    { level: 'A2', uz: "O'tgan dam olish kunini 5 gapda yozing.", model: 'В воскресенье мы были у мамы. Мы готовили плов. Дети играли во дворе. Погода была хорошая. Мы вернулись поздно.' },
    { level: 'B1', uz: "Bolalarga til o'rgatish haqida fikringiz: 6-8 gap.", model: 'По-моему, детям лучше начинать рано. Они не боятся ошибок. Но занятия должны быть короткими и интересными.' } ],
};
