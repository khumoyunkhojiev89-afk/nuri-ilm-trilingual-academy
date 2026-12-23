// Same rule as iPhone: a sound may start only from a tap, unless its player was already started by a tap.
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://localhost:4173/';(async()=>{const b=await chromium.launch({args:['--autoplay-policy=user-gesture-required','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});const c=await b.newContext({viewport:{width:390,height:844},permissions:['microphone'],serviceWorkers:'block'});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(String(e)));p.setDefaultTimeout(8000);
await p.addInitScript(()=>{window.log=[];const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const r=P.call(this),s=this.src.slice(-22);r.then(()=>log.push('ok '+s),e=>log.push(e.name+' '+s));return r};const G=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.streams=[];navigator.mediaDevices.getUserMedia=async x=>{const s=await G(x);streams.push(s);return s}});
const T=(n,ok,x='')=>{console.log(ok?'ok  ':'FAIL',n,x);if(!ok)process.exitCode=1};
await p.goto(BASE);await p.getByText('Bolajon dunyosi').click();
await p.locator('main button',{hasText:"So'zlar oroli"}).click();await p.getByText('Lily').click();await p.getByText('Hayvonlar', { exact: true }).click();await p.waitForTimeout(6000);
let l=await p.evaluate(()=>log);T('sound starts by itself after taps',l.filter(x=>x.startsWith('ok')&&x.includes('.mp3')).length>=2&&!l.some(x=>x.startsWith('NotAllowed')),JSON.stringify(l));
// wrong answer then leave: silence
await p.getByLabel('Keyingi',{exact:true}).click();await p.waitForTimeout(1500);
for(let k=0;k<12;k++){const g=p.locator('.grid button');if(!await g.count()){await p.getByLabel('Keyingi',{exact:true}).click();await p.waitForTimeout(1500);continue}await g.first().click();if(await p.locator('.grid button.opacity-30').count())break;await p.waitForTimeout(3500)}
await p.getByLabel('Bolalar bosh sahifasi').click();await p.waitForTimeout(200);const n=await p.evaluate(()=>log.length);await p.waitForTimeout(4000);T('silent after leaving',await p.evaluate(()=>log.length)===n);
// fast double taps in "who said it"
await p.locator('main button',{hasText:"O'yinlar"}).click();await p.getByText('Kim gapirdi?').click();await p.waitForTimeout(600);
let skip=false;for(let k=0;k<2;k++){const a=await p.locator('[aria-label$=" / 5"]').getAttribute('aria-label');const q=p.locator('.grid button').nth(k);await q.dblclick();await p.waitForTimeout(3500);const z=await p.locator('[aria-label$=" / 5"]').getAttribute('aria-label');if(parseInt(z)-parseInt(a)>1)skip=true;if(a!==z)break}T('double tap skips nothing',!skip);
// back button
await p.goBack();T('back: game to child home',await p.getByText('Bugungi sayohat').isVisible());await p.goBack();T('back: child home asks an adult',await p.getByText('Kattalar uchun').isVisible());
await p.getByText('Bekor qilish').click();T('child stays',await p.getByText('Bugungi sayohat').isVisible());
await p.getByLabel('Chiqish (kattalar').click();const q=await p.locator('#gate').innerText();const [x,y]=q.match(/\d+/g);await p.getByLabel('Javob').fill(String(x*y));await p.getByText('Chiqish',{exact:true}).click();
await p.getByText('Ona akademiyasi').click();await p.locator('section button',{hasText:'Bugun'}).first().click();await p.getByText("So'zlar: ").click();
const cnt=()=>p.evaluate(()=>Object.keys(JSON.parse(localStorage['nuri-ilm-state-v1']).srs).length);const c1=await cnt();
await p.goBack();T('back: words to list',await p.getByText('Kunlik reja').isVisible());await p.locator('section button',{hasText:'Bugun'}).first().click();await p.getByText("So'zlar: ").click();T('6 new words once a day',c1===6&&await cnt()===6,c1);
await p.goBack();
// mic off when leaving
await p.locator('section button',{hasText:'Gapirish'}).click();await p.getByText('🎤 Yozish').click();await p.waitForTimeout(400);await p.goBack();await p.waitForTimeout(200);T('microphone off after leaving',await p.evaluate(()=>streams.length===1&&streams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))));
// cyrillic grammar
await p.evaluate(()=>{const s=JSON.parse(localStorage['nuri-ilm-state-v1']);s.cyr=true;s.srs='broken';localStorage['nuri-ilm-state-v1']=JSON.stringify(s)});await p.reload();T('damaged save still opens',await p.getByText('Она академияси').isVisible());
await p.getByText('Она академияси').click();await p.locator('section button',{hasText:'🧱'}).click();await p.getByText('To be').click();const g=await p.locator('.card').first().innerText();T('English stays Latin in Cyrillic mode',g.includes('I am a teacher')&&g.includes('Ўзбек')&&!/аре|ис /.test(g),g.slice(0,160));
await p.goBack();await p.locator('section button',{hasText:'Ҳарф ва товуш'}).click();await p.getByLabel('Sod').click();const h=await p.locator('.text-emerald-dark').last().innerText();T('letter + vowel reads "sa"',h==='sa',h);await p.getByLabel('Alif').click();T('alif + fatha',await p.locator('.ar.ar-xl').last().innerText()==='أَ');
// quiz x30
await p.goBack();await p.locator('section button',{hasText:'Луғат'}).click();await p.getByText('Викторина').click();let bad='';for(let r=0;r<40;r++){const o=await p.locator('.grid.grid-cols-2 button').allInnerTexts();const sides=o.length>6?[o.slice(0,o.length/2),o.slice(o.length/2)]:[o];/* in the pairs game a word can equal its translation */if(sides.some(x=>new Set(x).size!==x.length))bad+=JSON.stringify(o);if(o.length===4&&o.some(x=>/^[а-я]+$/i.test(x))&&o.some(x=>/^[a-z]+$/i.test(x)))bad+='mix'+JSON.stringify(o);await p.getByRole('tab',{name:'Такрорлаш'}).click();await p.getByText('Викторина').click()}T('40 quiz questions: no repeated options',!bad,bad);
// a story's grammar question in Cyrillic mode
await p.evaluate(()=>{const k='nuri-ilm-state-v1',s=JSON.parse(localStorage[k]);s.focus='en';s.step={'en-u01':4};localStorage[k]=JSON.stringify(s)});await p.reload();await p.getByText('Она академияси').click();await p.locator('section button',{hasText:'C1 йўли'}).first().click();await p.locator('.btn',{hasText:/Бошлаш|Давом/}).first().click();T('gap sentence stays English',await p.getByText('I ___ Madina.').isVisible());
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(e=>{console.error(String(e).slice(0,600));process.exit(1)})
