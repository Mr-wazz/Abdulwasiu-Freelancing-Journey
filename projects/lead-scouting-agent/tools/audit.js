// Usage: node audit.js urls.txt > out.json   (one website per line, optional "Name | URL")
const {chromium}=require('playwright');const fs=require('fs');const dns=require('dns').promises;
const lines=fs.readFileSync(process.argv[2],'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const BAD=/sentry|wixpress|example\.|\.png|\.jpg|\.webp|\.svg|\.gif|@2x|domain\.com|email\.com/i;
async function mx(d){try{const r=await (await fetch('https://dns.google/resolve?name='+d+'&type=MX')).json();return (r.Answer||[]).some(x=>x.type===15&&!/\s\.?$/.test(x.data.trim().replace(/\s+$/,'')+'')||x.type===15&&x.data.split(' ')[1]&&x.data.split(' ')[1]!=='.')}catch{return false}}
async function page(b,url,w){const c=await b.newContext({viewport:{width:w,height:800},userAgent:w<500?'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile Safari/604.1':undefined});const p=await c.newPage();
 try{const r=await p.goto(url,{timeout:25000,waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);return {p,c,status:r&&r.status()}}catch(e){await c.close();return {err:e.message.slice(0,50)}}}
async function info(p){return p.evaluate(()=>{const t=document.body?document.body.innerText:'';
 const mails=[...new Set([...document.querySelectorAll('a[href^="mailto:"]')].map(a=>a.getAttribute('href').slice(7).split('?')[0].trim()).concat(t.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g)||[]))];
 const links=[...document.querySelectorAll('a')].map(a=>({t:(a.textContent||'').trim().slice(0,40),h:a.getAttribute('href')||''}));
 const dead=links.filter(l=>/\b(book|appointment|consult|enquir|get a quote|schedule)/i.test(l.t)&&['#','','javascript:void(0)','javascript:;'].includes(l.h)).map(l=>l.t);
 const contact=links.find(l=>/^contact/i.test(l.t)&&l.h&&!l.h.startsWith('#')&&!l.h.startsWith('mailto'));const about=links.find(l=>/^(about|our team|meet|team|doctors)/i.test(l.t)&&l.h&&!l.h.startsWith('#'));
 const names=(t.match(/\b(?:Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}/g)||[]).slice(0,4);
 const fw=(t.match(/(founder|owner|managing partner|principal|director|CEO)[^\n]{0,40}/gi)||[]).slice(0,2);
 return {mails,dead,contact:contact&&contact.h,about:about&&about.h,names,fw,
  ph:/lorem ipsum|coming soon|under construction|your text here/i.test(t)?(t.match(/lorem ipsum|coming soon|under construction|your text here/i)[0]):'',
  yrs:(t.match(/(?:©|copyright|&copy;)[^0-9\n]{0,30}((?:19|20)\d\d)/gi)||[]).slice(0,2),
  wa:!!document.querySelector('a[href*="wa.me"],a[href*="whatsapp"],a[href*="api.whatsapp"]'),
  book:!!document.querySelector('a[href*="book"],a[href*="appointment"],a[href*="calendly"],a[href*="reserv"]'),
  forms:document.querySelectorAll('form').length,sw:document.documentElement.scrollWidth,iw:innerWidth}})}
(async()=>{const b=await chromium.launch();const out=[];
for(const ln of lines){const [n,u]=ln.includes('|')?ln.split('|').map(s=>s.trim()):[ln,ln];const url=/^https?:/.test(u)?u:'https://'+u;const dom=new URL(url).hostname.replace(/^www\./,'');
 const o={name:n,url,dom};
 const m=await page(b,url,390);if(m.err){o.err=m.err;out.push(o);continue}
 o.status=m.status;o.https=m.p.url().startsWith('https');o.final=m.p.url();Object.assign(o,await info(m.p));o.overflow=o.sw>o.iw+8;
 const c1=o.contact,a1=o.about;await m.c.close();
 for(const x of [c1,a1]){if(!x)continue;try{const u2=new URL(x,o.final).href;const q=await page(b,u2,1280);if(q.err)continue;const i=await info(q.p);o.mails=[...new Set(o.mails.concat(i.mails))];o.names=[...new Set(o.names.concat(i.names))];o.fw=[...new Set(o.fw.concat(i.fw))];await q.c.close()}catch{}}
 o.mails=o.mails.filter(e=>!BAD.test(e));
 o.mx=o.mails.length?await mx(o.mails[0].split('@')[1]):false;
 out.push(o);process.stderr.write(dom+' ok\n');}
await b.close();console.log(JSON.stringify(out,null,1));})();
