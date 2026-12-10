/* COOPixel 3D logo and floating pixels (Three.js). Loaded as a module after app.js. */
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const {clamp,seg,ease,RM,FINE,LITE,PH}=window.CPX;
/* phones: the 3D logo is drawn in a small box around the logo only (.glph, made in app.js), not the whole screen */
const stick=PH?document.querySelector('.glph'):document.getElementById('introStick'),canvas=document.getElementById('gl');
const LAV=new THREE.Color('#0E4152');

const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
/* phones draw at a slightly lower sharpness and skip shadows, which keeps the 3D smooth */
renderer.setPixelRatio(Math.min(devicePixelRatio,PH?2:LITE?1.35:2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=!LITE;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const pmrem=new THREE.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(new RoomEnvironment(renderer),.04).texture;
scene.fog=new THREE.Fog(LAV,16,40);
const camera=new THREE.PerspectiveCamera(32,1,.05,120);

/* lights: soft sky, a key light that casts soft shadows, and a lilac light that follows the mouse */
scene.add(new THREE.HemisphereLight(0xffffff,0x9FC9D0,.9));
const key=new THREE.DirectionalLight(0xffffff,2.1);key.position.set(-5,7,9);key.castShadow=true;
key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:1,far:30});key.shadow.bias=-.0005;key.shadow.normalBias=.02;key.shadow.radius=4;
scene.add(key);
const glow=new THREE.PointLight(0x7FC3CF,14,9,1.8);glow.position.set(0,0,2.2);scene.add(glow);

/* the logo: 7 deep purple rounded cubes in a C, one smaller light purple cube middle-right */
const logo=new THREE.Group(),inner=new THREE.Group();logo.add(inner);scene.add(logo);
const STEP=1.14,geo=new RoundedBoxGeometry(1,1,1,6,.17);
const dark=new THREE.MeshPhysicalMaterial({color:'#EEE7D8',roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.14,sheen:.25,sheenColor:new THREE.Color('#7FC3CF'),envMapIntensity:.85});
const light=new THREE.MeshPhysicalMaterial({color:'#7FC3CF',roughness:.24,metalness:0,clearcoat:1,clearcoatRoughness:.1,emissive:new THREE.Color('#6BB5C2'),emissiveIntensity:.1,envMapIntensity:.9});
const cells=[[0,0],[1,0],[2,0],[0,1],[0,2],[1,2],[2,2]];
const cubes=cells.map(([c,r],i)=>{const m=new THREE.Mesh(geo,dark);m.castShadow=m.receiveShadow=true;m.userData={bx:(c-1)*STEP,by:(1-r)*STEP,bz:0,s:1,z:0,spin:0,spinT:0,seed:i*1.37};inner.add(m);return m});
const LC0=light.color.clone(),LE0=light.emissive.clone(),LC1=new THREE.Color('#0E4152');
const lc=new THREE.Mesh(geo,light);lc.castShadow=lc.receiveShadow=true;lc.userData={bx:STEP*1.02,by:0,bz:.15,s:.6,z:0,spin:0,spinT:0,seed:9.1};inner.add(lc);cubes.push(lc);

/* ===== logo menu: each square's name floats INSIDE the box =====
   The box keeps its glossy bone look, only the front face turns see-through (like thick clear resin),
   and the word hangs inside, set back from the face, so it shifts as the logo turns.
   Phones (no hover, small logo) get the name printed on the front face instead, which is lighter to draw.
   Once you scroll into the logo, the boxes are exactly the original ones. */
const INSIDE=FINE&&!PH;
const LAB=[['Examples'],['How it','works'],['What’s','included'],['About'],['Questions'],['Cost'],['Start'],null];
const uFront={value:1};
const seeFront=src=>{const m=src.clone();m.transparent=true;m.depthWrite=true;
 m.onBeforeCompile=s=>{s.uniforms.uFront=uFront;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vObjN;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvObjN=objectNormal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vObjN;\nuniform float uFront;')
   .replace('#include <alphatest_fragment>','#include <alphatest_fragment>\ndiffuseColor.a*=mix(1.0,uFront,smoothstep(.55,.92,normalize(vObjN).z));')};
 m.customProgramCacheKey=()=>'seeFront';return m};
const darkF=seeFront(dark),lightF=seeFront(light);
/* the inside walls you see through the clear front (a touch darker than the outside, like the inside of a box) */
const wallMat=new THREE.MeshStandardMaterial({color:'#DDD4C2',roughness:.7,metalness:0,side:THREE.BackSide,envMapIntensity:.5});
const wallMatL=new THREE.MeshStandardMaterial({color:'#6FB2BF',roughness:.6,metalness:0,side:THREE.BackSide,envMapIntensity:.5});
const labs=cubes.map((m,i)=>{const cv=document.createElement('canvas');cv.width=cv.height=512;
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false});
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),mat);pl.renderOrder=1;pl.visible=false;m.add(pl);
 const wall=new THREE.Mesh(geo,m===lc?wallMatL:wallMat);wall.scale.setScalar(.95);wall.visible=false;m.add(wall);
 m.userData.lab=pl;m.userData.wall=wall;m.userData.labO=0;m.userData.up=0;m.userData.base=m.material;
 return {cv,tex,lines:LAB[i]}});
let insideK=0;
function drawLabels(){const F='"Plus Jakarta Sans",Inter,sans-serif';
 const g0=labs[0].cv.getContext('2d');g0.font=`700 100px ${F}`;
 const widest=Math.max(...labs.filter(l=>l.lines).flatMap(l=>l.lines.map(s=>g0.measureText(s).width)));
 const fs=Math.floor(100*(512*.78)/widest);  /* one size for all squares */
 labs.forEach(l=>{const g=l.cv.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle='#0E4152';
  if(l.lines){/* the little square stays plain */g.font=`700 ${fs}px ${F}`;g.textAlign='center';g.textBaseline='middle';const lh=fs*1.12,y0=256-(l.lines.length-1)*lh/2;
   l.lines.forEach((s,k)=>g.fillText(s,256,y0+k*lh))}
  l.tex.needsUpdate=true})}
drawLabels();
if(document.fonts)document.fonts.load('700 100px "Plus Jakarta Sans"').then(drawLabels).catch(()=>{});

/* ===== inside the little square =====
   The square's glossy shell melts away as you reach it, so you see into a softly lit purple room.
   The room brightens toward lavender as you move through it, and a lavender door at the far end
   grows until it is the page. That lavender is exactly the page colour, so there is no flash. */
const roomMat=new THREE.MeshStandardMaterial({color:'#EEE7D8',roughness:.55,metalness:0,side:THREE.BackSide,emissive:new THREE.Color('#5AA6B4'),emissiveIntensity:.35,envMapIntensity:.6});
const room=new THREE.Mesh(geo,roomMat);room.scale.setScalar(.985);lc.add(room);room.visible=false;
const R0=new THREE.Color('#EEE7D8'),R1=new THREE.Color('#1A5468'),RE0=new THREE.Color('#5AA6B4'),RE1=new THREE.Color('#114658');
const dcv=document.createElement('canvas');dcv.width=dcv.height=256;
{const g=dcv.getContext('2d');const gr=g.createRadialGradient(128,128,40,128,128,128);gr.addColorStop(0,'rgba(14,65,82,1)');gr.addColorStop(.62,'rgba(14,65,82,1)');gr.addColorStop(1,'rgba(14,65,82,0)');g.fillStyle=gr;g.fillRect(0,0,256,256)}
const doorMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(dcv),color:'#0E4152',transparent:true,opacity:0,depthWrite:false,fog:false,toneMapped:false});
doorMat.map.colorSpace=THREE.SRGBColorSpace;
const door=new THREE.Mesh(new THREE.PlaneGeometry(1,1),doorMat);door.position.z=-.47;lc.add(door);
const roomLight=new THREE.PointLight(0xEEE7D8,0,1.4,1.6);roomLight.position.set(0,0,-.3);lc.add(roomLight);
const NN=46,NP=[...Array(NN)].map(()=>{const a=Math.random()*Math.PI*2,r=.9+Math.random()*3.6;return {x:Math.cos(a)*r,y:Math.sin(a)*r*.7,z:1.4+Math.random()*10,s:.05+Math.random()*.1,r:Math.random()*6,v:(Math.random()-.5)*1.2}});
const nMat=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.26,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.9,emissive:new THREE.Color('#1A5468'),emissiveIntensity:.2,transparent:true,opacity:0});
const nearPx=new THREE.InstancedMesh(new RoundedBoxGeometry(1,1,1,3,.2),nMat,NN);nearPx.frustumCulled=false;scene.add(nearPx);
{const C=[new THREE.Color('#2A6175'),new THREE.Color('#7FC3CF'),new THREE.Color('#A8D6DD'),new THREE.Color('#0E4152')];NP.forEach((d,i)=>nearPx.setColorAt(i,C[i%4]))}

/* floating pixels: glossy little cubes drifting at different depths behind the logo */
const PX=[];const rnd=(a,b)=>a+Math.random()*(b-a);
const layer=(n,z0,z1,s0,s1,spread,kind)=>{for(let i=0;i<n;i++)PX.push({x:kind===2?rnd(-2,spread):rnd(-spread,spread),y:rnd(-9,9),z:rnd(z0,z1),s:rnd(s0,s1),rx:rnd(0,6),ry:rnd(0,6),vr:rnd(.08,.22)*(Math.random()<.5?-1:1),vy:rnd(.05,.16),ph:rnd(0,6.3),ox:0,oy:0,kind,tw:rnd(0,30)})};
layer(PH?0:LITE?18:52,-22,-9,.12,.3,24,0);   /* far: tiny and pale, soft in the haze (none on phones) */
layer(PH?0:LITE?9:20,-8,-3.5,.22,.42,15,1);  /* middle: glossy lavender */
layer(PH?0:LITE?4:7,-7,-3,.2,.36,13,2);     /* a few accents in the logo's purples */
const PN=PX.length;
const pGeo=new RoundedBoxGeometry(1,1,1,4,.2);
const pMat=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.9,emissive:new THREE.Color('#1A5468'),emissiveIntensity:.22,transparent:true,opacity:0});
const pix=new THREE.InstancedMesh(pGeo,pMat,PN);pix.instanceMatrix.setUsage(THREE.DynamicDrawUsage);pix.frustumCulled=false;
const PC=[new THREE.Color('#1A5468'),new THREE.Color('#2A6175'),null],ACC=[new THREE.Color('#7FC3CF'),new THREE.Color('#DCD3C0'),new THREE.Color('#7FC3CF')];
const pBase=PX.map((d,i)=>d.kind===2?ACC[i%3].clone():PC[d.kind].clone());
const lilac=new THREE.Color('#93CAD3'),tmpC=new THREE.Color();
pBase.forEach((c,i)=>pix.setColorAt(i,c));pix.visible=PN>0;scene.add(pix);
let pIn=0,homeSeen=0;
const dummy=new THREE.Object3D();

/* pointer */
const ndc=new THREE.Vector2(0,0),ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3(),sHit=new THREE.Vector3(3,0,0),pr=new THREE.Ray();
let mx=0,my=0,lmx=0,lmy=0,last=-1e9,hover=null,pdown=0,pin=0;
const onMove=e=>{const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);mx=ndc.x;my=ndc.y;last=performance.now();pin=1};
stick.addEventListener('pointermove',onMove);
stick.addEventListener('pointerdown',e=>{onMove(e);pdown=performance.now()});
stick.addEventListener('pointerleave',()=>{pin=0});
/* logo menu: the logo follows the cursor anywhere over the top of the page, also while it is over a
   preview card or any other layer on top of the 3D logo; only leaving that area (or the window) lets it drift back */
addEventListener('pointermove',e=>{const r=stick.getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
 inHero=inside;if(!inside){last=-1e9;pin=0;return}
 if(!stick.contains(e.target)){pin=0;const c=canvas.getBoundingClientRect();ndc.set((e.clientX-c.left)/c.width*2-1,-((e.clientY-c.top)/c.height)*2+1);mx=ndc.x;my=ndc.y;last=performance.now()}},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{last=-1e9;pin=0;inHero=false});
let inHero=false;
/* logo menu: clicking a square spins it and takes you to its part of the site.
   Touch screens: tapping a square shows its preview card; tapping it again (or the card) goes there. */
canvas.addEventListener('click',e=>{
 if(FINE&&!PH){if(hover){hover.userData.spinT+=Math.PI*2;if(window.LOGOMENU)window.LOGOMENU.go(cubes.indexOf(hover))}return}
 if(!window.LOGOMENU)return;const r=canvas.getBoundingClientRect();
 ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),camera);
 const h=ray.intersectObjects(cubes,false);if(h.length){const m=h[0].object;m.userData.spinT+=Math.PI*2;window.LOGOMENU.tap(cubes.indexOf(m))}else window.LOGOMENU.tap(-1)});
const _v=new THREE.Vector3(),_w=new THREE.Vector3(),_s=new THREE.Vector3(),_rv=new THREE.Vector3();

/* layout per screen shape */
let W=1,H=1,camZ=13,baseX=0,baseY=0,baseS=1;
function resize(){W=stick.clientWidth;H=stick.clientHeight;renderer.setSize(W,H,false);camera.aspect=W/H;
 if(PH){camZ=8.3;camera.updateProjectionMatrix();baseX=0;baseY=0;baseS=1;return}
 const a=W/H;camZ=a<.8?17:a<1.15?15:13;camera.updateProjectionMatrix();
 const halfH=Math.tan(THREE.MathUtils.degToRad(16))*camZ,halfW=halfH*a;
 if(a>=1.15){baseX=halfW*.42;baseY=0;baseS=1}else{baseX=0;baseY=halfH*(a<.6?.47:a<.8?.5:.3);baseS=a<.6?.78:a<.8?.6:.85}}
new ResizeObserver(resize).observe(stick);resize();

const clock=new THREE.Clock();let t=0,p=0;
function frame(){
 requestAnimationFrame(frame);
 const r=stick.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const dt=Math.min(clock.getDelta(),.05);t+=dt;
 p=window.CPX.introP;
 const idle=performance.now()-last>2200&&!hover&&!inHero;
 const tx=idle?Math.sin(t*.45)*.35:mx,ty=idle?Math.cos(t*.33)*.22:my;
 lmx+=(tx-lmx)*.06;lmy+=(ty-lmy)*.06;
 /* where the cursor touches the wall */
 ray.setFromCamera(idle?new THREE.Vector2(lmx,lmy):ndc,camera);
 if(ray.ray.intersectPlane(plane,hit))sHit.lerp(hit,.14);

 /* scroll: the logo settles, the big squares step back, the little square turns to face you,
    then you glide forward into it. Distance shrinks by the same proportion for each bit of scroll
    (eased at both ends), so the speed always feels even. */
 const sm5=x=>x*x*x*(x*(x*6-15)+10);
 const f0=sm5(seg(p,0,.24)),live=1-f0;
 const back=sm5(seg(p,.12,.48)),dOp=1-sm5(seg(p,.16,.44));
 const c=sm5(seg(p,.1,.4)),F=seg(p,.24,.88),Fe=F*F*(3-2*F);
 logo.position.set(baseX*live,baseY*live,0);logo.scale.setScalar(baseS+(1-baseS)*f0);
 {const hk=window.CPX.homeT?Math.min(1,(performance.now()-window.CPX.homeT)/1100):1,he=1-Math.pow(1-hk,3);logo.scale.multiplyScalar(.8+.2*he);logo.userData.homeSpin=(1-he)*-.9}
 logo.rotation.y=(lmx*.5+.35*Math.sin(t*.3)*.3)*live+(logo.userData.homeSpin||0);
 logo.rotation.x=(-lmy*.32)*live;
 logo.rotation.z=0;
 const LZ=.15,FACE=LZ+.3,END=-.06;
 const D0=camZ-END,dist=D0*Math.pow(.025/D0,Fe),cz=END+dist,dFace=cz-FACE;
 const swK=clamp(dFace/3);
 camera.position.set(Math.sin(F*Math.PI*1.2)*.2*swK,Math.sin(F*Math.PI)*.07*swK,cz);
 camera.lookAt(0,0,cz-10);
 const fv=32+8*sm5(seg(F,.55,1));if(Math.abs(camera.fov-fv)>.01){camera.fov=fv;camera.updateProjectionMatrix()}
 const setTr=(m,op)=>{const tr=op<.999;if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true}m.opacity=op;m.depthWrite=op>.5};
 setTr(dark,dOp);
 /* the shell melts as you get close, revealing the glowing room inside */
 const melt=sm5(clamp((1.1-dFace)/.95));
 setTr(light,1-melt);light.visible=melt<.999;
 room.visible=melt>.001||dFace<.4;
 const glowIn=sm5(seg(F,.55,1));
 roomMat.color.copy(R0).lerp(R1,glowIn);roomMat.emissive.copy(RE0).lerp(RE1,glowIn);roomMat.emissiveIntensity=.35+.5*glowIn;
 roomLight.intensity=1.5+5*glowIn;
 doorMat.opacity=sm5(seg(F,.4,.65));door.scale.setScalar(.16+.9*Math.pow(seg(F,.6,1),2.2));

 /* cubes: lift toward the cursor, bob gently, spin on click */
 ray.setFromCamera(ndc,camera);const hits=FINE&&pin&&p<.05?ray.intersectObjects(cubes,false):[];
 hover=hits.length?hits[0].object:null;canvas.style.cursor=hover&&p<.05?'pointer':'';
 /* logo menu: the square whose preview is open stays lifted, even while the cursor crosses others */
 const shI=window.LOGOMENU_shown?window.LOGOMENU_shown():-1,hi=p<.05?(shI>=0?cubes[shI]:hover):null;
 /* names on the squares: shown on the home screen only, gone as soon as you scroll in */
 {const kT=window.LOGOMENU?1-seg(p,0,.08):0;insideK+=(kT-insideK)*.15;if(kT===0&&insideK<.003)insideK=0;if(kT===1&&insideK>.997)insideK=1;
  uFront.value=1-.78*insideK}
 cubes.forEach(m=>{const u=m.userData;
  const wp=new THREE.Vector3(u.bx,u.by,0).applyMatrix4(logo.matrixWorld);
  const d2=((wp.x-sHit.x)**2+(wp.y-sHit.y)**2);
  const lift=(idle?0:.55*Math.exp(-d2/2.2))*live+(RM?0:Math.sin(t*1.1+u.seed)*.05)*live+(hi===m?.45:0);
  u.z+=(lift-u.z)*.1;u.spin+=(u.spinT-u.spin)*.08;
  /* printed name: soft (85%) normally, full on the open/hovered square; fades away as soon as you scroll */
  {const L=u.lab,on=insideK>0,ins=on&&INSIDE;
   /* the see-through-front box while names show (computers), the original box otherwise */
   const want=ins?(m===lc?lightF:darkF):u.base;if(m.material!==want)m.material=want;m.renderOrder=ins?2:0;
   u.wall.visible=ins;
   const tgt=on?(hi===m?1:.85):0;u.labO+=(tgt-u.labO)*.15;
   const op=u.labO*insideK;L.visible=op>.01;L.material.opacity=op;
   if(INSIDE){/* the word hangs inside, set back from the front face, drifting slowly on its own;
      the hovered one drifts toward the front */
    u.up+=((hi===m?1:0)-u.up)*.1;const e=u.up,sd=u.seed,ph=t*(2*Math.PI/5);
    L.position.set(RM?0:Math.sin(ph*.8+sd*2.1)*.012,RM?0:Math.sin(ph+sd)*.022,.13+.12*e+(RM?0:Math.sin(ph*.9+sd*1.7)*.02));
    L.rotation.set(RM?0:Math.sin(ph*.7+sd)*.05,RM?0:Math.cos(ph*.6+sd*1.3)*.06,RM?0:Math.sin(ph*.5+sd*.7)*.025)}
   else{L.position.set(0,0,.505);L.rotation.set(0,0,0);L.renderOrder=3}}
  if(m===lc){
   m.position.set(u.bx*(1-c),u.by,u.bz+u.z);
   m.rotation.set(u.spin*.25*(1-c),u.spin*(1-c)+c*Math.PI*2,0);
   m.scale.setScalar(u.s*(hi===m?1.1:1));
  }else{
   m.position.set(u.bx*(1+back*.3),u.by*(1+back*.3),u.bz+u.z-back*5);
   m.rotation.set(u.spin*.25,u.spin,0);
   m.scale.setScalar(u.s*(1-back*.2)*(hi===m?1.1:1));
  }
 });
 /* a few pixels drift past you on the way in */
 const nOp=sm5(seg(p,.24,.36))*(1-sm5(seg(F,.5,.66)));nMat.opacity=nOp*.9;nearPx.visible=nOp>.01;
 if(nearPx.visible){NP.forEach((d,i)=>{d.r+=dt*d.v;dummy.position.set(d.x,d.y,d.z);dummy.rotation.set(d.r,d.r*.6,0);dummy.scale.setScalar(d.s);dummy.updateMatrix();nearPx.setMatrixAt(i,dummy.matrix)});nearPx.instanceMatrix.needsUpdate=true}
 const a=F;
 const f1=a;

 /* glow light follows the cursor */
 glow.position.set(sHit.x,sHit.y,1.8);glow.intensity=(idle?8:14)*(1-seg(p,.05,.3));

 /* pixels: drift up slowly, turn, shift with the mouse by depth, slide out of the cursor's way,
    and drift aside as the little square leads you in */
 if(window.CPX.homeT&&window.CPX.homeT!==homeSeen){homeSeen=window.CPX.homeT;pIn=0}
 pIn+=(1-pIn)*.025;pMat.opacity=pIn*(1-seg(p,.5,.7));
 const warp=0,pxOut=0;
 ray.setFromCamera(idle?new THREE.Vector2(lmx,lmy):ndc,camera);pr.copy(ray.ray);
 for(let i=0;i<PN;i++){const d=PX[i];
  if(!RM){d.y+=d.vy*dt*.6;d.rx+=d.vr*dt;d.ry+=d.vr*.7*dt}
  if(d.y>9.5)d.y=-9.5;
  const depth=-d.z,par=.35+depth*.09;
  let x=d.x-lmx*par+Math.sin(t*.25+d.ph)*.25,y=d.y-lmy*par*.6+Math.cos(t*.2+d.ph)*.18;
  /* cursor nudge: find where the pointer ray sits at this pixel's depth */
  const k=(d.z-pr.origin.z)/pr.direction.z,cx=pr.origin.x+pr.direction.x*k,cy=pr.origin.y+pr.direction.y*k;
  const dx=x-cx,dy=y-cy,dd=Math.sqrt(dx*dx+dy*dy)+1e-4,R=1.6+depth*.12,push=idle||!FINE?0:Math.max(0,1-dd/R);
  d.ox+=((dx/dd)*push*R*.55-d.ox)*.06;d.oy+=((dy/dd)*push*R*.55-d.oy)*.06;
  const near=Math.max(0,1-dd/(R*1.4));
  const z=d.z+warp*(18+depth*.4);
  dummy.position.set((x+d.ox)*(1+pxOut),(y+d.oy)*(1+pxOut),z);
  dummy.rotation.set(d.rx,d.ry,0);
  dummy.scale.set(d.s,d.s,d.s*(1+warp*4*(d.kind?1:.6)));
  dummy.updateMatrix();pix.setMatrixAt(i,dummy.matrix);
  /* now and then a pixel softly lights up lilac; the ones near the cursor warm up too */
  const tw=RM?0:Math.max(0,Math.sin((t+d.tw)*.35))**24;
  tmpC.copy(pBase[i]);if(d.kind!==2)tmpC.lerp(lilac,Math.min(1,tw*.9+(idle?0:near*.5)));
  pix.setColorAt(i,tmpC);
 }
 if(PN){pix.instanceMatrix.needsUpdate=true;pix.instanceColor.needsUpdate=true}
 /* once the logo has faded out there is nothing to draw */
 const cop=1-seg(p,.76,.84);canvas.style.opacity=cop;
 if(cop>0)renderer.render(scene,camera);
 /* logo menu: tell the menu where each square is on screen and which one the cursor is on */
 if(window.LOGOMENU){
  if(cop>.5&&p<.05){const rc=canvas.getBoundingClientRect();_rv.setFromMatrixColumn(camera.matrixWorld,0);
   const pts=cubes.map(m=>{m.getWorldPosition(_v);const s=m.getWorldScale(_s).x;_w.copy(_v).addScaledVector(_rv,.5*s).project(camera);_v.project(camera);
    const x=rc.left+(_v.x+1)/2*rc.width,y=rc.top+(1-_v.y)/2*rc.height;return {x,y,r:Math.abs(rc.left+(_w.x+1)/2*rc.width-x)}});
   window.LOGOMENU.frame(hover?cubes.indexOf(hover):-1,pts,true)}
  else window.LOGOMENU.frame(-1,null,false)}
}
window.CPX.gl=true;
frame();
/* phones: swap the flat logo for the 3D one once it has drawn */
if(PH)stick.classList.add('on');
