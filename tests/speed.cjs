// The reading speed coach: from the letters, on a lesson's ayahs, in the reader and in the daily plan.
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://localhost:4173/';
const err=[];(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>err.push(String(e)));
// the clock runs 1000 s ahead whenever the test asks for it
await p.addInitScript(()=>{window.skip=0;const n=performance.now.bind(performance);performance.now=()=>n()+window.skip;window.played=[];HTMLMediaElement.prototype.play=function(){window.played.push(this.src);setTimeout(()=>this.onended&&this.onended(),5);return Promise.resolve()}});
p.setDefaultTimeout(8000);await p.goto(BASE);
const T=(n,ok,x='')=>{console.log(ok?'ok':'FAIL',n,ok?'':x);if(!ok)err.push(n)};
const K='nuri-ilm-state-v1',state=()=>p.evaluate(k=>JSON.parse(localStorage[k]),K);
const start=async(o)=>{await p.evaluate(([k,o])=>{localStorage[k]=JSON.stringify({...JSON.parse(localStorage[k]??'{}'),...o})},[K,o]);await p.goto(BASE);await p.reload();await p.getByText('Ona akademiyasi').click()};
const sec=t=>p.locator('section button',{hasText:t}).first().click();
const read=async(sec)=>{await p.evaluate(s=>{window.skip+=s*1000},sec);await p.getByText("O'qib bo'ldim").click()};
const letters=Array.from({length:14},(_,i)=>'ar0:'+(i+1));
// nothing learned: not in the plan
await start({read:[]});await sec('Bugun');T('no speed drill before the first letters',!(await p.getByText("O'qish tezligi").count()));
// first letters: in the plan, 24 letters, only the four she knows
await start({read:['ar0:1']});await sec('Bugun');await p.getByText("O'qish tezligi: Harflar").click();
T('the text is hidden before the clock starts',!(await p.locator('p.ar').count()));await p.getByText(/Boshlash \(24 harf\)/).click();
const shown=await p.locator('p.ar span').allInnerTexts();T('only known letters',shown.length===24&&shown.every(x=>'ابتث'.includes(x))&&shown.every((x,i)=>x!==shown[i-1]),shown.join(' '));
await p.getByText("O'qib bo'ldim").click();T('a tap right away does not count',await p.getByText('Juda tez tugadi').isVisible()&&!(await state()).speed?.length);
await p.getByText(/Boshlash \(/).click();await read(60);for(const i of [0,3,5,9])await p.locator('p.ar button').nth(i).click();await p.locator('p.ar button').nth(9).click();await p.screenshot({path:'shots/speed-mark.png'});await p.getByText(/Xatolar: 3/).click();
let s=(await state()).speed;T('21 right letters in a minute, 88%',s.length===1&&s[0].k==='letter'&&s[0].r===21&&s[0].ok===88&&s[0].first,JSON.stringify(s));T('no faster drill after mistakes',!(await p.getByText('Fokus mashqi:').count()));
await p.goBack();await sec('Bugun');T('ticked in the plan, last result shown',await p.getByText('Oxirgi natija 21 harf/daqiqa').isVisible()&&(await state()).done.ids.includes('speed'));
// end of a letter lesson, with its own signs
await start({read:letters.slice(0,8)});await sec("O'qish tezligi");await p.getByText(/Boshlash \(24 bo'g'in\)/).click();T('syllables after fatha',(await p.locator('p.ar span').allInnerTexts()).every(x=>x.endsWith('\u064e')));
// a finished lesson: its ayahs, the focus drill and the second reading
await start({read:[...letters,'ar-u01'],speed:[]});await sec("O'qish tezligi");await p.getByRole('tab',{name:'Matnlar'}).click();await p.getByText('Fotiha, 1-4-oyat').waitFor();await p.getByText(/Boshlash \(/).click();await p.screenshot({path:'shots/speed-read.png'});
const n=await p.locator('p.ar > span').count();await read(60);await p.evaluate(()=>{played=[]});await p.getByText('Qoridan tekshirish').click();await p.waitForTimeout(300);T('the reciter reads the four ayahs',(await p.evaluate(()=>played.filter(x=>x.includes('alafasy')).length))===4);
await p.getByText("Xato yo'q").click();s=(await state()).speed;T('right words per minute',s[0].r===n&&s[0].ok===100&&s[0].id==='ar-u01',JSON.stringify(s)+n);await p.screenshot({path:'shots/speed-result.png'});
await p.getByText('Fokus mashqi:').click();const a=await p.locator('p.ar span.bg-gold').innerText();await p.waitForFunction(x=>document.querySelector('p.ar span.bg-gold')?.innerText!==x,a);await p.screenshot({path:'shots/speed-focus.png'});T('the focus moves by itself',true);await p.getByText("To'xtatish").click();
await p.getByText("Yana o'qish").click();await read(40);await p.getByText("Xato yo'q").click();s=(await state()).speed;T('second reading is a record and not a first one',s.length===2&&!s[1].first&&s[1].r>s[0].r&&await p.getByText('Yangi rekord!').isVisible());
await p.getByText("Yana o'qish").click();await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await p.getByText("O'qish to'xtab qoldi").waitFor();T('leaving the app drops the timing',(await state()).speed.length===2);
// the eight levels of FocusCoach
const drill=async(sec,bad=0)=>{const n=Number(await p.locator('[role=progressbar]').getAttribute('aria-valuemax')),words=[];for(let i=0;i<n;i++){words.push(await p.locator('p.ar').innerText());await p.evaluate(s=>{window.skip+=s*1000},sec);await p.getByText("O'qib bo'ldim").click();if(!i)await p.screenshot({path:'shots/level-word.png'});await p.getByText(i<bad?'Qiynaldim':"To'g'ri o'qidim").click()}return words};
const upTo=async()=>{await p.getByText('Tinglang va takrorlang').click();for(let i=0;i<5;i++)await p.getByText('Aytdim').click();await p.getByRole('button',{name:'Boshlash',exact:true}).click()};
await start({read:letters,speed:[],rl:{},srs:{}});await sec('Bugun');await p.getByText("O'qish tezligi: 1-daraja").click();await p.screenshot({path:'shots/level-map.png',fullPage:true});await p.getByRole('button',{name:/Boshlash: maqsad 30/}).click();await p.screenshot({path:'shots/level-rule.png'});
await upTo();await p.evaluate(()=>{played=[]});let ws=await drill(1.5,3);T('24 words with only short vowels',ws.length===24&&new Set(ws).size===24&&ws.every(x=>!/[\u0651\u0652\u0670\u064b-\u064d]/.test(x)),ws.join(' '));T('the reciter reads every word after her',(await p.evaluate(()=>played.filter(x=>x.includes('/wbw/')).length))===24);
s=await state();T('three hard words: 88%, not passed, they come back',s.speed[0].ok===88&&s.speed[0].r>30&&!s.rl.streak&&s.rl.again.length===3&&Object.keys(s.srs).length>0,JSON.stringify([s.speed,s.rl]));await p.screenshot({path:'shots/level-result.png',fullPage:true});
const hard=s.rl.again;await p.getByText('Tugatish').click();await p.getByRole('button',{name:/Boshlash: maqsad 30/}).click();await upTo();await drill(3);s=await state();T('too slow: not passed, the hard words were read and left the list',!s.rl.streak&&!s.rl.again.length&&hard.length===3&&s.speed[1].ok===100,JSON.stringify(s.rl));
for(const want of [1,0]){await p.getByText('Tugatish').click();await p.getByRole('button',{name:/Boshlash: maqsad 30/}).click();await upTo();await drill(1.2);s=await state();T(want?'first passed lesson':'the second one opens level 2',s.rl.streak===want&&s.rl.n===(want?1:2),JSON.stringify(s.rl))}
await p.getByText('Yangi daraja ochildi').waitFor();await p.getByText('Tugatish').click();const lv=[];
for(let l=2;l<=8;l++){await p.locator('ol button').nth(l-1).click();await p.getByText('Tinglang va takrorlang').click();for(let i=0;i<(l===8?2:5);i++)await p.getByText('Aytdim').click();await p.getByRole('button',{name:'Boshlash',exact:true}).click();const x=await drill(l===8?12:1.5);await p.getByText(/Boshlash \(\d+ so'z\)/).waitFor();if(x.length!==[0,0,20,20,20,20,25,25,6][l])lv.push(l+':'+x.length);if(l===8)await p.screenshot({path:'shots/level-8.png',fullPage:true});await p.getByText('Tugatish').click()}
s=await state();T('every level runs, only her own level moves',!lv.length&&s.rl.n===2&&s.rl.streak===1,lv.join()+JSON.stringify(s.rl));
await start({rl:{n:9,streak:0,again:[]}});await sec('Bugun');T('after level 8 the plan goes to longer texts',await p.getByText("O'qish tezligi: Fotiha").isVisible());
// every text of the list opens
await start({});await sec("O'qish tezligi");await p.getByRole('tab',{name:'Matnlar'}).click();const bad=[];const ids=await p.locator('select option').evaluateAll(o=>o.map(x=>x.value));for(const id of ids){await p.locator('select').selectOption(id);await p.getByText(/Boshlash \(/).click();const k=await p.locator('p.ar > span').count();if(k<8||k>130)bad.push(id+':'+k)}T(ids.length+' texts open',ids.length===79&&!bad.length,bad.join(' '));
await p.screenshot({path:'shots/speed-long.png'});
// progress over days
await start({speed:[12,14,13,17,21].map((r,i)=>({d:`2026-12-0${i+1}`,k:'ayah',id:'ar-u01',r,ok:97,first:true}))});await sec("O'qish tezligi");await p.getByRole('tab',{name:'Matnlar'}).click();T('from the first day to now',(await p.getByText(/boshida 12, hozir/).count())===1);await p.screenshot({path:'shots/speed-progress.png',fullPage:true});
// in the reader, also for a surah that is fetched; at the end of a letter lesson
await p.goBack();await sec("Qur'on o'qish");await p.locator('select').selectOption('2');await p.getByText("O'qish tezligimni o'lchash").click();await p.getByText(/Boshlash \(/).click();await read(90);await p.locator('p.ar button[aria-pressed]').first().click();T('timed in the reader',await p.getByText(/Xatolar: 1/).isVisible());
await start({read:letters,step:{'ar-u01':6}});await sec("Qur'on yo'li");await p.getByRole('button',{name:/Davom ettirish: 1/}).click();await p.getByText("O'qish tezligimni o'lchash").click();T('timed in a lesson',await p.getByText(/Boshlash \(/).isVisible());
await start({read:letters.slice(0,2)});await sec('Arabcha noldan');await p.getByText('Mashq qilish').click();const right={};for(let k=0;k<30&&await p.locator('.card .grid button').count();k++){const q=await p.locator('.card p').nth(1).innerText(),o=p.locator('.card .grid button');await (right[q]?o.getByText(right[q],{exact:true}):o.first()).click();right[q]=await p.locator('.card .grid button.\\!bg-emerald-soft').innerText();await p.getByRole('button',{name:'Keyingi',exact:true}).click()}
T('offered when a letter lesson ends',await p.getByText(/Boshlash \(24 harf\)/).isVisible());
await start({speed:{},rl:{}});T('a damaged save does not break it',await p.getByText('Bugun').first().isVisible());
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(async e=>{console.error(String(e).slice(0,600),err);process.exit(1)});
