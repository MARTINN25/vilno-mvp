(()=>{
const d=document,R=d.documentElement,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
R.classList.add('js');
const APP='https://martinn25.github.io/vilno-mvp/';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=()=>matchMedia('(max-width:680px)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fmt=n=>Math.round(n).toLocaleString('uk-UA').replace(/\s/g,' ');

/* app links */
$$('[data-app]').forEach(a=>{a.href=APP+'#'+a.dataset.app;a.target='_blank';a.rel='noopener'});

/* language */
let L='uk';try{L=localStorage.getItem('vlLang')==='en'?'en':'uk'}catch(e){}
const setLang=l=>{L=l;try{localStorage.setItem('vlLang',l)}catch(e){}R.lang=l==='en'?'en':'uk';
  $$('[data-en]').forEach(e=>{if(e.dataset.uk==null)e.dataset.uk=e.innerHTML;e.innerHTML=l==='en'?e.dataset.en:e.dataset.uk});
  $$('[data-en-al]').forEach(e=>{if(e.dataset.ukAl==null)e.dataset.ukAl=e.getAttribute('aria-label');e.setAttribute('aria-label',l==='en'?e.dataset.enAl:e.dataset.ukAl)});
  $$('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===l));
  if(d.body.dataset.titleEn){if(!d.body.dataset.titleUk)d.body.dataset.titleUk=d.title;d.title=l==='en'?d.body.dataset.titleEn:d.body.dataset.titleUk}
  $$('img[data-shot]').forEach(i=>{i.src=`img/${L}-${i.dataset.shot}.webp`});d.dispatchEvent(new Event('lang'))};
$$('[data-setlang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.setlang)));
if(L==='en')setLang('en');
const en=()=>L==='en';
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
  if(t.matches('[data-stagger]'))$$(':scope>*',t).forEach((c,i)=>{c.style.transitionDelay=i*70+'ms';c.classList.add('in')});io.unobserve(t)}}),{rootMargin:'0px 0px -8% 0px',threshold:.12});
$$('.rv,.hero,.stitch,[data-stagger]').forEach(e=>io.observe(e));
$$('[data-stagger]>*').forEach(c=>c.classList.add('rv'));

/* hero static cycle (fallback) */
const cyc=$('[data-cycle]');let cycT;
if(cyc&&!RM){const im=$$('img',cyc);let i=0;cycT=setInterval(()=>{if(d.hidden)return;im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')},3200)}

/* scroll-linked vars */
const hx=$('[data-hx]'),scrubs=$$('[data-scrub]'),mb=$('.mbar'),hero=$('.hero,.doc-hero');let tk=false;
const upd=()=>{tk=false;const vh=innerHeight,y=scrollY;
  if(hx&&!RM)hx.style.setProperty('--p',Math.min(1,Math.max(0,y/(vh*.8))).toFixed(3));
  if(!RM)scrubs.forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty('--s',Math.min(1,Math.max(0,(vh-r.top)/(vh*.9))).toFixed(3))});
  if(mb)mb.classList.toggle('show',y>(hero?hero.offsetHeight*.6:400)&&(vh+y)<d.body.scrollHeight-260)};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
if(hx)requestAnimationFrame(()=>hx.classList.add('in'));

/* ribbon tickers */
const tm=$('[data-timer]');if(tm){let t=+tm.dataset.timer;setInterval(()=>{t=t>0?t-1:11519;const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;tm.textContent=`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`},1000)}
const ag=$('[data-ago]');if(ag){let a=0;setInterval(()=>{a=(a+1)%60;ag.textContent=a<5?(en()?'just now':'щойно'):(en()?`${a} s ago`:`${a} с тому`)},1000)}
const inc=$('[data-inc]');if(inc&&!RM){let v=18560;setInterval(()=>{if(d.hidden)return;v+=[250,1900,600,2800][Math.floor(Math.random()*4)];if(v>60000)v=18560;inc.textContent=fmt(v)+' ₴';inc.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.23,1,.32,1)'})},4200)}

/* pricing */
const pt=$$('[data-yr]');
const pr=()=>{const y=$('[data-yr="1"][aria-pressed=true]')!=null,a=$('#pAmt'),n=$('#pNote'),u=$('#pUnit');if(!a)return;
  a.textContent=fmt(y?416:499);u.textContent=en()?'₴ / mo':'₴ / міс';
  n.textContent=y?(en()?'4 990 ₴ once a year · 2 months free':'4 990 ₴ раз на рік · 2 місяці в подарунок'):(en()?'Billed monthly · cancel anytime':'Щомісяця · скасувати можна будь-коли')};
pt.forEach(b=>b.addEventListener('click',()=>{pt.forEach(x=>x.setAttribute('aria-pressed',x===b));pr()}));pr();d.addEventListener('lang',pr);
const cN=$('#cN'),cP=$('#cP');
const calc=()=>{if(!cN)return;const n=+cN.value,p=+cP.value,bk=n*p*.15,save=bk-499;
  [cN,cP].forEach(i=>i.style.setProperty('--p',((i.value-i.min)/(i.max-i.min)*100)+'%'));
  $('#cNv').textContent=n;$('#cPv').textContent=fmt(p)+' ₴';$('#cBk').textContent=fmt(bk)+' ₴';$('#cSave').textContent=(save>0?'+':'')+fmt(save)+' ₴'};
cN&&[cN,cP].forEach(i=>i.addEventListener('input',calc));calc();
const toc=$$('.toc a');
if(toc.length){const hs=toc.map(a=>$(a.getAttribute('href')));const to=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=hs.indexOf(e.target);toc.forEach((a,j)=>a.classList.toggle('on',j===k))}}),{rootMargin:'-20% 0px -70% 0px'});hs.forEach(h=>h&&to.observe(h))}

/* ================= live device demos ================= */
const SRC=(/github\.io$/.test(location.hostname)||location.port==='8765')?'../index.html#free':'app.html#free';
const fit=dev=>{const sc=$('.dev-scr',dev);if(sc&&sc.clientWidth)dev.style.setProperty('--k',(sc.clientWidth/390).toFixed(4))};
addEventListener('resize',()=>$$('.dev').forEach(fit));
const hideCoach=f=>{try{const st=f.contentDocument.createElement('style');st.textContent='#coach{display:none!important}';f.contentDocument.head.appendChild(st)}catch(e){}};
const load=dev=>new Promise(res=>{const f=$('iframe',dev);if(!f||MOB()||(navigator.connection&&navigator.connection.saveData))return res(false);if(f.dataset.ok)return res(true);fit(dev);
  let done=false;const fin=ok=>{if(done)return;done=true;res(ok)};setTimeout(()=>fin(false),15000);
  f.addEventListener('load',()=>{let ok=false;try{ok=typeof f.contentWindow.go==='function'}catch(e){}
    if(ok){f.dataset.ok=1;hideCoach(f);fit(dev);setTimeout(()=>{dev.classList.add('is-live');fin(true)},dev.dataset.live==='hero'?3500:500)}else fin(false)},{once:true});
  f.src=SRC});
const W=dev=>{try{const w=$('iframe',dev).contentWindow;return w&&w.go?w:null}catch(e){return null}};
const go=(dev,r)=>{const w=W(dev);if(w)try{w.go(r)}catch(e){}};
async function tap(dev,sel){const w=W(dev);if(!w)return;const el=w.document.querySelector(sel);if(!el)return;
  const f=$('iframe',dev),k=f.getBoundingClientRect().width/390,r=el.getBoundingClientRect(),dot=$('.tapdot',dev);
  dot.style.left=(r.left+r.width/2)*k+'px';dot.style.top=(f.offsetTop+(r.top+r.height/2)*k)+'px';await sleep(420);
  dot.classList.remove('t');void dot.offsetWidth;dot.classList.add('t');el.click();await sleep(480)}
const scr=(dev,top)=>{const w=W(dev);try{w.document.getElementById('sc').scrollTo({top,behavior:'smooth'})}catch(e){}};
const push=dev=>{const w=W(dev);try{w.push(en()?'Paid · 6 720 ₴':'Оплачено · 6 720 ₴',en()?'Anna Boiko · Hot Tub Cabin, 11–13 Dec':'Анна Бойко · З чаном, 11–13 грудня','b4')}catch(e){}};
const LIVE={
 async free(dev){go(dev,'free');scr(dev,0);await sleep(800);await tap(dev,'[data-mday="3"]');await sleep(350);await tap(dev,'[data-mday="5"]');await sleep(600);scr(dev,430)},
 async offer(dev){go(dev,'offer');await sleep(1300);scr(dev,360);await sleep(1800);scr(dev,0)},
 async pay(dev){go(dev,'gpay-b1')},
 async news(dev){go(dev,'news');await sleep(1000);push(dev)},
 async cal(dev){go(dev,'cal')},async money(dev){go(dev,'money')}};

/* static fallback effects on screenshots */
const FX={free:{tap:[[25,60.8],[37.5,60.8]]},offer:{send:1},pay:{timer:1},news:{push:1}};
let fxTok=0;
async function fxScene(dev,name){const fx=$('.fx',dev);if(!fx)return;const my=++fxTok;fx.className='fx';void fx.offsetWidth;const c=FX[name]||{};
  if(c.tap){const dot=$('.fxdot',fx);await sleep(600);for(const [x,y] of c.tap){if(my!==fxTok)return;dot.style.left=x+'%';dot.style.top=y+'%';dot.classList.remove('t');void dot.offsetWidth;dot.classList.add('t');await sleep(950)}if(my===fxTok)fx.classList.add('s-sel')}
  if(c.send){await sleep(900);if(my===fxTok)fx.classList.add('s-send')}
  if(c.timer)fx.classList.add('s-timer');
  if(c.push){await sleep(900);if(my===fxTok)fx.classList.add('s-push')}}
const t2=$('.tick2');if(t2){let s=191;setInterval(()=>{s=s>0?s-1:191;t2.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`},1000)}

/* hero static fx */
const hfx=$('.dev[data-live="hero"] .dev-cyc');
/* hero */
const hd=$('.dev[data-live="hero"]');let htok=0;
if(hd){const loop=async()=>{const my=++htok;const seq=[['free',6000],['news',4600],['cal',4200],['money',4200]];
    while(my===htok&&!hd.classList.contains('on')){for(const [s,t] of seq){if(my!==htok||hd.classList.contains('on'))return;LIVE[s](hd);await sleep(t)}}};
  const start=()=>load(hd).then(ok=>{if(ok){clearInterval(cycT);if(!RM)loop()}});
  if(d.readyState==='complete')setTimeout(start,700);else addEventListener('load',()=>setTimeout(start,700));
  const tb=$('[data-try]',hd);tb&&tb.addEventListener('click',()=>{hd.classList.add('on');htok++;$('iframe',hd).removeAttribute('tabindex')})}

/* story: real screen recordings */
const story=$('.story');
if(story){const steps=$$('.step',story),vids=$$('.st-v',story),segs=$$('[data-seg]',story),bar=$('.prog i',story);let cur=-1,vis=false,hold;
  const set=k=>{cur=k;steps.forEach((s,j)=>s.classList.toggle('on',j===k));
    vids.forEach((v,j)=>{if(j===k){v.classList.add('on');try{v.currentTime=0}catch(e){}if(vis)v.play().catch(()=>{})}else{v.classList.remove('on');v.pause()}});
    const v=vids[k];const dur=(v&&v.duration&&isFinite(v.duration)?v.duration:6)+.8;
    segs.forEach((s,j)=>{s.classList.toggle('done',j<k);s.classList.toggle('on',j===k);s.style.setProperty('--d',dur+'s');const i=$('i',s);i.style.animation='none';void i.offsetWidth;i.style.animation=''});
    if(bar)bar.style.transform=`scaleY(${(k+1)/steps.length})`};
  vids.forEach((v,j)=>v.addEventListener('ended',()=>{if(j===cur&&MOB()&&vis){clearTimeout(hold);hold=setTimeout(()=>set((cur+1)%vids.length),800)}}));
  segs.forEach((b,j)=>b.addEventListener('click',()=>set(j)));
  let sx=0;story.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  story.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50&&MOB())set((cur+(dx<0?1:-1)+4)%4)},{passive:true});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){vids.forEach(v=>{if(v.preload!=='auto')v.preload='auto'});if(cur<0)set(0);else if(vids[cur])vids[cur].play().catch(()=>{})}else vids.forEach(v=>v.pause())},{threshold:.35}).observe(story);
  const dev=$('.pin .dev',story);let st=false;
  const pick=()=>{st=false;if(MOB()||!vis)return;const r=dev.getBoundingClientRect(),mid=r.top+r.height/2;let best=0,bd=1e9;
    steps.forEach((s,j)=>{const q=s.getBoundingClientRect(),c=q.top+q.height/2,dd=Math.abs(c-mid);if(dd<bd){bd=dd;best=j}});if(best!==cur)set(best)};
  addEventListener('scroll',()=>{if(!st){st=true;requestAnimationFrame(pick)}},{passive:true});addEventListener('resize',pick);}
/* hero video: pause when off-screen */
const hv=$('.hero-dev video');if(hv){new IntersectionObserver(es=>{es[0].isIntersecting?hv.play().catch(()=>{}):hv.pause()}).observe(hv)}
d.addEventListener('lang',()=>$$('video[data-vid]').forEach(v=>{const on=!v.paused;v.src=`vid/${L}-${v.dataset.vid}.mp4`;v.poster=`vid/${L}-${v.dataset.vid}.jpg`;if(on)v.play().catch(()=>{})}));
if(L==='en')$$('video[data-vid]').forEach(v=>{v.src=`vid/en-${v.dataset.vid}.mp4`;v.poster=`vid/en-${v.dataset.vid}.jpg`});

/* tab viewer */
const tv=$('.tabs-v');if(tv){const bs=$$('[data-tab]',tv),ts=$$('.tv-t',tv),im=$$('.tv-ph img',tv);let k=0,timer;const DUR=4500;
 const goT=n=>{k=n;bs.forEach((b,j)=>{b.setAttribute('aria-selected',j===n);const i=$('i',b);i.style.animation='none';void i.offsetWidth;i.style.animation=''});ts.forEach((t,j)=>t.classList.toggle('on',j===n));im.forEach((x,j)=>x.classList.toggle('on',j===n));
  const b=bs[n],pp=b.parentNode;if(pp.scrollWidth>pp.clientWidth)pp.scrollTo({left:b.offsetLeft-pp.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});clearTimeout(timer);if(!RM)timer=setTimeout(()=>goT((k+1)%bs.length),DUR)};
 bs.forEach((b,j)=>b.addEventListener('click',()=>goT(j)));
 new IntersectionObserver(es=>{if(es[0].isIntersecting)goT(k);else clearTimeout(timer)},{threshold:.35}).observe(tv)}

d.addEventListener('lang',()=>$$('.dev iframe').forEach(f=>{if(f.dataset.ok){f.contentWindow.location.reload();f.addEventListener('load',()=>hideCoach(f),{once:true})}}));
})();
(()=>{const mb=document.querySelector('.mbar');if(!mb)return;const zones=[...document.querySelectorAll('#how,#features')];const on=new Set();
new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));mb.classList.toggle('away',on.size>0)},{rootMargin:'-30% 0px -30% 0px'}).observe&&zones.forEach(z=>new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));mb.classList.toggle('away',on.size>0)},{rootMargin:'-35% 0px -35% 0px'}).observe(z))})();

(()=>{const z=document.querySelector('[data-fz]');if(!z)return;
const pin=z.querySelector('.fz-pin'),scr=z.querySelector('.fz-dev .dev-scr'),ring=z.querySelector('.fz-ring'),ln=z.querySelector('.fz-ln'),call=z.querySelector('.fz-call'),
 tx=[...z.querySelectorAll('.fz-t')],im=[...z.querySelectorAll('.fz-dev .dev-cyc img')],cs=[...z.querySelectorAll('.fz-c')],ds=[...z.querySelectorAll('.fz-dots i')];
const R=cs.map(c=>c.dataset.r.split(',').map(Number)),n=cs.length;let cur=-1;
const place=()=>{if(cur<0)return;const r=R[cur],c=cs[cur];
 ring.style.left=r[0]*100+'%';ring.style.top=r[1]*100+'%';ring.style.width=(r[2]-r[0])*100+'%';ring.style.height=(r[3]-r[1])*100+'%';
 if(innerWidth<=860){ln.style.opacity=0;cs.forEach(x=>x.style.top='');return}
 const p=pin.getBoundingClientRect(),s=scr.getBoundingClientRect(),k=call.getBoundingClientRect(),y=s.top-p.top+(r[1]+r[3])/2*s.height,x0=s.left-p.left+r[2]*s.width+8;
 cs.forEach((x,j)=>{const q=R[j];x.style.top=(s.top-k.top+(q[1]+q[3])/2*s.height)+'px'});
 ln.style.opacity=1;ln.style.top=y+'px';ln.style.left=x0+'px';ln.style.width=Math.max(0,k.left-p.left-x0-14)+'px'};
const show=i=>{if(i===cur)return;cur=i;const f=+cs[i].dataset.f;
 cs.forEach((x,j)=>x.classList.toggle('on',j===i));tx.forEach((x,j)=>x.classList.toggle('on',j===f));im.forEach((x,j)=>x.classList.toggle('on',j===f));ds.forEach((x,j)=>x.classList.toggle('on',j===f));place()};
const upd=()=>{const r=z.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
 show(Math.floor(Math.max(0,Math.min(.9999,-r.top/(z.offsetHeight-vh)))*n))};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{place();upd()});show(0);upd();setTimeout(place,400)})();

document.querySelectorAll('.faq').forEach(f=>f.addEventListener('toggle',e=>{const d=e.target;if(d.open)f.querySelectorAll('details[open]').forEach(o=>{if(o!==d)o.open=false})},true));

(()=>{const c=document.querySelector('.hz-card');if(!c)return;let t=false;const f=()=>{t=false;c.style.setProperty('--hp',Math.min(1,Math.max(0,scrollY/(innerHeight*.75))).toFixed(3))};addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(f)}},{passive:true});f()})();
