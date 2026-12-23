// Conversations that go different ways, and the speaking check with a pretended speech recognizer.
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://localhost:4173/';
const err=[];(async()=>{const b=await chromium.launch();const K='nuri-ilm-state-v1';
const T=(n,ok,x='')=>{console.log(ok?'ok':'FAIL',n,ok?'':x);if(!ok)err.push(n)};
const open=async(state={},api=true)=>{const c=await b.newContext({viewport:{width:360,height:740},reducedMotion:'reduce',serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>err.push(String(e)));p.setDefaultTimeout(8000);
await p.addInitScript(([K,s,api])=>{localStorage[K]??=JSON.stringify(s);window.played=0;HTMLMediaElement.prototype.play=function(){window.played++;setTimeout(()=>this.onended&&this.onended(),5);return Promise.resolve()};
window.started=0;window.aborted=0;window.answer=null;class R{start(){window.started++;window.last=this;setTimeout(()=>{const a=window.answer;if(!a||!this.onend)return;if(a.error)this.onerror({error:a.error});else this.onresult({results:[Object.assign(a.map(x=>({transcript:x})),{isFinal:true})]});this.onend&&this.onend()},30)}stop(){this.onend&&this.onend()}abort(){window.aborted++}}
window.SpeechRecognition=window.webkitSpeechRecognition=api?R:undefined},[K,state,api]);
await p.goto(BASE);await p.getByText('Ona akademiyasi').click();return p};
const st=p=>p.evaluate(k=>JSON.parse(localStorage[k]),K);const see=(p,x)=>p.getByText(x).first().waitFor({timeout:3000}).then(()=>true,()=>false);const sec=(p,t)=>p.locator('section button',{hasText:t}).first().click();
// off by default: nothing listens
let p=await open({focus:'en'});await sec(p,'Suhbat');T('20 conversations',await p.locator('button.card').count()===20);await p.screenshot({path:'shots/talk-list.png'});
await p.getByText("Yangi qo'shni",{exact:true}).click();T('no microphone while the check is off',!(await p.getByText('Javobni aytish').count()));await p.screenshot({path:'shots/talk-start.png'});
const say=async x=>{await p.getByRole('button',{name:x}).first().click()};
await say('Goodbye!');await say("I'm sorry, I'm late.");T('one way ends early',await p.getByText('Siz shoshib ketdingiz').isVisible());let s=await st(p);T('the ending is saved',s.read.includes('en-t01:late')&&s.xp===10,JSON.stringify([s.read,s.xp]));await p.waitForTimeout(200);await p.screenshot({path:'shots/talk-end.png',fullPage:true});
await p.getByText("Boshqacha gaplashib ko'rish").click();await say('Hello, Sara!');await say('Yes, I have a son.');await say('Yes, please. I like tea.');T('another way ends differently',await p.getByText('Siz Saranikiga choyga kirdingiz').isVisible()&&await p.getByText('Topilgan yakunlar: 2 / 3').isVisible());
await p.getByText("Boshqacha gaplashib ko'rish").click();await say('Hello, Sara!');await say('Yes, I have a son.');await say('Yes, please. I like tea.');T('the same ending twice counts once',(await st(p)).read.length===2);
await p.getByRole('button',{name:'Tugatish'}).click();T('endings in the list',await p.getByText('2/3').isVisible());T('never listened',await p.evaluate(()=>started)===0);
await p.goBack();await sec(p,'Gapirish');T('told where to switch it on',await p.getByText("Yoqish: Birga").isVisible());await p.context().close();
// every conversation can be walked through to an end, in both languages
p=await open({focus:'en'});await sec(p,'Suhbat');for(const [i,l] of [['Ingliz tili','en'],['Rus tili','ru']]){let n=0;await p.getByRole('tab',{name:i}).click();for(let k=0;k<20;k++){await p.locator('button.card').nth(k).click();for(let j=0;j<25&&!(await p.getByText('🏁').count());j++)await p.locator('button.flex-1').nth(j%2).click();if(await p.getByText('Topilgan yakunlar').count())n++;await p.getByText('← Suhbatlar').click()}T(l+': all reach an end',n===20,n)}
const wide=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);T('fits a narrow phone',!wide);await p.context().close();
// switched on by the parents
p=await open({focus:'ru'});await p.goBack();await p.locator('button',{hasText:'Birga'}).first().click();
if(await p.locator('dialog').count()&&await p.locator('dialog').isVisible().catch(()=>false)){const q=await p.locator('dialog').innerText();const m=q.match(/(\d+)\s*([+×x*])\s*(\d+)/);if(m){await p.locator('dialog input').fill(String(m[2]==='+'?+m[1]+ +m[3]:m[1]*m[3]));await p.keyboard.press('Enter')}}
await p.getByRole('tab',{name:'Ota-ona xonasi'}).click();const box=p.getByLabel(/nutqini tekshirish/);T('off until switched on',!(await box.isChecked()));await box.check();T('saved',await p.evaluate(()=>localStorage['nuri-ilm-hear'])==='1'&&!('hear' in await st(p)));await p.getByText('Google yoki Apple').scrollIntoViewIfNeeded();await p.screenshot({path:'shots/talk-setting.png'});
await p.goto(BASE);await p.getByText('Ona akademiyasi').click();await sec(p,'Suhbat');await p.getByText('Hovlida tanishuv').click();
const hear=async a=>{await p.evaluate(a=>{window.answer=a},a);await p.getByText('Javobni aytish').click()};
await hear(['что то совсем другое']);T('an unclear answer is asked again',await see(p,"Javoblardan biriga o'xshamadi"));
await hear(['здравствуйте я ваша соседа','здравствуйте я ваша соседка']);await p.getByText('Э́то ваш сын?').waitFor();T('the spoken answer moves the conversation',await p.getByText("4 / 4 so'z tushunildi").isVisible());await p.waitForTimeout(200);await p.screenshot({path:'shots/talk-spoken.png'});
await hear({error:'not-allowed'});T('no permission is explained',await see(p,'ruxsat berilmadi'));await hear({error:'network'});T('no internet is explained',await see(p,'internet kerak'));
await p.evaluate(()=>{window.answer=null});await p.getByText('Javobni aytish').click();await p.getByText('Eshityapman').waitFor();const a0=await p.evaluate(()=>aborted);await p.getByLabel('Tinglash',{exact:true}).last().click();T('the app never listens to its own voice',await p.evaluate(()=>aborted)===a0+1&&!(await p.getByText('Eshityapman').count()));
await p.getByText('Javobni aytish').click();await p.getByText('Ovoz eshitilmadi').waitFor({timeout:13000});T('a phone that never answers does not hang',true);
await p.getByText('Javobni aytish').click();await p.goBack();await p.waitForTimeout(100);T('leaving closes the microphone',await p.evaluate(()=>last.onend===null));
await sec(p,'Gapirish');await p.getByRole('tab',{name:'Ingliz tili'}).click();const line=(await p.locator('.card p.text-2xl').innerText()).toLowerCase().replace(/[^a-z' ]/g,'').split(' ');await p.evaluate(a=>{window.answer=a},[line.slice(0,-1).join(' ')]);await p.getByText('Nutqimni tekshirish').click();await see(p,'Telefon eshitgani');T('the missed word is marked',await p.locator('[role=status] .underline').count()>0);await p.screenshot({path:'shots/talk-check.png'});
await p.evaluate(a=>{window.answer=a},[line.join(' ')]);await p.getByText('Nutqimni tekshirish').click();T('all understood',await see(p,'Hammasi tushunarli!'));await p.context().close();
// a browser without recognition
p=await open({focus:'ru'},false);await p.evaluate(()=>{localStorage['nuri-ilm-hear']='1'});await sec(p,'Suhbat');await p.getByText('Hovlida tanishuv').click();T('works by tapping without recognition',await p.locator('button.flex-1').count()===3&&!(await p.getByText('Javobni aytish').count()));
console.log('ERR',err);if(err.length)process.exitCode=1;await b.close()})().catch(async e=>{console.error(String(e).slice(0,600),err);process.exit(1)});
