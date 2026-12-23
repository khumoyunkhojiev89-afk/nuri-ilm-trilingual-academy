// The Qur'an path: one lesson from start to end, every lesson at every step, the exams, and a surah that is fetched.
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://localhost:4173/';
const err=[];(async()=>{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const c=await b.newContext({viewport:{width:390,height:844},permissions:['microphone'],reducedMotion:'reduce',serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>err.push(String(e)));
await p.addInitScript(()=>{window.played=[];HTMLMediaElement.prototype.play=function(){window.played.push(this.src);setTimeout(()=>this.onended&&this.onended(),5);return Promise.resolve()}});
p.setDefaultTimeout(8000);await p.goto(BASE);
const T=(n,ok,x='')=>{console.log(ok?'ok':'FAIL',n,ok?'':x);if(!ok)err.push(n)};
const K='nuri-ilm-state-v1',state=()=>p.evaluate(k=>JSON.parse(localStorage[k]),K);
const start=async(o)=>{await p.evaluate(([k,o])=>{localStorage[k]=JSON.stringify({...JSON.parse(localStorage[k]??'{}'),...o})},[K,o]);await p.goto(BASE);await p.reload();await p.getByText('Ona akademiyasi').click()};
const sec=t=>p.locator('section button',{hasText:t}).first().click();
const quiz=async()=>{for(;;){const c=await p.locator('.card p.text-sm').filter({hasText:/^\d+ \/ \d+$/}).last().innerText();await p.locator('.card .grid button').first().click();await p.getByRole('button',{name:'Keyingi',exact:true}).last().click();const [a,z]=c.split(' / ').map(Number);if(a===z)return}};
const letters=Array.from({length:14},(_,i)=>'ar0:'+(i+1));
// she starts at the letters
await start({read:[]});await sec("Qur'on yo'li");T('begins with the letters',await p.getByRole('button',{name:/Boshlash: 1\. Alif/}).isVisible());
// after the letters: the daily plan leads here
await start({read:letters});await sec('Bugun');await p.getByText("Qur'on yo'li, 1-dars").click();await p.screenshot({path:'shots/arpath.png',fullPage:true});
await p.getByRole('button',{name:/Boshlash: 1\. Fotiha/}).click();
await p.locator('.btn',{hasText:'Tinglash'}).click();await p.getByText('Davom etish').click();T('the four ayahs were recited in order',JSON.stringify(await p.evaluate(()=>played.filter(x=>x.includes('alafasy')).map(x=>x.match(/(\d+)\.mp3/)[1])))==='["1","2","3","4"]');
await p.screenshot({path:'shots/ar-words.png'});await p.getByText("Tekshirib ko'raman").click();await quiz();
await p.getByText('Tushundim').click();
await p.locator('p.ar button').nth(1).click();await p.getByText("o'zak").waitFor();await p.screenshot({path:'shots/ar-read.png'});await p.getByText("O'qib chiqdim").click();await p.getByText('Yarmi tayyor').waitFor();await p.getByText('Davom etaman').click();
await quiz();
const bare=w=>w.normalize('NFC').replace(/[^\u0621-\u064a\u0671]/g,''),AY=['بسم ٱلله ٱلرحمن ٱلرحيم','ٱلحمد لله رب ٱلعلمين','ٱلرحمن ٱلرحيم','ملك يوم ٱلدين'];
for(let k=0;k<3;k++){await p.getByRole('button',{name:'Tekshirish'}).waitFor();const pool=p.locator('div[dir=rtl]').last(),words=(await pool.locator('button').allInnerTexts()).map(bare),ans=AY.map(x=>x.split(' ')).find(x=>[...x].sort().join()===[...words].sort().join());
 if(!ans){T('tiles are the words of one ayah',false,words.join(' '));break}
 for(const w of ans){const left=(await pool.locator('button').allInnerTexts()).map(bare);await pool.locator('button').nth(left.indexOf(w)).click()}
 if(!k)await p.screenshot({path:'shots/ar-build.png'});await p.getByRole('button',{name:'Tekshirish'}).click();T('ayah '+(k+1)+' put together',await p.getByText("To'g'ri! Barakalla").isVisible());if(k<2)await p.getByRole('button',{name:'Keyingi',exact:true}).click();else await p.getByText('Davom etish').click()}
await p.getByText('🎤 Yozish').click();await p.waitForTimeout(300);await p.getByText("To'xtatish").click();await p.getByText('Solishtirish').click();T('her voice is compared with the reciter',(await p.evaluate(()=>played.slice(-2))).some(x=>x.includes('alafasy')));
for(let k=0;k<2;k++)await p.getByRole('button',{name:/^Keyingi/}).click();await p.getByText('Davom etish').click();
await p.locator('textarea').fill('Hamd Allohga');await p.getByText('Tarjima bilan solishtirish').click();await p.screenshot({path:'shots/ar-think.png',fullPage:true});await p.getByText('Darsni tugatish').click();await p.getByText('1-dars tugadi!').waitFor();
let s=await state();T('saved: lesson, rule, words, text; the surah is not finished yet',s.read.includes('ar-u01')&&s.read.includes('nahv:al')&&Object.keys(s.srs).length>=8&&s.notes['ar-u01']==='Hamd Allohga'&&!s.read.includes('sura:1'),JSON.stringify(s.read));
// the last lesson of a surah finishes the surah
await start({read:[...letters,'ar-u01'],step:{'ar-u02':7}});await sec("Qur'on yo'li");await p.getByRole('button',{name:/Davom ettirish: 2/}).click();await p.getByText('Darsni tugatish').click();s=await state();T('Fotiha is finished after both lessons',s.read.includes('sura:1')&&s.read.includes('ar-u02'));
// every lesson opens at every step
const ids=Array.from({length:75},(_,i)=>'ar-u'+String(i+1).padStart(2,'0'));let bad=[];
for(const at of [1,2,3,4,5,6,7]){await start({read:letters,step:Object.fromEntries(ids.map(x=>[x,at]))});await sec("Qur'on yo'li");await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 for(let i=0;i<75;i++){await p.locator('details').evaluateAll(d=>d.forEach(x=>x.open=true));await p.locator('details li button').nth(14+i).click();await p.locator('h2.text-lg').first().waitFor({timeout:3000}).catch(async()=>{await p.screenshot({path:'shots/fail-lesson.png'});throw Error(ids[i]+':'+at+err)});const n=await p.locator('.card').count(),h=await p.locator('h2.text-lg').first().innerText();if(!n||!h.startsWith(at+1+'.')||err.length){bad.push(ids[i]+':'+at+' '+h+err);break}
  if(at===1&&(await p.locator('.divide-y .ar').count())<3)bad.push(ids[i]+' words');
  if(at===4){const o=await p.locator('.card .grid button').allInnerTexts();if(o.length<3||new Set(o).size!==o.length)bad.push(ids[i]+' options '+o)}
  await p.getByRole('button',{name:'← Darslar'}).click()}}
T('75 lessons open at all steps',!bad.length,bad.join('; '));
for(const lv of ['A1','A2','B1','B2','C1']){await p.locator('details').evaluateAll(d=>d.forEach(x=>x.open=true));await p.getByText(lv+' imtihoni').click();for(let i=0;i<20;i++){const o=await p.locator('.card .grid button').allInnerTexts();if(o.length<3||new Set(o).size!==o.length)err.push(lv+' exam options '+o);await p.locator('.card .grid button').first().click()}await p.getByText('Tugatish').click()}
T('five exams of 20 questions',(await state()).exams.filter(x=>x.track==='ar').length===5);
// a surah that is not in the app itself
await p.goBack();await sec("Qur'on o'qish");await p.route('**/quran/2.json',r=>r.abort());await p.locator('select').selectOption('2');await p.getByText('Qayta urinish').waitFor();T('says so when there is no internet',true);await p.unroute('**/quran/2.json');await p.getByText('Qayta urinish').click();
await p.getByText('2:7',{exact:true}).waitFor();await p.locator('p.ar button').nth(3).click();T('Baqara is read word by word',(await p.locator('[role=status]').innerText()).length>20);await p.getByText('Keyingi →').click();await p.getByText('2:8',{exact:true}).waitFor();await p.screenshot({path:'shots/ar-baqara.png'});
await p.goBack();await sec("Qur'on o'qish");await p.locator('select').selectOption('2');await p.getByText('2:8',{exact:true}).waitFor();T('a long surah opens where she left it',true);
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(async e=>{console.error(String(e).slice(0,600),err);process.exit(1)});
