(()=>{
const d=document,R=d.documentElement,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
R.classList.add('js');
const APP='https://martinn25.github.io/vilno-mvp/';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* app links */
$$('[data-app]').forEach(a=>{a.href=APP+'#'+a.dataset.app});

/* language */
let L='uk';try{L=localStorage.getItem('vlLang')==='en'?'en':'uk'}catch(e){}
const swapImgs=()=>$$('img[data-shot]').forEach(i=>{i.src=`img/${L}-${i.dataset.shot}.webp`});
const setLang=l=>{L=l;try{localStorage.setItem('vlLang',l)}catch(e){}R.lang=l==='en'?'en':'uk';
  $$('[data-en]').forEach(e=>{if(e.dataset.uk==null)e.dataset.uk=e.innerHTML;e.innerHTML=l==='en'?e.dataset.en:e.dataset.uk});
  $$('[data-en-ph]').forEach(e=>{if(e.dataset.ukPh==null)e.dataset.ukPh=e.placeholder;e.placeholder=l==='en'?e.dataset.enPh:e.dataset.ukPh});
  $$('[data-en-al]').forEach(e=>{if(e.dataset.ukAl==null)e.dataset.ukAl=e.getAttribute('aria-label');e.setAttribute('aria-label',l==='en'?e.dataset.enAl:e.dataset.ukAl)});
  $$('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===l));
  if(d.title&&d.body.dataset.titleEn){if(!d.body.dataset.titleUk)d.body.dataset.titleUk=d.title;d.title=l==='en'?d.body.dataset.titleEn:d.body.dataset.titleUk}
  swapImgs();d.dispatchEvent(new Event('lang'))};
$$('[data-setlang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.setlang)));
if(L==='en')setLang('en');
window.vlLang=()=>L;

/* mobile menu */
const ms=$('.msheet');
const openM=o=>{if(!ms)return;ms.classList.toggle('open',o);ms.setAttribute('aria-hidden',!o);d.body.style.overflow=o?'hidden':''};
$$('[data-menu]').forEach(b=>b.addEventListener('click',()=>openM(true)));
ms&&ms.addEventListener('click',e=>{if(e.target.closest('.scrim,a,[data-close]'))openM(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')openM(false)});

/* stitches */
$$('[data-stitch]').forEach(s=>{const [n,red,col,sz]=(s.dataset.stitch||'9,4,#1D5B3F,1').split(',');const N=+n,S=+(sz||1);let p='';
  for(let i=0;i<N;i++){const x=i*30,c=i===+red?'#C8322B':col;p+=`<path style="animation-delay:${i*60}ms" stroke="${c}" d="M${x+3} 3L${x+19} 19M${x+19} 3L${x+3} 19"/>`}
  s.setAttribute('viewBox',`0 0 ${N*30-8} 22`);s.setAttribute('width',(N*30-8)*S);s.setAttribute('height',22*S);s.innerHTML=p});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add(t.matches('.stitch')?'go':'in');
  if(t.matches('[data-stagger]'))$$(':scope>*',t).forEach((c,i)=>{c.style.transitionDelay=i*70+'ms';c.classList.add('in')});
  if(t.matches('[data-count]'))count(t);io.unobserve(t)}}),{rootMargin:'0px 0px -8% 0px',threshold:.12});
$$('.rv,.hero,.stitch,[data-stagger],[data-count]').forEach(e=>io.observe(e));
$$('[data-stagger]>*').forEach(c=>c.classList.add('rv'));
function count(el){const to=+el.dataset.count,suf=el.dataset.suf||'',dur=1200,t0=performance.now();if(RM){el.textContent=to.toLocaleString('uk-UA').replace(/\s/g,' ')+suf;return}
  const f=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString('uk-UA').replace(/\s/g,' ')+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* hero screen cycle */
const cyc=$('[data-cycle]');
if(cyc&&!RM){const im=$$('img',cyc);let i=0;setInterval(()=>{if(d.hidden)return;im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')},3200)}

/* story (desktop sticky) */
const steps=$$('.step'),pimg=$$('.story .pin img'),bar=$('.prog i');
if(steps.length){
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=steps.indexOf(e.target);steps.forEach((s,j)=>s.classList.toggle('on',j===k));pimg.forEach((p,j)=>p.classList.toggle('on',j===k));if(bar)bar.style.transform=`scaleY(${(k+1)/steps.length})`}}),{rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(s=>so.observe(s));
  const sc=$('.steps'),dots=$$('.dots i');
  sc&&sc.addEventListener('scroll',()=>{const k=Math.round(sc.scrollLeft/(steps[0].offsetWidth+12));dots.forEach((x,j)=>x.classList.toggle('on',j===k))},{passive:true});
}

/* nav shadow + mobile bar */
const mb=$('.mbar'),hero=$('.hero,.doc-hero');
addEventListener('scroll',()=>{const y=scrollY;if(mb)mb.classList.toggle('show',y>(hero?hero.offsetHeight*.7:400)&&(innerHeight+y)<d.body.scrollHeight-220)},{passive:true});

/* pricing toggle */
const fmt=n=>Math.round(n).toLocaleString('uk-UA').replace(/\s/g,' ');
const pt=$$('[data-yr]');
const pr=()=>{const y=$('[data-yr="1"][aria-pressed=true]')!=null,a=$('#pAmt'),n=$('#pNote'),u=$('#pUnit');if(!a)return;
  a.textContent=fmt(y?333:399);u.textContent=L==='en'?'₴ / mo':'₴ / міс';
  n.textContent=y?(L==='en'?'3 990 ₴ once a year · 2 months free':'3 990 ₴ раз на рік · 2 місяці в подарунок'):(L==='en'?'Billed monthly · cancel anytime':'Щомісяця · скасувати можна будь-коли')};
pt.forEach(b=>b.addEventListener('click',()=>{pt.forEach(x=>x.setAttribute('aria-pressed',x===b));pr()}));pr();d.addEventListener('lang',pr);

/* calculator */
const cN=$('#cN'),cP=$('#cP');
const calc=()=>{if(!cN)return;const n=+cN.value,p=+cP.value,bk=n*p*.15,save=bk-399;
  [cN,cP].forEach(i=>i.style.setProperty('--p',((i.value-i.min)/(i.max-i.min)*100)+'%'));
  $('#cNv').textContent=n;$('#cPv').textContent=fmt(p)+' ₴';$('#cBk').textContent=fmt(bk)+' ₴';$('#cSave').textContent=(save>0?'+':'')+fmt(save)+' ₴'};
cN&&[cN,cP].forEach(i=>i.addEventListener('input',calc));calc();

/* toc */
const toc=$$('.toc a');
if(toc.length){const hs=toc.map(a=>$(a.getAttribute('href')));const to=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=hs.indexOf(e.target);toc.forEach((a,j)=>a.classList.toggle('on',j===k))}}),{rootMargin:'-20% 0px -70% 0px'});hs.forEach(h=>h&&to.observe(h))}

/* pointer tilt on hero phone (fine pointers only) */
const st=$('.stage');
if(st&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){const ph=$('.phone',st);let raf;
  st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{ph.style.transform=`translateX(-46%) perspective(1200px) rotateY(${x*8}deg) rotateX(${-y*6}deg)`})});
  st.addEventListener('pointerleave',()=>{ph.style.transform=''});ph.style.transition='transform .5s cubic-bezier(.23,1,.32,1)'}
})();
(()=>{const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* hero scroll progress */
const hx=$('[data-hx]');
const scrubs=$$('[data-scrub]');
let tk=false;const upd=()=>{tk=false;const vh=innerHeight;
 if(hx&&!RM){const p=Math.min(1,Math.max(0,scrollY/(vh*.8)));hx.style.setProperty('--p',p.toFixed(3))}
 if(!RM)scrubs.forEach(e=>{const r=e.getBoundingClientRect();const s=Math.min(1,Math.max(0,(vh-r.top)/(vh*.9)));e.style.setProperty('--s',s.toFixed(3))})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
if(hx)requestAnimationFrame(()=>hx.classList.add('in'));
/* live tickers */
const tm=$('[data-timer]');if(tm){let t=+tm.dataset.timer;setInterval(()=>{t=Math.max(0,t-1);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;tm.textContent=`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`},1000)}
const ag=$('[data-ago]');if(ag){let a=0;setInterval(()=>{a+=1;const en=(window.vlLang&&vlLang()==='en');ag.textContent=a<5?(en?'just now':'щойно'):(en?`${a} s ago`:`${a} с тому`);if(a>=59)a=0},1000)}
const inc=$('[data-inc]');if(inc&&!RM){let v=18560;setInterval(()=>{v+=[250,1900,600,2800][Math.floor(Math.random()*4)];inc.textContent=v.toLocaleString('uk-UA').replace(/\s/g,' ')+' ₴';inc.animate([{transform:'translateY(6px)',opacity:.3},{transform:'none',opacity:1}],{duration:500,easing:'cubic-bezier(.23,1,.32,1)'})},4200)}
/* tab viewer */
const tv=$('.tabs-v');if(tv){const bs=$$('[data-tab]',tv),ts=$$('.tv-t',tv),im=$$('.tv-ph img',tv);let k=0,timer;const DUR=4500;
 const go=(n,user)=>{k=n;bs.forEach((b,j)=>{b.setAttribute('aria-selected',j===n);const i=$('i',b);i.style.animation='none';i.offsetWidth;i.style.animation=''});ts.forEach((t,j)=>t.classList.toggle('on',j===n));im.forEach((x,j)=>x.classList.toggle('on',j===n));
  const b=bs[n];if(b&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollTo({left:b.offsetLeft-20,behavior:'smooth'});clearTimeout(timer);if(!RM)timer=setTimeout(()=>go((k+1)%bs.length),DUR)};
 bs.forEach((b,j)=>b.addEventListener('click',()=>go(j,1)));
 const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){go(k);o.disconnect()}},{threshold:.3});o.observe(tv)}
})();
/* live app inside device mockups */
(()=>{const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SRC='../index.html#free';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const devs=$$('.dev[data-live]');
const fit=dev=>{const sc=$('.dev-scr',dev);dev.style.setProperty('--k',(sc.clientWidth/390).toFixed(4))};
addEventListener('resize',()=>devs.forEach(fit));
const load=dev=>new Promise(res=>{const f=$('iframe',dev);if(f.dataset.ok)return res(true);fit(dev);
  try{sessionStorage.setItem('vlCoachOff','1')}catch(e){}
  f.addEventListener('load',()=>{let ok=false;try{ok=typeof f.contentWindow.go==='function'}catch(e){}
    if(ok){f.dataset.ok=1;try{const cd=f.contentDocument;const st=cd.createElement('style');st.textContent='#coach{display:none!important}';cd.head.appendChild(st)}catch(e){}setTimeout(()=>{dev.classList.add('is-live');res(true)},dev.dataset.live==='hero'?3600:400)}else res(false)},{once:true});
  f.src=SRC+(dev.dataset.live==='story'?'':'');});
const W=dev=>{try{return $('iframe',dev).contentWindow}catch(e){return null}};
async function tap(dev,sel){const w=W(dev);if(!w)return;const el=w.document.querySelector(sel);if(!el)return;
  const f=$('iframe',dev),k=f.getBoundingClientRect().width/390,r=el.getBoundingClientRect(),dot=$('.tapdot',dev);
  dot.style.left=(r.left+r.width/2)*k+'px';dot.style.top=(f.offsetTop+(r.top+r.height/2)*k)+'px';await sleep(460);
  dot.classList.remove('t');dot.offsetWidth;dot.classList.add('t');el.click();await sleep(500)}
const go=(dev,r)=>{const w=W(dev);if(w&&w.go){try{w.go(r)}catch(e){}}};
const scenes={
 async free(dev){go(dev,'free');await sleep(900);await tap(dev,'[data-mday="3"]');await sleep(500);await tap(dev,'[data-mday="5"]');const w=W(dev);await sleep(700);try{w.document.getElementById('sc').scrollTo({top:420,behavior:'smooth'})}catch(e){}},
 async offer(dev){go(dev,'offer');await sleep(1400);try{W(dev).document.getElementById('sc').scrollTo({top:380,behavior:'smooth'})}catch(e){}},
 async pay(dev){go(dev,'gpay-b1')},
 async news(dev){go(dev,'news');await sleep(1100);const w=W(dev);try{w.push(vlLang()==='en'?'Paid · 6 720 ₴':'Оплачено · 6 720 ₴',vlLang()==='en'?'Anna Boiko · Hot Tub Cabin, 11–13 Dec':'Анна Бойко · З чаном, 11–13 грудня','b4')}catch(e){}}};
let token=0;
async function heroLoop(dev){const my=++token;const seq=[['free',6200],['news',4800],['cal',4500],['money',4500]];
  while(my===token&&!dev.classList.contains('on')){for(const [s,t] of seq){if(my!==token||dev.classList.contains('on'))return;if(scenes[s])scenes[s](dev);else go(dev,s);await sleep(t)}}}
/* hero */
const hd=$('.dev[data-live="hero"]');
if(hd){const start=()=>load(hd).then(ok=>{if(ok&&!RM)heroLoop(hd)});
  if(d.readyState==='complete')setTimeout(start,900);else addEventListener('load',()=>setTimeout(start,900));
  $('[data-try]',hd).addEventListener('click',()=>{hd.classList.add('on');token++;$('iframe',hd).removeAttribute('tabindex')});}
/* story */
const sd=$('.dev[data-live="story"]');
if(sd&&matchMedia('(min-width:681px)').matches){let ready=false,cur=-1;const steps=$$('.step');const names=['free','offer','pay','news'];
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();load(sd).then(ok=>{ready=ok;if(ok&&cur>=0)scenes[names[cur]](sd)})}},{rootMargin:'600px 0px'});io.observe(sd);
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=steps.indexOf(e.target);if(k!==cur){cur=k;if(ready)scenes[names[k]](sd)}}}),{rootMargin:'-45% 0px -45% 0px'});steps.forEach(s=>so.observe(s));
  $('[data-try]',sd)}
d.addEventListener('lang',()=>devs.forEach(dev=>{const f=$('iframe',dev);if(f.dataset.ok){f.contentWindow.location.reload();f.addEventListener('load',()=>{try{const st=f.contentDocument.createElement('style');st.textContent='#coach{display:none!important}';f.contentDocument.head.appendChild(st)}catch(e){}},{once:true})}}));
})();
