// ======== THE SHIP PULLS UP ON THE WATER, AND A BEACH TO PLAY ON (Joe, 1 Jan 2027: "the ship was suppose to pull up on the water it looks like it's on land. Also can you make beaches with sand buckets and toys she can interact with. Also the canon isn't sticking out of the ship")
// Every big land gets one beach of its own with open water in front. There the ship comes in and there it waits. On the sand: toys you can pick up, carry with a finger and put down anywhere, or just walk up to
// One bucket is four scoops, said as quarters. Towers are counted. Nothing to win, nothing to lose
const B193=window.B193={
 // a place on the picture, on flat land or on the ball
 pt(V,W,P,h){return W.ball?Q76.globe.at(Q76.globe.view(V.c),P,h):[P[0],h,P[1]]},
 sp(V,W,P,h){return GFX.spot(...this.pt(V,W,P,h))},
 // near home, away from roads and places, if possible where there is water already
 make(W){if(W.bch)return W.bch;const r0=(W.ball?84:W.o.R0)+(W.ball?8:38);let best=null,m=-1e9;for(let d=r0;d<r0+150;d+=8)for(let i=0;i<22;i++){const a=i*.2856+d,C=W.at(W.home,Math.cos(a)*d,Math.sin(a)*d);if(W.PL.some(p=>W.dist(p.P,C)<(p.r||7)+31))continue;for(let j=0;j<8;j++){const th=j*.7854,x=Math.sin(th),y=Math.cos(th),at=(s,u)=>W.at(C,s*x+u*y,s*y-u*x);let w=0,bad=0;for(const s of[-12,-3])for(const u of[-14,0,14]){const q=W.probe(at(s,u));if(q.rd<5)bad+=3;if(q.h<W.o.wy||q.h>4)bad++}for(const s of[8,18,30])for(const u of[-24,-8,8,24]){const q=W.probe(at(s,u));if(q.h<W.o.wy-.5)w++;if(q.rd<6)bad+=3;if(q.h>5)bad++}const v=w*1.2-bad*1.6-(d-r0)*.05;if(v>m){m=v;best={C,th,at}}}}
  if(!best)return null;W.addB({C:best.C,at:best.at});return W.bch=best},
 f:(W,b,s,u,ds,du)=>{const P=b.at(s,u),Q=b.at(s+ds,u+du);return W.ball?v108.to(P,Q):RI137.nor(W,P,[Q[0]-P[0],Q[1]-P[1]])},
 // what stands where
 set(W,b){const H=P=>RI137.H(W,P),g=(k,s,u,z=1,ds=1,du=0)=>{const P=b.at(s,u);return{k,P,h:H(P)-.03,f:this.f(W,b,s,u,ds,du),z,s0:[s,u]}};return{fix:[g('umb',-10,9,1.1),g('twl',-9.6,11.6,1.1),g('twl',-9.8,7,1.1),g('plm',-16,-16,1.15),g('plm',-17,15,1.25,0,1),g('plm',-14,20,1,1,1),g('plm',-17.5,-9,.95,-1,1),g('sgn',-12,3,1.1,1,0)],
   toy:[g('buc',-7,-7.2),g('sho',-6.5,-10),g('bal',-5,4.5),g('msta',-9.4,-5,1,1,.3),g('mfis',-9.9,-8,1,1,0),g('mhea',-9.2,-11.2,1,1,-.2),g('pin',-4.6,-13,1,-1,0),g('duc',-2.6,7),g('flo',5,9)],mk:[],dig:[[-6,-16],[-11,-1],[-5,13]].map(([s,u])=>({...g('xma',s,u),c:0,w:0})),fnd:[],crb:[[-3,-6],[-4,10]].map(([s,u],i)=>({s,u,a:0,t:i*2,P:b.at(s,u),h:0,f:this.f(W,b,s,u,1,0)})),sc:0,tw:0,cc:0,cst:b.at(-5.5,-4.6),c0:[-5.5,-4.6],f0:this.f(W,b,-5,0,-1,0),id:0}},
 CT:[[-1.9,-1.9],[-1.9,1.9],[1.9,-1.9],[1.9,1.9],[0,0]],
 tick(S,V,W,me,dt){const b=W.bch;if(!b)return;const q=V.q193||=this.set(W,b),P=A137.P(W,me),d=W.dist(P,b.C),t=S.t,wy=W.o.wy;if(d>90)return;const free=!V.ri&&!V.mv&&!V.x9?.ps&&V.ph!=='in',hu=hu9(V),H=P=>RI137.H(W,P),on=(T,r)=>free&&hu.find(p=>W.dist(A137.P(W,p),T)<r);
  if(free&&d<26&&!q.hi){q.hi=1;if(!mute)say87('The beach! Pick up a toy!')}
  // toys: lie on the sand, float on the water
  for(const y of q.toy){const g=H(y.P);y.flo=g<wy-.15&&!y.up;const to=Math.max(g,wy-.12)-.03;y.h=y.up?Math.max(to,(y.h*3+to)/4):y.h+(to-y.h)*(1-Math.exp(-dt*12));if(y.an){y.an+=dt;const a=y.an;if(y.k==='buc'){const k=Math.min(1,a/.7);y.y=Math.sin(k*Math.PI)*1.9;y.pi=k<.5?k*2*Math.PI:Math.PI*2*(1-0)*(k<1?1:0);if(k>=1){y.an=0;y.y=y.pi=0}}else if(y.k==='sho'){y.y=Math.abs(Math.sin(a*9))*.5;y.pi=-.5;if(a>.9){y.an=0;y.y=y.pi=0}}else{y.y=Math.abs(Math.sin(a*6.5))*1.4*Math.max(0,1-a);if(a>1){y.an=0;y.y=0}}}y.vs=Math.max(0,(y.vs||0)-dt*.18)}
  // the ball rolls where you kick it
  {const y=q.toy.find(y=>y.k==='bal');if(!y.up){for(const p of V.f){const T=A137.P(W,p),e=W.dist(T,y.P);if(free&&e<1.5&&e>.01&&(y.kc||0)<=0){y.kc=.35;y.vf=W.ball?v108.to(T,y.P):RI137.nor(W,y.P,[y.P[0]-T[0],y.P[1]-T[1]]);y.v=10;y.an=.01;note(330,.08,.06,'triangle')}}y.kc=(y.kc||0)-dt;if(y.v>.15){const[a,f]=RI137.go(W,y.P,y.vf,y.v*dt);y.P=a;y.vf=f;y.f=f;y.v*=Math.exp(-dt*1.3);y.ro=(y.ro||0)+y.v*dt*.9;if(W.dist(y.P,b.C)>27){y.P=b.at(-5,4.5);y.v=0;y.an=.01}}}}
  for(const y of q.toy)if((y.k==='duc'||y.k==='pin')&&on(y.P,1.6)){if(!y.nr){y.nr=1;this.act(S,V,W,y)}}else y.nr=0;
  // stand in the castle ring: four scoops fill the bucket, five buckets make a castle
  const bu=q.toy[0],oc=on(q.cst,2.4);if(!oc)q.hd=0;if(oc&&!bu.up&&!q.hd){q.cc+=dt/.62;if(q.cc>=1){q.cc=0;if(q.tw>=5){this.wash(V,W,q)}else{q.sc++;nz52(.09,.08,1500);note(300+q.sc*70,.08,.05,'triangle');const sh=q.toy[1];if(!sh.up&&!sh.an)sh.an=.01;if(!mute)say87(['One quarter','One half','Three quarters','Full!'][q.sc-1]);if(q.sc<4)tell101('bcbuc',['1 quarter of a bucket','2 quarters = one half','3 quarters of a bucket'][q.sc-1]);else{q.sc=0;const[s,u]=q.c0,[a,c]=this.CT[q.tw];bu.an=.01;q.tw++;const n=q.tw;if(n===5)q.hd=1;setTimeout(()=>{if(TM!==S||V.q193!==q)return;this.mark(V,W,q,n===5?'twr':'tow',b.at(s+a,u+c),1.15,1);if(!mute)say87(n<5?String(n)+(n===1?' tower':' towers'):'Five! You built a sandcastle!');if(n===5){fx100('win',.6);S.stars+=8;pay101(5);for(const p of V.f)p.ch=1.5;for(const c of q.crb)c.pty=5;tell101('bcbuc','5 towers! A sandcastle!');A137.puff(V,W,q.cst,2.5,46)}},420)}}}}else q.cc=Math.max(0,q.cc-dt*2);
  // X marks the spot
  for(const e of q.dig){e.w=Math.max(0,e.w-dt);const p=e.w<=0&&on(e.P,1.8);if(!p){e.c=0;continue}const o=e.c;e.c+=dt/1.1;if((o*4|0)<(e.c*4|0)){nz52(.08,.08,1300);A137.puff(V,W,e.P,.3,6)}if(e.c>=1){e.c=0;e.w=38;p.ch=.8;this.find(S,V,W,q,e.P)}}
  for(const c of q.fnd)c.t+=dt;q.fnd=q.fnd.filter(c=>c.t<2.4);for(const m of q.mk){m.t+=dt;if(m.go)m.go+=dt*.8}q.mk=q.mk.filter(m=>!(m.go>1));
  // a rest in the shade
  for(const z of q.fix)if(z.k==='twl'){const p=on(z.P,1.3);z.c=p?(z.c||0)+dt:0;if(z.c>1&&!z.d){z.d=1;if(!mute)say87('Ahh. A rest in the shade.');fx100('twinkle',.5);p.ch=.6;if(V.kd==='ville'){p.q4=mx191(p);tell101('xAhea','All your hearts are back')}}if(!p)z.d=0}
  // crabs walk sideways
  for(const c of q.crb){c.t-=dt;if(c.t<0){c.g=!c.g;c.t=c.g?1.4+R()*1.6:1+R()*2;c.a=c.u>12?-1:c.u<-12?1:R()<.5?1:-1}if(c.pty>0){c.pty-=dt;c.g=1}if(c.g)c.u+=c.a*dt*(on(c.P,3)?4.5:1.7);c.P=b.at(c.s,c.u);c.h=H(c.P)}},
 mark(V,W,q,k,P,z,c){const h=RI137.H(W,P);if(h<W.o.wy+.02){A137.puff(V,W,P,.3,10);fx100('splash',.4);return 0}q.mk.push({k,P,h:h-.03,f:q.f0,t:0,z,c});const f=q.mk.filter(m=>!m.c&&!m.go);if(f.length>26)f[0].go=.01;note(k[0]==='i'?520:392,.1,.06,'triangle');nz52(.07,.06,1100);A137.puff(V,W,P,.3,8);return 1},
 wash(V,W,q){for(const m of q.mk)if(m.c)m.go=.01;q.tw=0;q.sc=0;fx100('splash',.5);if(!mute)say87('Whoosh! The wave took it. Build a new one!')},
 find(S,V,W,q,P){const k=['she','sta','coi','bon'][(q.nf=(q.nf??ri(4))+1)%4];q.fnd.push({id:q.id++%6,k,P,h:RI137.H(W,P),t:0});this.mark(V,W,q,'hol',P,1);fx100('win',.4);S.stars+=2;if(k==='coi')pay101(5);const n={she:'A seashell!',sta:'A sea star! It has five arms',coi:'Pirate gold! 5 coins',bon:'A dinosaur bone!'}[k];tell101('bc'+k,n);if(!mute)say87(n)},
 // a tap on a toy, or setting it down
 act(S,V,W,y,P){const q=V.q193,b=W.bch;y.an=.01;P||=y.P;switch(y.k){case'buc':{const T=RI137.go(W,P,y.f,0)[0];if(this.mark(V,W,q,'tow',T,1)){q.n=(q.n||0)%20+1;if(!mute)say87(String(q.n));y.P=this.by(W,b,P)}break}case'sho':this.find(S,V,W,q,P);y.P=this.by(W,b,P);break;case'msta':case'mfis':case'mhea':if(this.mark(V,W,q,'i'+y.k.slice(1),P,1)){if(!mute)say87({msta:'A star!',mfis:'A fish!',mhea:'A heart!'}[y.k]);y.P=this.by(W,b,P)}break;case'duc':note(700,.09,.06,'square');setTimeout(()=>note(560,.14,.06,'square'),90);break;case'bal':note(330,.1,.06,'triangle');break;case'pin':y.vs=.45;fx100('swish',.5);break;case'flo':note(480,.12,.05,'sine');fx100('splash',.25)}},
 // just beside what you made, toward the dry sand
 by(W,b,P){const[e,n]=W.rel(b.C,P),x=Math.sin(b.th),y=Math.cos(b.th),s=e*x+n*y,u=e*y-n*x;return b.at(Math.max(-13,s-.4),clamp(u+(u>12?-1.9:1.9),-17,17))},
 here(){const S=TM,V=S?.vs,W=V?.W?.big;return S?.st===7&&S.ph==='play'&&W?.bch&&V.q193&&!V.ri&&!V.mv&&!V.x9?.ps&&!V.x9?.pn&&!PZ9&&BM137.o.hidden&&wm143.hidden&&!document.body.classList.contains('sp192')&&!BL9.on&&W.dist(A137.P(W,me137(V)),W.bch.C)<34?V:null},
 // the spot on the beach under a finger
 at(V,W,x,y){const b=W.bch,g=(s0,u0,r,st)=>{let m=1e9,B=null;for(let s=s0-r[0];s<=s0+r[0];s+=st)for(let u=u0-r[1];u<=u0+r[1];u+=st){if(s<-15||s>15||Math.abs(u)>19)continue;const P=b.at(s,u),q=this.sp(V,W,P,Math.max(RI137.H(W,P),W.o.wy)),d=(q[0]-x)**2+(q[1]-y)**2;if(d<m){m=d;B=[s,u,P]}}return[B,m]};const[a]=g(0,0,[15,19],1.6);if(!a)return null;const[c,d]=g(a[0],a[1],[1.4,1.4],.35);return d<3600?c[2]:null}};
// ---- the land makes room for it, before anything else is put down
{const s0=RI137.set;RI137.set=function(V,W){if(!W.bch&&W.addB)try{B193.make(W)}catch(e){console.warn(e)}s0.call(this,V,W);const b=W.bch;if(b){const A=b.at(14,0);V.vh=V.vh.filter(v=>W.dist(v.P,A)>27&&W.dist(v.P,b.C)>24)}}}
{const a0=EE191.tick;EE191.tick=function(S,V,W,me,dt){a0.call(this,S,V,W,me,dt);if(!V.mv)B193.tick(S,V,W,me,dt)}}
// ---- the ship: on the water, along the beach. Its ring is on the sand
if(!window.CAN192&&!BUS172){const b0=C159.board,t0=CN172.tick,s0=CN172.seat,o0=RI137.out;
 const berth=(W,v)=>{const b=W.bch;v.pk=b.at(13.5,0);v.bp=b.at(-1.6,0);v.sf=B193.f(W,b,13.5,0,0,1);v.sea=1};
 C159.board=function(S,V,W,v){if(!W.bch)return b0.call(this,S,V,W,v);berth(W,v);b0.call(this,S,V,W,v);const b=W.bch,c=v.cn;berth(W,v);v.P=c.P=v.pk;v.h=c.h=W.o.wy-1.05;c.sea=1;
  // later the nose swings to the nearest new town
  const g=v.f;v.f=v.sf;let m=1e9,a=0;for(let i=-60;i<60;i++){const q={P:v.P,f:v.sf};this.turn(W,q,i*.05236);const e=q.f.reduce((n,x,j)=>n+(x-g[j])**2,0);if(e<m){m=e;a=i*.05236}}c.sw=a;if(W.ball)V.c.f=v.f;else V.c.yw=Math.atan2(-v.f[0],-v.f[1]);
  const al=V.pal?[...V.f,V.pal]:V.f;al.forEach((p,i)=>{const P=b.at(-2.4-(i>4?1.5:0),(i%5-(Math.min(5,al.length)-1)/2)*1.5);p.r7=[P,RI137.H(W,P)];p.yaw=Math.atan2(...(W.ball?[0,1]:B193.f(W,b,-2,0,1,0)))});W.lp=null;W.grow(v.P,60)};
 CN172.tick=function(S,V,W,v,all,dt,x,A){const c=v.cn;if(c.sea&&c.ph===0&&!c.h1){c.h1=1;fx100('splash',.5);[196,262,330,392].forEach((n,i)=>setTimeout(()=>note(n,.22,.06,'triangle'),i*170))}t0.call(this,S,V,W,v,all,dt,x,A);if(!c.sea||c.ph>2)return;if(c.ph===1&&Math.abs(c.sw)>.002){if(Math.abs(x)>.2)c.sw=0;else{const k=c.sw*(1-Math.exp(-dt*1.7));C159.turn(W,v,k);c.sw-=k}}if(!W.ball&&c.ph>0){const y=Math.atan2(-v.f[0],-v.f[1]);V.c.yw=y}};
 // everybody waits on the sand, hops into the cannon, and only the heads stick out
 CN172.seat=function(W,V,v,p,i,n,rt){const c=v.cn;if(c.ph>=3)return s0.call(this,W,V,v,p,i,n,rt);const a=i/n*6.283+.5,r=n<2?0:n<4?.62:1.02,s=.72,sk=c.ph===2?Math.min(3.4,c.t*5):0,G=(z,x)=>RI137.go(W,RI137.go(W,v.P,v.f,z)[0],RI137.nor(W,v.P,rt),x)[0],z=(3.28+Math.cos(a)*r*.87)*s-sk*.5,h=v.h+(11.95-Math.cos(a)*r*.5)*s-.55-sk*.87+(c.ph===1?Math.abs(Math.sin(v.t*3+i*1.3))*.22:0),T=G(z,Math.sin(a)*r*s),o=p.r7;if(c.ph||!o)return[T,h];const k=clamp((c.t-.74-i*.045)/.24,0,1),P=W.ball?v108.n(T.map((q,j)=>o[0][j]*(1-k)+q*k)):T.map((q,j)=>o[0][j]*(1-k)+q*k);return[P,o[1]*(1-k)+h*k+Math.sin(k*Math.PI)*4]};
 RI137.out=function(S,V,W,all){const v=V.ri;o0.call(this,S,V,W,all);if(v&&v.sea)v.far193=1};
 window.shpz192=v=>{const c=v.cn;if(!c||c.ph)return 0;const k=clamp(c.t/.72,0,1);return-46*(1-k)*(1-k)};
 // it stays where the water is
 const e0=C159.tick;C159.tick=function(S,V,W,dt){e0.call(this,S,V,W,dt);const v=V.cl159;if(v&&W.bch){if(!v.sea)berth(W,v);if(V.ri!==v){v.P=v.pk;v.f=v.sf;v.h=W.o.wy-1.05;v.pi=v.ro=0}}}}
// ---- a finger picks a toy up, the toy follows, and it stays where you let go. A short tap makes it do its thing
{let d=null,raf=0;const mv=()=>{raf=0;const V=B193.here();if(!V||!d)return;const P=B193.at(V,V.W.big,d.x,d.y+14);if(P)d.y0.P=P};
 addEventListener('pointerdown',e=>{if(d||e.target.closest?.('button'))return;const V=B193.here();if(!V)return;const W=V.W.big,[x,y]=xy9(e);let b=null,m=40;for(const t of V.q193.toy){const s=B193.sp(V,W,t.P,t.h+.6),l=Math.hypot(s[0]-x,s[1]-y);if(l<m){m=l;b=t}}if(!b)return;e.stopImmediatePropagation();e.preventDefault();d={id:e.pointerId,y0:b,x,y,sx:x,sy:y,t:performance.now(),mv:0,o:b.P};b.v=0;b.up=1;note(560,.05,.05,'triangle')},true);
 addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;e.preventDefault();[d.x,d.y]=xy9(e);if(Math.hypot(d.x-d.sx,d.y-d.sy)>9)d.mv=1;if(d.mv&&!raf)raf=requestAnimationFrame(mv)},{capture:true,passive:false});
 const up=e=>{if(!d||e.pointerId!==d.id)return;const t=d.y0;if(d.mv&&e.type==='pointerup'){[d.x,d.y]=xy9(e);mv()}const V=B193.here(),mvd=d.mv;t.up=0;if(e.type==='pointercancel')t.P=d.o;d=null;if(!V||e.type==='pointercancel')return;const W=V.W.big;if(t.k==='flo'||t.k==='duc'||t.k==='pin'||t.k==='bal'||!mvd||RI137.H(W,t.P)>W.o.wy)B193.act(TM,V,W,t);else{fx100('splash',.35)}};
 addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)}
// the beach on both maps
{const m0=D190.map;D190.map=function(x,V,L,proj,see,S0,all){const b=L.bch;if(b){const a=proj(b.at(3,0)),s=S0*(all?1.5:2);if(see(a)){dr7(x,src7('bcumb'),a[0]-s/2,a[1]-s*.6,s);if(!all)word87(x,'Pirate Beach',a[0],a[1]+s*.62,12.5,'#fff6e6','#5a2f58',.3)}}return m0.call(this,x,V,L,proj,see,S0,all)}}
// the giants make their rounds somewhere else
{const g0=D190.good;D190.good=function(W,l){return(!W.bch||W.dist(l.C,W.bch.C)>l.r+32)&&g0.call(this,W,l)}}
