const {chromium}=require('playwright');
const url='file:///home/user/Abdulwasiu-Freelancing-Journey/projects/lead-scouting-agent/previews/diamond-dental-abu-dhabi/index.html';
(async()=>{const b=await chromium.launch();const out=[];
for(const [n,w,h] of [['desk',1280,900],['tab',820,1000],['mob',390,844],['small',320,700]]){
 const pg=await b.newPage({viewport:{width:w,height:h}});const errs=[];
 pg.on('console',m=>{if(m.type()==='error'&&!/fonts\.(googleapis|gstatic)|ERR_/.test(m.text()))errs.push(m.text())});pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await pg.goto(url,{waitUntil:'domcontentloaded'});await pg.waitForTimeout(400);
 const r=await pg.evaluate(()=>{const de=document.documentElement;const bad=[];
  document.querySelectorAll('a[href^="#"]').forEach(a=>{const id=a.getAttribute('href').slice(1);if(id&&!document.getElementById(id))bad.push(id)});
  const over=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>de.clientWidth+1&&getComputedStyle(e).position!=='fixed'}).slice(0,5).map(e=>e.tagName+'.'+e.className);
  return {sw:de.scrollWidth,cw:de.clientWidth,bad,over,cd:document.getElementById('cd-d').textContent+'d '+document.getElementById('cd-h').textContent+'h'}});
 out.push(n+' '+JSON.stringify(r)+' errs='+JSON.stringify(errs));
 if(n==='mob'){await pg.click('#menuBtn');out.push('drawer open='+await pg.evaluate(()=>document.getElementById('drawer').classList.contains('open')));await pg.click('#drawer a[href="#faq"]');out.push('drawer closed='+await pg.evaluate(()=>!document.getElementById('drawer').classList.contains('open')));
  await pg.fill('#name','Test');await pg.click('#bookForm button');out.push('err shown='+await pg.evaluate(()=>getComputedStyle(document.getElementById('err')).display));
  await pg.screenshot({path:'/tmp/dd2_mob.png',fullPage:true});}
 if(n==='desk'){await pg.screenshot({path:'/tmp/dd2_desk.png',fullPage:true});}
 await pg.close();}
console.log(out.join('\n'));await b.close();})();
