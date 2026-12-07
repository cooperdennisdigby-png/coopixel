/* COOPixel site script: scroll scenes, examples, steps, questions, logo click and the contact form. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const IMG={dental:'assets/dental-hero.jpg',restaurant:'assets/restaurant-hero.jpg',optometry:'assets/optometry-hero.jpg'};
/* phones and tablets get a lighter version of the effects (same design, less work per frame) */
const LITE=matchMedia('(pointer:coarse)').matches||innerWidth<760;
if(LITE)document.documentElement.classList.add('lite');
/* phones (under 900px, set in index.html): no 3D logo, no held scenes, no scroll-driven effects; the page scrolls normally */
const PH=document.documentElement.classList.contains('ph');
if(PH){document.body.classList.add('nogl');
 /* a small box for the logo: the flat logo shows first, then the light 3D logo takes its place */
 const fb=$('.fallback'),g=$('#gl'),w=document.createElement('div');w.className='glph';fb.before(w);w.append(g,fb)}
/* scroll progress through a held scene. It is measured against the scene's own screen-high panel, not the
   browser window, so phone address bars sliding in and out don't make the animation jump. */
const stH=new Map();
const stickOf=el=>{if(!stH.has(el)){const s=el.querySelector('.sticky');stH.set(el,s?s.offsetHeight:innerHeight)}return stH.get(el)};
addEventListener('resize',()=>stH.clear());
const prog=el=>{const r=el.getBoundingClientRect(),h=r.height-stickOf(el);return h>0?clamp(-r.top/h):0};
window.CPX={clamp,seg,ease,prog,RM,FINE,LITE,PH,introP:0};

/* ---- demo site content ---- */
const BIZ={
 restaurant:{name:'The Violet Fork Bistro',old:['THE VIOLET FORK BISTRO','Home | Dinner_Menu_FINAL.pdf | Catering | Map | Contact','Welcome to The Violet Fork Bistro. Click below to download our printable PDF menu or call for seating.','CLICK HERE for our menu (PDF, 4.2 MB)','<b>Hours:</b> please call<br><br><u>Email us</u> for catering','Best viewed at 800 x 600'],
  bg:'#181412',fg:'#FAF7F2',k:'#E3B079',btn:'#C98A4B',btnFg:'#181412',kick:'Wood-fired kitchen · Neighbourhood café',h:'Fresh plates, warm evenings, walk-ins welcome.',p:'Seasonal menu, local coffee and a table waiting for you.',b1:'Book a table',b2:'View menu',links:['Menu','Hours','Location'],strip:['Menu that works on phones','Hours and directions','Easy booking'],full:true},
 dental:{name:'Smile Lane Dental',old:['SMILE LANE DENTAL','Home | About Us | Services | Patient Forms | Contact','Welcome to Smile Lane Dental. Download printable PDF patient forms before calling during office hours.','CLICK HERE for patient forms','<b>New patients:</b> see forms page<br><br><u>Directions</u>','Site under construction'],
  bg:'#FBFBF9',fg:'#14231F',k:'#2D7366',btn:'#1F4E46',btnFg:'#fff',kick:'Accepting new patients',h:'Gentle, modern dentistry for the whole family.',p:'Calm family checkups, cleanings and emergency care with direct billing.',b1:'Book appointment',b2:'Call clinic',links:['Services','New patients','Insurance'],strip:['Emergency care','Direct insurance billing','Family dentistry']},
 optometry:{name:'Purple Pine Eyecare',old:['PURPLE PINE EYECARE','Home | Doctors | Vision Care | Glasses | Map','Welcome to Purple Pine Eyecare. Browse the menu above for general clinic and vision information.','CLICK HERE to learn more','<b>Exams:</b> call to book<br><br><u>Our doctors</u>','Best viewed in a desktop browser'],
  bg:'#FAF8F4',fg:'#231F1D',k:'#7A5E42',btn:'#2C2623',btnFg:'#fff',kick:'Independent optometry',h:'Thorough eye exams and hand-picked eyewear.',p:'Vision care for all ages, contact lens fittings and direct insurance billing.',b1:'Book eye exam',b2:'Insurance info',links:['Eye exams','Contact lenses','Eyewear'],strip:['Eye exams','Contact lenses','Optical frames'],flip:true}
};
const ORDER=['dental','restaurant','optometry'];
const esc=s=>s.replace(/&(?![a-z#0-9]+;)/g,'&amp;');
function oldHtml(b){const o=BIZ[b].old;return `
 <div class="j o-title" data-x="22">${esc(o[0])}</div>
 <div class="j o-nav" data-x="40">${esc(o[1])}</div>
 <div class="j o-ban" data-x="30">[ banner_image_large.jpg ]</div>
 <div class="j o-side" data-x="82">${o[4]}</div>
 <div class="j o-txt" data-x="34">${esc(o[2])}</div>
 <div class="j o-best" data-x="84">${o[5]}</div>
 <div class="j o-click" data-x="16">${o[3]}</div>
 <div class="j o-foot" data-x="55">Copyright 2011 · Last updated: a long time ago</div>`}
function newHtml(b){const d=BIZ[b];const btn=(t,solid)=>`<span class="n-btn" style="${solid?`background:${d.btn};color:${d.btnFg}`:`background:transparent;color:${d.full?'#fff':d.btn};box-shadow:inset 0 0 0 1.5px ${d.full?'rgba(255,255,255,.5)':d.btn+'55'}`}">${t}</span>`;
 const nav=`<div class="n-nav nb" data-x="50" style="background:${d.full?'rgba(20,17,15,.55)':'#fff'};color:${d.fg};${d.full?'':'border-bottom:1px solid #eee'}"><strong style="color:${d.full?'#F5E6D3':d.fg}">${esc(d.name)}</strong><div class="n-links" style="color:${d.full?'#D6C7B8':'#5b6662'}">${d.links.map(l=>`<span>${l}</span>`).join('')}${btn(d.b1,1)}</div></div>`;
 const copy=`<div class="n-k" style="color:${d.k}">${d.kick}</div><div class="n-h" style="color:${d.full?'#fff':d.fg}">${d.h}</div><div class="n-p" style="color:${d.full?'#E8DFD6':'#56615d'}">${d.p}</div><div style="display:flex;gap:12px;margin-top:24px">${btn(d.b1,1)}${btn(d.b2,0)}</div>`;
 const strip=`<div class="n-strip nb" data-x="50" style="background:${d.full?'#1F1A17':'#F2F4F1'};color:${d.full?'#D6C7B8':d.fg}">${d.strip.map(s=>`<span>${s}</span>`).join('')}</div>`;
 if(d.full)return `<div class="layer" style="background:${d.bg}"><div class="n-img" style="inset:0;background-image:url(${IMG[b]})"></div><div class="layer" style="background:linear-gradient(90deg,rgba(18,14,12,.92) 0%,rgba(18,14,12,.6) 50%,rgba(18,14,12,.1) 100%)"></div>${nav}<div class="nb" data-x="25" style="position:absolute;left:48px;top:150px;width:470px">${copy}</div>${strip}</div>`;
 const L=d.flip?'left:500px':'left:48px',I=d.flip?'left:0;width:460px':'left:500px;right:0';
 return `<div class="layer" style="background:${d.bg}">${nav}<div class="n-img nb" data-x="${d.flip?20:75}" style="${I};top:64px;bottom:52px;background-image:url(${IMG[b]})"></div><div class="nb" data-x="${d.flip?75:25}" style="position:absolute;${L};top:140px;width:420px">${copy}</div>${strip}</div>`}
function phoneHtml(b){const d=BIZ[b];return `<div class="layer" style="background:${d.bg}">
 <div class="n-nav" style="height:58px;padding:0 18px;background:${d.full?'#14110F':'#fff'};border-bottom:1px solid ${d.full?'#2a2420':'#eee'}"><strong style="font-size:15px;color:${d.full?'#F5E6D3':d.fg}">${esc(d.name)}</strong><span class="n-btn" style="padding:8px 12px;font-size:13px;background:${d.btn};color:${d.btnFg}">${d.b1.split(' ')[0]}</span></div>
 <div class="n-img" style="left:0;right:0;top:58px;height:300px;background-image:url(${IMG[b]})"></div>
 <div style="position:absolute;left:22px;right:22px;top:384px"><div class="n-k" style="color:${d.k}">${d.kick}</div><div class="n-h" style="font-size:31px;color:${d.full?'#fff':d.fg}">${d.h}</div><div class="n-p" style="font-size:15.5px;color:${d.full?'#D6C7B8':'#56615d'}">${d.p}</div>
 <div style="display:grid;gap:10px;margin-top:20px"><span class="n-btn" style="text-align:center;padding:15px;background:${d.btn};color:${d.btnFg}">${d.b1}</span><span class="n-btn" style="text-align:center;padding:15px;color:${d.full?'#fff':d.btn};box-shadow:inset 0 0 0 1.5px ${d.full?'rgba(255,255,255,.45)':d.btn+'55'}">${d.b2}</span></div></div></div>`}

const fit=new ResizeObserver(es=>es.forEach(e=>e.target.style.setProperty('--s',e.contentRect.width/(+e.target.dataset.w))));
const words=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');return [...el.children]};

/* ---- intro text ---- */

const intro=$('#intro'),veil=$('#veil'),copy=$('#copy'),inside=$('#inside'),hint=$('#hint'),iws=$$('#inside .iw'),sq=$('#inside .sq'),isub=$('#inside .isub');
let subIn=0;
function introDom(p){
 const o=seg(p,0,.14);copy.style.opacity=1-o;copy.style.filter=o>0&&!LITE?`blur(${o*6}px)`:'';copy.style.translate=`${-o*60}px 0`;copy.style.visibility=o>=1?'hidden':'visible';
 hint.style.opacity=1-seg(p,0,.04);hint.style.visibility=p>.04?'hidden':'';veil.style.opacity=1-o;
 /* the line builds word by word as you scroll, then the little square lands as its full stop */
 iws.forEach((w,i)=>{const k=ease(seg(p,.74+i*.014,.79+i*.014));w.style.opacity=k;w.style.transform=`translateY(${(1-k)*.45}em) rotateX(${(1-k)*-40}deg)`;w.style.filter=k<1&&!LITE?`blur(${(1-k)*8}px)`:''});
 const d=seg(p,.84,.875),pop=d<=0?0:1+Math.sin(d*Math.PI)*.45*(1-d);sq.style.transform=`scale(${d<=0?0:Math.min(1,d*1.6)*pop}) rotate(${(1-d)*-90}deg)`;
 subIn=ease(seg(p,.86,.9));
 document.getElementById('wash').style.opacity=seg(p,.7,.78);
}

/* ---- bridge: the line rides up as the rebuild scene rises, and a stream of little
   squares pours from its full stop down onto the old website ---- */
/* on phones the line simply sits in the page, between the homepage and the rebuild scene */
if(PH)intro.after(inside);else document.body.appendChild(inside);
const PZC=PH?[]:['#3B0764','#7C3AED','#A855F7','#C084FC','#4C1D95','#A855F7','#7C3AED','#C084FC','#3B0764','#A855F7','#7C3AED','#4C1D95','#C084FC','#A855F7'];
const pzs=PZC.map((c,i)=>{const e=document.createElement('i');e.className='pz';e.style.background=i===0?'linear-gradient(145deg,#C084FC,#A855F7 55%,#7E22CE)':c;e.setAttribute('aria-hidden','true');document.body.appendChild(e);return e});
function bridge(ip,hp){
 const sr=scene.getBoundingClientRect(),g=clamp(1-sr.top/innerHeight);
 const up=ease(g),lift=ease(seg(hp,0,.12));
 const vis=ip>.6&&hp<.16;inside.style.visibility=vis?'visible':'hidden';
 inside.style.opacity=1-seg(hp,.03,.12);
 inside.style.transform=`translateY(-50%) translateY(${-(up*21+lift*10)}vh) scale(${1-.32*up-.08*lift})`;
 isub.style.opacity=subIn*(1-seg(g,.1,.55));isub.style.transform=`translateY(${(1-subIn)*12}px)`;
 /* the full stop swells, breaks loose and falls; the other squares peel out of the same
    spot one after another, follow it down in a chain, then fan out across the old site */
 if(g>0&&vis){
  const sw=ease(seg(g,.04,.18)),gone=g>.2&&g<.9,back=seg(g,.9,.97);
  if(gone){sq.style.opacity=0}
  else if(g>=.9){sq.style.opacity=1;const pb=1+Math.sin(back*Math.PI)*.5;sq.style.transform=`scale(${back*pb})`}
  else{sq.style.opacity=1;sq.style.transform=`scale(${1+sw*.8}) rotate(${Math.sin(sw*Math.PI*3)*12*sw}deg)`;sq.style.boxShadow=`0 0 0 ${sw*.12}em rgba(168,85,247,${.25*sw}),0 .08em .16em -.04em rgba(126,34,206,.55)`}
 }else{sq.style.opacity=1;sq.style.boxShadow=''}
 const ar=sq.getBoundingClientRect(),br=desk.getBoundingClientRect(),n=pzs.length;
 const sIn=1-.32*up-.08*lift,ps=parseFloat(getComputedStyle(sq.parentElement).fontSize)*.2*sIn;
 const ax=ar.left+ar.width/2,ay=ar.top+ar.height/2;
 const u=seg(g,.2,.86);
 pzs.forEach((e,i)=>{
  const t=clamp(u*1.5-i*.035);
  if(t<=0||t>=1||!vis||g<.2){e.style.opacity=0;return}
  const lx=i===0?br.left+br.width*.5:br.left+br.width*(.08+.84*((i*5)%n)/(n-1)),ly=br.top+4;
  const fx=t*t,fy=Math.pow(t,1.6);
  const x=ax+(lx-ax)*fx,y=ay+(ly-ay)*fy;
  const land=seg(t,.86,1);
  const sc=(i===0?1.8-.5*t:1-.35*t)*(1+Math.sin(land*Math.PI)*.6);
  e.style.width=e.style.height=ps+'px';
  e.style.opacity=Math.min(1,t*14)*(1-land);
  e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${t*t*(i%2?160:-160)}deg) scale(${sc})`;
 });
}

/* ---- rebuild scene ---- */
$('#oldS').innerHTML=oldHtml('restaurant');$('#newS').innerHTML=newHtml('restaurant');$('#phoneS').innerHTML=phoneHtml('restaurant');
$('#scan').innerHTML=Array.from({length:16},(_,i)=>`<s style="top:${3+i*6.1+((i*37)%5)}%;transform:translateX(${((i*53)%3-1)*9}px)"></s>`).join('');
const junk=$$('#oldS .j').map((el,i)=>({el,x:+el.dataset.x,dx:(i%2?1:-1)*(60+i*14),dy:-30-(i*23)%60,r:(i%2?1:-1)*(8+i*3)}));
const nb=$$('#newS .nb').map(el=>({el,x:+el.dataset.x}));
const tags=$$('.tag'),caps=$$('.cap'),dots=$$('#dots i');
const rig=$('#rig'),desk=$('#desk'),phone=$('#phone'),scan=$('#scan'),newS=$('#newS');
let lastCap=-2;
function hero(p){
 const t0=ease(seg(p,0,.14)),t3=ease(seg(p,.72,.88));
 if(!PH)rig.style.transform=`translate(-50%,-50%) translateY(${18*(1-t0)}vh) rotateX(${28*(1-t0)}deg) scale(${.78+.22*t0})`;
 rig.style.opacity=.75+.25*seg(p,0,.08);
 desk.style.transform=`translateX(${-7*t3}%) rotateY(${11*t3}deg) scale(${1-.08*t3})`;
 phone.style.opacity=seg(p,.72,.8);
 phone.style.transform=`translate3d(${(1-t3)*80}%,${(1-t3)*18}%,${70*t3}px) rotateY(${-26+14*t3}deg)`;
 const out=seg(p,.42,.47);
 tags.forEach((t,i)=>{const a=ease(seg(p,.18+i*.06,.24+i*.06));t.style.opacity=a*(1-out);t.style.transform=`scale(${.7+.3*a}) translateY(${(1-a)*10}px)`});
 const x=seg(p,.46,.7)*112-6;
 scan.style.left=x+'%';scan.style.opacity=x>-4&&x<104?1:0;
 newS.style.clipPath=`inset(0 ${clamp(100-x,0,100)}% 0 0)`;
 junk.forEach(j=>{const l=ease(clamp((x-j.x)/22));j.el.style.transform=`translate(${j.dx*l}px,${j.dy*l}px) rotate(${j.r*l}deg) scale(${1+.35*l})`;j.el.style.opacity=1-l});
 nb.forEach(n=>{const l=ease(clamp((x-n.x+6)/16));n.el.style.transform=`translateY(${(1-l)*22}px)`;n.el.style.opacity=.2+.8*l});
 const c=p<.06?-1:p<.28?0:p<.46?1:p<.76?2:3;
 if(c!==lastCap){lastCap=c;caps.forEach((e,i)=>e.classList.toggle('on',i===c));dots.forEach((e,i)=>e.classList.toggle('on',i===c))}
}

$$('.screen').forEach(s=>fit.observe(s));
/* ---- examples, new: nothing holds the screen; the switch/auto play shows the change, and the handle can also be slid ---- */
{const stage=$('#ex2s'),pills=$('#ex2p'),sec=$('#examples');let cur=0,seen=false,auto=null,touched=false,cp=100;
 const frame=(b,which)=>`<div class="desk"><div class="chrome"><i></i><i></i><i></i><span>${esc(BIZ[b].name)} · Demo</span></div><div class="screen" data-w="960">${which!=='old'?`<div class="site">${newHtml(b)}</div>`:''}${which!=='new'?`<div class="before"${which==='old'?'':' style="clip-path:inset(0 0 0 0)"'}><div class="site"><div class="layer old">${oldHtml(b)}</div></div></div>`:''}${which==='both'?'<div class="sweep"></div><div class="ex2h" role="slider" tabindex="0" aria-label="Slide between the old website and the rebuild" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><span class="gl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 7l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Slide</b><svg viewBox="0 0 24 24"><path d="M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><span class="tag2 o">Old website</span><span class="tag2 n" style="opacity:0">COOPixel rebuild</span>':''}</div></div>`;
 pills.innerHTML=ORDER.map((b,i)=>`<button type="button" aria-pressed="false">${esc(BIZ[b].name)}<em>Demo</em></button>`).join('');
 /* show the old site (p=100) or the rebuild (p=0); the column of squares sweeps across as it changes */
 /* show the old site (p=100) or the rebuild (p=0). Animated changes are one smooth eased wipe drawn frame by frame,
    so the picture, the line and the handle always move together */
 let tw=0;
 const edge=W=>W<600?30:66;
 addEventListener('resize',()=>{if($('.ex2h',stage))paint(cp)});
 const paint=p=>{const bf=$('.before',stage),hd=$('.ex2h',stage);
  const sc=bf.parentNode,W=sc.clientWidth,m=edge(W),x=W*p/100,g=m+(W-2*m)*p/100;
  bf.style.clipPath=`inset(0 ${W-x}px 0 0)`;sc.style.setProperty('--p',x+'px');sc.style.setProperty('--d',(g-x)+'px');
  hd.setAttribute('aria-valuenow',Math.round(p));hd.classList.toggle('end',p<.4||p>99.6);cp=p;
  $('.tag2.o',stage).style.opacity=p>8?1:0;$('.tag2.n',stage).style.opacity=p<92?1:0};
 const to=(p,anim=true)=>{const bf=$('.before',stage);if(!bf)return;cancelAnimationFrame(tw);
  bf.style.transition='none';$('.ex2h',stage).style.transition='none';
  $$('.ex2-tog button',stage).forEach((x,k)=>x.setAttribute('aria-pressed',(k===0)===(p>50)));
  const kn=$('.knob2',stage);if(kn){const bt=$$('.ex2-tog button',stage)[p>50?0:1];kn.style.width=bt.offsetWidth+'px';kn.style.transform=`translateX(${bt.offsetLeft-5}px)`}
  if(!anim||RM||Math.abs(p-cp)<.5){paint(p);return}
  const a=cp,t0=performance.now(),D=1250;
  const step=t=>{const k=Math.min(1,(t-t0)/D),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;paint(a+(p-a)*e);if(k<1)tw=requestAnimationFrame(step)};
  tw=requestAnimationFrame(step)};
 const render=()=>{clearInterval(auto);const b=ORDER[cur];$$('button',pills).forEach((x,k)=>x.setAttribute('aria-pressed',k===cur));
  {stage.innerHTML=`<div class="ex2-tog"><div class="sw"><span class="knob2"></span><button type="button">Old website</button><button type="button">COOPixel rebuild</button></div></div>${frame(b,'both')}<p class="ex2-auto">Tap the switch, or slide the handle across the picture.</p>`;
   $$('.ex2-tog button',stage).forEach((x,k)=>x.addEventListener('click',()=>{touched=true;clearInterval(auto);to(k===0?100:0)}));
   /* starts on the old website; it only changes when the visitor taps the switch, a pill or slides the handle */
   to(100,false);}
  $$('.screen',stage).forEach(x=>fit.observe(x));
  /* the handle can also be slid by hand (mouse, finger or arrow keys); a finger only grabs it when moving sideways so the page still scrolls */
  const sc=$('.ex2h',stage)&&$('.ex2h',stage).parentNode;if(sc){let dn=null,drag=false;
   const at=x=>{const r=sc.getBoundingClientRect();return Math.max(0,Math.min(100,(x-r.left)/r.width*100))};
   /* first touch: if you grab the pill (or near the line) it is picked up exactly where it is, with no jump;
      tap anywhere else and the slider glides smoothly to your finger, then follows it 1:1 */
   let tgt=cp,off=0,catching=false,raf=0,f0=0,p0=0;
   const loop=()=>{raf=0;const d=tgt-cp;if(catching&&Math.abs(d)>.3){to(cp+d*.24,false);raf=requestAnimationFrame(loop)}else{catching=false;if(Math.abs(d)>.001)to(tgt,false)}};
   const aim=x=>{const f=at(x);let v;
    if(!off)v=f;else if(f<=f0)v=f0>0?p0*f/f0:0;else v=f0<100?p0+(100-p0)*(f-f0)/(100-f0):100;
    tgt=Math.max(0,Math.min(100,v));if(!raf)raf=requestAnimationFrame(loop)};
   const grab=e0=>{touched=true;clearInterval(auto);cancelAnimationFrame(tw);drag=true;sc.classList.add('dragging');
    const r=sc.getBoundingClientRect(),seam=r.left+r.width*cp/100,onPill=!!(e0.target.closest&&e0.target.closest('.gl,.ex2h'));
    if(onPill||Math.abs(dn.x-seam)<36){f0=at(dn.x);p0=cp;off=1;catching=false}else{off=0;catching=true}};
   sc.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,y:e.clientY,t:e.pointerType};if(e.pointerType!=='touch'){grab(e);sc.setPointerCapture(e.pointerId);aim(e.clientX)}else dn.e=e.target});
   sc.addEventListener('pointermove',e=>{if(!dn)return;if(!drag){const dx=Math.abs(e.clientX-dn.x),dy=Math.abs(e.clientY-dn.y);if(dx>8&&dx>dy){grab({target:dn.e});try{sc.setPointerCapture(e.pointerId)}catch(_){}}else return}aim(e.clientX)});
   const up=()=>{const was=drag;dn=null;drag=false;sc.classList.remove('dragging');
    if(was){const e=tgt<4?0:tgt>96?100:null;if(e!==null){cancelAnimationFrame(raf);raf=0;catching=false;tgt=e;to(e)}}};sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
   $('.ex2h',stage).addEventListener('keydown',e=>{const k={ArrowLeft:-10,ArrowRight:10,Home:-100,End:100}[e.key];if(k===undefined)return;e.preventDefault();touched=true;clearInterval(auto);to(Math.max(0,Math.min(100,cp+k)),false)})}};
 pills.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;cur=$$('button',pills).indexOf(x);render()});
 document.body.dataset.sl='2';  /* the frosted glass 'Slide' pill */
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!seen){seen=true;render()}}),{threshold:.35}).observe(sec);
 render()}


/* ---- how it works ---- */
const how=$('#how'),track=$('#track'),cards=$$('#track .card'),rail=$('#rail');
/* the cards always start with step 1 in the middle and end with the last card in the middle,
   so there is movement on any screen size. Each card glides in, rests a moment in the middle, then moves on. */
function steps(q){const n=cards.length,stride=n>1?cards[1].offsetLeft-cards[0].offsetLeft:0;
 const x=clamp(q*1.08-.04)*(n-1),i=Math.min(n-2,Math.floor(x)),f=x-i,k=i+ease(clamp((f-.18)/.64));
 const X=-k*stride;track.style.transform=`translateX(${X}px)`;rail.style.transform=`scaleX(${k/(n-1)})`;
 cards.forEach((c,j)=>{const d=j-k,ad=Math.min(Math.abs(d),2);
  c.style.transform=`translateX(${-Math.sign(d)*ad*ad*18}px) rotateY(${-clamp(d,-1.5,1.5)*22}deg) translateZ(${-ad*120}px) scale(${1-ad*.06})`;c.style.opacity=1-Math.min(1,ad)*.5;c.classList.toggle('on',ad<.5)})}
/* clicking a card gently glides the page to the spot where that card rests in the middle */
{let gl=0;const goCard=j=>{const n=cards.length,h=how.offsetHeight-stickOf(how);if(h<=0)return;
  const q=(j/(n-1)+.04)/1.08,top=how.getBoundingClientRect().top+scrollY,to=top+clamp(q)*h,from=scrollY,dist=to-from;
  if(Math.abs(dist)<2)return;cancelAnimationFrame(gl);
  if(RM){scrollTo({top:to,behavior:'instant'});return}
  const dur=Math.min(1100,Math.max(600,Math.abs(dist)*.6)),t0=performance.now();
  const stop=()=>{cancelAnimationFrame(gl);removeEventListener('wheel',stop);removeEventListener('touchstart',stop)};
  addEventListener('wheel',stop,{passive:true});addEventListener('touchstart',stop,{passive:true});
  const tick=t=>{const u=clamp((t-t0)/dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;scrollTo({top:from+dist*e,behavior:'instant'});if(u<1)gl=requestAnimationFrame(tick);else stop()};
  gl=requestAnimationFrame(tick)};
 /* the side cards are tilted back in 3D, so a click can land on the track behind them: find the card under the pointer by its box */
 const under=e=>cards.findIndex(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom});
 track.addEventListener('click',e=>{const j=under(e);if(j>=0&&!cards[j].classList.contains('on'))goCard(j)});
 if(FINE){track.addEventListener('mousemove',e=>{const j=under(e);cards.forEach((c,k)=>c.classList.toggle('hov',k===j&&!c.classList.contains('on')));track.style.cursor=j>=0&&!cards[j].classList.contains('on')?'pointer':''});
  track.addEventListener('mouseleave',()=>{cards.forEach(c=>c.classList.remove('hov'));track.style.cursor=''})}
 cards.forEach((c,j)=>{c.tabIndex=0;
  c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goCard(j)}})})}

/* ---- questions unfold, about fills in, form swings in ---- */
/* questions: tabs; the chosen answer fades into the panel */
{const Q=[['What happens next','What happens after I send the form?','I reply by email and offer either a second, more detailed form or a short 10 to 15 minute call, so I understand exactly what you need.'],
['Cost','How much does it cost?','Every homepage is different, so I give you a clear quote once I know what you want changed. Nothing starts until you’ve agreed to the quote.'],
['How long','How long does it take?','It depends on the size of your homepage and how quickly we agree on your text and photos. We agree on the plan before I start.'],
['Ordering and booking','Do I have to change my ordering or booking?','No. Your new homepage links to the ordering or booking you already use.']];
 const tabs=$('#qtabs'),panel=$('#qpanel');
 const show=i=>{$$('#qtabs button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
  panel.innerHTML='<span class="av">CD</span><div class="tx"><h3></h3><p></p></div><div class="qnav"><span class="qdots" aria-hidden="true">'+Q.map((_,k)=>'<i'+(k===i?' class="on"':'')+'></i>').join('')+'</span><button type="button" class="qnext">Next question<i aria-hidden="true">&rarr;</i></button></div>';
  $('h3',panel).textContent=Q[i][1];$('p',panel).textContent=Q[i][2];$('.qnext',panel).addEventListener('click',()=>show((i+1)%Q.length))};
 Q.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=q[0];b.addEventListener('click',()=>show(i));
  b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(i+(e.key==='ArrowRight'?1:Q.length-1))%Q.length;show(n);tabs.children[n].focus()}});tabs.appendChild(b)});
 show(0)}
/* about: the photo is uncovered by a wave of squares; key words light up purple */
{const px=$('#photo .px');px.innerHTML=Array.from({length:80},(_,i)=>{const c=i%8,r=Math.floor(i/8);return `<i style="transition-delay:${((c+r)*45+Math.random()*120)|0}ms"></i>`}).join('');
 const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.disconnect()}}),{threshold:.4});io2.observe($('#photo'))}
const qs=$$('.q'),fillW=words($('#fill')),fillEl=$('#fill'),form=$('#contact');
fillW.forEach(w=>{if(/^(Cooper|Dennis,|Hamilton,|directly,?)$/.test(w.textContent))w.classList.add('hl')});
function lower(){
 qs.forEach(q=>{const v=ease(clamp((innerHeight*1.02-q.getBoundingClientRect().top)/(innerHeight*.38)));q.style.transform=`rotateX(${-80*(1-v)}deg) translateY(${(1-v)*30}px)`;q.style.opacity=.15+.85*v});
 const fp=clamp((innerHeight*.85-fillEl.getBoundingClientRect().top)/(fillEl.offsetHeight+innerHeight*.35));
 const n=Math.floor(fp*(fillW.length+1));fillW.forEach((w,i)=>w.classList.toggle('on',i<n));}

/* ---- one loop: follows the scroll, never moves the page ---- */
const nav=$('#nav'),bar=$('#bar'),scene=$('#scene');let ip=0,hp=0,sp=0,ep=0,forceIP=null;
/* on phones the easing toward the finger is a bit quicker, so scenes keep up with touch scrolling */
const sm=(c,t)=>{const k=RM?1:LITE?.24:.14,n=c+(t-c)*k;return Math.abs(t-n)<.0004?t:n};
/* each part is only redrawn when something it depends on has changed, so nothing is repainted while the page sits still */
let lY=NaN,lW=NaN,lI=NaN,lH=NaN,lS=NaN;
function loop(){
 const y=scrollY,w=innerWidth+innerHeight,moved=y!==lY||w!==lW;
 if(moved){const H=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${H>0?y/H:0})`;nav.classList.toggle('solid',y>20)}
 /* phones: only the progress bar, the menu background and the How it works slide follow the scroll */
 if(PH){sp=sm(sp,prog(how));if(sp!==lS||moved)steps(sp);lY=y;lW=w;lS=sp;requestAnimationFrame(loop);return}
 ip=forceIP!==null?forceIP:sm(ip,prog(intro));window.CPX.introP=ip;
 hp=sm(hp,prog(scene));sp=sm(sp,prog(how));
 if(ip!==lI||moved)introDom(ip);
 if(hp!==lH||moved)hero(hp);
 if(ip!==lI||hp!==lH||moved)bridge(ip,hp);
 if(sp!==lS||moved)steps(sp);
 if(moved)lower();
 lY=y;lW=w;lI=ip;lH=hp;lS=sp;
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
/* phones: the restaurant rebuild plays once by itself when it comes into view (it is not tied to scrolling) */
if(PH){hero(0);let go=false;
 new IntersectionObserver((es,ob)=>es.forEach(e=>{if(!e.isIntersecting||go)return;go=true;ob.disconnect();
  if(RM){hero(1);return}
  const t0=performance.now(),D=9000,run=t=>{const p=Math.min(1,(t-t0)/D);hero(p);if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run)}),{threshold:.45}).observe(scene)}

/* scroll cue: tapping it glides you into the journey; it gives a little hop when people click around
   the home screen instead of scrolling, and every few seconds if nobody has scrolled yet */
/* bottom glow picker + style 4 follows the scroll */
{document.body.dataset.aura='4';
 const a4=$('.aura .a4'),aura=$('.aura');let lastY=scrollY,boost=0;
 /* the glow only redraws while the page is moving; on phones it stays a still, light glow */
 let tY=NaN;
 const tick=()=>{if(scrollY===tY&&boost<.002){requestAnimationFrame(tick);return}tY=scrollY;
  if(document.body.dataset.aura==='4'&&!LITE){const H=document.documentElement.scrollHeight-innerHeight,k=H>0?scrollY/H:0;
   const v=Math.min(1,Math.abs(scrollY-lastY)/40);boost+=(v-boost)*.08;lastY=scrollY;
   a4.style.setProperty('--ah',(268+22*k).toFixed(1));a4.style.setProperty('--ab',(1+.9*boost).toFixed(3))}
  {const q=document.getElementById('about').getBoundingClientRect().top,o=Math.min(1,Math.max(0,(q-innerHeight*.15)/(innerHeight*.7)));aura.style.opacity=o.toFixed(3)}
  requestAnimationFrame(tick)};requestAnimationFrame(tick)}
{const cue=$('#hint');document.body.dataset.cue='4';
 /* the cue stays still; it only does something when the visitor taps it */
 cue.addEventListener('click',()=>scrollTo({top:innerHeight*.9,behavior:RM?'auto':'smooth'}));
}

/* logo click: straight back to the top of the page, instantly */
$('.brand').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'instant'});ip=0;window.CPX.introP=0});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rise').forEach(el=>io.observe(el));

/* form: a tick appears as each box is filled; friendly notes only after you try to send */
{const F=$('#f'),fds=$$('.fd',F),cnt=$('#cnt'),thx=$('#thx');let tried=false;
 const okv=i=>{const v=i.value.trim();return i.type==='email'?/^\S+@\S+\.\S+$/.test(v):v.length>1};
 /* 4 boxes are required; the website is optional, but if one is typed it needs a dot in it */
 const check=()=>{let n=0;fds.forEach(d=>{const i=$('input,textarea',d);
   if(i.name==='website'){const v=i.value.trim(),g=v.length>1&&v.includes('.');d.classList.toggle('good',g);d.classList.toggle('bad',v!==''&&!g&&!!(tried||d.dataset.t));return}
   const g=okv(i);d.classList.toggle('good',g);if(tried||d.dataset.t)d.classList.toggle('bad',!g);if(g)n++});
  cnt.textContent=n===4?'All set, ready to send':`${n} of 4 filled in`;cnt.classList.toggle('all',n===4);return n};
 fds.forEach(d=>{const i=$('input,textarea',d);i.addEventListener('input',()=>{if(d.classList.contains('bad'))d.dataset.t=1;check()});});
 const okw=i=>{const v=i.value.trim();return v===''||v.includes('.')};
 const cfg=window.COOPIXEL_CONFIG||{},mail=(cfg.contact&&cfg.contact.email)||'coopixel@outlook.com',msg=$('#msg'),sendBtn=F.querySelector('button[type=submit]');
 const fail=t=>{msg.textContent=t;msg.hidden=false};
 /* sends to Formspree (link in config.js); shows a clear message if sending fails */
 F.addEventListener('submit',async e=>{e.preventDefault();tried=true;msg.hidden=true;if(check()<4){const b=$('.fd.bad input,.fd.bad textarea',F);b&&b.focus();return}
  const web=F.elements.website;if(!okw(web)){web.closest('.fd').classList.add('bad');web.focus();return}
  if(!cfg.formEndpoint)return fail(`The form isn't connected yet. Please email ${mail}.`);
  const data=Object.fromEntries(new FormData(F)),label=sendBtn.firstChild.textContent;
  sendBtn.disabled=true;sendBtn.firstChild.textContent='Sending…';
  try{const res=await fetch(cfg.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   if(!res.ok)throw new Error('send failed');
   $('#thn').textContent=', '+F.elements.name.value.trim().split(/\s+/)[0];F.hidden=true;thx.hidden=false;thx.focus({preventScroll:true});
  }catch(err){fail(`Sorry, that didn't send. Please try again, or email ${mail}.`)}
  finally{sendBtn.disabled=false;sendBtn.firstChild.textContent=label}});
 $('#again').addEventListener('click',()=>{F.reset();tried=false;fds.forEach(d=>{d.classList.remove('good','bad');delete d.dataset.t});check();thx.hidden=true;F.hidden=false})}
setTimeout(()=>{if(!window.CPX.gl)document.body.classList.add('nogl')},4000);
}
