// Memorizing an ayah and reciting it later, tajweed practice, and the letters a teacher records on another phone.
const {chromium}=require('playwright');const fs=require('node:fs');const BASE=process.env.BASE||'http://localhost:4173/';
const err=[];(async()=>{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const mk=async(w=390)=>{const c=await b.newContext({viewport:{width:w,height:844},permissions:['microphone'],reducedMotion:'reduce',serviceWorkers:'block',acceptDownloads:true});const p=await c.newPage();p.on('pageerror',e=>err.push(String(e)));
await p.addInitScript(()=>{window.played=[];HTMLMediaElement.prototype.play=function(){window.played.push(this.src);setTimeout(()=>this.onended&&this.onended(),5);return Promise.resolve()}});p.setDefaultTimeout(8000);await p.goto(BASE);return p};
const T=(n,ok,x='')=>{console.log(ok?'ok':'FAIL',n,ok?'':x);if(!ok)err.push(n)};
const K='nuri-ilm-state-v1';let p=await mk();const state=()=>p.evaluate(k=>JSON.parse(localStorage[k]),K);
const start=async(o)=>{await p.evaluate(([k,o])=>{localStorage[k]=JSON.stringify({...JSON.parse(localStorage[k]??'{}'),...o})},[K,o]);await p.goto(BASE);await p.reload();await p.getByText('Ona akademiyasi').click()};
const sec=t=>p.locator('section button',{hasText:t}).first().click();const btn=n=>p.getByRole('button',{name:n});
const wide=async n=>T(`${n}: nothing sticks out at 390 px`,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
const letters=Array.from({length:14},(_,i)=>'ar0:'+(i+1));
// not in the daily plan before she begins
await start({read:letters});await sec('Bugun');T('memorizing is not pushed into the plan',!(await p.getByText('Yod olish:').count()));await p.goBack();
// a new ayah from hearing to reciting
await sec('Yod olish');await p.screenshot({path:'shots/hifz-home.png',fullPage:true});await wide('home');await btn(/Yangi oyat: Fotiha, 1-oyat/).click();
await btn(/3 marta tinglash/).click();await p.getByText('Tinglandi: 3').waitFor();T('the ayah is heard three times',(await p.evaluate(()=>played.filter(x=>/alafasy\/1\.mp3/.test(x)).length))===3);await p.screenshot({path:'shots/hifz-listen.png'});
await btn('Davom etish').click();await btn('Davom etish').click();
const hid=()=>p.getByLabel("Yashirilgan so'z").count();const n=[];
for(let k=0;k<4;k++){n.push(await hid());if(k===1){await p.getByLabel("Yashirilgan so'z").first().click();T('a tap shows the word and the round is repeated',await hid()===1&&await btn('Shu bosqichni qaytaraman').isVisible());await btn('Shu bosqichni qaytaraman').click();await p.screenshot({path:'shots/hifz-hide.png'})}await btn(/^Aytdim/).click()}
T('one more word is hidden each round',n.join()==='1,2,3,4',n.join());T('then the whole ayah is hidden',await hid()===4);
// three of four words prompted: not known, nothing saved
for(let k=0;k<3;k++)await p.getByLabel("Yashirilgan so'z").first().click();await btn("O'qidim, tekshiraman").click();await btn(/Xatolar: 3/).click();T('not known yet: back to hiding, nothing saved',await p.getByText('Oyat hali mustahkam emas').isVisible()&&!Object.keys((await state()).hifz??{}).length);
for(let k=0;k<4;k++)await btn(/^Aytdim/).click();
await btn(/O'zimni yozib olish/).click();await p.getByText('Yozilmoqda').waitFor();await p.waitForTimeout(200);await btn("O'qidim, tekshiraman").click();await btn(/O'zimni eshitish/).click();T('she hears her own recital',(await p.evaluate(()=>played.at(-1))).startsWith('blob:'));await p.screenshot({path:'shots/hifz-check.png'});await btn(/Xato yo'q/).click();
await p.getByText('1-oyat yod olindi!').waitFor();let s=await state();T('saved, due tomorrow',s.hifz['1:1'].reps===1&&s.hifz['1:1'].due>Date.now()&&s.done.ids.includes('hifz'),JSON.stringify(s.hifz));
// the second ayah is joined to the first
await btn('Keyingi oyat').click();await btn('4. Yoddan').click();T('recited together with the ayah before',await p.getByText('Fotiha, 1-2-oyat').isVisible()&&await hid()===8);await btn("O'qidim, tekshiraman").click();await btn(/Xato yo'q/).click();await btn('Bugunga yetarli').click();
s=await state();T('two ayahs, the first not moved',s.hifz['1:2'].reps===1&&s.hifz['1:1'].reps===1&&s.hifz['1:1'].interval===1);T('shown as known',await btn('2-oyat, yod olingan').isVisible());
// later: they are asked again, in the plan too
const due=Object.fromEntries(['1:1','1:2','114:1'].map(id=>[id,{id,track:'ar',ease:2.5,interval:1,reps:1,due:1}]));
await start({hifz:due});await sec('Bugun');await p.getByText('Yod olish: 3 oyatni takrorlash').click();await btn(/Avval takrorlash: 3 oyat/).click();await btn("O'qidim, tekshiraman").click();await p.locator('p.ar button').nth(0).click();await p.locator('p.ar button').nth(1).click();T('a marked word is recited',(await p.evaluate(()=>played.at(-1))).includes('001_001_002'));await btn(/Xatolar: 2/).click();
T('the next group starts hidden',await p.getByText('Nos, 1-oyat').isVisible()&&await hid()===4);await btn("O'qidim, tekshiraman").click();await btn(/Xato yo'q/).click();s=await state();
T('two known, one lost',await p.getByText('2 / 3').isVisible()&&s.hifz['1:1'].reps===0&&s.hifz['1:2'].interval===6&&s.hifz['114:1'].interval===6,JSON.stringify(s.hifz));await btn('Fotiha, 1-oyat').click();T('the lost one can be learned again',await p.getByText('1. Tinglang').isVisible());
await btn(/← Yod olish/).click();await p.locator('select').selectOption('2');await btn(/Yangi oyat: Baqara, 1-oyat/).waitFor();T('a surah that is fetched, 286 ayahs',await p.locator('[dir=rtl] button').count()===286);await btn('255-oyat').click();T('any ayah can be chosen',await p.getByText('Baqara, 255-oyat').isVisible());await wide('a long ayah');
await start({hifz:Object.fromEntries([1,2,3].map(a=>[`103:${a}`,{id:`103:${a}`,track:'ar',ease:2.5,interval:9,reps:3,due:9e12}])),step:{hifz:103}});await sec('Yod olish');T('a finished surah',await p.getByText('Asr surasi yod olingan!').isVisible()&&await btn(/Keyingi sura: Bayyina|Keyingi sura: Takosur/).isVisible());await btn("Butun surani yoddan o'qish").click();T('recited as a whole',await p.getByText('Asr, 1-3-oyat').isVisible());
await start({hifz:'broken'});T('a damaged save does not break it',await p.getByText('Bugun').first().isVisible());
// tajweed: name the rule
await sec('Tajvid');await p.getByRole('tab',{name:'Qoidani toping'}).click();await p.screenshot({path:'shots/tj-start.png'});await btn('Boshlash').click();await p.screenshot({path:'shots/tj-which.png'});await wide('rule question');
let right=0;for(let k=0;k<10;k++){const signs=await p.locator('p span.ar.text-2xl').innerText();T(`a place is marked (${signs})`,await p.locator('p.ar .bg-gold-soft').count()>0);await p.locator('.card .grid button').first().click();if(await p.getByText("To'g'ri!",{exact:false}).count())right++;await btn('Keyingi').click()}
T('score of ten',await p.getByText(`${right} / 10`).isVisible());s=await state();T('mistakes are remembered by rule',right===10||Object.keys(s.miss).some(x=>x.startsWith('tj:')));if(right<10){await p.locator('[role=status] .btn-ghost').first().click();T('a weak rule opens its lesson',await p.getByText("Qur'ondan misollar").isVisible())}
// find it by ear
await p.getByRole('tab',{name:'Joyini toping'}).click();await btn('Boshlash').click();for(let k=0;k<8;k++){await btn(/Tinglash/).click();await p.locator('p.ar button').first().click();T('the right place is shown',await p.locator('p.ar button.bg-emerald-soft').count()>0);if(!k)await p.screenshot({path:'shots/tj-find.png'});await btn('Keyingi').click()}T('done',await p.getByText(/^\d \/ 8$/).isVisible());
await p.getByRole('tab',{name:"Ovoz chiqarib o'qing"}).click();await btn('Boshlash').click();await btn(/Yozish/).click();await p.waitForTimeout(300);await btn(/To'xtatish/).click();await btn(/Solishtirish/).waitFor();await p.screenshot({path:'shots/tj-say.png'});for(let k=0;k<5;k++)await btn('Keyingi').click();await p.getByText('ovoz chiqarib o').first().waitFor();
// the teacher: another phone, only the letters
const mum=p;p=await mk(360);await p.goto(BASE+'?ustoz');await p.getByText('Assalomu alaykum, ustoz!').waitFor();T('the teacher sees nothing of the family app',!(await p.getByText('Bolajon dunyosi').count()));await p.screenshot({path:'shots/teacher.png',fullPage:true});await wide('teacher');
const rec=async()=>{await btn(/🎤/).click();await p.waitForTimeout(1300);await btn(/Aytdim, to'xtatish/).click();await btn(/Qayta yozish/).waitFor()};
await rec();T('played back at once',(await p.evaluate(()=>played.at(-1))).startsWith('blob:'));await btn('Keyingi harf →').click();T('the next letter',await p.locator('b',{hasText:/^Ba$/}).isVisible());await rec();
await p.getByRole('tab',{name:/Bo'g'inlar/}).click();await rec();await p.getByText('Yozildi: 1 / 84').waitFor();await p.reload();await p.getByText('Yozildi: 2 / 28').waitFor();T('continues after closing the page',await p.locator('b',{hasText:/^Ta$/}).isVisible());
const down=p.waitForEvent('download');await btn(/Yozuvlarni yuborish \(3\)/).click();const file=await (await down).path(),box=JSON.parse(fs.readFileSync(file,'utf8'));T('three clips in one file',Object.keys(box.clips).join()==='ar:ا,ar:ا:fatha,ar:ب',Object.keys(box.clips).join());
const dur=await p.evaluate(async u=>{const a=await new AudioContext().decodeAudioData(await (await fetch(u)).arrayBuffer());return a.duration},box.clips['ar:ب']);T('a real sound of a sensible length',dur>.2&&dur<2.5,dur);
// the family opens the file: the lessons use it
p=mum;await p.goto(BASE);await p.getByText('Birga').click();await p.getByRole('tab',{name:'Ustoz ovozi'}).click();await p.screenshot({path:'shots/teacher-tab.png'});await wide('teacher tab');
const give=async(name,text)=>p.locator('input[type=file]').setInputFiles({name,mimeType:'text/plain',buffer:Buffer.from(text)});
await give('x.txt','{"xp":1}');await p.getByText('Bu ustoz yuborgan fayl emas').waitFor();await give('x.txt',JSON.stringify({nuriLetters:1,clips:{'ar:ب':'javascript:alert(1)',hello:box.clips['ar:ب']}}));await p.waitForTimeout(100);T('only real letter sounds are taken',await p.getByText('Bu ustoz yuborgan fayl emas').isVisible());
await give('u.txt',fs.readFileSync(file,'utf8'));await p.getByText("3 ta yozuv qo'shildi").waitFor();await p.getByRole('tab',{name:'Bizning ovozlar'}).click();T("not counted among the parents' prompts",await p.getByText('0 / 26').isVisible());
await start({read:[]});await sec('Arabcha noldan');await p.getByLabel('Ba: Ustoz ovozida').click();await p.waitForTimeout(100);T("the lesson plays the teacher",(await p.evaluate(()=>played.at(-1))).startsWith('blob:')&&!(await p.getByLabel('Ta: Ustoz ovozida').count()));await p.screenshot({path:'shots/teacher-lesson.png'});
await p.goto(BASE);await p.getByText('Ona akademiyasi').click();await sec('Harf va tovush');await btn(/Ustoz ovozida/).first().click();T('alphabet page has it',await btn(/Ustoz ovozida/).count()===2);
await p.goto(BASE);await p.getByText('Bolajon dunyosi').click();await p.evaluate(()=>{played=[]});await p.locator('main button',{hasText:/[Hh]arf/}).first().click();await p.getByLabel('Alif',{exact:true}).click();await p.waitForTimeout(300);T("the child hears the teacher, then the reciter",(await p.evaluate(()=>played.map(x=>x.slice(0,5)))).join()==='blob:,https',JSON.stringify(await p.evaluate(()=>played)));
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(async e=>{console.error(String(e).slice(0,900),err);process.exit(1)});
