const {chromium}=require('playwright');const BASE=process.env.BASE||'http://localhost:4173/';const S='shots/';require('fs').mkdirSync(S,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,permissions:['microphone']});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(String(e)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load/.test(m.text()))err.push(m.text())});p.on('requestfailed',r=>{if(r.url().includes('localhost')&&!/ABORTED/.test(r.failure().errorText))err.push(r.url())});
const U=BASE;await p.goto(U);await p.screenshot({path:S+'home.png'});
const shot=n=>p.screenshot({path:S+n+'.png'});
await p.getByText('Bolajon dunyosi').click();await shot('kid');
const T=["Bugungi sayohat","Matematika","So'zlar oroli","Harflar bog'i","Chizamiz","Ertaklar uyi","Kuylaymiz","Gapiramiz","O'yinlar","Do'stlarim","Qur'on burchagi","Ekransiz topshiriq","Yulduzlar bog'i"];
for(const [i,t] of T.entries()){await p.locator('main button',{hasText:t}).click();await p.waitForTimeout(300);await shot('k'+i);await p.getByLabel('Bolalar bosh sahifasi').click();}
await p.getByLabel('Chiqish (kattalar uchun)').click();await shot('gate');const q=await p.locator('#gate').innerText();const [,x,y]=q.match(/(\d+) × (\d+)/);await p.getByLabel('Javob').fill('1');await p.locator('dialog button.btn').click();if(!await p.getByRole('alert').isVisible())err.push('gate accepted wrong');await p.getByLabel('Javob').fill(String(x*y));await p.locator('dialog button.btn').click();
await p.getByText('Ona akademiyasi').click();await shot('mum');
const n=await p.locator('section button.card').count();console.log('mum sections',n);for(let i=0;i<n;i++){await p.locator('section button.card').nth(i).click();await p.waitForTimeout(150);await shot('m'+i);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)err.push('overflow m'+i+' '+o);await p.locator('header button').click();}
await p.locator('header button').click();await p.getByText('Birga',{exact:true}).click();for(const [i,t] of (await p.getByRole('tab').all()).entries()){await t.click();await p.waitForTimeout(150);await shot('b'+i);}
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(e=>{console.error(e);process.exit(1)});
