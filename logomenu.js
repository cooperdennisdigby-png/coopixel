/* LOGO MENU
   Each square of the 3D logo stands for one part of the site, with its name floating inside it.
   Computers: hover a square to see a preview card of that part, click the square or the card to go there.
   Phones: tap a square to see its card, tap the card (or the same square again) to go there, tap anywhere else to close.
   The 3D side lives in logo3d.js, which calls LOGOMENU.frame() every frame and LOGOMENU.tap() on phone taps. */
(function(){
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches,TOUCH=!FINE||innerWidth<900;
const $=(s,r=document)=>r.querySelector(s);
const ARROW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const tick=t=>`<li><i>✓</i>${t}</li>`;

/* the squares, in the logo's order: top row left to right, middle left, bottom row left to right, then the little square */
const ITEMS=[
 {t:'Examples',sub:'See demo rebuilds',to:'#examples',
  prev:`<div class="lm-thumbs"><figure><img src="assets/restaurant-hero.jpg" alt=""><figcaption>Restaurant</figcaption></figure><figure><img src="assets/dental-hero.jpg" alt=""><figcaption>Dental</figcaption></figure><figure><img src="assets/optometry-hero.jpg" alt=""><figcaption>Optometry</figcaption></figure></div>`},
 {t:'How it works',sub:'Four simple steps',to:'#how',
  slim:`<div class="lm-row"><span><b>1</b>Form</span><span><b>2</b>Details</span><span><b>3</b>Quote</span><span><b>4</b>Go live</span></div>`,
  prev:`<ol class="lm-steps"><li><b>1</b>Send the short form</li><li><b>2</b>We go over the details</li><li><b>3</b>Quote and deposit</li><li><b>4</b>Preview, rebuild, go live</li></ol>`},
 {t:'What’s included',sub:'In every rebuild',to:'how-end',
  prev:`<ul class="lm-ticks">${['Homepage redesign','Faster loading','Mobile-friendly layout','Clear contact buttons','Set up so Google can find it'].map(tick).join('')}</ul>`},
 {t:'About Cooper',sub:'Who you’ll work with',to:'#about',
  prev:`<div class="lm-me"><img src="assets/cooper-dennis.jpg" alt=""><div><b>Hi, I’m Cooper</b><span>Hamilton, Ontario · one person, start to finish</span></div></div>`},
 {t:'Questions',sub:'Quick answers',to:'#questions',
  prev:`<div class="lm-chips"><span>What happens next?</span><span>How long does it take?</span><span>Do I change my booking?</span></div>`},
 {t:'What it costs',sub:'Clear, fixed quotes',to:'#questions',tab:1,
  slim:`<div class="lm-row"><span>A clear, fixed quote, agreed before any work starts</span></div>`,
  prev:`<div class="lm-big"><b>A clear, fixed quote</b><span>Nothing starts until you’ve agreed to it.</span></div>`},
 {t:'Start a rebuild',sub:'Send the short form',to:'#contact',
  prev:`<div class="lm-form"><i></i><i></i><i class="w"></i><span>Send to Cooper ${ARROW}</span></div>`},
 {t:'Watch a rebuild',sub:'Step inside the logo',to:'#scene',glide:true,
  prev:`<div class="lm-ba"><div class="old"><i></i><i></i><i></i></div><span>${ARROW}</span><div class="new"><img src="assets/restaurant-hero.jpg" alt=""></div></div>`}
];

/* layer above the 3D logo for the card, and a fade used when jumping to a part of the site */
const layer=document.createElement('div');layer.id='lm';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
const card=document.createElement('a');card.className='lm-card';card.href='#';card.tabIndex=-1;layer.appendChild(card);
const curtain=document.createElement('div');curtain.className='lm-cur';document.body.appendChild(curtain);

/* a hint under the headline so people know the squares do something */
const copy=$('#copy');if(copy){const h=document.createElement('p');h.className='lm-hint fade';h.style.animationDelay='1s';
 h.innerHTML='<span class="sq"><i></i><i></i><i></i></span>'+(TOUCH?'Tap a square in the logo to explore the site':'Hover a square in the logo to explore the site');copy.appendChild(h)}

/* going to a part of the site */
const nav=()=>($('#nav')?$('#nav').offsetHeight:0);
const target=it=>{if(it.to==='how-end'){const h=$('#how');return h.getBoundingClientRect().top+scrollY+h.offsetHeight-innerHeight}
 const el=$(it.to);if(!el)return 0;let y=el.getBoundingClientRect().top+scrollY;if(it.to==='#questions'||it.to==='#contact')y-=nav()+24;return y};
let busy=0;
function go(i){const it=ITEMS[i];if(!it||busy)return;busy=1;hide();
 const after=()=>{if(it.tab!=null){const b=document.querySelectorAll('#qtabs button')[it.tab];if(b)b.click()}busy=0};
 if(it.glide&&!TOUCH){/* the little square: glide down so you fly into it and land on the rebuild */
  const from=scrollY,to=target(it),dist=to-from,dur=2200,t0=performance.now();let raf;
  const stop=()=>{removeEventListener('wheel',stop);busy=0;cancelAnimationFrame(raf)};addEventListener('wheel',stop,{passive:true});
  const st=t=>{const u=Math.min(1,(t-t0)/dur),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;scrollTo({top:from+dist*e,behavior:'instant'});if(u<1)raf=requestAnimationFrame(st);else{stop();after()}};
  setTimeout(()=>raf=requestAnimationFrame(st),250);return}
 /* everything else: a quick fade, jump, fade back in (so you don't race through every animation on the way) */
 setTimeout(()=>{curtain.classList.add('on');
  setTimeout(()=>{scrollTo({top:target(it),behavior:'instant'});
   setTimeout(()=>{curtain.classList.remove('on');after()},180)},280)},TOUCH?120:260)}

/* each square's card opens on the side facing away from the logo:
   left column to the left, right column to the right, top middle above, bottom middle below.
   If there is no room there, it opens right next to the square, over the inside of the logo,
   so the card is one short step away with no other square in between. */
const SIDES=[['l','t'],['t'],['r','t'],['l'],['l','b'],['b'],['r','b'],['r']];
let shown=-1,pts=null,side='',lastSeen=0,cand=-1,candT=0,shownY=0;
let px=-1,py=-1,ax=-1,ay=-1,aT=0;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY},{passive:true});
const cardBox=()=>card.getBoundingClientRect();
const inBox=(r,x,y,pad=0)=>x>=r.left-pad&&x<=r.right+pad&&y>=r.top-pad&&y<=r.bottom+pad;
card.addEventListener('click',e=>{e.preventDefault();if(shown>=0)go(shown)});
function hide(){shown=-1;cand=-1;side='';card.classList.remove('on')}
function fill(i){const it=ITEMS[i];
 card.innerHTML=`<div class="lm-top"><b>${it.t}</b><small>${it.sub}</small></div><div class="lm-prev">${it.prev}</div>${it.slim?`<div class="lm-slim">${it.slim}</div>`:''}<div class="lm-go">Go there <i class="ar">${ARROW}</i></div>`}
function setNotch(s,x,y,w,h,p){side=s;card.dataset.side=s;card.style.left=x+'px';card.style.top=y+'px';
 const nx=Math.max(18,Math.min(w-18,p.x-x)),ny=Math.max(18,Math.min(h-18,p.y-y));
 card.style.setProperty('--nx',nx+'px');card.style.setProperty('--ny',ny+'px');
 card.style.transformOrigin=`${s==='l'?w:s==='r'?0:nx}px ${s==='t'?h:s==='b'?0:ny}px`;ax=px;ay=py;aT=performance.now()}
function place(i){const p=pts[i];if(!p)return;
 card.classList.remove('cmp','mini');
 if(TOUCH){placePhone(i,p);return}
 if(i===1||i===5){placeMid(i,p);return}
 const w=card.offsetWidth,h=card.offsetHeight,G=22,top0=nav()+10,M=14;
 const minX=Math.min(...pts.map(q=>q.x-q.r)),maxX=Math.max(...pts.map(q=>q.x+q.r)),minY=Math.min(...pts.map(q=>q.y-q.r)),maxY=Math.max(...pts.map(q=>q.y+q.r));
 const cx=v=>Math.max(M,Math.min(innerWidth-w-M,v)),cy=v=>Math.max(top0,Math.min(innerHeight-h-M,v));
 const pos={l:[minX-G-w,cy(p.y-h/2)],r:[maxX+G,cy(p.y-h/2)],t:[cx(p.x-w/2),minY-G-h],b:[cx(p.x-w/2),maxY+G]};
 const fits=([x,y])=>x>=M&&x+w<=innerWidth-M&&y>=top0&&y+h<=innerHeight-M;
 let s=SIDES[i].find(k=>fits(pos[k])),x,y;
 if(s){[x,y]=pos[s]}
 else{const adj={l:[cx(p.x-p.r-G-w),cy(p.y-h/2)],r:[cx(p.x+p.r+G),cy(p.y-h/2)]};
  s=(i===0||i===3||i===4)?'r':'l';[x,y]=adj[s]}
 setNotch(s,x,y,w,h,p)}
/* top middle square: card straight above it; bottom middle: straight below it. If the full card doesn't
   fit there, use a shorter version (slim preview), then a title-only one, instead of moving it to the side. */
function placeMid(i,p){const up=i===1,G=16,top0=nav()+10,M=14;let w,h,y;
 for(const k of ['','cmp','mini']){card.classList.remove('cmp','mini');if(k)card.classList.add(k);
  w=card.offsetWidth;h=card.offsetHeight;y=up?p.y-p.r-G-h:p.y+p.r+G;
  if(up?y>=top0:y+h<=innerHeight-M)break}
 y=up?Math.max(top0,y):Math.min(innerHeight-h-M,y);
 setNotch(up?'t':'b',Math.max(M,Math.min(innerWidth-w-M,p.x-w/2)),y,w,h,p)}
/* phones: the card sits under the logo (or over it if there's no room), centred, notch pointing at the square */
function placePhone(i,p){const M=12,G=14,top0=nav()+8;
 const minY=Math.min(...pts.map(q=>q.y-q.r)),maxY=Math.max(...pts.map(q=>q.y+q.r));
 const w=card.offsetWidth,h=card.offsetHeight,x=Math.max(M,Math.min(innerWidth-w-M,(innerWidth-w)/2));
 let y=maxY+G,s='b';if(y+h>innerHeight-M&&minY-G-h>=top0){y=minY-G-h;s='t'}
 y=Math.max(top0,Math.min(innerHeight-h-M,y));setNotch(s,x,y,w,h,p)}
function show(i){shown=i;cand=-1;fill(i);card.classList.remove('on');place(i);void card.offsetWidth;card.classList.add('on');lastSeen=performance.now();shownY=scrollY}
/* is the pointer heading for the card? (inside the triangle from where it was a moment ago to the card's near edge) */
function aiming(){if(shown<0||px<0)return false;const r=cardBox();
 const c=side==='l'?[[r.right,r.top],[r.right,r.bottom]]:side==='r'?[[r.left,r.top],[r.left,r.bottom]]:side==='t'?[[r.left,r.bottom],[r.right,r.bottom]]:[[r.left,r.top],[r.right,r.top]];
 const s=(a,b,c2)=>(a[0]-c2[0])*(b[1]-c2[1])-(b[0]-c2[0])*(a[1]-c2[1]);
 const P=[px,py],A=[ax,ay],d1=s(P,A,c[0]),d2=s(P,c[0],c[1]),d3=s(P,c[1],A);
 return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))&&(Math.abs(px-ax)+Math.abs(py-ay)>1)}
function frame(h,p,on){pts=p;
 if(!on||scrollY>innerHeight*.3){if(shown>=0)hide();layer.classList.remove('vis');return}
 layer.classList.add('vis');
 if(TOUCH){if(shown>=0)place(shown);return}
 const now=performance.now();
 if(shown<0){if(h>=0)show(h);return}
 const onCard=inBox(cardBox(),px,py,24),aim=aiming();
 /* move the "where it was" point along only when the pointer isn't heading for the card */
 if(!aim&&now-aT>90){ax=px;ay=py;aT=now}
 /* while the cursor is still on its square, keep the middle squares' cards lined up with it (the logo turns a little toward the cursor) */
 if(h===shown&&!onCard&&(shown===1||shown===5))placeMid(shown,pts[shown]);
 if(onCard||h===shown||aim){lastSeen=now;cand=-1;return}
 if(h>=0){/* resting on a different square, or clearly moving away: switch */
  if(cand!==h){cand=h;candT=now}
  if(now-candT>=250||now-lastSeen>120)show(h);return}
 cand=-1;
 if(now-lastSeen>300)hide()}
/* phones: tap a square to show its card, tap it again to go there, tap anywhere else (or scroll) to close */
function tap(i){if(i<0){hide();return}if(i===shown){go(i);return}if(pts)show(i)}
if(TOUCH){document.addEventListener('pointerdown',e=>{if(shown>=0&&!card.contains(e.target)&&e.target.id!=='gl')hide()},{passive:true});
 addEventListener('scroll',()=>{if(shown>=0&&Math.abs(scrollY-shownY)>60)hide()},{passive:true})}
addEventListener('scroll',()=>{if(scrollY>innerHeight*.3&&layer.classList.contains('vis')){hide();layer.classList.remove('vis')}},{passive:true});
window.LOGOMENU_shown=()=>shown;window.LOGOMENU_onCard=()=>shown>=0&&card.classList.contains('on')&&inBox(cardBox(),px,py,24);
window.LOGOMENU={frame,go,tap};
})();
