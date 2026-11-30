const T=THREE,$=id=>document.getElementById(id);
const R=new T.WebGLRenderer({antialias:true});R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.8;R.setSize(innerWidth,innerHeight);R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x86b4de);S.fog=new T.Fog(0xb9a98e,18,90);
const C=new T.PerspectiveCamera(72,innerWidth/innerHeight,.1,100);C.rotation.order='YXZ';S.add(C);
const hemi=new T.HemisphereLight(0xfff4e0,0x777066,1.0);S.add(hemi);
const lamp=new T.PointLight(0xfff0d8,.55,9);C.add(lamp);
const rl=new T.PointLight(0xfff4e0,.6,9);rl.position.set(-5.5,2.6,-34);S.add(rl);
const M=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o));
function tm(n,rx,rz,col=0xffffff){const t=new T.TextureLoader().load(IMG[n]);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.repeat.set(rx,rz);t.anisotropy=4;return M(col,{map:t})}
function grid(rx,rz){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#e6e4de';g.fillRect(0,0,64,64);g.strokeStyle='#b5b3ac';g.lineWidth=3;g.strokeRect(0,0,64,64);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,rz);return M(0xffffff,{map:t})}
const cream=M(0xe9dfc2),grey=M(0xb7b3a8),wood=tm('ward',1,1),dwood=M(0x4a2410),doorM=tm('door',1,1),dark=M(0x2a2a2a),glow=new T.MeshBasicMaterial({color:0xffffff}),rglow=new T.MeshBasicMaterial({color:0xffffff});
const EM=new Map(),edgeOf=m=>{let e=EM.get(m);if(!e){e=new T.MeshLambertMaterial({color:0x6b4423});EM.set(m,e)}return e};
const B=(w,h,d,x,y,z,m,p=S)=>{let mm=m;if(m&&m.map&&m.isMeshLambertMaterial){const th=(a,b)=>Math.min(a,b)<.09&&Math.max(a,b)>Math.min(a,b)*3,e=edgeOf(m),ex=th(h,d)?e:m,ey=th(w,d)?e:m,ez=th(w,h)?e:m;mm=[ex,ex,ey,ey,ez,ez]}const o=new T.Mesh(new T.BoxGeometry(w,h,d),mm);o.position.set(x,y,z);p.add(o);return o};
const phong=(m,c=0xffffff)=>new T.MeshPhongMaterial({map:m.map,color:c,specular:0x222222,shininess:30});
function tile(rx,rz){return phong(tm('floor',rx,rz),0xe4e2da)}
var LABELS=[];function label(t,w,h){const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d');g.fillStyle='#8b1a3a';g.fillRect(0,0,128,64);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,64,34);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));m.userData.t0=t;LABELS.push(m);return m}
const wallZ=(x,z0,z1,y0,y1,m)=>{const L=Math.abs(z1-z0),h=y1-y0;return B(.1,h,L,x,(y0+y1)/2,(z0+z1)/2,m===grey?tm('gwall',L/1.8,h/1.8,0xeeeadf):m===cream?tm('wall',L/1.8,h/1.8,0xffeccb):m)};
const blockers=[],block=(x,z,w,d)=>blockers.push([x-w/2,x+w/2,z-d/2,z+d/2]);

/* ---------- corridor ---------- */
function gridD(rx,rz){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#5c5c60';g.fillRect(0,0,64,64);g.strokeStyle='#3c3c40';g.lineWidth=3;g.strokeRect(0,0,64,64);g.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<30;i++)g.fillRect((i*37)%64,(i*53)%64,2,2);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,rz);return M(0xffffff,{map:t})}
B(3,.1,60,0,-.05,-30,tile(3.75,75));function cv(n,f){const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c}
function ceilMat(c,rx,rz,bs){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,rz);t.anisotropy=8;return new T.MeshPhongMaterial({map:t,bumpMap:t,bumpScale:bs,specular:0x111111,shininess:4})}
const rnd=Math.random;
const ceilT=(rx,rz)=>ceilMat(cv(256,(g,n)=>{g.fillStyle='#e6e5e1';g.fillRect(0,0,n,n);for(let i=0;i<2200;i++){g.fillStyle=rnd()<.5?'rgba(80,75,70,.08)':'rgba(255,255,255,.3)';const s=1+rnd()*1.6;g.fillRect(rnd()*n,rnd()*n,s,s)}
 for(let i=0;i<40;i++){g.fillStyle='rgba(70,66,60,.1)';g.beginPath();g.arc(rnd()*n,rnd()*n,.8+rnd()*1.6,0,7);g.fill()}
 g.fillStyle='#9ea3a6';g.fillRect(0,0,n,7);g.fillRect(0,0,7,n);g.fillRect(n-7,0,7,n);g.fillRect(0,n-7,n,7);g.fillStyle='#e9ecee';g.fillRect(7,7,n-14,2);g.fillRect(7,7,2,n-14)}),rx,rz,.4);
const stucco=(rx,rz)=>ceilMat(cv(256,(g,n)=>{g.fillStyle='#fdfcfa';g.fillRect(0,0,n,n);for(let i=0;i<4000;i++){const x=rnd()*n,y=rnd()*n,r=.6+rnd()*1.1;g.fillStyle='rgba(120,115,105,.1)';g.beginPath();g.arc(x+1,y+1,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}}),rx,rz,.5);
B(3,.1,60,0,3.05,-30,ceilT(5,100));
{const wh=M(0xf2f2ee),rd=M(0xb5301c),mt=M(0xb8b8b0);
 for(let z=-6;z>-60;z-=6){const r=new T.Mesh(new T.CylinderGeometry(.04,.04,.012,16),wh);r.position.set(.5,2.994,z);S.add(r);const b=new T.Mesh(new T.SphereGeometry(.014,8,6),rd);b.position.set(.5,2.972,z);S.add(b);const df=new T.Mesh(new T.CylinderGeometry(.024,.024,.004,12),mt);df.position.set(.5,2.962,z);S.add(df)}
 for(let z=-12;z>-60;z-=12){B(.42,.01,.42,-.55,2.995,z,M(0xb9bcbe));B(.36,.012,.36,-.55,2.99,z,M(0xe3e1dc))}}
const DM=new T.MeshBasicMaterial({color:0x71694d}),cw=(a,b,y0,y1,n,c)=>n==='gwall'?DM:tm(n,Math.abs(b-a)/1.8,(y1-y0)/1.8,c),DADO=0xd8d8c6,PAINT=0xfff0c8;
const gz=[[],[]];for(let k=-8;k<=8;k++){if(k){const z=-34+5.5*k;if(z<-16&&z>-57)gz[0].push(z)}const z=-31.25+5.5*k;if(z<-16&&z>-57)gz[1].push(z)}
const trim=(x,a,b)=>{const L=Math.abs(b-a),z=(a+b)/2,mb=c=>new T.MeshBasicMaterial({color:c});B(.03,.08,L,x,1.1,z,mb(0xd6d3c4));B(.03,.03,L,x,1.17,z,mb(0xd6d3c4));B(.04,.14,L,x,.07,z,mb(0xaaa89b))};
function wallRun(x,gaps,extra){const cuts=gaps.map(z=>[z+.57,z-.57]).concat(extra).sort((p,q)=>q[0]-p[0]);let cur=0;const sg=[];cuts.forEach(([a,b])=>{sg.push([cur,a]);cur=b});sg.push([cur,-60]);
 sg.forEach(([a,b])=>{if(a-b>.01){wallZ(x,a,b,0,1.1,cw(a,b,0,1.1,'gwall',DADO));wallZ(x,a,b,1.1,3,cw(a,b,1.1,3,'wall',PAINT));trim(x>0?1.435:-1.435,a,b)}});
 gaps.forEach(z=>wallZ(x,z+.57,z-.57,2.65,3,cw(z+.57,z-.57,2.65,3,'wall',PAINT)))}
wallRun(-1.5,gz[0],[[0,-16],[-33.5,-34.5]]);wallRun(1.5,gz[1],[[0,-16]]);
wallZ(-1.5,-33.5,-34.5,2.65,3,cw(-33.5,-34.5,2.65,3,'wall',PAINT));
/* lift (elevator) at the start end */
const steel=new T.MeshPhongMaterial({color:0xb9bdc2,specular:0xffffff,shininess:90,emissive:0x202022}),wc=()=>tm('wall',2,1.7,0xffeccb);
B(.95,3,.1,-1.025,1.5,.05,wc());B(.95,3,.1,1.025,1.5,.05,wc());B(1.1,.8,.1,0,2.6,.05,wc());
const elev={t:0,a:0},eL=B(.55,2.2,.04,-.275,1.1,.05,steel),eR=B(.55,2.2,.04,.275,1.1,.05,steel);
[-.58,.58].forEach(x=>B(.06,2.25,.14,x,1.12,.03,steel));B(1.22,.06,.14,0,2.25,.03,steel);
{const c=document.createElement('canvas');c.width=128;c.height=40;const g=c.getContext('2d');g.fillStyle='#0b0b0b';g.fillRect(0,0,128,40);g.fillStyle='#ff3b2f';g.font='bold 26px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('LIFT 11',64,21);const dsp=new T.Mesh(new T.PlaneGeometry(.5,.16),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));dsp.rotation.y=Math.PI;dsp.position.set(0,2.45,-.002);S.add(dsp);window.DSP=dsp}
B(.11,.26,.03,.85,1.1,-.02,steel);B(.04,.04,.02,.85,1.16,-.045,new T.MeshBasicMaterial({color:0xffc060}));B(.04,.04,.02,.85,1.06,-.045,new T.MeshBasicMaterial({color:0xffc060}));
B(1.8,.04,1.9,0,-.02,1.05,M(0x8a8680));[-.9,.9].forEach(x=>B(.06,2.4,1.9,x,1.2,1.05,steel));B(1.86,2.4,.06,0,1.2,2.0,steel);B(1.86,.06,1.9,0,2.4,1.05,steel);B(.9,.02,.7,0,2.36,1.05,glow);
B(1.0,1.2,.01,0,1.35,1.96,M(0xd9e2e8,{emissive:0x303a40}));B(1.6,.04,.04,0,.95,1.94,M(0xcccccc));B(.03,.5,.2,.86,1.2,1.7,steel);[1.05,1.2,1.35].forEach(y=>B(.02,.05,.05,.84,y,1.7,new T.MeshBasicMaterial({color:0xffe0a0})));
const cp2=()=>tm('wall',3,1.1,0xfff0c8);
const _h0=S.children.length;
/* ---------- lift lobby / hall (from the Nov-27 photos) ---------- */
{const mb=c=>new T.MeshBasicMaterial({color:c}),dk=M(0x2c3236),sl=M(0x8a9298),lo=cw(0,-16,0,1.1,'gwall',DADO);
 B(14,.1,16,0,-.06,-8,tile(17.5,20));B(14,.1,16,0,3.06,-8,ceilT(23,27));
 [-7,7].forEach(x=>{(x>0?[[0,-4.3],[-6.7,-16]]:[[0,-16]]).forEach(([a,b])=>{wallZ(x,a,b,0,1.1,lo);wallZ(x,a,b,1.1,3,cw(a,b,1.1,3,'wall',PAINT))});if(x>0)wallZ(7,-4.3,-6.7,2.4,3,cw(-4.3,-6.7,2.4,3,'wall',PAINT));
});
 [-1,1].forEach(q=>{B(5.5,1.1,.1,q*4.25,.55,.05,lo);B(5.5,1.9,.1,q*4.25,2.05,.05,cp2());B(5.5,1.1,.1,q*4.25,.55,-16,lo);B(5.5,1.9,.1,q*4.25,2.05,-16,cp2());
  B(1.5,2.4,.04,q*3.2,1.2,-.03,dark);B(1.2,2.2,.04,q*3.2,1.1,-.07,steel);B(.06,.14,.03,q*2.4,1.1,-.05,steel)});
 [[-3.8,-6],[3.8,-6],[-3.8,-11],[3.8,-11]].forEach(([x,z])=>{B(.8,1.1,.8,x,.55,z,mb(0xc9c6b6));B(.8,1.9,.8,x,2.05,z,M(0xf1e8d0));block(x,z,.8,.8)});
 B(.14,.5,.14,-6.85,1.2,-10.5,M(0xc01818));
 [-3,3].forEach(x=>{B(1.1,2.2,.08,x,1.1,-15.93,dwood);B(.9,2.1,.06,x,1.05,-15.89,doorM)});B(1.6,2.2,.06,5.5,1.1,-15.92,M(0x9aa3a8));B(.8,.28,.04,5.5,2.55,-15.9,M(0x7a1a2a));
 [-4,4].forEach(x=>[-3,-8,-13].forEach(z=>B(.5,.02,1.2,x,2.98,z,glow)));
 [-4,4].forEach(x=>[-8].forEach(z=>{const l=new T.PointLight(0xffe6c4,.9,11,1.3);l.position.set(x,2.6,z);S.add(l)}));
}
/* ---------- ghost copies of the hall one floor above and below ---------- */
{const hm=S.children.slice(_h0).filter(o=>o.isMesh);[-3.4,3.4].forEach(dy=>{hm.forEach(m=>{const c=m.clone();c.position.y+=dy;S.add(c)});B(3,3,.1,0,dy+1.5,-16.5,M(0x1c2022));B(1.5,2.4,.04,0,dy+1.2,-.03,dark);B(1.2,2.2,.04,0,dy+1.1,-.07,steel)})}
/* ---------- walkable dog-leg staircase, stacked so flights go up AND down at every landing ---------- */
{const g=M(0x3b3f42),g2=M(0x6a6d70),nos=M(0xd8d4c8),w=wc(),dk=M(0x2c3236);
 B(5.4,12.95,.1,9.7,3.025,-4.3,w);B(5.4,12.95,.1,9.7,3.025,-6.7,w);B(.1,12.95,2.4,12.45,3.025,-5.5,w);B(5.5,.1,2.5,9.7,9.55,-5.5,M(0xe9dfc2));B(.1,3,2.4,7,8,-5.5,w);B(5.6,.1,2.5,9.7,-3.5,-5.5,g2);B(1.4,.1,2.4,7.7,6.75,-5.5,g2);
 const rail=(xa,ya,xb,yb,z)=>{const m=B(Math.hypot(xb-xa,yb-ya),.05,.05,(xa+xb)/2,(ya+yb)/2+1,z,steel);m.rotation.z=Math.atan2(yb-ya,xb-xa);for(let i=0;i<=5;i++)B(.04,1,.04,xa+(xb-xa)*i/5,ya+(yb-ya)*i/5+.5,z,steel)};
 [-1,0,1].forEach(j=>{const y0=3.4*j;
  B(1.4,.1,2.4,7.7,y0-.05,-5.5,g2);B(1.2,.2,2.4,11.8,y0+1.6,-5.5,g2);B(.1,.3,2.4,7,y0+3.2,-5.5,w);B(.04,1.2,1,12.38,y0+2.4,-5.5,dk);
  for(let i=0;i<10;i++){const t=(i+1)*.17,u=y0+1.7+t;B(.28,.3,1.2,8.4+i*.28+.14,y0+t-.15,-4.9,g);B(.04,.03,1.2,8.4+i*.28+.02,y0+t+.015,-4.9,nos);B(.28,.3,1.2,11.2-i*.28-.14,u-.15,-6.1,g);B(.04,.03,1.2,11.2-i*.28-.02,u+.015,-6.1,nos)}
  const s1=B(3,.12,1.2,9.8,y0+.6,-4.9,g2);s1.rotation.z=.545;const s2=B(3,.12,1.2,9.8,y0+2.2,-6.1,g2);s2.rotation.z=-.545;
  rail(8.4,y0,11.2,y0+1.7,-5.5);rail(8.4,y0,11.2,y0+1.7,-4.35);rail(11.2,y0+1.7,8.4,y0+3.4,-5.5);rail(11.2,y0+1.7,8.4,y0+3.4,-6.65)});
 [1,4.2].forEach(y=>{const l=new T.PointLight(0xffe6c4,1,9,1.3);l.position.set(9.7,y,-5.5);S.add(l)})}
/* ---------- ground-floor entrance + reception (only shown on G) and per-floor sky ---------- */
const ENTG=new T.Group();S.add(ENTG);
{const gl=new T.MeshLambertMaterial({color:0x6fa8c4,transparent:true,opacity:.55}),fr=M(0x2c3236);
 [[.08,2.3,2.2,-6.9,1.15,-5.5,gl],[.12,.1,2.4,-6.9,2.35,-5.5,fr],[.12,2.3,.08,-6.9,1.15,-4.4,fr],[.12,2.3,.08,-6.9,1.15,-6.6,fr],[.12,2.3,.05,-6.9,1.15,-5.5,fr],[.7,1,1.8,-6.4,.5,-1.2,M(0x7a3f22)],[.8,.05,1.9,-6.4,1.02,-1.2,fr]].forEach(a=>ENTG.add(B(...a)));
 const en=label('EXIT',1,.5);en.position.set(-6.85,2.75,-5.5);en.rotation.y=Math.PI/2;ENTG.add(en)}
function skyFor(){if(S.background&&S.background.lerpColors)S.background.lerpColors(new T.Color(0x7f9d78),new T.Color(0xb4d8f5),Math.min(1,FL/14))}
/* balcony at the far end, with the lake view */
B(3,3,.1,0,1.5,-60.05,wc());
B(3,.1,3.1,0,-.05,-61.55,tile(3.75,3.75));B(3,.1,1.4,0,3.05,-60.8,ceilT(5,2.3));
[-1.45,1.45].forEach(x=>{B(.1,1,3.1,x,.5,-61.55,wc());B(.16,.05,3.1,x,1.03,-61.55,steel)});
B(3,.05,.05,0,1.05,-63.05,steel);B(3,.05,.05,0,.1,-63.05,steel);for(let i=0;i<20;i++)B(.025,.95,.025,-1.4+i*.1474,.58,-63.05,steel);
[[-1.1,-62.6],[1.1,-62.6]].forEach(([x,z])=>{const q=new T.Mesh(new T.CylinderGeometry(.2,.15,.32,14),M(0x8a4a2a));q.position.set(x,.16,z);S.add(q);[[0,.5,0,.28],[.1,.4,.05,.2],[-.1,.38,-.05,.2]].forEach(([a,y,b,r])=>{const f=new T.Mesh(new T.SphereGeometry(r,10,8),M(0x3f8a45));f.position.set(x+a,y+.3,z+b);S.add(f)})});
const vm=new T.Mesh(new T.PlaneGeometry(76,66.8),new T.MeshBasicMaterial({map:new T.TextureLoader().load(IMG.view),fog:false}));vm.position.set(0,13.5,-85);S.add(vm);
const cfr=M(0x3d4045);for(let z=-3;z>-60;z-=6){B(.66,.03,1.26,0,2.985,z,cfr);B(.58,.02,1.18,0,2.965,z,glow);B(.06,.04,.06,1.3,2.9,z+2.8,dark)}
const cpl=[0,1,2].map(()=>{const l=new T.PointLight(0xffe6c4,1.15,12,1.3);l.position.set(0,2.6,-3);S.add(l);return l});
[-1.38,1.38].forEach(x=>B(.12,.03,60,x,2.97,-30,new T.MeshBasicMaterial({color:0xffe3b8})));
{const gc=document.createElement('canvas');gc.width=gc.height=64;const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,236,200,.9)');r.addColorStop(1,'rgba(255,236,200,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const gt=new T.CanvasTexture(gc);
 for(let z=-3;z>-60;z-=6){const s=new T.Sprite(new T.SpriteMaterial({map:gt,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.18,fog:false}));s.scale.set(2.6,2.6,1);s.position.set(0,2.8,z);S.add(s)}}
const DOORS=[];
function dr(x,z,n,sd){
 B(.12,2.65,.07,x,1.325,z-.535,dwood);B(.12,2.65,.07,x,1.325,z+.535,dwood);B(.12,.1,1.14,x,2.15,z,dwood);B(.05,.42,.99,x,2.41,z,M(0x8aa0a8));
 const pv=new T.Group();pv.position.set(x+sd*.035,0,z+.5);S.add(pv);B(.08,2.1,1,0,1.05,-.5,doorM,pv);B(.05,.04,.14,sd*.065,1.0,-.88,M(0xcccccc),pv);
 const l=label(n,.22,.11);l.rotation.y=sd*Math.PI/2;l.position.set(sd*.05,1.8,-.5);pv.add(l);
 const dir=-sd,inn=new T.Group();inn.visible=false;S.add(inn);const D=2.6,cx=x+dir*(D/2+.06),bm=c=>new T.MeshBasicMaterial({color:c});
 B(D,.04,1.14,cx,.02,z,bm(0xa89f8a),inn);B(D,.04,1.14,cx,2.18,z,bm(0xf0ead8),inn);
 B(D,2.2,.04,cx,1.1,z-.57,bm(0xe3d9bd),inn);B(D,2.2,.04,cx,1.1,z+.57,bm(0xd8cdb0),inn);
 B(.04,2.2,1.14,x+dir*(D+.06),1.1,z,bm(0xf2e9c8),inn);
 B(.03,1.0,.7,x+dir*(D+.03),1.3,z,bm(0xcfe6f6),inn);B(.5,.3,.7,x+dir*(D*.7),.2,z,bm(0x5a6a8a),inn);
 DOORS.push({x,z,sd,n,pv,inn,a:0,open:0,occ:0})}
for(let k=-8;k<=8;k++){if(k){const z=-34+5.5*k;if(z<-16&&z>-57)dr(-1.47,z,1107-2*k,1)}const z=-31.25+5.5*k;if(z<-16&&z>-57)dr(1.47,z,1108-2*k,-1)}
/* ---------- every other door opens into a real 4-bed room ---------- */
const RMS=[],rmL=new T.PointLight(0xfff0d8,0,9,1.3);S.add(rmL);
{const fl=phong(tm('rfloor',3,1.2),0xe4e2da),cwl=M(0xe9dfc2),wd=M(0x7a3f22),dk2=M(0x2c3236),dsk=M(0x8a4a2d),chr=M(0xd9c9a3),bm=['navy','pink','blue'].map(n=>tm(n,2,1)),cm=tm('curt',1.5,1),wk=wc(),TY=[4,2,1,4,2,4,1,2,4,2,1,4,2,4];let q=0;
 DOORS.forEach((d,i)=>{const n=TY[i%14],D=n==4?8.95:n==2?6.2:4.9,q2=-d.sd,xi=q2*1.55,xc=t=>xi+q2*t,zc=d.z,e=xi+q2*D;
  B(D,.1,3.1,xc(D/2),-.06,zc,fl);B(D,.1,3.1,xc(D/2),3.06,zc,cwl);B(.5,.02,1.2,xc(D/2),2.98,zc,glow);
  [-1,1].forEach(s=>B(D,3,.1,xc(D/2),1.5,zc+s*1.6,wk));B(.1,3,3.2,e,1.5,zc,wk);
  B(.04,1.5,1.6,e-q2*.06,1.8,zc,dk2);B(.06,2.4,2,e-q2*.12,1.5,zc,cm);
  [-1,1].forEach(s=>{(n==4?[['d',1.2],['b',2.8,1],['w',4.4],['b',6,-1],['d',7.9]]:n==2?[['d',1.2],['b',2.8,1],['w',4.4]]:s>0?[['d',1.2],['b',2.8,1]]:[['w',1.8]]).forEach(([k,t,hd])=>{
   if(k=='b'){B(2,.1,.92,xc(t),.28,zc+s*1.07,wd);B(1.94,.16,.84,xc(t),.4,zc+s*1.07,bm[q++%3]);B(.06,.55,.92,xc(t+hd),.45,zc+s*1.07,wd);block(xc(t),zc+s*1.07,2,.92)}
   else if(k=='w'){B(1.2,1.9,.6,xc(t),.95,zc+s*1.25,wood);block(xc(t),zc+s*1.25,1.2,.6)}
   else{B(1,.04,.6,xc(t),.74,zc+s*1.25,dsk);B(.04,.72,.6,xc(t)-.45,.36,zc+s*1.25,dk2);B(.04,.72,.6,xc(t)+.45,.36,zc+s*1.25,dk2);B(.4,.05,.4,xc(t),.45,zc+s*.8,chr);B(.4,.45,.04,xc(t),.7,zc+s*.62,chr);block(xc(t),zc+s*1.25,1,.6);block(xc(t),zc+s*.8,.4,.4)}})});
  RMS.push({d,n,D,xa:Math.min(q2*1.6,q2*(D+1.25)),xb:Math.max(q2*1.6,q2*(D+1.25)),ga:Math.min(q2*1.2,q2*1.62),gb:Math.max(q2*1.2,q2*1.62),lx:xc(D/2),lz:zc})})}
B(.12,1.6,1.4,1.43,1.0,-22.2,M(0xa01820));B(.12,1.6,1.4,1.43,1.0,-23.8,M(0x8a8f96));
B(.1,.1,.1,1.4,2.2,-12,M(0xcc0000));

/* ---------- room ---------- */

function tr(n,rx,rz){const m=tm(n,rx,rz);m.map.wrapS=m.map.wrapT=T.RepeatWrapping;return m}
const mc=document.createElement('canvas');mc.width=32;mc.height=64;{const g=mc.getContext('2d'),gr=g.createLinearGradient(0,0,32,64);gr.addColorStop(0,'#e4eef4');gr.addColorStop(.5,'#a9bccb');gr.addColorStop(1,'#d3e0ea');g.fillStyle=gr;g.fillRect(0,0,32,64)}
const mgl=new T.MeshBasicMaterial({map:new T.CanvasTexture(mc)});
const wl=new T.PointLight(0xcfe3ff,0,8);wl.position.set(-9.6,1.8,-34);S.add(wl);
const nl=new T.PointLight(0xa9d4ff,0,7,1.6);nl.position.set(-1.95,2.1,-35.525);S.add(nl);const lapL=new T.PointLight(0xaad0ff,0,2.6,2);S.add(lapL);
const pil=(x,y,z,c)=>{const o=new T.Mesh(new T.SphereGeometry(1,16,10),M(c));o.scale.set(.27,.07,.19);o.position.set(x,y,z);S.add(o)};
const bottle=(x,y,z,c)=>{const o=new T.Mesh(new T.CylinderGeometry(.034,.034,.2,12),new T.MeshLambertMaterial({color:c,transparent:true,opacity:.72}));o.position.set(x,y+.1,z);S.add(o);const k=new T.Mesh(new T.CylinderGeometry(.018,.02,.035,10),M(0xf2f2f2));k.position.set(x,y+.215,z);S.add(k)};
const flask=(x,y,z,c)=>{const o=new T.Mesh(new T.CylinderGeometry(.04,.04,.26,14),M(c));o.position.set(x,y+.13,z);S.add(o);const k=new T.Mesh(new T.CylinderGeometry(.043,.043,.04,14),dark);k.position.set(x,y+.28,z);S.add(k)};
const books=(x,y,z,cs)=>cs.forEach((c,i)=>{B(.2-i*.01,.032,.28,x,y+.016+i*.033,z,M(c));B(.2-i*.01,.02,.27,x,y+.016+i*.033,z+.012,M(0xf1ead6))});
const lamps=[],LAPS=[],CK=[],deskSws=[];
var AC=null;
function clickSnd(on){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime;o.type='square';o.frequency.setValueAtTime(on?1500:950,t0);g.gain.setValueAtTime(.045,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.045);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+.05)}catch(e){}}
function lampToggle(L){L.on^=1;clickSnd(L.on)}
function glowTex(r,g,b){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,1,32,32,32);gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.4,`rgba(${r},${g},${b},.3)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)}
function hit(w,h,d,x,y,z,tip,fn,room=1){const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.position.set(x,y,z);m.visible=false;S.add(m);m.userData={tip,fn,room};CK.push(m);return m}
let lapUse=null,lastLap=null,lk=0,fovCur=72,spOpen=0;
function lampAt(x,z){B(.14,.02,.14,x,.78,z,dark);B(.012,.34,.012,x,.95,z,dark);
 const sh=new T.MeshLambertMaterial({color:0xe8dfc8,side:T.DoubleSide}),bm=new T.MeshBasicMaterial({color:0x6a6558});
 const hd=new T.Mesh(new T.CylinderGeometry(.045,.09,.12,18,1,true),sh);hd.position.set(x,1.14,z);S.add(hd);
 const bl=new T.Mesh(new T.SphereGeometry(.03,10,8),bm);bl.position.set(x,1.1,z);S.add(bl);
 const pl=new T.PointLight(0xffe0a0,0,4.6,2);pl.position.set(x,1.05,z);S.add(pl);
 const halo=new T.Sprite(new T.SpriteMaterial({map:glowTex(255,225,150),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.set(.42,.42,1);halo.position.set(x,1.1,z);S.add(halo);
 const pool=new T.Mesh(new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:glowTex(255,200,110),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:false}));pool.rotation.x=-Math.PI/2;pool.position.set(x,.7715,z);S.add(pool);
 const L={x,z,on:0,sh,bm,pl,halo,pool,nm:x>-5?'Door-side desk lamp':'Window-side desk lamp'};lamps.push(L);hit(.26,.5,.26,x,.98,z,()=>L.nm+' is '+(L.on?'ON - click to turn OFF':'OFF - click to turn ON'),()=>lampToggle(L));
 I.push({b:[x-.12,x+.12,z-.12,z+.12],d:1.1,acts:()=>({E:['Table lamp '+(L.on?'OFF':'ON'),()=>lampToggle(L)]})});return L}
/* each desk lamp gets its own switch: extension board on the table, with LED, label and cable */
function deskSwitch(L,f){const t=.77,x=L.x,z=L.z+f*.32,s=f>0?1:-1;
 B(.17,.026,.06,x,t+.013,z,M(0xe9e6dc));B(.15,.003,.008,x,t+.0275,z+f*.012,M(0xcfcabb));
 const lc=document.createElement('canvas');lc.width=160;lc.height=64;const lg=lc.getContext('2d');lg.fillStyle='#e9e6dc';lg.fillRect(0,0,160,64);lg.fillStyle='#2a2a2a';lg.font='bold 30px sans-serif';lg.textAlign='center';lg.textBaseline='middle';lg.fillText('LAMP',80,34);
 const lb=new T.Mesh(new T.PlaneGeometry(.08,.032),new T.MeshBasicMaterial({map:new T.CanvasTexture(lc),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));lb.rotation.set(-Math.PI/2,0,f>0?0:Math.PI);lb.position.set(x-.02*s,t+.0268,z);S.add(lb);
 const led=new T.MeshBasicMaterial({color:0x3a1010});B(.009,.006,.009,x-.072*s,t+.029,z,led);
 const rk=new T.Group();rk.position.set(x+.05*s,t+.032,z);S.add(rk);B(.046,.012,.034,0,0,0,M(0x2b2b2b),rk);B(.04,.002,.013,0,.0065,f*.009,M(0xdedede),rk);
 const cb=M(0x1a1a1a),za=z-f*.03,zb=L.z+f*.07;B(.007,.005,Math.abs(za-zb),x,t+.0035,(za+zb)/2,cb);
 const D={L,f,rk,led,v:0};deskSws.push(D);
 hit(.2,.1,.12,x,t+.04,z,()=>'Lamp switch is '+(L.on?'ON - click to turn OFF':'OFF - click to turn ON'),()=>lampToggle(L));
 I.push({b:[x-.12,x+.12,z-.09,z+.09],d:1.0,acts:()=>({E:['Lamp switch '+(L.on?'OFF':'ON'),()=>lampToggle(L)]})})}
function deskSwAnim(dt){const k=Math.min(1,dt*14);deskSws.forEach(o=>{o.v=lerp(o.v,o.L.on?1:0,k);o.rk.rotation.x=o.f*lerp(-.3,.3,o.v);o.led.color.setHex(o.L.on?0xff3b2a:0x3a1010)})}
function clk(){const d=new Date();return('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function wrapTxt(g,t,mw){const o=[],push=l=>{while(l.length>1&&g.measureText(l).width>mw){let i=l.length-1;while(i>1&&g.measureText(l.slice(0,i)).width>mw)i--;o.push(l.slice(0,i));l=l.slice(i)}o.push(l)};
 t.split('\n').forEach(p=>{let ln='';p.split(' ').forEach(w=>{const tt=ln?ln+' '+w:w;if(ln&&g.measureText(tt).width>mw){push(ln);ln=w}else ln=tt});push(ln)});return o}
function drawLap(L,now){const g=L.g2,w=512,h=320;g.textAlign='left';g.textBaseline='alphabetic';
 if(!L.on){g.fillStyle='#040507';g.fillRect(0,0,w,h);return}
 if(L.boot<1){g.fillStyle='#070d18';g.fillRect(0,0,w,h);g.fillStyle='#cfe3ff';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('HostelBook',w/2,150);g.fillStyle='#233044';g.fillRect(156,185,200,8);g.fillStyle='#6fb1ff';g.fillRect(156,185,200*L.boot,8);return}
 const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#1a3560');gr.addColorStop(.6,'#2f6fa8');gr.addColorStop(1,'#5db0c8');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.font='12px sans-serif';g.textAlign='center';
 [['Files','#f2c14e',22,22],['Web','#4ea8f2',22,92],['Music','#e0647a',22,162]].forEach(([n,c,x,y])=>{g.fillStyle=c;g.fillRect(x,y,40,34);g.fillStyle='#fff';g.fillText(n,x+20,y+50)});
 const wx=92,wy=20,ww=400,wh=250,use=L===lapUse;
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(wx+4,wy+5,ww,wh);g.fillStyle='#fbfaf4';g.fillRect(wx,wy,ww,wh);g.fillStyle='#d8d5c6';g.fillRect(wx,wy,ww,26);
 ['#e06060','#e0b840','#5cc060'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(wx+14+i*16,wy+13,5,0,7);g.fill()});
 g.fillStyle='#333';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText('Notes - hostel.txt',wx+70,wy+18);
 g.font='15px monospace';const raw=L.done+L.cur;
 if(!raw){g.fillStyle='#9a9a94';g.fillText(use?'Start typing...':'Sit down and press U to type',wx+12,wy+50)}
 const cur=use&&((now/500)|0)%2===0?'|':'',lines=wrapTxt(g,raw+cur,ww-24),ml=Math.floor((wh-40)/20);
 g.fillStyle='#1d1d1d';lines.slice(-ml).forEach((ln,i)=>g.fillText(ln,wx+12,wy+50+i*20));
 g.fillStyle='rgba(8,14,26,.92)';g.fillRect(0,h-30,w,30);g.fillStyle='#6fb1ff';g.fillRect(8,h-24,18,18);g.fillStyle='#e6eefc';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText('HostelBook',32,h-10);
 g.textAlign='center';g.fillStyle=use?'#ffd166':'#9fb3cc';g.fillText(use?'Esc: stop typing':'Notes',w/2,h-10);
 g.textAlign='right';g.fillStyle='#e6eefc';g.fillText(clk(),w-10,h-10);
 [0,1,2,3].forEach(i=>g.fillRect(w-106+i*5,h-10-(i+1)*4,3,(i+1)*4));g.strokeStyle='#e6eefc';g.strokeRect(w-78,h-20,22,11);g.fillStyle='#5cc060';g.fillRect(w-76,h-18,16,7)}
function mkLaptop(x,t,zc,f,dx){
 const gz=zc-f*.11,g=new T.Group();g.position.set(x,t,gz);S.add(g);
 B(.34,.015,.23,0,.008,f*.11,M(0x2b2b2b),g);
 {const kc=document.createElement('canvas');kc.width=256;kc.height=168;const k=kc.getContext('2d');k.fillStyle='#26272b';k.fillRect(0,0,256,168);k.fillStyle='#3d3f45';
  for(let r=0;r<5;r++){if(r==4)k.fillRect(70,8+r*20,116,16);else for(let c=0;c<13;c++)k.fillRect(8+c*18.4,8+r*20,16,16)}
  k.fillStyle='#303238';k.fillRect(88,112,80,46);k.strokeStyle='#4a4d55';k.strokeRect(88,112,80,46);
  const kg=new T.Group();kg.position.set(0,.0165,f*.11);kg.rotation.y=f>0?0:Math.PI;g.add(kg);
  const kp=new T.Mesh(new T.PlaneGeometry(.32,.21),new T.MeshLambertMaterial({map:new T.CanvasTexture(kc)}));kp.rotation.x=-Math.PI/2;kg.add(kp)}
 const sc=new T.Group();sc.position.set(0,.0215,0);g.add(sc);B(.34,.22,.012,0,.11,0,M(0x1d1d1d),sc);
 const cv=document.createElement('canvas');cv.width=512;cv.height=320;const tex=new T.CanvasTexture(cv);tex.anisotropy=4;
 const scr=new T.Mesh(new T.PlaneGeometry(.31,.19),new T.MeshBasicMaterial({map:tex,toneMapped:false,fog:false}));scr.position.set(0,.11,f*.0066);scr.rotation.y=f>0?0:Math.PI;sc.add(scr);
 const L={g,sc,x,z:zc,f,chx:dx,chz:zc+f*.55,g2:cv.getContext('2d'),tex,open:0,a:0,on:0,boot:0,done:'',cur:'',ft:0,cl:f*(Math.PI/2-.015),op:-.3*f};
 L.cam={x,y:t+.016+.105+.04,z:gz-f*.0325+f*.44,p:Math.atan2(-.04,.44)};
 sc.rotation.x=L.cl;LAPS.push(L);drawLap(L,0);tex.needsUpdate=true;
 I.push({b:[x-.2,x+.2,zc-.14,zc+.14],d:1.0,acts:()=>({E:[L.open?'Close laptop':'Open laptop',()=>lapToggle(L)],U:['Use laptop (type)',()=>useLaptop(L)]})});
 hit(.38,.26,.3,x,t+.12,zc+f*.02,()=>L.open?(seatedLap()===L?'Laptop - click to type on it':'Laptop - click to close lid'):'Laptop - click to open',()=>{if(L.open&&seatedLap()===L)useLaptop(L);else lapToggle(L)});
 return L}
function deskItems(xc,zc,f){const t=.77,i=xc>-3?(f>0?0:1):(f>0?2:3);
 const lap=()=>mkLaptop(xc-.15,t,zc,f,xc);
 const pens=()=>{const o=new T.Mesh(new T.CylinderGeometry(.04,.04,.09,12),M(0x2a4a8a));o.position.set(xc+.38,t+.045,zc+f*.12);S.add(o);[0xd03030,0x2a70d8,0x222222,0x2faa4a].forEach((c,k)=>B(.008,.12,.008,xc+.38+(k-1.5)*.014,t+.12,zc+f*.12,M(c)))};
 if(i==0){lap();bottle(xc+.3,t,zc+f*.05,0x4aa0e0);pens()}
 if(i==1){books(xc-.3,t,zc,[0x2a4a7a,0x7a2a2a,0xc9a24a]);B(.3,.008,.2,xc+.1,t+.004,zc+f*.05,M(0xf4f1e6));deskSwitch(lampAt(xc+.3,zc-f*.1),f);pens()}
 if(i==2){deskSwitch(lampAt(xc-.38,zc-f*.1),f);books(xc+.1,t,zc,[0x2f6a4a,0x4a3a6a,0xb8402a,0x1c2a4a]);flask(xc+.38,t,zc+f*.05,0x3a3a3a)}
 if(i==3){lap();books(xc+.3,t,zc,[0x7a2a2a,0x2a4a7a]);bottle(xc+.42,t,zc+f*.15,0x2fb0a0)}}
const RZ0=-35.8,RZ1=-32.2,RL=9,GR=M(0x8d8c86),SV=M(0xc8c8c8),BG=M(0x9c8c64),wallT=()=>tm('wall',5,1.7,0xd4cdb4);
B(RL,.1,3.6,-6,-.05,-34,phong(tr('rfloor',15,6)));B(RL,.1,3.6,-6,3.05,-34,window.rceil=new T.MeshLambertMaterial({color:0xe4ded0,emissive:0x14130f}));
B(RL,3,.1,-6,1.5,-35.85,wallT());B(RL,3,.1,-6,1.5,-32.15,wallT());B(.1,3,3.7,-10.55,1.5,-34,tm('wall',2,1.7,0xd4cdb4));
B(.02,3,1.3,-1.57,1.5,-35.15,wallT());B(.02,3,1.3,-1.57,1.5,-32.85,wallT());B(.02,.35,1,-1.57,2.825,-34,wallT());
B(RL,.1,.02,-6,.05,-35.79,GR);B(RL,.1,.02,-6,.05,-32.21,GR);B(.02,.1,3.6,-10.49,.05,-34,GR);
B(1.3,.02,.2,-4,2.99,-34,M(0xdcdcd8));B(1.3,.02,.2,-8,2.99,-34,M(0xdcdcd8));B(1.2,.03,.1,-4,2.97,-34,rglow);B(1.2,.03,.1,-8,2.97,-34,rglow);
{const cm=M(0xf2ede0,{emissive:0x2a2822});B(RL,.07,.07,-6,2.965,-35.765,cm);B(RL,.07,.07,-6,2.965,-32.235,cm);B(.07,.07,3.6,-10.465,2.965,-34,cm);B(.07,.07,3.6,-1.605,2.965,-34,cm);const sd=new T.Mesh(new T.CylinderGeometry(.06,.06,.03,20),M(0xf4f4f0,{emissive:0x303030}));sd.position.set(-8.9,2.985,-33);S.add(sd);B(.012,.012,.012,-8.9,2.968,-33,new T.MeshBasicMaterial({color:0xff2020}))}
/* ceiling fan */
const fan=new T.Group();fan.position.set(-6,3,-34);S.add(fan);
const fb=new T.Group();fb.position.y=-.38;fan.add(fb);
const cyl=(r,h,y,m,p)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,16),m);o.position.y=y;p.add(o)};
const fm=M(0x4a3a30);cyl(.04,.3,-.15,fm,fan);cyl(.13,.1,0,fm,fb);cyl(.07,.04,.07,fm,fb);
for(let i=0;i<3;i++){const g=new T.Group();g.rotation.y=i*2.094;fb.add(g);B(.6,.015,.14,.42,-.02,0,fm,g).rotation.z=.07}
const sw={fan:2,fl:2,light:1,night:0,spd:0};
/* door */
const door={t:0,a:0},pv=new T.Group();pv.position.set(-1.5,0,-33.5);S.add(pv);
const stl=new T.MeshPhongMaterial({color:0xc9ccd0,specular:0xffffff,shininess:90}),eb=M(0x4a2e18);
B(.045,2.1,.99,0,1.05,-.5,doorM,pv);
[.15,1.05,1.9].forEach(y=>{const hg=new T.Mesh(new T.CylinderGeometry(.012,.012,.1,10),stl);hg.position.set(0,y,.005);pv.add(hg)});
[1,-1].forEach(s=>{const rs=new T.Mesh(new T.CylinderGeometry(.03,.03,.012,16),stl);rs.rotation.z=Math.PI/2;rs.position.set(s*.03,1.0,-.9);pv.add(rs);B(.05,.012,.012,s*.05,1.0,-.9,stl,pv);B(.012,.012,.14,s*.058,1.0,-.84,stl,pv);B(.01,.17,.07,s*.026,.98,-.9,stl,pv)});
B(.05,.18,.9,0,.12,-.5,stl,pv);B(.05,.07,.28,-.05,2.0,-.35,M(0x333333),pv);B(.015,.015,.3,-.065,2.02,-.2,stl,pv);
const sg=label('1107',.22,.11);sg.rotation.y=Math.PI/2;sg.position.set(.04,1.85,-.5);pv.add(sg);
B(.17,.1,1.14,-1.5,2.15,-34,dwood);B(.17,2.65,.07,-1.5,1.325,-34.535,dwood);B(.17,2.65,.07,-1.5,1.325,-33.465,dwood);B(.05,.45,1.0,-1.5,2.425,-34,M(0x8aa0a8));
B(.2,.015,1.0,-1.5,.008,-34,stl);
/* AC grille, switchboard, night light */
B(.03,.28,1.7,-1.57,2.6,-34,M(0xdcdcd6));for(let i=0;i<6;i++)B(.035,.012,1.62,-1.58,2.49+i*.04,-34,dark);
const ntm=new T.MeshBasicMaterial({color:0x6c7a88});B(.03,.05,.64,-1.56,2.12,-35.525,M(0xe8e8e8));B(.028,.032,.5,-1.585,2.12,-35.525,ntm);
hit(.08,.12,.66,-1.58,2.12,-35.525,()=>'Night tube is '+(sw.night?'ON - click to turn OFF':'OFF - click to turn ON'),()=>{sw.night^=1});
const swR=[],kn=new T.Group();let knA=-60;
/* proper modular switchboard: wall shadow > mounting frame > face plate > modules (switches, regulator, socket) */
{const WF=-1.58,PZ=-32.475,PY=1.42,FX=WF-.02,XF=FX-.006,px2z=x=>PZ+(x-160)*.0015625,py2y=y=>PY+.43-y*.0015625;
 B(.002,.96,.56,WF-.001,PY,PZ,M(0x9a9586));
 B(.012,.94,.54,WF-.006,PY,PZ,M(0xe8e4d6));
 B(.008,.88,.5,WF-.016,PY,PZ,M(0xf5f3ea));
 {const scm=M(0xb9b6ab),slm=M(0x3a3a3a);[-1,1].forEach(a=>[-1,1].forEach(b=>{const sc=new T.Mesh(new T.CylinderGeometry(.008,.008,.004,14),scm);sc.rotation.z=Math.PI/2;sc.position.set(WF-.014,PY+a*.455,PZ+b*.26);S.add(sc);B(.0012,.0025,.011,WF-.0166,PY+a*.455,PZ+b*.26,slm)}))}
 const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const c=document.createElement('canvas');c.width=320;c.height=550;const g=c.getContext('2d');
 g.fillStyle='#f5f3ea';g.fillRect(0,0,320,550);g.strokeStyle='#d3cfbf';g.lineWidth=3;g.strokeRect(2,2,316,546);
 g.fillStyle='#2f3033';rr(g,10,10,300,50,8);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='bold 20px sans-serif';g.fillText('MAIN SWITCH BOARD',140,34);g.font='12px sans-serif';g.fillStyle='#b9bcc2';g.fillText('ROOM 1107',140,52);g.font='10px sans-serif';g.fillText('MAINS',284,52);
 const cell=(cx,top,label,dash)=>{rr(g,cx-70,top,140,138,10);g.fillStyle='#ebe8dc';g.fill();g.strokeStyle='#c5c1b0';g.lineWidth=2;if(dash)g.setLineDash([6,4]);g.stroke();g.setLineDash([]);g.fillStyle='#2a2a2a';g.textAlign='center';g.font='bold 15px sans-serif';g.fillText(label,cx,top+26)};
 cell(80,70,'TUBE LIGHT');cell(240,70,'FAN');cell(80,214,'NIGHT TUBE');cell(240,214,'FAN SPEED');cell(80,358,'SOCKET 5A');cell(240,358,'DESK LAMPS',1);
 g.fillStyle='#55534a';g.font='14px sans-serif';g.fillText('Switch is on',240,418);g.fillText('each table',240,440);g.font='bold 12px sans-serif';g.fillText('(extension board)',240,466);
 g.fillStyle='#2a2a2a';g.font='bold 14px sans-serif';for(let q=1;q<=5;q++){const a=(-120+60*(q-1))*Math.PI/180;g.fillText(''+q,240+54*Math.sin(a),306-54*Math.cos(a)+5)}
 g.fillStyle='#8a867a';g.font='11px sans-serif';g.fillText('Switch off before servicing  ·  Do not overload',160,522);
 const lp=new T.Mesh(new T.PlaneGeometry(.5,.86),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}));lp.rotation.y=-Math.PI/2;lp.position.set(FX-.0008,PY,PZ);S.add(lp);
 B(.004,.009,.009,FX-.002,py2y(34),px2z(284),new T.MeshBasicMaterial({color:0x44ff66}));
 const mkR=(pxx,pyy,get,set,col,name)=>{const z=px2z(pxx),y=py2y(pyy);B(.006,.14,.1,FX-.003,y,z,M(0xd3d0c1));
  const gp=new T.Group();gp.position.set(XF,y,z);S.add(gp);B(.012,.1,.07,-.006,0,0,M(0x3a3a3a),gp);
  const rc=document.createElement('canvas');rc.width=64;rc.height=96;const tex=new T.CanvasTexture(rc);
  const fc=new T.Mesh(new T.PlaneGeometry(.062,.092),new T.MeshBasicMaterial({map:tex}));fc.rotation.y=-Math.PI/2;fc.position.x=-.0125;gp.add(fc);
  const lm=new T.MeshBasicMaterial({color:0x2a2a2a});B(.006,.014,.014,XF-.003,y+.058,z,lm);
  swR.push({g:gp,get,c:col,led:lm,v:0,g2:rc.getContext('2d'),tex,last:-1});
  hit(.08,.15,.13,XF-.01,y,z,()=>name+' is '+(get()?'ON - click to turn OFF':'OFF - click to turn ON'),()=>{set();clickSnd(get()?1:0)})};
 mkR(80,158,()=>sw.light,()=>{sw.light^=1},0x44ff66,'Tube light');
 mkR(240,158,()=>sw.fan>0,()=>{if(sw.fan){sw.fl=sw.fan;sw.fan=0}else sw.fan=sw.fl||2},0x44ff66,'Fan');
 mkR(80,302,()=>sw.night,()=>{sw.night^=1},0x66bbff,'Night tube');
 /* fan regulator dial */
 {const zk=px2z(240),yk=py2y(306);const sk=new T.Mesh(new T.CylinderGeometry(.056,.056,.006,28),M(0xd3d0c1));sk.rotation.z=Math.PI/2;sk.position.set(FX-.003,yk,zk);S.add(sk);
  kn.position.set(XF,yk,zk);S.add(kn);const kc=new T.Mesh(new T.CylinderGeometry(.036,.04,.022,20),M(0x2e2e2e));kc.rotation.z=Math.PI/2;kc.position.x=-.011;kn.add(kc);B(.008,.03,.008,-.024,.02,0,M(0xffffff),kn);
  hit(.1,.11,.11,XF-.01,yk,zk,()=>'Fan speed '+(sw.fan||'OFF')+' - click for next speed',()=>{sw.fan=sw.fl=((sw.fan||sw.fl||0)%5)+1;clickSnd(1)})}
 /* 5A three-pin socket */
 {const z=px2z(80),y=py2y(444),hm=M(0x1a1a1a);B(.008,.12,.12,FX-.004,y,z,M(0xd3d0c1));B(.006,.1,.1,FX-.011,y,z,M(0xf7f6f0));
  B(.0016,.016,.016,FX-.0145,y+.024,z,hm);B(.0016,.011,.011,FX-.0145,y-.016,z-.022,hm);B(.0016,.011,.011,FX-.0145,y-.016,z+.022,hm)}
}
/* window + pleated curtain on a rod */
B(.03,1.9,2.2,-10.47,1.5,-34,new T.MeshBasicMaterial({map:new T.TextureLoader().load(IMG.view)}));
for(let i=0;i<7;i++)B(.03,1.9,.03,-10.43,1.5,-35.0+i*.33,dark);B(.03,.03,2.2,-10.43,1.3,-34,dark);
B(.04,.06,2.3,-10.45,2.48,-34,M(0xdddddd));B(.04,.06,2.3,-10.45,.52,-34,M(0xdddddd));
const cvs=document.createElement('canvas');cvs.width=cvs.height=32;{const g=cvs.getContext('2d');g.fillStyle='#cdae8c';g.fillRect(0,0,32,32);g.fillStyle='#7a4a33';g.fillRect(3,3,11,11);g.fillRect(19,19,11,11);g.fillStyle='#b98a6a';g.fillRect(6,6,5,5);g.fillRect(22,22,5,5)}
const ctx=new T.CanvasTexture(cvs);ctx.wrapS=ctx.wrapT=T.RepeatWrapping;ctx.repeat.set(18,36);ctx.anisotropy=8;
const ct=new T.MeshLambertMaterial({map:ctx,side:T.DoubleSide});
function pan(z0,dr){const g=new T.PlaneGeometry(1.1,2.15,56,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,.055*Math.sin(x*31.4)+.012*Math.sin(x*77+1))}g.rotateY(Math.PI/2);g.computeVertexNormals();
 const gr=new T.Group();gr.position.set(-10.3,1.55,z0);const m=new T.Mesh(g,ct);m.position.z=dr*.55;gr.add(m);S.add(gr);return gr}
const rings=[];function mkRings(z0,dr){for(let k=-3;k<=2;k++){const xi=.05+.2*k;if(Math.abs(xi)>.55)continue;const r=new T.Mesh(new T.TorusGeometry(.028,.006,6,14),SV);r.position.set(-10.3,2.655,z0);S.add(r);rings.push({r,xi,dr,z0})}}
function posRings(s){rings.forEach(o=>o.r.position.z=o.z0+s*(o.dr*.55-o.xi))}
const cL=pan(-35.1,1),cR=pan(-32.9,-1);mkRings(-35.1,1);mkRings(-32.9,-1);posRings(1);
const cu={t:0,s:1},cur={scale:{set z(v){cL.scale.z=v;cR.scale.z=v;posRings(v)}}};
{const rd=new T.Mesh(new T.CylinderGeometry(.012,.012,2.5,10),SV);rd.rotation.x=Math.PI/2;rd.position.set(-10.3,2.66,-34);S.add(rd);[-1.27,1.27].forEach(o=>{const f=new T.Mesh(new T.SphereGeometry(.03,10,8),SV);f.position.set(-10.3,2.66,-34+o);S.add(f)});B(.03,.03,.03,-10.4,2.66,-35.25,SV);B(.03,.03,.03,-10.4,2.66,-32.75,SV)}
const bkt=(c,z)=>{const o=new T.Mesh(new T.CylinderGeometry(.2,.16,.32,18),M(c));o.position.set(-10.0,.16,z);S.add(o);const h=new T.Mesh(new T.TorusGeometry(.17,.012,6,16),SV);h.position.set(-10.0,.34,z);h.rotation.x=Math.PI/2;S.add(h)};
bkt(0x2a70d8,-34.1);bkt(0x2faa4a,-33.5);bkt(0xd03030,-32.9);B(.14,.36,.4,-10.1,.2,-34.85,M(0x252525));
/* beds */
const beds=[],I=[];
{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#a9c2ab';g.fillRect(0,0,128,128);for(let i=0;i<128;i+=2){g.fillStyle=i%4?'rgba(255,255,255,.06)':'rgba(0,0,0,.05)';g.fillRect(i,0,1,128);g.fillRect(0,i,128,1)}g.fillStyle='rgba(255,255,255,.55)';[16,80].forEach(p=>{g.fillRect(p,0,3,128);g.fillRect(0,p,128,3)});IMG.navy=c.toDataURL('image/png')}
function soft(sx,sy,sz,e,c,x,y,z,ry,dimple){const g=new T.SphereGeometry(1,30,20),p=g.attributes.position,sg=Math.sign,ab=Math.abs,pw=Math.pow;
 for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),q=p.getZ(i),X=sg(a)*pw(ab(a),e)*sx,Z=sg(q)*pw(ab(q),e)*sz;let Y=b*sy*(1-.5*pw(ab(X/sx),3)-.3*pw(ab(Z/sz),3));if(dimple&&b>0)Y-=.012*Math.exp(-(X*X/(sx*sx)+Z*Z/(sz*sz))*5);p.setXYZ(i,X,Y,Z)}
 g.computeVertexNormals();const m=new T.Mesh(g,M(c));m.position.set(x,y,z);m.rotation.y=ry||0;S.add(m);return m}
const pwc=document.createElement('canvas');pwc.width=pwc.height=16;{const g=pwc.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,16,16);g.fillStyle='rgba(0,0,0,.07)';for(let i=0;i<16;i+=2){g.fillRect(i,0,1,16);g.fillRect(0,i,16,1)}}
const pwt=new T.CanvasTexture(pwc);pwt.wrapS=pwt.wrapT=T.RepeatWrapping;pwt.repeat.set(10,14);
function pillow(x,y,z,c,ry,bc){const a=.19,b=.075,cc=.28,g=new T.BoxGeometry(2*a,2*b,2*cc,26,4,36),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const nx=p.getX(i)/a,nz=p.getZ(i)/cc,ny=p.getY(i)/b,hh=b*1.3*Math.pow(Math.max(0,(1-Math.pow(Math.abs(nx),3))*(1-Math.pow(Math.abs(nz),3))),.6);let Y=ny*hh;if(ny<0)Y*=.25;else Y+=-.012*Math.exp(-(nx*nx*2+nz*nz)*3)+.005*Math.sin(nz*17+nx*5)*Math.min(1,hh/b);p.setXYZ(i,p.getX(i)*(1-.1*nz*nz),Y,p.getZ(i)*(1-.06*nx*nx))}
 g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({color:c,map:(()=>{const k=document.createElement('canvas');k.width=64;k.height=96;const q=k.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,64,96);for(let i=0;i<96;i+=2){q.fillStyle='rgba(0,0,0,.06)';q.fillRect(0,i,64,1)}q.fillStyle='#'+('000000'+(bc||0x888888).toString(16)).slice(-6);q.fillRect(0,0,64,8);q.fillRect(0,88,64,8);q.fillRect(0,0,8,96);q.fillRect(56,0,8,96);return new T.CanvasTexture(k)})()}));m.position.set(x,y,z);m.rotation.y=ry;S.add(m)}
function sheet(cx,cz,tx,tint){const ws=44,pts=[[-.462,.34],[-.462,.462],[-.445,.503],[-.4,.514],[0,.516],[.4,.514],[.445,.503],[.462,.462],[.462,.34]],g=new T.PlaneGeometry(1.92,1,ws,pts.length-1),p=g.attributes.position;
 for(let j=0;j<pts.length;j++)for(let i=0;i<=ws;i++){const k=j*(ws+1)+i,x=(i/ws-.5)*1.92,[z,y]=pts[j],top=j>2&&j<6?1:0,w=.008+.003*Math.sin(x*6+z*4)+.0015*Math.sin(x*15-z*7);p.setXYZ(k,x,y+top*w+(j<3||j>5?0:0),z+(top?0:Math.sign(z)*w))}
 g.computeVertexNormals();const m=new T.Mesh(g,tm(tx,3,2,tint));m.material.side=T.DoubleSide;m.position.set(cx,0,cz);S.add(m)}
function bed(xh,d,f,tx,tint,steel,pc,bc){
 const cx=xh+d,zw=f>0?RZ0:RZ1,cz=zw+f*.45,cov=tm(tx,1,1,tint);
 B(2,.2,.04,cx,.36,cz-.43,wood);B(2,.2,.04,cx,.36,cz+.43,wood);B(.04,.2,.9,xh+2*d,.36,cz,wood);for(let i=0;i<6;i++)B(.2,.015,.86,xh+d*(.18+.33*i),.27,cz,wood);
 if(steel){B(.04,.04,.9,xh,.9,cz,dark);[-.43,.43].forEach(o=>B(.05,.62,.05,xh,.59,cz+o,dark));B(.025,.45,.8,xh,.6,cz,M(0xf2f2ee))}else B(.05,.6,.9,xh,.55,cz,wood);
 [[0,-.43],[0,.43],[2*d,-.43],[2*d,.43]].forEach(([a,b])=>B(.05,.27,.05,xh+a,.135,cz+b,dark));
 B(1.9,.1,.84,cx,.45,cz,cov);
 sheet(cx,cz,tx,tint);pillow(xh+.3*d,.55,cz,pc,.04*d,bc);B(.5,.2,.34,xh+1.15*d,.12,cz,M(0x2b3550));[-.1,.1].forEach(o=>B(.12,.03,.24,xh+1.75*d,.02,cz+o,M(0x222222)));
 block(cx,cz,2.06,.94);beds.push({cx,cz,f});
 I.push({b:[cx-1,cx+1,cz-.45,cz+.45],d:1.15,acts:()=>({E:['Sit on bed',()=>sit(cx,cz+f*.25,f>0?Math.PI:0,1.3)],R:['Sleep',()=>lie(xh+.5*d,cz)],C:['Bend down & look under',()=>crouch()]})});
}
bed(-4.8,1,-1,'navy',0xffffff,0,0xf2f2f2,0x2c3a6a);bed(-6.5,-1,-1,'pat',0xffffff,1,0xf4f0e4,0x8a8a98);bed(-4.8,1,1,'pink',0xffffff,0,0xece4c4,0xc9a0c0);bed(-6.5,-1,1,'blue',0xffffff,1,0xdbe8f5,0x2a5ab0);
/* wall shelves, sockets, hook rails */
function shelf(x,f,v){const zw=f>0?RZ0:RZ1,z=zw+f*.125,pc=[0x2a4a7a,0x7a2a2a,0xc9a24a,0x2f6a4a,0x4a3a6a,0xb8402a];
 [-.43,.43].forEach(o=>B(.04,.55,.25,x+o,1.65,z,wood));B(.9,.04,.25,x,1.93,z,wood);B(.9,.04,.25,x,1.38,z,wood);B(.86,.03,.25,x,1.66,z,wood);B(.84,.5,.01,x,1.65,zw+f*.01,M(0xf4f4f0));
 for(let i=0;i<5;i++){const h=.2+((i*7+v)%4)*.012;B(.035,h,.15,x-.36+i*.04,1.4+h/2,z,M(pc[(i+v)%6]))}
 bottle(x-.1,1.4,z,0x4aa0e0);bottle(x+.2,1.4,z,0x8ad0e8);
 if(v%2)books(x-.1,1.68,z,[0x2a4a7a,0x7a2a2a,0xc9a24a]);else{bottle(x-.3,1.68,z,0x20a0a0);B(.22,.14,.16,x+.1,1.75,z,M(0xc9a24a));bottle(x+.32,1.68,z,0xe0a060)}
 B(.3,.03,.05,x,1.25,zw+f*.04,SV);B(.22,.11,.02,x+.1,.98,zw+f*.012,M(0xf5f5f2));[0,1,2].forEach(i=>B(.03,.03,.01,x+.03+i*.06,.98,zw+f*.024,dark))}
function hooks(x,f,cl){const zw=f>0?RZ0:RZ1;B(.4,.03,.03,x,1.45,zw+f*.02,SV);for(let i=0;i<6;i++){const hx=x-.17+i*.07;B(.012,.012,.05,hx,1.45,zw+f*.045,SV);B(.012,.03,.012,hx,1.465,zw+f*.07,SV)};cl.forEach(([dx,h,c,w])=>B(w,h,.05,x+dx,1.4-h/2,zw+f*.05,M(c)))}
shelf(-2.2,1,1);shelf(-2.2,-1,2);shelf(-9.4,1,3);shelf(-8,-1,0);
hooks(-3.8,-1,[]);hooks(-3.8,1,[]);hooks(-6.95,-1,[[0,.75,0x3a6ea5,.3]]);hooks(-7.5,1,[]);
/* desks + beige plastic chairs */
function chair(x,z,f,c){const mt=M(c);
 soft(.22,.028,.22,.55,c,x,.45,z,0);B(.4,.02,.4,x,.425,z,mt);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>B(.032,.43,.032,x+a*.17,.215,z+b*.16,mt));
 [-1,1].forEach(a=>{const r=B(.03,.46,.03,x+a*.19,.67,z+f*.18,mt);r.rotation.x=f*.08});
 [.6,.7,.8].forEach(y=>B(.35,.06,.02,x,y,z+f*(.18+(y-.67)*.08),mt))}
function desk(xc,f){const zw=f>0?RZ0:RZ1,zc=zw+f*.275,cz=zc+f*.55,bg=BG;
 B(1,.04,.55,xc,.75,zc,wood);[[-.46,-.24],[.46,-.24],[-.46,.24],[.46,.24]].forEach(([a,b])=>B(.04,.73,.04,xc+a,.365,zc+b,dark));B(.92,.05,.03,xc,.66,zc+f*.24,dark);
 block(xc,zc,1,.55);deskItems(xc,zc,f);
 chair(xc,cz,f,bg);
 const lp=LAPS.find(l=>l.chx===xc&&l.f===f);I.push({b:[xc-.25,xc+.25,cz-.25,cz+.25],d:.9,acts:()=>{const o={E:['Sit on chair',()=>sit(xc,cz,f>0?0:Math.PI,1.15)]};if(lp)o.U=['Use laptop (type)',()=>useLaptop(lp)];return o}})}
desk(-2.15,1);desk(-2.15,-1);desk(-9.45,1);desk(-9.45,-1);
/* wardrobes: two units per wall, doors face the aisle, open shoe cubby below */
const mirs=[],rt=new T.WebGLRenderTarget(512,512),vcam=new T.PerspectiveCamera();
const mv={p:new T.Vector3(),n:new T.Vector3(),cp:new T.Vector3(),view:new T.Vector3(),look:new T.Vector3(),tg:new T.Vector3()},rmx=new T.Matrix4(),pln=new T.Plane(),clp=new T.Vector4(),qv=new T.Vector4();
function mkMirror(parent,w,hh,x,y,z,ry){
 const u={tDiffuse:{value:rt.texture},textureMatrix:{value:new T.Matrix4()},on:{value:0}};
 const mat=new T.ShaderMaterial({uniforms:u,vertexShader:'uniform mat4 textureMatrix;varying vec4 vU;void main(){vU=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse;uniform float on;varying vec4 vU;void main(){vec4 c=texture2DProj(tDiffuse,vU);gl_FragColor=vec4(mix(vec3(.62,.70,.76),c.rgb*.93+vec3(.02,.03,.04),on),1.);}'});
 const m=new T.Mesh(new T.PlaneGeometry(w,hh),mat);m.position.set(x,y,z);m.rotation.y=ry;parent.add(m);mirs.push(m);return m}
function reflect(m){
 mv.p.setFromMatrixPosition(m.matrixWorld);rmx.extractRotation(m.matrixWorld);mv.n.set(0,0,1).applyMatrix4(rmx);
 mv.cp.setFromMatrixPosition(C.matrixWorld);mv.view.subVectors(mv.p,mv.cp);if(mv.view.dot(mv.n)>0)return 0;
 mv.view.reflect(mv.n).negate().add(mv.p);rmx.extractRotation(C.matrixWorld);mv.look.set(0,0,-1).applyMatrix4(rmx).add(mv.cp);
 mv.tg.subVectors(mv.p,mv.look).reflect(mv.n).negate().add(mv.p);
 vcam.position.copy(mv.view);vcam.up.set(0,1,0).applyMatrix4(rmx).reflect(mv.n);vcam.lookAt(mv.tg);
 vcam.far=C.far;vcam.updateMatrixWorld();vcam.projectionMatrix.copy(C.projectionMatrix);
 m.material.uniforms.textureMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse).multiply(m.matrixWorld);
 pln.setFromNormalAndCoplanarPoint(mv.n,mv.p);pln.applyMatrix4(vcam.matrixWorldInverse);clp.set(pln.normal.x,pln.normal.y,pln.normal.z,pln.constant);
 const e=vcam.projectionMatrix.elements;qv.x=(Math.sign(clp.x)+e[8])/e[0];qv.y=(Math.sign(clp.y)+e[9])/e[5];qv.z=-1;qv.w=(1+e[10])/e[14];
 clp.multiplyScalar(2/clp.dot(qv));e[2]=clp.x;e[6]=clp.y;e[10]=clp.z+1-.003;e[14]=clp.w;
 const vs=mirs.map(q=>q.visible);mirs.forEach(q=>q.visible=false);const old=R.getRenderTarget();R.setRenderTarget(rt);R.render(S,vcam);R.setRenderTarget(old);mirs.forEach((q,i)=>q.visible=vs[i]);return 1}
function drawMirrors(){mirs.forEach(m=>{m.updateWorldMatrix(true,false);m.material.uniforms.on.value=0});
 if(mir||st.mode!=='stand')return;let best=null,bd=6;
 C.getWorldDirection(mv.view);const vx=mv.view.x,vz=mv.view.z;mirs.forEach(m=>{mv.p.setFromMatrixPosition(m.matrixWorld);mv.n.set(0,0,1).transformDirection(m.matrixWorld);const dd=Math.hypot(mv.p.x-P.x,mv.p.z-P.z);if(dd<bd&&mv.n.x*(P.x-mv.p.x)+mv.n.z*(P.z-mv.p.z)>0&&(dd<1.2||((mv.p.x-P.x)*vx+(mv.p.z-P.z)*vz)/Math.max(dd,.001)>.2)){bd=dd;best=m}});
 if(!best)return;pav.position.set(P.x,0,P.z);pav.rotation.y=st.yaw+Math.PI;pav.scale.set(.95,.95*(st.crouch?.7:1),.95);pav.visible=true;
 if(reflect(best))best.material.uniforms.on.value=1;pav.visible=false}
const wards=[];
function ward(xc,f,lug){
 const zw=f>0?RZ0:RZ1,zc=zw+f*.3,zf=zc+f*.3,wd=tm('ward',1,1),wh=M(0xf4f4f0),W=.8;
 B(W,2.15,.03,xc,1.075,zw+f*.015,wd);[-1,1].forEach(s=>B(.03,2.15,.6,xc+s*W/2,1.075,zc,wd));
 B(W,.03,.6,xc,2.15,zc,wd);B(W-.04,.03,.58,xc,.45,zc,wh);B(W-.04,.02,.58,xc,.03,zc,wh);
 B(W/2,.42,.03,xc+W/4,.24,zf-f*.015,wd);B(.02,.4,.55,xc,.24,zc,wh);
 [[-.3,-.12,0xe8e8e8,0x2a4a7a],[-.3,.12,0x222222,0xd03030]].forEach(([a,b,sl,up])=>[0,.12].forEach(o=>{B(.1,.03,.27,xc+a+o,.05,zc+b,M(sl));B(.09,.07,.2,xc+a+o,.1,zc+b-.02,M(up))}));B(.1,.025,.26,xc-.12,.045,zc+.1,M(0x3a7a9a));B(.1,.025,.26,xc-.02+.0,.045,zc+.1,M(0x3a7a9a));
 B(.45,.02,.02,xc-.17,1.95,zc,SV);B(.02,1.65,.56,xc+.08,1.27,zc,wd); 
 const shirt=(x,c)=>{const g=new T.Group();g.position.set(x,1.93,zc);g.rotation.y=Math.PI/2;S.add(g);B(.3,.55,.04,0,-.29,0,M(c),g);[-1,1].forEach(q=>{B(.08,.3,.04,q*.17,-.14,0,M(c),g).rotation.z=-q*.45});const hk=new T.Mesh(new T.TorusGeometry(.018,.004,6,12,4.4),SV);hk.position.y=.045;g.add(hk);B(.012,.03,.006,0,.02,0,SV,g);[-1,1].forEach(q=>{B(.19,.006,.006,q*.085,-.005,0,SV,g).rotation.z=-q*.23});B(.34,.005,.005,0,-.03,0,SV,g);return g};
 const items=[];[[0xf2f2f2,'White shirt'],[0x6f93c8,'Sky-blue shirt'],[0x2e3f66,'Navy shirt'],[0xb9a27a,'Beige shirt'],[0x7a2a3a,'Wine shirt'],[0x3a5a4a,'Green shirt']].forEach(([c,n],i)=>items.push({slot:'top',style:'shirt',color:c,name:n,node:[shirt(xc-.33+i*.055,c)],state:'in'}));
 [[.72,'bot',[[0x2a3a5a,'Navy trousers'],[0xd9d9d9,'Light-grey trousers'],[0x6a2a2a,'Maroon trousers']]],[1.0,'bot',[[0x4a6a8a,'Blue jeans'],[0x1c1c1c,'Black trousers'],[0xb8a878,'Khaki chinos'],[0x3a5a4a,'Green trousers']]],[1.45,'top',[[0xe8e0d0,'Cream T-shirt'],[0x7a3a3a,'Brick T-shirt']]],[1.8,'top',[[0x2a2a2a,'Charcoal T-shirt']]]].forEach(([y,sl,cs])=>{B(.31,.022,.55,xc+.235,y,zc,wd);const stk=[];cs.forEach(([c,n],k)=>{const m=B(.3,.05,.3,xc+.25,y+.036+k*.052,zc,M(c));stk.push(m);items.push({slot:sl,style:sl==='top'?'tee':'',color:c,name:n,node:[m],state:'in',stk,y0:y+.036})})});
 const mk=s=>{const g=new T.Group();g.position.set(xc+s*.4,0,zf);S.add(g);B(.39,1.65,.025,-s*.2,1.27,0,wd,g);B(.015,.22,.03,-s*.36,1.15,f*.025,SV,g);
  if(s>0){B(.34,1.25,.012,-s*.2,1.45,f*.014,dark,g);mkMirror(g,.3,1.2,-s*.2,1.45,f*.022,f>0?0:Math.PI)}return g};
 const w={f,L:mk(-1),Rr:mk(1),t:0,a:0,items};wards.push(w);block(xc,zc,W,.6);
 I.push({b:[xc-.4,xc+.4,zc-.3,zf],d:1.2,acts:()=>{const o={E:[w.t?'Close wardrobe':'Open wardrobe',()=>w.t^=1],M:['Full-length mirror view',()=>mirrorOn()]};if(w.t)o.T=['Take clothes & change',()=>openClothes(w)];return o}})}
ward(-5.25,-1,0x1c2230);ward(-6.05,-1,0x2a2f3a);ward(-5.25,1,0xd9dcd8);ward(-6.05,1,0xe4e6e2);
I.push({b:[-10.5,-10.2,-35.1,-32.9],d:1.3,acts:()=>({E:[cu.t?'Close curtain':'Open curtain',()=>cu.t^=1]})});
I.push({b:[-1.75,-1.25,-34.5,-33.5],d:1.3,acts:()=>({E:[door.t?'Close door':'Open door',()=>door.t^=1]})});
I.push({b:[-1.75,-1.55,-33.2,-32.4],d:1.0,acts:()=>({E:['Switchboard: lights, fan, lamps',openSw],R:[sw.light?'Tube light OFF':'Tube light ON',()=>sw.light^=1]})});


I.push({b:[.7,1.0,-.1,.05],d:1.4,acts:()=>({E:[elev.t?'Close lift door':'Call lift (open door)',()=>elev.t^=1],F:['Choose floor',openFl]})});I.push({b:[-1,1,-.2,.1],d:1.2,acts:()=>({F:['Choose floor (lift panel)',openFl]})});
I.push({b:[.6,.9,1.5,2.0],d:1.0,acts:()=>({E:[elev.t?'Close lift door':'Open lift door',()=>elev.t^=1]})});
/* ---------- avatar + mirror view ---------- */
const S2=new T.Scene(),C2=new T.PerspectiveCamera(30,.5,.1,20);let mir=0,my=0;
S2.add(new T.HemisphereLight(0xffffff,0x9a9080,1.15));const dl2=new T.DirectionalLight(0xffffff,.55);dl2.position.set(1,2,3);S2.add(dl2);
C2.position.set(0,1.0,4.6);C2.lookAt(0,.92,0);
const bgm=new T.Mesh(new T.PlaneGeometry(12,12),new T.MeshBasicMaterial({color:0xd9d3c2}));bgm.position.z=-1.6;S2.add(bgm);
function mkAv(){const av=new T.Group();
{const sk=M(0x986950),kr=M(0x6b1d33),wh=M(0xf4f0e6),pj=M(0xe8e2d2),hr=M(0x17110e),ss=M(0x3a2a20);const U=av.userData={top:kr,bot:pj,hem:[],hip:[],scarf:[],longS:[],shortS:[],bare:[]};
 [-1,1].forEach(q=>{B(.15,.82,.16,q*.1,.43,0,pj,av);B(.17,.05,.27,q*.1,.025,.04,ss,av);B(.15,.03,.2,q*.1,.07,.04,M(0x5a4030),av);U.longS.push(B(.1,.55,.12,q*.27,1.3,0,kr,av));U.shortS.push(B(.1,.2,.12,q*.27,1.475,0,kr,av));U.bare.push(B(.085,.36,.09,q*.27,1.2,0,sk,av));B(.085,.14,.09,q*.27,.95,0,sk,av)});
 B(.4,.5,.24,0,1.33,0,kr,av);U.hem.push(B(.44,.55,.26,0,.87,0,kr,av));U.hip.push(B(.36,.3,.2,0,.98,0,pj,av));U.acc=M(0x4a1224);B(.06,.12,.02,0,1.52,.125,U.acc,av);
 const nk=new T.Mesh(new T.CylinderGeometry(.05,.055,.1,14),sk);nk.position.y=1.66;av.add(nk);
 const sc=new T.Mesh(new T.TorusGeometry(.095,.03,8,18),wh);sc.rotation.x=Math.PI/2;sc.position.set(0,1.6,.01);av.add(sc);U.scarf.push(sc);
 [-1,1].forEach(q=>U.scarf.push(B(.09,.78,.03,q*.1,1.2,.13,wh,av)));
 const hd=new T.Mesh(new T.SphereGeometry(.105,24,18),sk);hd.scale.set(.95,1.2,1.05);hd.position.y=1.8;av.add(hd);
 [-1,1].forEach(q=>{const e=new T.Mesh(new T.SphereGeometry(.03,10,8),sk);e.scale.set(.5,1,.8);e.position.set(q*.1,1.79,0);av.add(e)});
 const fx=(w,hh,d,x,y,z,c)=>{const o=new T.Mesh(new T.SphereGeometry(1,12,10),M(c));o.scale.set(w,hh,d);o.position.set(x,y,z);av.add(o)};
 [-1,1].forEach(q=>{fx(.016,.011,.008,q*.04,1.815,.1,0xffffff);fx(.008,.008,.006,q*.04,1.815,.106,0x1a1210);fx(.026,.005,.006,q*.042,1.842,.101,0x17110e)});
 fx(.012,.02,.014,0,1.79,.114,0x865a40);fx(.026,.005,.006,0,1.745,.1,0x6b2f2a);fx(.03,.006,.006,0,1.757,.102,0x17110e);
 const cap=new T.Mesh(new T.SphereGeometry(.113,24,16,0,Math.PI*2,0,1.2),hr);cap.scale.set(.97,1.2,1.08);cap.position.set(0,1.81,-.012);cap.rotation.x=-.4;av.add(cap);
 let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,cg=new T.SphereGeometry(.024,8,6);
 for(let i=0;i<80;i++){const th=rn()*1.3,ph=rn()*6.283;if(th>.55&&Math.sin(ph)>0)continue;const r=.112+rn()*.012,m=new T.Mesh(cg,hr);m.position.set(r*Math.sin(th)*Math.cos(ph)*.95,1.8+r*Math.cos(th)*1.2+.012,r*Math.sin(th)*Math.sin(ph)-.015);av.add(m)}
 av.scale.setScalar(.95)}dress(av,null,null);return av}
const av=mkAv();S2.add(av);const pav=mkAv();pav.visible=false;S.add(pav);
function mirrorOn(){if(st.mode!=='stand')return;st.mode='mirror';mir=1}

/* ---------- wardrobe: take clothes & change outfit ---------- */
const wr={top:null,bot:null},hand={top:null,bot:null};let wopen=null;
function dress(a,top,bot){const U=a.userData,k=!top,tee=!!top&&top.style==='tee';
 U.top.color.setHex(top?top.color:0x6b1d33);U.bot.color.setHex(bot?bot.color:0xe8e2d2);U.acc.color.copy(U.top.color).multiplyScalar(.6);
 U.hem.forEach(m=>m.visible=k);U.scarf.forEach(m=>m.visible=k);U.hip.forEach(m=>m.visible=!k);
 U.longS.forEach(m=>m.visible=!tee);U.shortS.forEach(m=>m.visible=tee);U.bare.forEach(m=>m.visible=tee)}
const clShow=(it,v)=>{it.node.forEach(m=>m.visible=v);if(it.stk){let j=0;it.stk.forEach(m=>{if(m.visible){m.position.y=it.y0+j*.052;j++}})}};
const clBack=it=>{it.state='in';clShow(it,true)};
const clHex=c=>'#'+('000000'+c.toString(16)).slice(-6);
const clRelock=()=>{if(!TOUR.on&&!('ontouchstart' in window)){try{const r=R.domElement.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}};
function openClothes(w){if(wopen)return;wopen=w;hand.top=hand.bot=null;try{document.exitPointerLock()}catch(e){}$('cp').style.display='block';renderCl()}
function closeClothes(){if(!wopen)return;[hand.top,hand.bot].forEach(x=>x&&clBack(x));hand.top=hand.bot=null;wopen=null;$('cp').style.display='none'}
function renderCl(){const el=$('cp'),it=wopen.items,wn=[wr.top,wr.bot].filter(Boolean).map(x=>x.name).join(' + ')||'your own kurta & pyjama',hd=[hand.top&&hand.top.name,hand.bot&&hand.bot.name].filter(Boolean).join(' + ');
 const sec=(t,sl)=>`<h4>${t}</h4><div class="cg">`+it.map((x,i)=>x.slot===sl&&x.state!=='worn'?`<button data-i="${i}" class="${x.state==='hand'?'on':''}"><i style="background:${clHex(x.color)}"></i>${x.name}</button>`:'').join('')+'</div>';
 el.innerHTML=`<div id="cph"><b>Wardrobe</b><button id="cpx">✕</button></div><div class="cs">Wearing: ${wn}<br>In your hands: ${hd||'nothing yet — tap a piece below to take it out'}</div><div class="cr"><button id="cpw" ${hd?'':'disabled'}>Change into these</button><button id="cpo">Wear my own clothes</button></div>`+sec('Tops','top')+sec('Bottoms','bot');
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=it[+b.dataset.i];if(x.state==='hand'){clBack(x);hand[x.slot]=null}else{if(hand[x.slot])clBack(hand[x.slot]);hand[x.slot]=x;x.state='hand';clShow(x,false)}renderCl()});
 $('cpx').onclick=()=>{closeClothes();clRelock()};$('cpw').onclick=wearNow;$('cpo').onclick=wearOwn}
function wearNow(){if(!hand.top&&!hand.bot)return;
 ['top','bot'].forEach(k=>{if(hand[k]){if(wr[k])clBack(wr[k]);wr[k]=hand[k];wr[k].state='worn'}});hand.top=hand.bot=null;
 dress(av,wr.top,wr.bot);dress(pav,wr.top,wr.bot);const n=[wr.top&&wr.top.name,wr.bot&&wr.bot.name].filter(Boolean).join(' + ');
 closeClothes();clRelock();say('You changed into: '+n);mirrorOn()}
function wearOwn(){[wr.top,wr.bot].forEach(x=>x&&clBack(x));wr.top=wr.bot=null;dress(av,null,null);dress(pav,null,null);closeClothes();clRelock();say('Back in your own kurta & pyjama');mirrorOn()}
addEventListener('keydown',e=>{if(wopen&&e.code==='Escape'){closeClothes();e.preventDefault()}});
function drawMirror(now){const f=$('mf');if(!mir){f.style.display='none';return}
 const w=Math.min(innerWidth*.9,innerHeight*.5),h=innerHeight*.82,x=(innerWidth-w)/2,y=(innerHeight-h)/2;
 f.style.cssText=`display:block;left:${x-10}px;top:${y-10}px;width:${w}px;height:${h}px`;
 R.autoClear=false;R.setScissorTest(true);R.setViewport(x,y,w,h);R.setScissor(x,y,w,h);R.clearDepth();C2.aspect=w/h;C2.updateProjectionMatrix();
 av.rotation.y=my+Math.sin(now/1500)*.12;R.render(S2,C2);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.autoClear=true}

/* ---------- guide trail ---------- */
const trail=[];const dm=new T.MeshBasicMaterial({color:0x3ddc84,transparent:true,opacity:.8});
const pts=[];for(let z=-3;z>-34;z-=1.6)pts.push([0,z]);for(let x=-.4;x>-1.3;x-=.4)pts.push([x*1,-34]);pts.push([-2.0,-34],[-2.6,-33.85],[-3.2,-33.7],[-3.8,-33.6]);
pts.forEach(([x,z])=>{const m=new T.Mesh(new T.CircleGeometry(.12,16),dm);m.rotation.x=-Math.PI/2;m.position.set(x,.02,z);S.add(m);trail.push(m)});

/* ---------- player ---------- */
const P={x:0,z:-2,y:0},st={yaw:0,pitch:0,mode:'stand',eye:1.6,eyeT:1.6,saved:null,crouch:false};
const keys={};
const inR=(x,z)=>x>-10.25&&x<-1.75&&z>-35.55&&z<-32.45;
function ok(x,z){
 const ic=(x>-1.25&&x<1.25&&z<-.3&&z>-59.8)||(Math.abs(x)<6.75&&z<-.3&&z>-15.8),id=(door.t||door.a>.3)&&x>=-1.75&&x<=-1.25&&z>-34.35&&z<-33.65;
 const ie=elev.t&&((x>-.55&&x<.55&&z>=-.4&&z<=.4)||(x>-.9&&x<.9&&z>.4&&z<1.9));if(!(ic||id||ie||inR(x,z)||stz(x,z)||rmOk(x,z)))return false;
 return !npcHit(x,z)&&!blockers.some(([a,b,c,d])=>x>a-.22&&x<b+.22&&z>c-.22&&z<d+.22);}
function sit(x,z,yaw,eye){if(st.mode!=='stand')return;st.saved={x:P.x,z:P.z};st.mode='sit';P.x=x;P.z=z;st.yaw=yaw;st.pitch=-.1;st.eyeT=eye;st.crouch=false}
function lie(x,z){if(st.mode!=='stand')return;st.saved={x:P.x,z:P.z};st.mode='lie';P.x=x;P.z=z;st.yaw=Math.PI/2;st.pitch=1.25;st.eyeT=.85;$('dim').style.opacity=.35}
function stand(){if(lapUse)stopUse();if(st.mode==='mirror'){mir=0;st.mode='stand';return}if(st.mode==='stand'){st.crouch=false;st.eyeT=1.6;return}P.x=st.saved.x;P.z=st.saved.z;st.mode='stand';st.pitch=0;st.eyeT=1.6;$('dim').style.opacity=0}
function crouch(){if(st.mode!=='stand')return;st.crouch=!st.crouch;st.eyeT=st.crouch?.5:1.6}
let near=null;
function act(k){if(TOUR.on)return;if(k==='N')return spawnNpc();if(k==='S'&&lapUse)return stopUse();if(spOpen){if(k==='E'||k==='S')closeSw();return}if(chat.open||wopen||lapUse)return;if(k==='E'&&nn)return talk(nn);if(k==='S')return stand();if(k==='U'&&!near&&st.mode==='sit')return useLaptop(seatedLap());if(!near)return k==='C'?crouch():0;const a=near.acts()[k];if(a)a[1]();else if(k==='C')crouch()}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.code==='Escape'){if(lapUse)stopUse();else closeChat()}return}keys[e.code]=1;const m={KeyE:'E',KeyR:'R',KeyC:'C',Space:'S',KeyQ:'S',KeyM:'M',KeyN:'N',KeyT:'T',KeyU:'U',KeyF:'F'}[e.code];if(m){act(m);e.preventDefault()}});
addEventListener('keyup',e=>keys[e.code]=0);
document.querySelectorAll('[data-k]').forEach(b=>{b.onpointerdown=()=>keys[b.dataset.k]=1;b.onpointerup=b.onpointerleave=()=>keys[b.dataset.k]=0});
document.querySelectorAll('[data-a]').forEach(b=>b.onpointerdown=()=>act(b.dataset.a));
let drag=0,lx,ly;const look=(dx,dy)=>{if(lapUse||TOUR.on)return;if(mir){my+=dx*.012;return}st.yaw-=dx*.004;st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-dy*.004))};
let ptx=0,pty=0,pdn=null;
R.domElement.onpointerdown=e=>{if(lapUse)$('li').focus();drag=1;lx=e.clientX;ly=e.clientY;pdn={t:performance.now(),d:0}};
addEventListener('pointerup',e=>{drag=0;if(pdn&&pdn.d<10&&performance.now()-pdn.t<700){ptx=e.clientX;pty=e.clientY;doClick()}pdn=null});
addEventListener('pointermove',e=>{ptx=e.clientX;pty=e.clientY;if(document.pointerLockElement){look(e.movementX,e.movementY);if(pdn)pdn.d+=Math.abs(e.movementX)+Math.abs(e.movementY)}else if(drag){const dx=e.clientX-lx,dy=e.clientY-ly;look(dx,dy);lx=e.clientX;ly=e.clientY;if(pdn)pdn.d+=Math.abs(dx)+Math.abs(dy)}});
$('start').onclick=()=>{$('start').style.display='none';try{R.domElement.requestPointerLock()}catch(e){}};
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});

/* ---------- neighbours (randomizer) + chat ---------- */
const npcs=[],pick=a=>a[Math.random()*a.length|0],chat={open:0,n:null};let spT=2.5,nn=null,pName='',sayT;
const NM=['Arjun','Karthik','Rahul','Vikram','Sanjay','Imran','Naveen','Rohan','Dev','Aditya','Harsh','Siddharth','Ganesh','Pranav','Vishal','Surya','Manoj','Ashwin','Tarun','Kabir'],
BR=['CSE','ECE','Mech','Biotech','Civil','IT','EEE','Architecture'],HT=['Madurai','Coimbatore','Trichy','Salem','Bengaluru','Kochi','Hyderabad','Vizag','Tirunelveli','Delhi','Pune','Kolkata'],
LK=['filter coffee','K-dramas','badminton','sketching','cricket','biryani','reading novels','dance'],MD=['friendly','sleepy','rushed','chatty','shy'],MJ={friendly:'😊',sleepy:'🥱',rushed:'⏰',chatty:'😄',shy:'🙈'};
const setDoor=(d,o)=>{d.open=o?1:0};
function mkNpc(){const g=new T.Group(),sk=M(pick([0xe0b08c,0xc68b64,0x9a6a4c,0x7a4f38,0xd9a67a])),hr=M(pick([0x15100d,0x2a1a10,0x3b2416,0x0f0f12])),top=M(new T.Color().setHSL(Math.random(),.45+Math.random()*.3,.38+Math.random()*.25)),bot=M(pick([0x2a3a5a,0x1d1d22,0x6a6a72,0x40305a,0xe8e2d2])),sh=M(0x2b2b2b);
 const limb=(x,y,w,h,hh,m,c)=>{const p=new T.Group();p.position.set(x,y,0);g.add(p);B(w,h,w+.01,0,-h/2,0,m,p);if(c)c(p);return p};
 const lL=limb(-.09,.85,.13,.82,0,bot,p=>B(.13,.05,.22,0,-.84,.04,sh,p)),lR=limb(.09,.85,.13,.82,0,bot,p=>B(.13,.05,.22,0,-.84,.04,sh,p));
 const aL=limb(-.26,1.37,.09,.5,0,top,p=>B(.08,.1,.08,0,-.55,0,sk,p)),aR=limb(.26,1.37,.09,.5,0,top,p=>B(.08,.1,.08,0,-.55,0,sk,p));
 B(.4,.55,.22,0,1.1,0,top,g);B(.07,.08,.07,0,1.42,0,sk,g);
 const hd=new T.Mesh(new T.SphereGeometry(.105,16,12),sk);hd.scale.set(.95,1.15,1.05);hd.position.y=1.58;g.add(hd);
 const hc=new T.Mesh(new T.SphereGeometry(.115,16,12),hr);hc.scale.set(1,1.15,1.08);hc.position.set(0,1.61,-.025);g.add(hc);
 [-1,1].forEach(q=>{const e=new T.Mesh(new T.SphereGeometry(.014,6,5),M(0x111111));e.position.set(q*.04,1.6,.108);g.add(e)});
 g.scale.setScalar(.93+Math.random()*.1);return{g,lL,lR,aL,aR}}
function spawnNpc(){if(npcs.length>=3)return;let c=DOORS.filter(d=>!d.occ&&Math.hypot(P.x-d.x,P.z-d.z)>3&&Math.abs(d.z-P.z)<24);if(!c.length)c=DOORS.filter(d=>!d.occ&&Math.hypot(P.x-d.x,P.z-d.z)>3);if(!c.length)return;
 const d=pick(c),m=mkNpc(),nm=pick(NM.filter(x=>!npcs.some(n=>n.name===x)));
 const n=Object.assign(m,{door:d,name:nm,mood:pick(MD),br:pick(BR),yr:1+(Math.random()*4|0),ht:pick(HT),lk:pick(LK),st:'open',x:d.x-d.sd*.9,z:d.z,tx:(Math.random()-.5)*1.2,tz:d.z,v:.9+Math.random()*.5,ph:0,sp:0,wait:0,k:1+(Math.random()*3|0),talk:0});
 d.occ=1;setDoor(d,1);m.g.position.set(n.x,0,n.z);S.add(m.g);npcs.push(n)}
const pick1=n=>{n.tz=Math.max(-56,Math.min(-17,n.z+(Math.random()-.5)*16));n.tx=(Math.random()-.5)*1.5};
function arrive(n){if(n.st==='out'){n.st='wander';pick1(n)}
 else if(n.st==='wander'){n.wait=1.5+Math.random()*5;if(--n.k>0)pick1(n);else{n.st='align';n.tx=(Math.random()-.5)*.8;n.tz=n.door.z}}
 else if(n.st==='align'){n.st='home';n.tx=n.door.x-n.door.sd*.9;n.tz=n.door.z}
 else{setDoor(n.door,0);n.door.occ=0;S.remove(n.g);npcs.splice(npcs.indexOf(n),1)}}
const npcHit=(x,z)=>npcs.some(n=>{const d=Math.hypot(x-n.x,z-n.z);return d<.5&&d<Math.hypot(P.x-n.x,P.z-n.z)});
function say(t){const e=$('say');e.textContent=t;e.style.display='block';clearTimeout(sayT);sayT=setTimeout(()=>e.style.display='none',3200)}
function npcTick(dt){DOORS.forEach(d=>{d.a+=((d.open?1.75:0)-d.a)*Math.min(1,dt*3.5);d.pv.rotation.y=d.sd*d.a;d.inn.visible=false});spT-=dt;if(spT<0){spT=12+Math.random()*16;if(npcs.length<2)spawnNpc()}
 nn=null;let bd=2.4;
 for(let i=npcs.length-1;i>=0;i--){const n=npcs[i],g=n.g,pd=Math.hypot(P.x-n.x,P.z-n.z);
  if(n.st==='open'){setDoor(n.door,1);n.sp=0;if(n.door.a>1.3)n.st='out'}else if(n.st==='out')setDoor(n.door,Math.abs(n.x)>1.15?1:0);else if(n.st==='home')setDoor(n.door,1);else if(n.st==='align'&&Math.hypot(n.x-n.door.x,n.z-n.door.z)<2.4)setDoor(n.door,1);
  if(n.st==='open'){n.sp=0}
  else if(n.talk){g.rotation.y=Math.atan2(P.x-n.x,P.z-n.z);n.sp=0}
  else if(n.wait>0){n.wait-=dt;n.sp=0}
  else{const dx=n.tx-n.x,dz=n.tz-n.z,d=Math.hypot(dx,dz);
   if(d<.12){arrive(n);if(!npcs.includes(n))continue}
   else if(pd<.8&&n.st!=='out'&&n.st!=='home'&&dx*(P.x-n.x)+dz*(P.z-n.z)>0)n.sp=0;
   else if(n.st==='home'&&n.door.a<1.2&&Math.abs(n.x-n.door.x)<1.7)n.sp=0;
   else{n.sp=n.v;n.x+=dx/d*n.v*dt;n.z+=dz/d*n.v*dt;g.rotation.y=Math.atan2(dx,dz)}}
  n.ph+=n.sp*dt*5.5;const sw=n.sp?Math.sin(n.ph)*.6:0;n.lL.rotation.x=sw;n.lR.rotation.x=-sw;n.aL.rotation.x=-sw*.8;n.aR.rotation.x=sw*.8;
  g.position.set(n.x,n.sp?Math.abs(Math.sin(n.ph))*.025:0,n.z);
  if(st.mode==='stand'&&Math.abs(n.x)<1.3){if(pd<bd){bd=pd;nn=n}if(!n.gr&&pd<3.2){n.gr=1;say(n.name+': "'+pick(['Hey, new here?','Oh hi!','Is the lift working today?','Hi! Room '+RN()+', right?','Ugh, Monday vibes...'])+'"')}}}
 if(chat.open&&chat.n){const n=chat.n,a=Math.atan2(-(n.x-P.x),-(n.z-P.z));let df=a-st.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));st.yaw+=df*Math.min(1,dt*5);st.pitch*=.9}}
function ans(n,t){t=t.toLowerCase();const m=r=>r.test(t),j=pick,nm=pName?', '+pName:'',e=MJ[n.mood];
 const q=t.match(/(?:my name is|i am|i'm|im|call me)\s+([a-z]+)/);
 if(q&&!/^(fine|good|new|here|from|just|tired|hungry|ok|okay|not|so|very|also|in|at|a|the|doing|great|bored|sleepy|going|late)$/.test(q[1])){pName=q[1][0].toUpperCase()+q[1].slice(1);return j([`Nice to meet you, ${pName}! ${e}`,`${pName}! Nice name. I'm ${n.name}.`])}
 if(m(/\b(bye|cya|see you|gotta go|later|ttyl)\b/))return j([`Bye${nm}! Catch you in the corridor 👋`,`See you around!`,`Byee! ${e}`]);
 if(m(/thank/))return j([`Anytime!`,`No problem${nm} 😊`,`Haha, welcome!`]);
 if(m(/\b(hi+|hello|hey+|yo|sup|vanakkam|namaste)\b/)||m(/how are|what.?s up/))return j([`Hey${nm}! I'm ${n.name}, room ${n.door.n}. ${e}`,'Hi hi! '+(n.mood==='sleepy'?'Ugh, just woke up...':n.mood==='rushed'?'Can\'t stay long!':'Good to see someone in the corridor!'),`Oh hello${nm}! You're the new one in 1107, right?`]);
 if(m(/1107/))return `1107? Middle of the corridor — nice spot, good breeze!`;
 if(m(/name|who are you/))return `I'm ${n.name}! ${n.br}, year ${n.yr}. You?`;
 if(m(/room|floor|stay|live/))return j([`I'm in ${n.door.n}, just along this corridor.`,`Room ${n.door.n}! Come by sometime — bring snacks 😄`]);
 if(m(/from|hometown|native|city/))return j([`I'm from ${n.ht}. You?`,`${n.ht}! Miss the food back home 😭`]);
 if(m(/study|course|branch|major|college|year|class|exam/))return j([`${n.br}, year ${n.yr}. ${j(['Assignments never end.','Exams are close, help!','Labs are exhausting.'])}`,`Doing ${n.br}. Honestly I survive on coffee.`]);
 if(m(/food|mess|eat|dinner|lunch|breakfast|hungry|snack|coffee|tea|biryani/))return j([`Mess today is ${j(['paneer','sambar rice','egg curry','chapati-dal','pongal'])}. ${j(['Not bad!','Same as always...','Surprisingly good.'])}`,`I'd kill for ${n.lk==='biryani'?'a proper biryani':'some filter coffee'} right now.`]);
 if(m(/wi-?fi|internet|network|password/))return j([`Wi-Fi is awful at night. Try near the lift!`,`Ask the warden for the password; it changes monthly.`]);
 if(m(/lift|elevator/))return j([`The lift is slow after 9 pm — take the stairs if you're in a hurry.`,`Lift 11 stops at every floor, honestly.`]);
 if(m(/plan|tonight|weekend|free|movie|doing|up to/))return j([`Probably ${j(['watching a K-drama','studying (ugh)','sleeping','going to the canteen'])}. You?`,`Not sure yet. Maybe ${n.lk}!`]);
 if(m(/like|hobby|fun|interest/))return `I love ${n.lk}. You?`;
 return j({friendly:[`Haha, true!`,`Tell me more!`,`Oh nice, I didn't know that.`],sleepy:[`Mmm... sorry, I barely slept 🥱`,`Hmm? Yeah... sure.`],rushed:[`Sorry, running late for class!`,`Quick one — I have a lab soon!`],chatty:[`Ha! Okay okay, and then what? 😄`,`That reminds me — mess had paneer yesterday and it was SO good.`],shy:[`Umm... yeah.`,`Oh... okay. 🙈`]}[n.mood])}
function addMsg(c,t){const d=document.createElement('div');d.className=c;d.textContent=t;$('cl').appendChild(d);$('cl').scrollTop=1e5;return d}
function talk(n){chat.open=1;chat.n=n;n.talk=1;try{document.exitPointerLock()}catch(e){}
 $('chat').style.display='block';$('cn').textContent=n.name+' '+MJ[n.mood];$('cm').textContent='Room '+n.door.n+' · '+n.br+' Y'+n.yr;$('cl').innerHTML='';
 addMsg('th',n.hi?'Hey again! '+MJ[n.mood]:ans(n,'hi'));n.hi=1;if(!('ontouchstart' in window))$('ci').focus()}
function closeChat(){if(!chat.open)return;chat.open=0;if(chat.n){chat.n.talk=0;chat.n.wait=1.2}chat.n=null;$('chat').style.display='none';$('ci').blur()}
function send(t){if(!t.trim()||!chat.open)return;const n=chat.n;addMsg('me',t);const ty=addMsg('th','…');
 setTimeout(()=>{ty.textContent=ans(n,t);$('cl').scrollTop=1e5;if(/\b(bye|cya|see you)\b/i.test(t))setTimeout(()=>{if(chat.n===n)closeChat()},1500)},450+Math.random()*600)}
$('cx').onclick=closeChat;$('cs').onclick=()=>{send($('ci').value);$('ci').value=''};$('ci').onkeydown=e=>{if(e.key==='Enter'){send(e.target.value);e.target.value=''}};
['Hi 👋','Which room are you in?','Where are you from?','What do you study?','What are you up to?','Mess food today?','Any plans tonight?','Bye'].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>send(t);$('cq').appendChild(b)});

/* ---------- laptop use + switchboard panel + light/fan animation ---------- */
function lapToggle(L){if(L.open){if(L===lapUse)stopUse();L.open=0}else{L.open=1;if(!L.on){L.on=1;L.boot=0}}}
function stopUse(){lapUse=null;$('li').blur()}
function seatedLap(){return st.mode==='sit'?LAPS.find(l=>Math.hypot(P.x-l.chx,P.z-l.chz)<.06):null}
function useLaptop(L){if(!L||lapUse||chat.open||wopen||spOpen)return;
 if(st.mode==='stand')sit(L.chx,L.chz,L.f>0?0:Math.PI,1.15);else if(seatedLap()!==L)return;
 if(!L.open)lapToggle(L);lapUse=lastLap=L;try{document.exitPointerLock()}catch(e){}const el=$('li');el.value=L.cur;el.focus()}
$('li').addEventListener('input',e=>{if(lapUse)lapUse.cur=e.target.value});
$('li').addEventListener('keydown',e=>{const L=lapUse;if(!L)return;
 if(e.key==='Enter'){L.done+=L.cur+'\n';if(L.done.length>1500)L.done=L.done.slice(-1500);L.cur='';e.target.value='';e.preventDefault()}
 else if(e.key==='Backspace'&&e.target.value===''&&L.done){const q=L.done.slice(0,-1),i=q.lastIndexOf('\n');L.cur=q.slice(i+1);L.done=q.slice(0,i+1);e.target.value=L.cur;e.preventDefault()}});
function openSw(){if(spOpen||chat.open||wopen||lapUse)return;spOpen=1;try{document.exitPointerLock()}catch(e){}$('sp').style.display='block';renderSw()}
function closeSw(){if(!spOpen)return;spOpen=0;$('sp').style.display='none';clRelock()}
function renderSw(){const el=$('sp'),tg=(id,n,on)=>`<button data-t="${id}" class="${on?'on':''}">${n}: ${on?'ON':'OFF'}</button>`;
 el.innerHTML=`<div id="sph"><b>Switchboard</b><button id="spx">✕</button></div>
<h4>Lights</h4><div class="cg">${tg('light','Tube light',sw.light)}${tg('night','Night tube',sw.night)}</div>
<h4>Fan &amp; regulator</h4><div class="cg">${tg('fan','Fan',sw.fan>0)}</div><div class="cg" style="margin-top:6px">${[1,2,3,4,5].map(i=>`<button data-sp="${i}" class="${sw.fan===i?'on':''}">Speed ${i}</button>`).join('')}</div>
<h4>Table lamps</h4><div class="cs">Each lamp is switched on its own desk (the small extension board next to it).<br>${lamps.map(l=>l.nm+': '+(l.on?'ON':'OFF')).join('<br>')}</div>`;
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;
  if(k==='light')sw.light^=1;else if(k==='night')sw.night^=1;else if(k==='fan'){if(sw.fan){sw.fl=sw.fan;sw.fan=0}else sw.fan=sw.fl||2}
  renderSw()});
 el.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sw.fan=sw.fl=+b.dataset.sp;renderSw()});
 $('spx').onclick=closeSw}
addEventListener('keydown',e=>{if(spOpen&&e.code==='Escape'){closeSw();e.preventDefault()}});
function drawRk(o,on){const g=o.g2;g.fillStyle='#2f3033';g.fillRect(0,0,64,96);g.fillStyle=on?'#2c4a33':'#2f3033';g.fillRect(2,2,60,44);g.fillStyle=on?'#2f3033':'#5a3434';g.fillRect(2,50,60,44);
 g.textAlign='center';g.font='bold 26px sans-serif';g.fillStyle=on?'#7dffa0':'#6f7378';g.fillText('ON',32,36);g.fillStyle=on?'#6f7378':'#ff8a7a';g.fillText('OFF',32,84);o.tex.needsUpdate=true}
function swAnim(dt){const k=Math.min(1,dt*10);swR.forEach(o=>{const on=o.get()?1:0;if(o.last!==on){o.last=on;drawRk(o,on)}o.v=lerp(o.v,on,k);o.g.rotation.z=lerp(.28,-.28,o.v);o.led.color.setHex(on?o.c:0x2a2a2a)});
 knA=lerp(knA,sw.fan>0?-120+60*(sw.fan-1):-150,Math.min(1,dt*6));kn.rotation.x=knA*Math.PI/180}
function lapTick(dt,now){
 LAPS.forEach(L=>{L.a=lerp(L.a,L.open?1:0,Math.min(1,dt*5));L.sc.rotation.x=lerp(L.cl,L.op,L.a);
  if(L.on&&L.open&&L.boot<1)L.boot=Math.min(1,L.boot+dt/2.2);
  if(L.on&&L.a>.5){L.ft-=dt;if(L.ft<=0&&Math.hypot(L.x-P.x,L.z-P.z)<9){L.ft=L===lapUse?.07:.25;drawLap(L,now);L.tex.needsUpdate=true}}});
 let best=null,bd=1e9;LAPS.forEach(L=>{if(L.on&&L.a>.6&&L.boot>.3){const d=Math.hypot(L.x-P.x,L.z-P.z);if(d<bd){bd=d;best=L}}});
 lapL.intensity=lerp(lapL.intensity,best?(best===lapUse?.9:.5):0,Math.min(1,dt*6));if(best)lapL.position.set(best.x,1.0,best.z+best.f*.35)}
const RC=new T.Raycaster(),mp=new T.Vector2();let hov=null,hovPrev=false;
function aim(){const lk2=!!document.pointerLockElement;if(lk2)mp.set(0,0);else mp.set(ptx/innerWidth*2-1,-(pty/innerHeight*2-1));
 RC.setFromCamera(mp,C);RC.far=3.8;const hs=RC.intersectObjects(CK,false);
 for(const h of hs){const u=h.object.userData;if(u.room&&!inR(P.x,P.z))continue;return u}return null}
function doClick(){if(TOUR.on||chat.open||wopen||spOpen||lapUse||mir)return;const u=aim();if(u)u.fn()}
/* ---------- loop ---------- */
let obj=0;const OT=['Walk down the corridor to Room 1107','Open the door of 1107 (press E)','Go to your bed (the navy-blue one)','You’re home! Explore freely'];
const bed1=beds[0],TG=()=>[[0,-34],[-1,-34],[bed1.cx,bed1.cz+bed1.f*.9]][obj];
const lerp=(a,b,t)=>a+(b-a)*t;let last=performance.now();
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
 if(st.mode==='stand'&&!chat.open&&!wopen&&!spOpen&&!lapUse&&!TOUR.on){
  const sp=(keys.ShiftLeft?4:2.2)*(st.crouch?.5:1)*dt,fx=-Math.sin(st.yaw),fz=-Math.cos(st.yaw),rx=Math.cos(st.yaw),rz=-Math.sin(st.yaw);
  const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),r=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
  const nx=P.x+(fx*f+rx*r)*sp,nz=P.z+(fz*f+rz*r)*sp;if(ok(nx,P.z))P.x=nx;if(ok(P.x,nz))P.z=nz}
 stairsTick(dt);roomsTick(dt);st.eye=lerp(st.eye,st.eyeT,Math.min(1,dt*7));
 C.position.set(P.x,st.eye+P.y,P.z);C.rotation.set(st.pitch,st.yaw,0);
 lk=lerp(lk,lapUse?1:0,Math.min(1,dt*5));if(lk>.003&&lastLap){const c=lastLap.cam;C.position.set(lerp(P.x,c.x,lk),lerp(st.eye,c.y,lk),lerp(P.z,c.z,lk));C.rotation.x=lerp(st.pitch,c.p,lk)}
 {const fv=lk<.003?72:lerp(72,52,lk);if(Math.abs(fv-fovCur)>.05){fovCur=fv;C.fov=fv;C.updateProjectionMatrix()}}
 door.a=lerp(door.a,door.t?1.65:0,dt*3.2);pv.rotation.y=door.a;
 if(st.mode==='stand'&&!door.t){const fxv=-Math.sin(st.yaw);if((keys.KeyW||keys.ArrowUp)&&Math.abs(P.z+34)<.5&&((P.x<-1.7&&P.x>-2.8&&fxv>.5)||(P.x>-1.3&&P.x<-.3&&fxv<-.5)))door.t=1;if(P.x>-1.8&&P.x<-1.2&&Math.abs(P.z+34)<.6)door.t=1}
 cu.s=lerp(cu.s,cu.t?.14:1,dt*3);cur.scale.z=cu.s;
 wards.forEach(w=>{w.a=lerp(w.a,w.t?1.9:0,dt*4);w.L.rotation.y=-w.f*w.a;w.Rr.rotation.y=w.f*w.a});
 sw.spd=lerp(sw.spd,[0,2.5,5,8,11,15][sw.fan],dt*.8);fb.rotation.y+=sw.spd*dt;
 elev.a=lerp(elev.a,elev.t?1:0,Math.min(1,dt*1.6));eL.position.x=-.275-.55*elev.a;eR.position.x=.275+.55*elev.a;
 lamps.forEach(l=>{l.bm.color.setHex(l.on?0xfff2c8:0x6a6558);l.sh.emissive.setHex(l.on?0x9a7a40:0);l.pl.intensity=lerp(l.pl.intensity,l.on?1.5:0,Math.min(1,dt*8));l.halo.material.opacity=lerp(l.halo.material.opacity,l.on?.8:0,Math.min(1,dt*8));l.pool.material.opacity=lerp(l.pool.material.opacity,l.on?.55:0,Math.min(1,dt*8))});rl.intensity=lerp(rl.intensity,sw.light?.3:0,dt*10);rglow.color.setHex(sw.light?0xffffff:0x555555);rceil.color.setHex(sw.light?0xe4ded0:0x38352e);const dk=inR(P.x,P.z)&&!sw.light;const inr=inR(P.x,P.z);hemi.intensity=lerp(hemi.intensity,dk?(.1+(sw.night?.04:0)):(inr?.45:.75),Math.min(1,dt*4));lamp.intensity=dk?.07:(inr?.15:.3);const ci=Math.max(0,Math.min(9,Math.round((-3-P.z)/6)));cpl.forEach((l,k)=>{const j=Math.max(0,Math.min(9,ci+k-1));l.position.z=lerp(l.position.z,-3-6*j,Math.min(1,dt*6))});wl.intensity=cu.t?(sw.light?.5:1.2):.03;nl.intensity=lerp(nl.intensity,sw.night?(sw.light?.25:.9):0,Math.min(1,dt*6));ntm.color.setHex(sw.night?0xd6ecff:0x6c7a88);swAnim(dt);deskSwAnim(dt);lapTick(dt,now);
 /* nearest interactable */
 npcTick(dt);near=null;if(st.mode==='stand'){let bd=9;I.forEach(o=>{const [a,b,c,d]=o.b,dd=Math.hypot(Math.max(a-P.x,0,P.x-b),Math.max(c-P.z,0,P.z-d));if(dd<o.d&&dd<bd){bd=dd;near=o}})}
 hov=(chat.open||wopen||spOpen||lapUse||mir)?null:aim();if(!!hov!==hovPrev){hovPrev=!!hov;const cr=$('cross');cr.style.background=hov?'#3ddc84':'#fff8';cr.style.transform=hov?'scale(2)':'none'}
 const pr=$('prompt');
 if(wopen||spOpen)pr.style.display='none';else if(lapUse){pr.style.display='block';pr.textContent='Typing on the laptop · [Esc] stop typing'}else if(hov){pr.style.display='block';pr.textContent='Click: '+hov.tip()}else if(st.mode!=='stand'){pr.style.display='block';pr.textContent=mir?'Drag to turn around · [Space] leave the mirror':(st.mode==='sit'&&seatedLap()?'[U] Use laptop   [Space] Stand up':'[Space] Stand up')}
 else if(nn&&!chat.open){pr.style.display='block';pr.textContent='[E] Talk to '+nn.name+' · Room '+nn.door.n}
 else if(near&&!chat.open){const a=near.acts(),t=Object.keys(a).map(k=>`[${k}] ${a[k][0]}`);pr.style.display='block';pr.textContent=t.join('   ')}
 else if(st.crouch){pr.style.display='block';pr.textContent='Bent down — [C] to stand straight'}
 else pr.style.display='none';
 /* objectives */
 if(FL===11&&obj==0&&Math.hypot(P.x,P.z+34)<1.4)obj=1;if(obj==1&&door.t)obj=2;
 if(obj==2&&Math.hypot(P.x-bed1.cx,P.z-(bed1.cz+bed1.f*.9))<1.1)obj=3;
 navTick(now);
 C.updateMatrixWorld(true);drawMirrors();R.render(S,C);drawMirror(now);}
/* ---------- multi-floor: every floor has this same layout, only the numbers change ---------- */
const FMAX=14;let FL=11;const RN=()=>FL?String(FL*100+7):'G07',FLN=n=>n?String(n):'Ground',LB=v=>FL?String(v):'G'+String(v).padStart(2,'0');
function relabel(m,t){const c=m.material.map.image,g=c.getContext('2d');g.fillStyle='#8b1a3a';g.fillRect(0,0,128,64);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,64,34);m.material.map.needsUpdate=true}
function drawDsp(){const c=DSP.material.map.image,g=c.getContext('2d');g.fillStyle='#0b0b0b';g.fillRect(0,0,128,40);g.fillStyle='#ff3b2f';g.font='bold 22px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(FL?'FLOOR '+FL:'GROUND',64,21);DSP.material.map.needsUpdate=true}
const fp=document.createElement('div');fp.style.cssText='display:none;position:fixed;inset:0;margin:auto;width:min(340px,90vw);height:fit-content;background:rgba(24,28,30,.96);color:#fff;border:1px solid #556;border-radius:8px;padding:14px;z-index:30;font:14px sans-serif';document.body.appendChild(fp);
function closeFl(){if(fp.style.display!=='block')return;fp.style.display='none';clRelock()}
function openFl(){if(st.mode!=='stand'||chat.open||wopen||spOpen||lapUse)return;try{document.exitPointerLock()}catch(e){}
 fp.style.display='block';fp.innerHTML='<b>Choose floor</b><button id="flx" style="float:right">✕</button><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px">'+Array.from({length:FMAX+1},(_,i)=>`<button data-f="${i}" style="padding:8px;${i===FL?'background:#f2b01e;color:#111;font-weight:700':''}">${i?i:'G'}</button>`).join('')+'</div>';
 fp.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>setFloor(+b.dataset.f));$('flx').onclick=closeFl}
function setFloor(n,keep){const dd=(n-11)*100;FL=n;LABELS.forEach(m=>{const t=+m.userData.t0;if(t)relabel(m,LB(t+dd))});
 DOORS.forEach(d=>{d.n0=d.n0||d.n;d.n=d.n0+dd});drawDsp();skyFor();ENTG.visible=FL==0;elev.t=0;if(!keep){P.x=0;P.z=-1.8;P.y=0;st.yaw=0;st.pitch=0;obj=0}
 $('dim').style.opacity=.9;setTimeout(()=>$('dim').style.opacity=0,450);closeFl();say((n?'Floor '+n:'Ground floor')+(keep?'':' – Room '+RN()+' is down the corridor'))}
addEventListener('keydown',e=>{if(e.code==='Escape')closeFl()});
/* ---------- stair + room logic ---------- */
const SX=8.4,SR=2.8,FH=3.4,SZ=-5.5;let px0=0;
const sh=(x,z,b)=>b+(x<SX?0:x>SX+SR?FH/2:z>SZ?(x-SX)/SR*FH/2:FH/2+(SX+SR-x)/SR*FH/2);
function stz(x,z){const b=P.b||0;if(x>6.6&&x<SX&&z>-6.5&&z<-4.5)return true;
 if(x>=SX&&x<=SX+SR&&z>-5.45&&z<-4.5)return b<0||FL<FMAX;
 if(x>SX+SR&&x<12.2&&z>-6.5&&z<-4.5)return true;
 if(x>=SX&&x<=SX+SR&&z>-6.5&&z<-5.55)return b<0||P.y>1.2||(FL>0&&P.x<SX+.5&&P.y<.3);return false}
function stairsTick(dt){const inS=P.x>6.9&&P.z<-4.3&&P.z>-6.7;if(!inS){P.y=0;P.b=0;px0=P.x;return}
 const l2=P.z<SZ,b=P.b||0;
 if(px0>=SX&&P.x<SX){
  if(!l2&&b<0){setFloor(FL-1,1);P.b=0;P.y=0;P.x=SX-.4;px0=P.x;return}
  if(l2){if(b>=0){setFloor(FL+1,1);P.b=0;P.y=0;P.x=SX-.4;px0=P.x;return}P.b=0}}
 if(px0<SX&&P.x>=SX&&l2&&(P.b||0)===0)P.b=-FH;
 px0=P.x;P.y=lerp(P.y,sh(P.x,P.z,P.b||0),Math.min(1,dt*10))}
const rmOk=(x,z)=>RMS.some(g=>(x>g.xa&&x<g.xb&&Math.abs(z-g.d.z)<1.3)||(g.d.a>.3&&x>g.ga&&x<g.gb&&Math.abs(z-g.d.z)<.42));
var RLAST=null;function roomsTick(){let any=null;RMS.forEach(g=>{const d=g.d,dx=d.x-P.x,dz=d.z-P.z,dd=Math.hypot(dx,dz),ins=P.x>g.xa&&P.x<g.xb&&Math.abs(P.z-d.z)<1.4,gt=Math.abs(P.x)>1.15&&Math.abs(P.x)<1.65&&Math.abs(P.z-d.z)<.6;
 if(ins||gt){d.man=1;any=g}else if(dd<1.7&&(dx*-Math.sin(st.yaw)+dz*-Math.cos(st.yaw))/Math.max(dd,.1)>.7)d.man=1;else if(dd>3)d.man=0;
 if(!d.occ)d.open=d.man?1:0});
 rmL.intensity=lerp(rmL.intensity,any?1:0,.2);if(any)rmL.position.set(any.lx,2.5,any.lz);if(any&&any!==RLAST)say('Room '+LB(any.d.n)+' · '+(any.n==1?'single':any.n==2?'double':'4-bed')+' room');RLAST=any}
RMS.forEach(g=>{const d=g.d;I.push({b:[d.x-.2,d.x+.2,d.z-.5,d.z+.5],d:1.4,acts:()=>({E:[d.man?'Close door':'Open door',()=>d.man^=1]})})});
/* ---------- navigation to our room (floor 11, room 1107) + minimap ---------- */
const OURF=11,DOT=[],dotM=new T.MeshBasicMaterial({color:0x3ddc84,transparent:true,opacity:.9});
for(let i=0;i<56;i++){const m=new T.Mesh(new T.CircleGeometry(.14,16),dotM);m.rotation.x=-Math.PI/2;m.visible=false;S.add(m);DOT.push(m)}
trail.forEach(t=>t.visible=false);
function tag(t,x,y,z,w,bg,dt){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,64);g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,34);const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:!!dt,transparent:true}));m.scale.set(w,w/4,1);m.position.set(x,y,z);m.renderOrder=8;S.add(m);return m}
const BC=new T.Group();S.add(BC);let ring;
{const cy2=new T.Mesh(new T.CylinderGeometry(.22,.22,3,16,1,true),new T.MeshBasicMaterial({color:0x3ddc84,transparent:true,opacity:.22,depthWrite:false}));cy2.position.set(-1,1.5,-34);BC.add(cy2);
 ring=new T.Mesh(new T.RingGeometry(.35,.5,28),new T.MeshBasicMaterial({color:0x3ddc84,side:2}));ring.rotation.x=-Math.PI/2;ring.position.set(-1,.03,-34);BC.add(ring);BC.add(tag('YOUR ROOM 1107',-1,2.7,-34,1.9,'#1f7a46',0))}
tag('STAIRS',6.85,2.7,-5.5,1.3,'#22527a',1);tag('LIFTS',0,2.8,-.15,1.1,'#444',1);
const inGen=()=>RMS.find(g=>P.x>g.xa&&P.x<g.xb&&Math.abs(P.z-g.d.z)<1.4);
const ptD=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),plen=a=>a.reduce((s2,p,i)=>i?s2+ptD(a[i-1],p):0,0);
function route(goal,bed){const a=[[P.x,P.z]],inSt=P.x>6.9&&P.z<-4.3&&P.z>-6.7,rm=inR(P.x,P.z);
 if(rm&&bed)return[[P.x,P.z],bed];
 if(inSt)a.push([6.4,-5.5]);else if(rm)a.push([-1,-34],[0,-34]);else{const g=inGen();if(g){const q=-g.d.sd;a.push([q*2.5,g.d.z],[0,g.d.z])}}
 const L=a[a.length-1],inCor=Math.abs(L[0])<1.7&&L[1]<-15.5,toCor=goal[0][1]<-15.5;
 if(toCor){if(!inCor)a.push([0,-15.5]);else if(Math.abs(L[0])>.3)a.push([0,L[1]])}else if(inCor){if(Math.abs(L[0])>.3)a.push([0,L[1]]);a.push([0,-15.5])}
 return a.concat(goal)}
function dots(poly){let k=0;if(poly&&Math.abs(P.y)<.3){let carry=.8;for(let i=0;i<poly.length-1&&k<DOT.length;i++){const a=poly[i],b=poly[i+1],L=ptD(a,b);let d=carry;while(d<L&&k<DOT.length){const t=d/L;DOT[k].position.set(a[0]+(b[0]-a[0])*t,.03,a[1]+(b[1]-a[1])*t);DOT[k].visible=true;k++;d+=1.2}carry=d-L}}for(;k<DOT.length;k++)DOT[k].visible=false}
let NAVP=null,MMB=false;
const mm=document.createElement('div');mm.id='mm';mm.title='Click to enlarge (G)';mm.style.cssText='position:fixed;top:calc(100px + env(safe-area-inset-top,0px));right:10px;background:rgba(20,24,27,.86);color:#fff;border-radius:12px;padding:4px;z-index:6;font:10px sans-serif;cursor:pointer;user-select:none;touch-action:manipulation';
mm.innerHTML='<canvas id="mmc" style="display:block;border-radius:6px"></canvas><div id="mmt" style="margin:3px 2px 0;max-width:130px;line-height:1.25"></div><button id="mmg" style="margin-top:3px;width:100%;height:24px;font-size:10px;background:#2f9e5f;border-radius:6px">Guide me to Room 1107</button>';document.body.appendChild(mm);
const mmc=document.getElementById('mmc'),mx=mmc.getContext('2d');
function toggleMM(){MMB=!MMB;const s3=mm.style;if(MMB){s3.top='50%';s3.left='50%';s3.right='auto';s3.transform='translate(-50%,-50%)'}else{s3.top='calc(100px + env(safe-area-inset-top,0px))';s3.left='auto';s3.right='10px';s3.transform='none'}}
['mousedown','mouseup','pointerdown','touchstart','touchend'].forEach(ev=>mm.addEventListener(ev,e=>e.stopPropagation()));
mm.addEventListener('click',e=>{e.stopPropagation();if(e.target.id==='mmg')return;toggleMM()});
{const lb=document.createElement('button');lb.textContent='Guide me to a lift';lb.style.cssText='margin-top:3px;width:100%;height:24px;font-size:10px;background:#b8860b;border-radius:6px';mm.appendChild(lb);['mousedown','mouseup','pointerdown','touchstart','touchend'].forEach(ev=>lb.addEventListener(ev,e=>e.stopPropagation()));lb.addEventListener('click',e=>{e.stopPropagation();LGO=1;say('Guiding you to the nearest lift')});$('mmg').addEventListener('click',()=>{LGO=0})}
$('mmg').addEventListener('click',e=>{e.stopPropagation();obj=inR(P.x,P.z)?2:0;say('Guiding you to Room 1107')});
addEventListener('keydown',e=>{if(e.target.tagName!=='INPUT'&&e.code==='KeyG')toggleMM()});
function mmDraw(now){const W=MMB?Math.min(340,innerWidth-24):120,Hh=MMB?Math.min(560,innerHeight-130):90,dpr=Math.min(devicePixelRatio||1,2);
 if(mmc._w!==W||mmc._h!==Hh){mmc.width=W*dpr;mmc.height=Hh*dpr;mmc.style.width=W+'px';mmc.style.height=Hh+'px';mmc._w=W;mmc._h=Hh;$('mmt').style.maxWidth=W+'px'}
 const sc=MMB?Math.min(W/26,Hh/66):5,cx=MMB?1:P.x,cz=MMB?-29:P.z,X=x=>W/2+(x-cx)*sc,Z=z=>Hh/2+(z-cz)*sc;
 mx.setTransform(dpr,0,0,dpr,0,0);mx.fillStyle='#1c2226';mx.fillRect(0,0,W,Hh);
 const rc=(x0,x1,z0,z1,f,sk)=>{const x=X(Math.min(x0,x1)),y=Z(Math.min(z0,z1)),w=Math.abs(x1-x0)*sc,h=Math.abs(z1-z0)*sc;if(f){mx.fillStyle=f;mx.fillRect(x,y,w,h)}if(sk){mx.strokeStyle=sk;mx.lineWidth=1;mx.strokeRect(x,y,w,h)}},tx=(t,x,z,c,fs)=>{mx.fillStyle=c;mx.font='bold '+fs+'px sans-serif';mx.textAlign='center';mx.textBaseline='middle';mx.fillText(t,X(x),Z(z))};
 rc(-7,7,0,-16,'#d9d4c6','#8a8578');if(FL)rc(-1.5,1.5,-16,-60,'#e6e1d3','#8a8578');
 FL&&RMS.forEach(g=>{const q=-g.d.sd,zc=g.d.z;rc(1.55*q,(1.55+g.D)*q,zc-1.55,zc+1.55,g.n==1?'#e6d3a8':g.n==2?'#b7d6c8':'#c9d0cc','#7d8a85');if(sc>4.5)tx(LB(g.d.n)+(MMB?' · '+g.n+'-bed':''),q*(1.55+g.D/2),zc,'#2a3a34',MMB?9:9)});
 if(MMB)[['#e6d3a8','single'],['#b7d6c8','double'],['#c9d0cc','4-bed'],['#4fc47f','your room']].forEach(([c,t],i)=>{mx.fillStyle=c;mx.fillRect(8,Hh-72+i*16,10,10);mx.fillStyle='#fff';mx.font='11px sans-serif';mx.textAlign='left';mx.fillText(t,24,Hh-66+i*16)});
 const our=FL===OURF;if(FL){rc(-10.5,-1.5,-35.8,-32.2,our?'#4fc47f':'#c9d0cc',our?'#1f7a46':'#7d8a85');tx(our?'ROOM 1107':'Room '+RN(),-6,-34,our?'#0b3a1f':'#2a3a34',MMB?10:9)}
 rc(7,12.4,-4.3,-6.7,'#7a96b8','#34506f');tx('STAIRS',9.7,-5.5,'#10243a',MMB?9:8);
 [-3.2,0,3.2].forEach(x=>rc(x-.6,x+.6,0,-.5,'#555'));[-1,1].forEach(q=>[-1,-10.5,-15].forEach(z=>rc(q*7,q*7.7,z-.6,z+.6,'#555')));tx('LIFTS',0,-1.2,'#444',8);[[-3.8,-6],[3.8,-6],[-3.8,-11],[3.8,-11]].forEach(([x,z])=>rc(x-.4,x+.4,z-.4,z+.4,'#9a968a'));
 if(NAVP){mx.strokeStyle='#19b5e5';mx.lineWidth=3;mx.setLineDash([7,5]);mx.beginPath();NAVP.forEach((p,i)=>i?mx.lineTo(X(p[0]),Z(p[1])):mx.moveTo(X(p[0]),Z(p[1])));mx.stroke();mx.setLineDash([])}
 if(our&&obj<3){const r=7+2*Math.sin(now/250);mx.fillStyle='#ff4d4d';mx.beginPath();mx.arc(X(-1.5),Z(-34),r*(MMB?1:.8),0,7);mx.fill()}
 const fx=-Math.sin(st.yaw),fz=-Math.cos(st.yaw);mx.save();mx.translate(X(P.x),Z(P.z));mx.rotate(Math.atan2(fz,fx));mx.fillStyle='#ffc107';mx.strokeStyle='#000';mx.lineWidth=1.5;mx.beginPath();mx.moveTo(10,0);mx.lineTo(-6,6);mx.lineTo(-3,0);mx.lineTo(-6,-6);mx.closePath();mx.fill();mx.stroke();mx.restore()}
function navTick(now){const inSt=P.x>6.9&&P.z<-4.3&&P.z>-6.7,fx=-Math.sin(st.yaw),fz=-Math.cos(st.yaw),rx=Math.cos(st.yaw),rz=-Math.sin(st.yaw);
 let poly=null,txt='',tgt=null,dist=0,active=true;
 if(LGO){const c=[-5.9,5.9].flatMap(x=>[-1,-10.5,-15].map(z=>[x,z])).sort((p,q)=>ptD(p,[P.x,P.z])-ptD(q,[P.x,P.z]))[0];poly=route([c]);dist=plen(poly);txt='Go to the lift on your '+(c[0]<0?'left':'right')+' – E opens it, F picks the floor';if(dist<1.3)LGO=0}
 else if(FL!==OURF){const n=OURF-FL;txt=(n>0?'Go UP '+n:'Go DOWN '+(-n))+' floor'+(Math.abs(n)>1?'s':'')+' by the stairs (or F at the lift) to reach Room 1107';
  if(inSt){tgt=[9.7,n>0?-4.9:-6.1];dist=ptD([P.x,P.z],tgt)}else{poly=route([[6.4,-5.5],[7.6,-5.5]]);dist=plen(poly)}}
 else if(obj<3){txt=OT[obj].replace(/1107/g,RN());const bed=TG();poly=route(obj==0?[[0,-34]]:obj==1?[[0,-34],[-1,-34]]:[[0,-34],[-1.6,-34],[-2.6,-33.85],bed],bed);dist=plen(poly)}
 else{active=false;txt=OT[3]}
 NAVP=poly;if(poly){let j=1;while(j<poly.length-1&&ptD(poly[j],[P.x,P.z])<.9)j++;tgt=poly[j]}
 const ar=$('arrow');
 if(active&&tgt){const dx=tgt[0]-P.x,dz=tgt[1]-P.z,a=Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz),w=Math.abs(a)<.35?'straight ahead':Math.abs(a)>2.4?'turn around':a>0?'turn right':'turn left';
  ar.firstChild.style.transform='rotate('+a+'rad)';$('dist').textContent=Math.round(dist)+' m';ar.style.display='block';
  $('obj').textContent=txt+' · '+Math.round(dist)+' m · '+w;$('mmt').textContent=(FL?'Floor '+FL:'Ground floor')+' · '+Math.round(dist)+' m – '+w}
 else{ar.style.display='none';$('obj').textContent=txt;$('mmt').textContent=(FL?'Floor '+FL:'Ground floor')+' · you are in your room'}
 dots(poly);BC.visible=FL===OURF&&obj<3;ring.scale.setScalar(1+.18*Math.sin(now/300));mmDraw(now)}
/* ================= AUTO WALKTHROUGH ================= */
const TOUR={on:0,stop:0,skip:0};let STEP=0;
const chk=()=>{if(TOUR.stop)throw'x';if(TOUR.skip)throw'skip'};
const raf=()=>new Promise(r=>requestAnimationFrame(r));
const dly=async ms=>{const t0=performance.now();do{chk();await raf()}while(performance.now()-t0<ms)};
const angD=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const tcap=t=>{$('cap').textContent=(STEP?STEP+'/'+SC.length+' · ':'')+t};
async function tLook(y,p,ms=900){const y0=st.yaw,p0=st.pitch,dy=angD(y,y0),t0=performance.now();
 for(;;){chk();const k=Math.min(1,(performance.now()-t0)/ms),e=k*k*(3-2*k);st.yaw=y0+dy*e;st.pitch=p0+(p-p0)*e;if(k>=1)return;await raf()}}
const tLookAt=(x,y,z,ms)=>tLook(Math.atan2(-(x-P.x),-(z-P.z)),Math.atan2(y-st.eyeT,Math.hypot(x-P.x,z-P.z)),ms);
async function tWalk(x,z,sp=2.8){
 let dx=x-P.x,dz=z-P.z;if(Math.hypot(dx,dz)<.05)return;
 const h=Math.atan2(-dx,-dz);if(Math.abs(angD(h,st.yaw))>.5)await tLook(h,0,650);
 let last=performance.now();
 for(;;){chk();await raf();const n=performance.now(),dt=Math.min(.05,(n-last)/1000);last=n;dx=x-P.x;dz=z-P.z;const d=Math.hypot(dx,dz);if(d<.03)return;
  st.yaw+=angD(Math.atan2(-dx,-dz),st.yaw)*Math.min(1,dt*6);st.pitch*=Math.max(0,1-dt*5);
  let vx=dx/d,vz=dz/d,spd=sp,corr=P.x>-1.3&&P.x<1.3&&Math.abs(P.z+34)>.7&&P.z<-.5;
  if(corr)for(const q of npcs){const ex=q.x-P.x,ez=q.z-P.z,dd=Math.hypot(ex,ez);
   if(dd<1.6&&ex*vx+ez*vz>0){const w=(1.6-dd)*1.6;vx+=(P.x>=q.x?1:-1)*w;vx-=ex/Math.max(dd,.1)*0;spd=Math.min(spd,Math.max(0,(dd-.75)*3))}}
  const l=Math.hypot(vx,vz)||1,s=Math.min(d,spd*dt);P.x+=vx/l*s;P.z+=vz/l*s;
  if(corr)P.x=Math.max(-1.1,Math.min(1.1,P.x))}}
const inRm=()=>P.x<-1.6;
async function toRoom(x,z){if(!inRm()){door.t=1;await dly(900);await tWalk(0,-34);await tWalk(-1.0,-34);await tWalk(-2.6,-34);door.t=0;await dly(1300)}
 if(Math.abs(P.z+34)>.15)await tWalk(P.x,-34);await tWalk(x,-34);await tWalk(x,z)}
async function toCorr(z){if(inRm()){if(Math.abs(P.z+34)>.15)await tWalk(P.x,-34);door.t=1;await dly(900);await tWalk(-1.0,-34);await tWalk(0,-34);door.t=0}await tWalk(0,z)}
async function approach(n,dist=1.7,maxMs=30000){const t0=performance.now();let last=t0;
 for(;;){chk();await raf();const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(!npcs.includes(n))return false;
  const dx=n.x-P.x,dz=n.z-P.z,d=Math.hypot(dx,dz);st.yaw+=angD(Math.atan2(-dx,-dz),st.yaw)*Math.min(1,dt*8);st.pitch*=Math.max(0,1-dt*5);
  if(d<dist)return true;if(now-t0>maxMs)return false;
  const s=Math.min(d-dist+.05,3.2*dt);P.x+=dx/d*s;P.z+=dz/d*s;P.x=Math.max(-1.1,Math.min(1.1,P.x))}}
async function typeMsg(t){const el=$('ci');el.value='';for(const ch of t){chk();el.value+=ch;await dly(45)}await dly(250);send(t);el.value=''}
async function typeLap(L,t){for(const ch of t){chk();L.cur+=ch;$('li').value=L.cur;await dly(60)}await dly(300);L.done+=L.cur+'\n';L.cur='';$('li').value=''}
async function useLap(L){useLaptop(L);for(let i=0;i<80&&!(L.on&&L.boot>=1);i++)await dly(100)}
async function spin(ms){const t0=performance.now();let l=t0;while(performance.now()-t0<ms){chk();await raf();const n=performance.now();my+=(n-l)/1000*1.3;l=n}}
const clk2=(root,sel)=>{const b=$(root).querySelector(sel);if(b)b.click()};

function cleanup(){
 if(lapUse)stopUse();closeChat();closeClothes();closeSw();
 if(mir){mir=0;st.mode='stand'}else if(st.mode!=='stand')stand();
 st.crouch=false;st.eyeT=1.6;$('dim').style.opacity=0;
 wards.forEach(w=>w.t=0);DOORS.forEach(d=>{if(!d.occ)d.open=0})}
function resetWorld(){
 cleanup();[wr.top,wr.bot].forEach(x=>x&&clBack(x));wr.top=wr.bot=null;dress(av,null,null);dress(pav,null,null);
 P.x=0;P.z=-2;st.yaw=0;st.pitch=0;door.t=0;elev.t=0;cu.t=0;
 lamps.forEach(l=>l.on=0);sw.light=1;sw.fan=2;sw.fl=2;sw.night=0;
 LAPS.forEach(L=>{L.open=0;L.on=0;L.boot=0;L.done='';L.cur=''});obj=0}

const SC=[
['Lift 11 – press E at the lift and the doors slide open', async()=>{
 await tLook(Math.PI,0,1200);elev.t=1;await dly(1800);await tWalk(0,1.1,1.8);await tLookAt(0,1.3,1.95,900);await dly(1600);
 await tLook(0,0,1000);await tWalk(0,-1.6,1.8);elev.t=0;await dly(1200)}],
['Corridor – numbered doors on both sides and the ceiling lights', async()=>{
 await toCorr(-21);spawnNpc();
 tcap('Corridor – doors on the left wall');await tLook(Math.PI/2,0,900);await dly(1900);
 await tWalk(0,-25);tcap('Corridor – and doors on the right wall too');await tLook(-Math.PI/2,0,1300);await dly(2100);
 await tLookAt(0,3,P.z-5,900);await dly(1300)}],
['Neighbours – walk up and press E to chat', async()=>{
 let n=null;for(let i=0;i<60&&!n;i++){n=npcs.find(q=>q.st==='wander'||q.st==='out');if(!n){if(i===0&&!npcs.length)spawnNpc();await dly(250)}}
 if(!n){tcap('No neighbour came out this time – skipping the chat');await dly(1500);return}
 const ok=await approach(n);if(!ok||!npcs.includes(n))return;
 talk(n);await dly(1600);
 for(const t of['Hi 👋','Which room are you in?']){await typeMsg(t);await dly(1800)}
 closeChat();await dly(700)}],
['Room 1107 – the door swings open as you walk in', async()=>{
 await toCorr(-30);await tWalk(0,-33.2,2.6);await tLookAt(-1.5,1.85,-34,900);await dly(900);door.t=1;await dly(1500);
 await tWalk(-1.0,-34);await tWalk(-2.6,-34);tcap('Door closed behind you');door.t=0;await dly(1800)}],
['Room overview – 4 beds, 4 desks, 4 wardrobes, shelves, window and a ceiling fan', async()=>{
 await toRoom(-2.6,-34);await tLook(Math.PI/2,.05,800);await tLook(Math.PI/2+.8,0,1500);await dly(500);await tLook(Math.PI/2-.8,0,2600);await dly(500);
 await tWalk(-4.2,-34);await tLookAt(-6,2.65,-34,900);await dly(2400);await tLook(Math.PI/2,0,800)}],
['Switchboard (E) – tube light, night tube, fan + regulator, socket', async()=>{
 await toRoom(-2.9,-33.6);await tLookAt(-1.6,1.42,-32.5,900);await dly(1200);
 openSw();await dly(1300);
 clk2('sp','[data-t="fan"]');await dly(900);clk2('sp','[data-t="fan"]');await dly(700);
 for(const s of[1,3,5,2]){clk2('sp','[data-sp="'+s+'"]');await dly(900)}
 clk2('sp','[data-t="night"]');await dly(900);closeSw();await dly(500);
 await tLookAt(-1.6,1.6,-32.6,700);sw.light=0;clickSnd(0);await dly(1800)}],
['Desks – each table has its own lamp switch; sit down and use the laptop (U)', async()=>{
 await toRoom(-2.15,-33.45);sit(-2.15,-33.025,Math.PI,1.15);await dly(900);
 await tLookAt(-1.85,.8,-32.7,900);await dly(800);lampToggle(lamps[0]);await dly(1800);
 await tLookAt(-1.85,1.1,-32.375,700);await dly(1500);stand();await dly(300);
 await toRoom(-2.15,-34.5);const L=LAPS[0];await useLap(L);
 await typeLap(L,'Laptop works - reached Room 1107!');await dly(1600);
 stand();lapToggle(L);await dly(400)}],
['Window curtain (E) – open it for daylight and the lake view', async()=>{
 await toRoom(-9.0,-34);await tLookAt(-10.4,1.4,-34,900);await dly(900);cu.t=1;await dly(2800);
 await tLookAt(-10,.3,-33.4,900);await dly(1500)}],
['Window-side desk – another table lamp', async()=>{
 await toRoom(-9.45,-34.5);sit(-9.45,-34.975,0,1.15);await dly(900);
 await tLookAt(-9.83,.8,-35.3,900);await dly(800);lampToggle(lamps[1]);await dly(1800);
 await tLookAt(-9.83,1.1,-35.625,700);await dly(1400);stand();await dly(300);}],
['Back to the switchboard – tube light ON, night tube OFF', async()=>{
 await toRoom(-2.9,-33.6);await tLookAt(-1.6,1.6,-32.6,900);await dly(600);
 sw.light=1;clickSnd(1);await dly(1000);sw.night=0;clickSnd(0);await dly(1400)}],
['Wardrobe – open it (E), take clothes (T), change and check the mirror (M)', async()=>{
 const w=wards[0];await toRoom(-5.05,-33.8);await tLook(Math.PI,0,900);await tLookAt(-5.05,1.3,-32.8,700);await dly(500);
 w.t=1;await dly(1700);openClothes(w);await dly(1400);
 const pk=i=>clk2('cp','[data-i="'+i+'"]');
 pk(1);await dly(1100);pk(9);await dly(1300);clk2('cp','#cpw');await dly(900);
 tcap('Full-length mirror view – drag to turn around');await spin(4200);stand();await dly(400);
 tcap('Close the wardrobe – the door mirror shows your reflection');w.t=0;await dly(1300);
 await tLookAt(-5.05,1.45,-32.82,900);await dly(1800);await tLook(Math.PI+.25,0,800);await dly(700);await tLook(Math.PI-.25,0,1100);await dly(700);await tLookAt(-5.05,1.45,-32.82,700);await dly(900);
 tcap('Change back into your own clothes');w.t=1;await dly(1500);openClothes(w);await dly(1200);clk2('cp','#cpo');await dly(500);
 await spin(3000);stand();w.t=0;await dly(1200);
 tcap('The wardrobes on the other wall open too');const w2=wards[2];await tWalk(-5.25,-34.5);await tLook(0,0,900);await tLookAt(-5.25,1.2,-35.2,600);
 w2.t=1;await dly(2200);w2.t=0;await dly(1300)}],
['Shelves, hooks and pillows – look around the walls', async()=>{
 await toRoom(-8.6,-34);await tLookAt(-9.4,1.65,-35.675,1000);await dly(1900);
 await tLookAt(-8,1.65,-32.325,1200);await dly(1900);await tLookAt(-7.5,1.2,-32.25,800);await dly(1500)}],
['Beds – bend down (C) to look under, sit on the bed, then sleep (R)', async()=>{
 await toRoom(-3.8,-33.6);await tLookAt(-3.8,.3,-32.65,700);
 crouch();await dly(900);await tLookAt(-3.65,.15,-32.65,900);await dly(1500);await tLookAt(-3.05,.12,-32.65,900);await dly(1500);crouch();await dly(900);
 tcap('Sit on the bed (E)');sit(-3.8,-32.9,0,1.3);await dly(900);await tLook(.9,-.1,1200);await tLook(-.9,-.1,1800);await dly(600);stand();await dly(500);
 tcap('Sleep (R) – lights out, look up at the fan');sw.light=0;clickSnd(0);await dly(800);lie(-4.3,-32.65);await dly(5000);
 stand();sw.light=1;clickSnd(1);await dly(900)}],
['Tour complete – you can now explore on your own', async()=>{
 await toRoom(-6,-34);await tLook(Math.PI/2,0,900);await dly(2600)}]
];

SC.splice(1,0,['Lift lobby – wide hall with pillars, three lifts, louvred windows and the staircase',async()=>{
 await tWalk(0,-5);await tLook(Math.PI/2,0,1200);await dly(1900);await tLook(-Math.PI/2,0,1400);await dly(1900);await tLook(Math.PI,0,1300);await dly(1700);await tLook(0,0,900)}]);
SC.splice(2,0,['Floors – press F at the lift or stairs; room numbers follow the floor',async()=>{
 await tWalk(0,-2);await tLook(Math.PI,0,900);openFl();await dly(1500);setFloor(5);await dly(1500);await tLook(0,0,800);await tWalk(0,-8);await dly(1200);
 await tLook(Math.PI,0,800);openFl();await dly(1000);setFloor(11);await dly(1000);await tLook(0,0,700)}]);
SC.splice(3,0,['Stairs – walk up one floor, then back down',async()=>{
 await tWalk(0,-4.9);await tWalk(7.4,-4.9);tcap('Flight 1 up to the mid-landing');await tWalk(11.8,-4.9);await tWalk(11.8,-6.1);tcap('Flight 2 up to the next floor');await tWalk(8.4,-6.1);await tWalk(7.0,-6.1);await dly(1400);
 tcap('Now back down: floor '+FL+' to '+(FL-1));await tWalk(8.7,-6.1);await tWalk(11.5,-6.1);await tWalk(11.5,-4.9);await tWalk(8.0,-4.9);await tWalk(6.5,-4.9);await dly(900)}]);
SC.splice(4,0,['Every door opens into a room – walk into any of them',async()=>{
 const d=DOORS.find(q=>q.sd<0&&Math.abs(q.z+20.25)<.05);await tWalk(0,-21);await tWalk(0,d.z);await tLook(-Math.PI/2,0,900);d.man=1;await dly(1300);await tWalk(1.3,d.z);await tWalk(4.5,d.z);
 await tLook(-Math.PI/2+.9,0,1300);await dly(900);await tLook(-Math.PI/2-.9,0,1700);await dly(900);await tLook(-Math.PI/2,0,700);await tWalk(1.3,d.z);await tWalk(0,d.z);d.man=0;await dly(900)}]);
const tbn=$('tourbtn'),tsk=$('tourskip');
async function runTour(){
 if(TOUR.on)return;TOUR.on=1;TOUR.stop=0;TOUR.skip=0;STEP=0;
 document.body.classList.add('tour');try{document.exitPointerLock()}catch(e){}
 $('start').style.display='none';tbn.textContent='⏹ Stop tour';
 try{resetWorld();setFloor(0);
  for(let i=0;i<SC.length;i++){STEP=i+1;tcap(SC[i][0]);
   try{await SC[i][1]()}catch(e){if(e==='skip'){TOUR.skip=0;cleanup()}else throw e}}
 }catch(e){if(e!=='x')console.error(e)}
 finally{cleanup();TOUR.on=0;TOUR.stop=0;TOUR.skip=0;STEP=0;document.body.classList.remove('tour');tbn.textContent='🎬 Auto walkthrough';say('Walkthrough ended – click the screen or use WASD to explore')}}
tbn.onclick=e=>{e.stopPropagation();if(TOUR.on)TOUR.stop=1;else runTour()};
tsk.onclick=e=>{e.stopPropagation();if(TOUR.on)TOUR.skip=1};
$('tourgo').onclick=e=>{e.stopPropagation();runTour()};
addEventListener('keydown',e=>{if(TOUR.on&&e.code==='Escape')TOUR.stop=1});

drawDsp();skyFor();ENTG.visible=FL==0;
/* ---------- ADD-ON: 6 working side lifts (3 per wall, every floor) + fuller ground floor ---------- */
const SL=[];
{const st2=new T.MeshPhongMaterial({color:0xb9bdc2,specular:0xffffff,shininess:90,emissive:0x202022}),dk2=M(0x15181a),lamp=new T.MeshBasicMaterial({color:0xffc060});
 [-1,1].forEach(s=>[-1,-10.5,-15].forEach((z,i)=>{const x=s*6.9,L={t:0,a:0,x,z};
  B(.3,3,1.7,s*6.82,1.5,z,M(0xffeccb));B(.12,2.4,1.5,s*6.88,1.2,z,dk2);B(.1,.1,1.5,s*6.86,2.4,z,st2);
  B(.1,2.4,.08,s*6.86,1.2,z-.72,st2);B(.1,2.4,.08,s*6.86,1.2,z+.72,st2);
  L.a1=B(.06,2.2,.34,s*6.85,1.1,z-.17,st2);L.a2=B(.06,2.2,.34,s*6.85,1.1,z+.17,st2);
  B(.05,.28,.1,s*6.86,1.2,z+.95,st2);B(.03,.04,.04,s*6.83,1.25,z+.95,lamp);B(.03,.04,.04,s*6.83,1.15,z+.95,lamp);
  const lb=label('LIFT '+'ABCDEF'[(s<0?0:3)+i],.6,.3);lb.position.set(s*6.82,2.65,z);lb.rotation.y=s<0?Math.PI/2:-Math.PI/2;S.add(lb);
  L.dz=.17;SL.push(L);
  I.push({b:[Math.min(s*6.9-.4,s*6.9+.4),Math.max(s*6.9-.4,s*6.9+.4),z-.8,z+.8],d:1.5,acts:()=>({E:[L.t?'Close lift door':'Call lift (open door)',()=>L.t^=1],F:['Choose floor',openFl]})});
 }));
 (function an(){requestAnimationFrame(an);SL.forEach(L=>{L.a+=((L.t?1:0)-L.a)*.06;if(L.ax){L.a1.position.x=L.x-.17-.34*L.a;L.a2.position.x=L.x+.17+.34*L.a}else{L.a1.position.z=L.z-.17-.34*L.a;L.a2.position.z=L.z+.17+.34*L.a}})})();
 const _sf=setFloor;setFloor=function(n,k){SL.forEach(L=>L.t=0);_sf(n,k);dsk(n===0);GL.visible=n===0};
}
/* ground floor: reception, seating, mailboxes, plants, signs */
const gblk=[[-6,-9,1,3],[-5.2,-13.5,1.2,2.4],[5.5,-13.5,1.2,2.4]];
{const wd=M(0x7a3f22),top=M(0xe8e2d2),sof=M(0x3d5a80),gr=M(0x1f7a3a),pot=M(0x8a5a3a),A=(...a)=>ENTG.add(B(...a));
 A(1,1.1,3,-6,.55,-9,wd);A(1.1,.06,3.1,-6,1.13,-9,top);A(.5,.5,.4,-6,1.4,-9.8,M(0x222a30));
 A(1.2,.5,2.4,-5.2,.25,-13.5,sof);A(.3,.9,2.4,-5.7,.7,-13.5,sof);A(1.2,.5,2.4,5.5,.25,-13.5,sof);A(.3,.9,2.4,6.0,.7,-13.5,sof);
 for(let r=0;r<3;r++)for(let c=0;c<6;c++)A(.06,.4,.55,-6.9,.8+r*.45,-3.6-c*.2,M(c%2?0x9aa3a8:0x6c757b));
 A(.06,1,1.6,6.93,1.7,-9,M(0xc8a46a));
 const sign=(t,w,h,bg)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);let fs=c.height*.62;g.font='bold '+fs+'px sans-serif';while(g.measureText(t).width>c.width*.9){fs-=2;g.font='bold '+fs+'px sans-serif'}g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,c.width/2,c.height/2+2);return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}))};
 const g2=sign('RECEPTION',1.9,.34,'#8b1a3a');g2.position.set(-6.9,2.8,-9);g2.rotation.y=Math.PI/2;ENTG.add(g2);
 S.children.filter(o=>o.isSprite&&Math.abs(o.position.x-6.85)<.01&&Math.abs(o.position.y-2.7)<.01).forEach(o=>o.visible=false);
 const g3=sign('STAIRS',1.5,.34,'#22527a');g3.position.set(6.9,2.7,-5.5);g3.rotation.y=-Math.PI/2;S.add(g3);
 var LGO=0;
 /* ground floor has NO rooms: the corridor end is closed and fitted with 3 lifts, like the entrance end */
 var GL=new T.Group();S.add(GL);GL.visible=false;
 {const st3=new T.MeshPhongMaterial({color:0xb9bdc2,specular:0xffffff,shininess:90,emissive:0x202022}),dk3=M(0x15181a),lm=new T.MeshBasicMaterial({color:0xffc060}),cr=M(0xffeccb);
  B(3.2,3,.12,0,1.5,-15.9,cr,GL);
  const art=(k)=>{const c=document.createElement('canvas');c.width=256;c.height=190;const g=c.getContext('2d');
   const P=[['#f6c177','#2f6f5e','#1b3d3a'],['#9ecbff','#6a9955','#335c3a'],['#ff9e80','#7b4b94','#3a2450']][k];
   const gr=g.createLinearGradient(0,0,0,190);gr.addColorStop(0,P[0]);gr.addColorStop(1,'#fff3dc');g.fillStyle=gr;g.fillRect(0,0,256,190);
   g.fillStyle='#fff7c2';g.beginPath();g.arc(190,55,22,0,7);g.fill();
   g.fillStyle=P[1];g.beginPath();g.moveTo(0,190);g.lineTo(0,120);g.quadraticCurveTo(70,70,140,125);g.quadraticCurveTo(200,95,256,130);g.lineTo(256,190);g.fill();
   g.fillStyle=P[2];g.beginPath();g.moveTo(0,190);g.lineTo(0,150);g.quadraticCurveTo(90,115,170,155);g.quadraticCurveTo(220,140,256,160);g.lineTo(256,190);g.fill();
   return new T.MeshBasicMaterial({map:new T.CanvasTexture(c)})};
  [[-5.4,1.2,.9],[0,1.6,1.1],[5.4,1.2,.9]].forEach(([x,w,h],i)=>{
   B(w+.14,h+.14,.05,x,1.7,-15.88,M(0x4a2e1a),GL);
   const pm=new T.Mesh(new T.PlaneGeometry(w,h),art(i));pm.position.set(x,1.7,-15.85);GL.add(pm)});
  gblk.push([0,-16.3,3.2,1.2])}
 A(2.2,.02,1.4,-5,.011,-1.2,M(0x444444));
 var gb=gblk.map(([x,z,w,d])=>[x-w/2,x+w/2,z-d/2,z+d/2]);
}
function dsk(on){gb.forEach(b=>{const i=blockers.indexOf(b);if(on&&i<0)blockers.push(b);if(!on&&i>=0)blockers.splice(i,1)})}
dsk(FL===0);

/* tour now begins on the ground floor and rides a lift up to 11 */
SC.unshift(['Ground floor – entrance, reception and seating',async()=>{
 await tWalk(0,-8);await tLook(Math.PI/2,0,1200);await dly(2200);await tLook(-Math.PI/2,0,1400);await dly(1800);await tLook(Math.PI,0,1200);await dly(1500);await tLook(0,0,800)}],
['Take lift A up to floor 11',async()=>{
 await tWalk(-5.4,-1);await tLook(Math.PI/2,0,900);SL[0].t=1;await dly(1700);await tWalk(-6.4,-1);await dly(700);SL[0].t=0;await dly(1100);setFloor(11);await dly(1300)}]);
setFloor(0);
/* starts the render loop after main.js and tour.js are loaded */
requestAnimationFrame(loop);

