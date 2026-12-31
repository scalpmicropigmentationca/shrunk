// ======== TEAM WORK, ON THE GROUND (Joe, 30 Dec 2026: "I don't like it cus it doesn't fill the whole screen ... I want to feel like I'm on the planet roaming").
// A real little round planet. You run on it, the ground bends away in front of you, hills and houses come up over the edge. The old floating course is still there: Sky Trail, on Proteus.
// Skill: north, south, east and west with a compass. The clue says which way, the compass turns with you, and walking there IS the answer. Going wrong is never bad: you learn where you are and the clue still helps
// Every job takes two: two buttons to stand on, a ball too heavy for one, a boost from a friend, ducklings all over, a radish that is stuck. Alone? Then Pom, a little pompom sprout, is your partner
// The drawing keeps the player on top of the world: game places are directions (unit vectors) from the middle of the planet, and view108 turns them into the picture
const R0108=64,v108={dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
  t:(a,n)=>{const d=a[0]*n[0]+a[1]*n[1]+a[2]*n[2];return[a[0]-n[0]*d,a[1]-n[1]*d,a[2]-n[2]*d]},go:(n,d,s)=>{const c=Math.cos(s/R0108),q=Math.sin(s/R0108);return[n[0]*c+d[0]*q,n[1]*c+d[1]*q,n[2]*c+d[2]*q]},d:(a,b)=>R0108*Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),
  ll:(la,lo)=>[Math.sin(lo)*Math.cos(la),Math.cos(lo)*Math.cos(la),-Math.sin(la)],N:n=>v108.n(v108.t([0,0,-1],n)),to:(a,b)=>v108.n(v108.t(b,a))},
 // a spot next to a place: e units east, o units north
 off108=(n,e,o)=>{const N=v108.N(n),E=v108.x(N,n),l=Math.hypot(e,o);return l<.01?n:v108.go(n,v108.n([N[0]*o+E[0]*e,N[1]*o+E[1]*e,N[2]*o+E[2]*e]),l)},
 // the same, but at a place: e to the side, o away from the square. The house stands at the back, the job is in front of it, and no road is ever blocked
 sf108=(n,e,o)=>{const d=v108.to(n,[0,1,0]),a=[-d[0],-d[1],-d[2]],s=v108.x(a,n),l=Math.hypot(e,o);return l<.01?n:v108.go(n,v108.n([a[0]*o+s[0]*e,a[1]*o+s[1]*e,a[2]*o+s[2]*e]),l)},
 SN108=[['Windmill','pads'],['Mushroom House','push'],['Lighthouse','boost'],['Pumpkin Farm','pads'],['Balloon Field','herd'],['Teapot House','push'],['Snow Peak','boost'],['Tree House','pull']],
 W108=(()=>{const A=36/R0108,S=[[1,0],[1,1.13],[0,1],[-1,1.13],[-1,0],[-1,-1.13],[0,-1],[1,-1.13]].map(q=>v108.ll(q[0]*A,q[1]*A)),O=[0,1,0];let s=1081;const r=()=>(s=s*16807%2147483647)/2147483647;
  const hl=[];for(let i=0;i<400&&hl.length<20;i++){const n=v108.n([r()*2-1,r()*2-1,r()*2-1]);if(v108.d(n,O)<21||S.some(q=>v108.d(n,q)<17)||hl.some(h=>v108.d(h[0],n)<15))continue;hl.push([n,2.6+r()*3.6,4.6+r()*2.6])}
  hl.push([off108(S[6],-13,3),9,5.2],[off108(S[2],13,-2),-4.6,6.6],[off108(S[4],8,-15),-4.2,5.6],[off108(O,-15,13),3.6,4.6],[off108(O,15,14),4.2,5],[off108(O,16,-13),3,4.6],[off108(O,-15,-14),3.4,5]);
  const fl=[O,...S],H=n=>{let h=.5+.45*Math.sin(n[0]*9+1)*Math.cos(n[2]*8)+.3*Math.sin(n[1]*13+n[0]*7);for(const[c,k,w]of hl){const d=v108.dot(n,c);if(d>.86){const l=R0108*Math.acos(Math.min(1,d));h+=k*Math.exp(-l*l/(2*w*w))}}let f=1;fl.forEach((c,i)=>{const d=v108.dot(n,c);if(d>.93){const l=R0108*Math.acos(Math.min(1,d)),e=Math.max(0,Math.min(1,(l-(i?7:11))/7));f=Math.min(f,e*e*(3-2*e))}});return .5+(h-.5)*f};
  // roads: from the square to four places, and all the way around
  const pa=[],arc=(a,b)=>{const l=v108.d(a,b),d=v108.to(a,b),sd=v108.x(d,a);for(let q=0;q<=l;q+=1.5){const w=Math.sin(q/l*Math.PI*2)*1.5,p=v108.n(v108.go(a,d,q).map((c,i)=>c+sd[i]*w/R0108));pa.push(p)}};for(const i of[0,2,4,6])arc(O,S[i]);for(let i=0;i<8;i++)arc(S[i],S[(i+1)%8]);
  const pd=n=>{let m=9;for(const p of pa){const d=v108.dot(n,p);if(d>.99)m=Math.min(m,R0108*Math.acos(Math.min(1,d)))}return m},WY=-.75;
  const T=[],F=[],G=[],K=[],B=[],free=(n,k)=>v108.d(n,O)>12.5&&S.every(q=>v108.d(n,q)>9.5)&&pd(n)>k&&H(n)>-.2;
  const dir=()=>v108.n([r()*2-1,r()*2-1,r()*2-1]);for(let i=0;i<2600&&T.length<230;i++){const n=dir();if(!free(n,2.6)||T.some(q=>v108.dot(q.n,n)>.9987))continue;const w=v108.d(n,S[6])<21,m=v108.d(n,S[3])<20;T.push({n,h:H(n)-.1,k:w?1:0,s:.85+r()*.55,r:r()*6.28,c:m?['#ff8a3d','#ffb02e','#f0603f'][i%3]:v108.d(n,S[1])<18?['#ff9fc4','#b48aff','#ffc4dc'][i%3]:['#5fc46a','#7bd36c','#4db36a'][i%3]})}
  for(let i=0;i<5200&&F.length<520;i++){const n=dir(),q=pd(n);if(v108.d(n,O)<11.6||S.some(q=>v108.d(n,q)<6)||q<1.7||H(n)<-.1||q>3.4&&r()<.72)continue;F.push({n,h:H(n)-.03,s:.95+r()*.6,r:r()*6.28,c:v108.d(n,S[6])<20?'#d8f0ff':['#ffd23d','#fff6e6','#ff8fb8','#ffd23d','#b9a5ff'][i%5]})}
  // thick flower beds on both sides of the four roads that leave the square, and around the lamps
  for(let i=0;i<4;i++){const a=i*Math.PI/2;for(let q=0;q<74;q++){const l=12.8+r()*13,e=(q%2?1:-1)*(2.3+r()*2.6),n=off108(O,Math.cos(a)*l-Math.sin(a)*e,Math.sin(a)*l+Math.cos(a)*e);if(pd(n)>1.7&&H(n)>-.1&&v108.d(n,S[6])>16)F.push({n,h:H(n)-.03,s:.95+r()*.45,r:r()*6.28,c:(i%2?['#ff8fb8','#fff6e6','#b9a5ff']:['#ffd23d','#fff6e6','#8fb8ff'])[q%3]})}}
  for(let i=0;i<4000&&G.length<520;i++){const n=dir();if(v108.d(n,O)<12||pd(n)<1.6||H(n)<-.2||v108.d(n,S[6])<17)continue;G.push({n,h:H(n)-.03,s:.9+r()*.7,r:r()*6.28})}
  // stones: rings in the square, and along the roads that leave it
  const St=[];for(let q=0;q<7;q++){const R=4.3+q*1.12,c=Math.round(R*5.1);for(let i=0;i<c;i++){const a=(i+(q%2)*.5)/c*6.283;St.push({n:off108(O,Math.cos(a)*R,Math.sin(a)*R),s:.6+r()*.1,r:-a,c:['#d9cfc2','#bdb0a8','#e8dfd3','#b3a8ac'][Math.floor(r()*4)]})}}
  pa.forEach((p,i)=>{if(v108.d(p,O)<11.8||i%2&&0)return;for(const e of[-.62,.62])St.push({n:off108(p,e+(r()-.5)*.3,(r()-.5)*.5),s:.52+r()*.14,r:r()*6.28,c:['#efdfc0','#cdb894','#f7ebd2'][Math.floor(r()*3)]})});for(const q of St)q.h=H(q.n)-.05;
  for(const[e,o]of[[-16,24],[22,16],[19,-22],[-23,-18],[60,10],[-62,-14],[10,70],[-12,-72],[90,20],[-88,30]]){let n=O;for(let q=0;q<6;q++)n=off108(n,e/6,o/6);K.push({n,h:H(n),w:0})}
  pa.forEach((p,i)=>{if(i%5===2&&v108.d(p,O)>13&&S.every(q=>v108.d(p,q)>8))B.push({n:p,h:H(p)+.8})});for(const k of K)B.push({n:k.n,h:k.h+7.4,big:1});for(const h of hl)if(h[1]>2.5)B.push({n:h[0],h:H(h[0])+.95,big:1});
  const lp=[45,135,225,315].map(a=>off108(O,Math.cos(a*.01745)*9.9,Math.sin(a*.01745)*9.9));
  return{O,S,H,pd,WY,T,F,G,K,B,St,lp,hl,so:[...T.map(q=>[q.n,.75]),[O,3],...lp.map(q=>[q,.6]),...S.map(q=>[sf108(q,0,6),3])]}})(),
 DN108=['north','north-east','east','south-east','south','south-west','west','north-west'],
 H108=n=>W108.H(n);
Q76.globe={seed:32,ic:'x9pom',
 set(S){const V=S.vs;V.W=W108;W108.api=[R0108,v108,off108,H108,this,sf108];Object.assign(V,{c:{x:0,y:1,z:0,d:8.3,n:[0,1,0],f:[0,0,-1],h:.5,up:0},rd:PF.gl108||0,bs:W108.B.map(b=>({...b})),pal:null,lk:0,bi:''});this.round(S,V)},
 round(S,V){const big=!yR(),st=g104('dir108',0),s=V.rd%2?-1:1,a=big&&st>2?ri(8):2*ri(4);V.rt=Array.from({length:big?5:4},(_,i)=>(a+s*i+16)%8);V.q=0;V.tk=null;V.lit=0;V.pty=0;V.wt=0;V.mis=0;V.dn8=null;V.vis=new Set;V.pop=null;for(const b of V.bs)b.off=0},
 seat(S,p,i){const n=off108([0,1,0],(i%4-1.2)*1.4*(i?1:0),-6.4-(i>>2)*1.3);Object.assign(p,{n,h:.5,vt:[0,0,0],vy:0,fw:[0,0,-1],on:1,yaw:Math.PI,x:0,y:0,z:0,ds:0})},
 // from the planet to the picture: the camera's own up, right and back
 view(c){const n=c.n,f=c.f,r=v108.x(f,n);return{r,n,b:[-f[0],-f[1],-f[2]]}},
 at(F,n,h){const R=R0108+h;return[v108.dot(n,F.r)*R,v108.dot(n,F.n)*R-R0108,v108.dot(n,F.b)*R]},
 puff(V,n,h,k,c){const q=this.at(this.view(V.c),n,h);tPuff(q[0],q[1],q[2],k,c)},
 tgt(V){return V.q<V.rt.length?W108.S[V.rt[V.q]]:W108.O},
 say(V,s){V.tx=s;V.tt=0;if(!mute)say87(s)},
 clue(V,me,re){const big=!yR(),n=this.tgt(V),l=v108.d(me.n,n),i=V.dn8,last=V.q>=V.rt.length;this.say(V,last?`All the lamps are ready! Go ${DN108[i]}, back to the square.`:re?`Now go ${DN108[i]}.`:big?`Go ${DN108[i]}. About ${Math.max(5,Math.round(l/5)*5)} steps.`:`Go ${DN108[i]}! Find the ${DN108[i][0].toUpperCase()} on your compass.`)},
 start(S,V,i){const n=W108.S[i],k=SN108[i][1],big=!yR();this.say(V,`${SN108[i][0]}! `+{pads:'Two buttons, two friends. Stand on them together!',push:'This ball is too heavy for one. Push it together!',boost:'Stand by your friend and jump. Up you go!',herd:'The ducklings ran away! Bring them home together.',pull:'The radish is stuck! Hold on together and tap to pull.'}[k]);
  const T=V.tk={k,i,n,t:0,p:0,c:n};if(k==='pads')T.pd=[sf108(n,-3.4,-1.5),sf108(n,3.4,-1.5)];if(k==='push'){T.a=sf108(n,-5.5,-3.4);T.b=sf108(n,5.5,-3.4);T.c=T.a}if(k==='boost')T.c=sf108(n,0,-2.6);if(k==='pull'){T.c=sf108(n,0,-3);T.pd=[sf108(T.c,-1.5,-2.2),sf108(T.c,1.5,-2.2)]}
  if(k==='herd'){T.c=sf108(n,0,-1.5);T.dk=Array.from({length:big?5:3},(_,j)=>{const a=(j+.5)/(big?5:3)*6.283,q=sf108(n,Math.cos(a)*(10+j%2*3),Math.sin(a)*(10+j%2*3)-1);return{n:q,h:H108(q),st:0,f:[0,0,-1],w:j}})}},
 done(S,V){const T=V.tk;V.tk=null;V.pop={t:0,n:T.c,i:V.q};S.stars+=5;fanfare();for(const p of V.f)p.ch=1.8;if(V.pal)V.pal.ch=1.8;this.puff(V,T.c,2,30,1);this.say(V,'You did it together!')},
 move(S,V,p,wx,m,dt){ // walk on a ball: step along the ground, then carry the speed over to the new ground
  const W=W108,wet=H108(p.n)<W.WY-.6&&p.h<W.WY+.1,v=(wet?5:9)*(p.ds>0?1.7:1),k=1-Math.exp(-dt*(p.on||wet?11:5));for(let i=0;i<3;i++)p.vt[i]+=(wx[i]*v*m-p.vt[i])*k;p.wet=wet?1:0;
  let sp=Math.hypot(...p.vt);if(sp>.05){const d=[p.vt[0]/sp,p.vt[1]/sp,p.vt[2]/sp];p.n=v108.n(v108.go(p.n,d,sp*dt))}
  for(const[c,r]of W.so){const q=v108.dot(p.n,c);if(q<.9965)continue;const d=v108.d(p.n,c),R=r+.42;if(d<R&&p.h<H108(c)+(r>1?3:4.5)){const o=v108.to(c,p.n),t=v108.x(o,c),vn=v108.dot(p.vt,o),vs=v108.dot(p.vt,t);p.n=v108.n(v108.go(c,o,R));if(vn<-.8&&m>.1){const g=(Math.abs(vs)>.25?Math.sign(vs):1)*Math.max(0,-vn)*.8*dt;p.n=v108.n(v108.go(p.n,v108.n(v108.t(t,p.n)).map(q=>q*Math.sign(g||1)),Math.abs(g)))}}}
  const T=V.tk;if(T&&(T.k==='push'||T.k==='pull')){const R=T.k==='push'?2.25:1.5,d=v108.d(p.n,T.c);if(d<R&&p.h<H108(T.c)+2.6)p.n=v108.n(v108.go(T.c,v108.to(T.c,p.n),R))}
  p.vt=v108.t(p.vt,p.n);p.fw=v108.n(v108.t(p.fw,p.n));sp=Math.hypot(...p.vt);p.run=sp>.8?1:0;p.sp8=sp;if(sp>.8){const w=v108.n(p.vt),q=1-Math.exp(-dt*14);p.fw=v108.n(v108.t([p.fw[0]+(w[0]-p.fw[0])*q+(v108.dot(p.fw,w)<-.9?p.n[1]*.1:0),p.fw[1]+(w[1]-p.fw[1])*q,p.fw[2]+(w[2]-p.fw[2])*q+(v108.dot(p.fw,w)<-.9?p.n[0]*.1:0)],p.n))}
  const g=Math.max(H108(p.n),W.WY-.85);if(p.on){if(g<p.h-.6){p.on=0;p.vy=0}else p.h=g}if(!p.on){p.vy-=25*dt;p.h+=p.vy*dt;if(p.h<=g){if(p.vy<-9)this.puff(V,p.n,g+.2,8);p.sq=.4;p.h=g;p.vy=0;p.on=1}}
  if(p.vy<=0)for(const b of W.K)if(v108.d(p.n,b.n)<1.6&&p.h<b.h+1.5){p.vy=18.5;p.on=0;p.h=b.h+1.5;p.sq=.8;b.w=1;nt75([392,587,784],.05,55);this.puff(V,b.n,b.h+1.5,14,1)}},
 // where a partner wants to be
 goal(V,p,j,me){const T=V.tk,R=v108.x(me.fw,me.n);if(!T)return[v108.n(v108.go(v108.go(me.n,R,(j%2?-1:1)*(1.9+(j>>1))),me.fw,-1.6-(j>>1))),1.1];
  if(T.k==='pads'||T.k==='pull'){if(j>1)return[sf108(T.n,(j-3)*1.6,-6),.8];const o=v108.d(me.n,T.pd[0])<=v108.d(me.n,T.pd[1])?1:0;return[T.pd[j===1?o:1-o],.35]}
  if(T.k==='push'){const d=v108.to(T.c,T.a),b=v108.d(T.c,T.a)<.6?v108.to(T.c,sf108(T.c,-1,0)):d,s=v108.x(b,T.c);return[v108.go(v108.go(T.c,b,2.2),v108.n(v108.t(s,T.c)),(j%2?-1:1)*(1.1+(j>>1))),.5]}
  if(T.k==='boost')return[j===1?T.c:sf108(T.c,(j-2)*1.8,-3),.3];
  if(T.k==='herd'){const mine=T.dk.find(d=>d.st===1&&d.by===p);if(mine)return[T.c,2];const f=T.dk.filter(d=>d.st===0).sort((a,b)=>v108.d(b.n,me.n)-v108.d(a.n,me.n))[0];if(f&&T.t>3&&T.dk.filter(d=>d.st===0).length>(j>1?2:1))return[f.n,.5]}
  return[v108.n(v108.go(me.n,R,(j%2?-1:1)*2.2)),1.2]},
 tick(S,V,dt){const A=V.f,me=A.find(p=>V.lc?.[0]===p.c)||A[0],W=W108,c=V.c;if(!me)return;const big=!yR(),st=g104('dir108',0);if(V.ph==='in'&&V.T>.35){V.ph='go';V.T=0}V.tt=(V.tt||0)+dt;
  if(A.length<2){if(!V.pal){V.pal={};this.seat(S,V.pal,1);V.pal.ch=0}}else V.pal=null;for(const k of W.K)k.w=Math.max(0,k.w-dt*1.8);
  const F0=this.view(c),all=V.pal?[...A,V.pal]:A;let j=0;
  for(const p of all){const bot=p===V.pal||bt20(p.c)||NZ.on[p.c];p.ds=Math.max(-.3,(p.ds||0)-dt);if(p===V.pal){p.ch=Math.max(0,p.ch-dt);p.sq=Math.max(0,(p.sq||0)-dt*2.6)}
   if(bot&&p!==me){const[g,r]=this.goal(V,p,++j,me),d=v108.d(p.n,g),t=V.tk;if(d>30){p.n=v108.go(me.n,me.fw,-2);p.h=me.h+2;p.on=0;p.vt=[0,0,0];this.puff(V,p.n,p.h,16,1)}this.move(S,V,p,d>.05?v108.to(p.n,g):[0,0,0],d<r?0:Math.min(1.12,.35+d*.16),dt);p.s8=d>r+1.4&&p.sp8<1.4?(p.s8||0)+dt:0;if(p.on&&(p.s8>.6||me.h>p.h+1.6&&!me.on&&!t&&R()<dt*2)){p.vy=10;p.on=0}if(p.s8>2.6){p.s8=0;p.n=v108.go(g,v108.to(g,me.n),.4);p.h=H108(p.n)+2;p.on=0}if(d<r+.6&&t){const q=v108.to(p.n,t.k==='boost'?me.n:t.c);p.fw=v108.n(v108.t([p.fw[0]+q[0]*dt*8,p.fw[1]+q[1]*dt*8,p.fw[2]+q[2]*dt*8],p.n))}}
   else{const m=Math.min(1,Math.hypot(p.ix||0,p.iz||0)),w=m>.12?v108.n(v108.t([0,1,2].map(i=>F0.r[i]*p.ix+F0.b[i]*p.iz),p.n)):p.fw;if(p.bo&&p.ds<=0&&V.tk?.k!=='pull'){p.ds=.45;p.sq=.4;nt75([330,523],.045,50);this.puff(V,p.n,p.h+.3,7)}this.move(S,V,p,w,m>.12?Math.min(1,m*1.15):p.ds>0?1:0,dt);
    if(p.ja&&(p.on||p.wet)){const T=V.tk,bs=T?.k==='boost'&&v108.d(p.n,T.c)<2.7&&all.some(q=>q!==p&&v108.d(q.n,T.c)<1.9);p.vy=bs?19.5:10;p.on=0;p.sq=.45;squeak9(p.c,.05);this.puff(V,p.n,p.h+.1,bs?24:5,bs?1:0);if(bs){nt75([330,494,659,988],.05,60);T.by=p}}}
   p.jb=p.ja||p.bo?1:0;p.ja=p.bo=0;
   if(p!==V.pal&&!bt20(p.c))for(const b of V.bs)if(!b.off&&v108.dot(b.n,p.n)>.9994&&v108.d(b.n,p.n)<(b.big?1.8:1.4)&&Math.abs(b.h-p.h-.7)<1.9){b.off=1;p.sr=(p.sr||0)+1;S.stars+=b.big?3:1;note(NOTES[p.sr%8]*(b.big?2:1),.12,.045);this.puff(V,b.n,b.h,b.big?22:8,1)}
   if(p!==me&&!bot&&v108.d(p.n,me.n)>26){p.n=v108.go(me.n,me.fw,-1.8);p.h=me.h+2;p.on=0;p.vt=[0,0,0]}}
  // which way? The name of the direction follows you, so the clue is always true
  const n=this.tgt(V),N=v108.N(me.n),E=v108.x(N,me.n),D=v108.to(me.n,n),be=Math.atan2(v108.dot(D,E),v108.dot(D,N)),l=v108.d(me.n,n),go=!V.tk&&!V.pop&&!V.pty;V.be=be;V.ds8=l;S.y108=!big&&st<1?1:0;const q8=big&&st>2?1:2,near=i=>Math.abs(((be-i*Math.PI/4+Math.PI*5)%(Math.PI*2))-Math.PI);
  if(go&&l>9){let b=0;for(let i=0;i<8;i+=q8)if(near(i)<near(b))b=i;if(V.dn8===null||b!==V.dn8&&near(b)+.2<near(V.dn8)){const f=V.dn8===null;V.dn8=b;this.clue(V,me,!f)}V.wt+=dt;if(V.wt>24&&!V.h8){V.h8=1;this.say(V,'See the light? That is the way.')}}
  if(go){W.S.forEach((s,i)=>{if(s!==n&&!V.vis.has(i)&&!V.rt.slice(0,V.q).includes(i)&&v108.d(me.n,s)<9.5){V.vis.add(i);V.mis=1;V.h8=big?V.h8:1;this.say(V,`This is the ${SN108[i][0]}. We need to go ${DN108[V.dn8??0]} from here.`)}});
   if(l<(V.q<V.rt.length?9:7)){if(V.q<V.rt.length){const ok=!V.mis&&!(big&&V.h8);mark104('dir',ok);if(ok)p104('dir108',st+1);this.start(S,V,V.rt[V.q])}else{V.pty=13;this.say(V,'All the lamps are on. What a team!');fanfare();S.stars+=10;for(const p of all)p.ch=3;setTimeout(()=>TM===S&&fw14(6),300)}}}
  if(V.tk)this.job(S,V,V.tk,all,me,dt);
  if(V.pop&&(V.pop.t+=dt)>2.4){V.pop=null;V.q++;V.lit=V.q;V.dn8=null;V.wt=0;V.mis=0;V.h8=0;V.vis=new Set}
  if(V.pty>0){if(R()<dt*2)this.puff(V,off108(W.O,(R()-.5)*12,(R()-.5)*12),3+R()*4,16,1);if((V.pty-=dt)<=0){V.rd++;PF.gl108=V.rd;keep();this.round(S,V)}}
  // the camera: low, right behind you. It swings around as you turn, and you can turn it yourself
  {const L=A.filter(p=>p===me||!bt20(p.c)&&!NZ.on[p.c]),k=c.go?1-Math.exp(-dt*9):1;c.go=1;let q=[0,0,0],sp=0;for(const p of L){q=q.map((v,i)=>v+p.n[i]);sp=Math.max(sp,v108.d(p.n,me.n))}q=v108.n(q);const f=v108.go(q,c.f,0),nn=v108.n(c.n.map((v,i)=>v+(q[i]-v)*k));c.n=nn;c.f=v108.n(v108.t(c.f,nn));
   const ix=me.ix||0,iz=me.iz||0,tn=(ix*(iz>.55?.5:1)*1.45)*Math.min(1,me.sp8/4)+(V.lk||0);V.lk=(V.lk||0)*Math.exp(-dt*9);const a=-tn*dt,r=v108.x(c.f,c.n);c.f=v108.n([0,1,2].map(i=>c.f[i]*Math.cos(a)-r[i]*Math.sin(a)));
   c.h+=(me.h-c.h)*(1-Math.exp(-dt*(me.on?7:3.5)));c.d+=(Math.min(20,8.3+sp*.8+(V.pty>0?4:0)+(V.tk?1.6:0))-c.d)*(1-Math.exp(-dt*3));const bk=v108.go(c.n,c.f,-c.d),hb=Math.max(H108(bk),H108(v108.go(c.n,c.f,-c.d*.55)))-c.h;c.up+=(Math.max(0,hb-.2)-c.up)*(1-Math.exp(-dt*5));c.x=0;c.y=c.h;c.z=0}
  const F=this.view(c);for(const p of all){const q=this.at(F,p.n,p.h);p.x=q[0];p.y=q[1];p.z=q[2];p.yaw=Math.atan2(v108.dot(p.fw,F.r),v108.dot(p.fw,F.b))}},
 job(S,V,T,all,me,dt){T.t+=dt;const on=(p,n,r)=>v108.d(p.n,n)<r;
  if(T.k==='pads'){T.o=T.pd.map(q=>all.some(p=>p.on&&on(p,q,1.7)));if(T.o[0]&&T.o[1]&&all.filter(p=>on(p,T.pd[0],1.7)||on(p,T.pd[1],1.7)).length>1){if(!T.p)nt75([523,784],.05,90);T.p+=dt;if(T.p>.9)this.done(S,V)}else T.p=0}
  if(T.k==='push'){const w=all.filter(p=>on(p,T.c,3.3)),mv=w.some(p=>p!==V.pal&&!bt20(p.c)&&p.run);if(mv&&w.length>1){T.p=Math.min(1,T.p+dt*.2);T.r=(T.r||0)+dt*2.4;if((T.s=(T.s||0)-dt)<0){T.s=.25;note(150+T.p*160,.08,.04,'triangle')}}T.c=v108.go(T.a,v108.to(T.a,T.b),v108.d(T.a,T.b)*T.p);if(T.p>=1)this.done(S,V)}
  if(T.k==='boost'&&T.by&&on(T.by,T.c,3.6)&&T.by.h-H108(T.c)>4.4)this.done(S,V);
  if(T.k==='pull'){const w=T.pd.map(q=>all.some(p=>on(p,q,2.2)));T.o=w;T.sh=Math.max(0,(T.sh||0)-dt*4);if(w[0]&&w[1]&&all.some(p=>p.jb&&(on(p,T.pd[0],2.2)||on(p,T.pd[1],2.2)))){T.p++;T.sh=1;note(200+T.p*70,.14,.05,'triangle');this.puff(V,T.c,.8,10);for(const p of all)p.sq=.4;if(T.p>=5)this.done(S,V)}}
  if(T.k==='herd'){for(const d of T.dk){d.w+=dt;if(d.st===0){for(const p of all)if(on(p,d.n,1.9)&&p.h<d.h+2){d.st=1;d.by=p;nt75([880,1175],.045,70,'sine');this.puff(V,d.n,d.h+.8,14,1);break}}else if(d.st===1){const p=all.includes(d.by)?d.by:me,j=T.dk.filter(q=>q.st===1&&q.by===d.by).indexOf(d),q=v108.go(p.n,p.fw,-1.5-j*1.1),l=v108.d(d.n,q);if(l>.2){d.f=v108.to(d.n,q);d.n=v108.go(d.n,d.f,Math.min(l,(4+l*3)*dt))}d.h=H108(d.n)+(l>.3?Math.abs(Math.sin(d.w*11))*.3:0);if(on(d,T.c,4)){d.st=2;S.stars++;note(784,.15,.05,'sine')}}else{const q=off108(T.c,Math.cos(T.dk.indexOf(d)*2.4)*1.1,Math.sin(T.dk.indexOf(d)*2.4)*1.1),l=v108.d(d.n,q);if(l>.1){d.f=v108.to(d.n,q);d.n=v108.go(d.n,d.f,Math.min(l,4*dt))}d.h=H108(d.n)+Math.abs(Math.sin(d.w*4))*.12}}if(T.dk.every(d=>d.st===2))this.done(S,V)}},
 hud(x,w,h,S,V,u,A){const big=!yR(),go=!V.tk&&!V.pop&&!V.pty,W=u=>u;
  // what to do now
  if(V.tx){let z=19*u,s=V.tt>7&&go&&V.dn8!=null?`Go ${DN108[V.dn8]}`+(big?` · ${Math.round(V.ds8)} steps`:''):V.tx;const mx=w-250*u;font87(x,z,700);while(x.measureText(s).width>mx&&z>11){z-=1;font87(x,z,700)}const m=x.measureText(s).width;pill75(x,w/2-m/2-18*u,9*u,m+36*u,36*u,'#5a2f58e0');word87(x,s,w/2,28*u,z,'#fff6e6',null)}
  {const n=V.rt.length,f=21*u;for(let i=0;i<n;i++){x.globalAlpha=i<V.lit?1:.38;dr7(x,src7('x9glb'),w/2+(i-n/2)*f*1.15,48*u,f)}x.globalAlpha=1}
  // the compass turns with you: the way you look is always up
  const R=40*u,X=w-R-14*u,Y=R+12*u,c=V.c,N=v108.N(c.n),E=v108.x(N,c.n),hd=Math.atan2(v108.dot(c.f,E),v108.dot(c.f,N));x.fillStyle='#2a104a55';x.beginPath();x.arc(X,Y+4*u,R,0,7);x.fill();x.fillStyle='#e0608f';x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.fillStyle='#fff8ea';x.beginPath();x.arc(X,Y,R*.86,0,7);x.fill();x.strokeStyle='#fff6e6c0';x.lineWidth=2*u;x.setLineDash([5*u,4*u]);x.beginPath();x.arc(X,Y,R*.93,0,7);x.stroke();x.setLineDash([]);
  for(let i=0;i<8;i++){const a=i*Math.PI/4-hd,px=X+Math.sin(a)*R*.6,py=Y-Math.cos(a)*R*.6,hot=go&&V.dn8===i&&(!big||V.h8);if(i%2){x.fillStyle=hot?'#ff9a2e':'#c9b3c4';x.beginPath();x.arc(px,py,(hot?6:2.6)*u,0,7);x.fill();continue}if(hot){x.fillStyle='#ffd23d';x.beginPath();x.arc(px,py,13*u*(1+Math.sin(S.t*6)*.08),0,7);x.fill()}word87(x,'NESW'[i/2],px,py+1*u,17*u,i===0?'#e0453f':'#5a2f58',null)}
  x.fillStyle='#46909a';x.beginPath();x.moveTo(X,Y-R*.26);x.lineTo(X-R*.17,Y+R*.2);x.lineTo(X,Y+R*.09);x.lineTo(X+R*.17,Y+R*.2);x.fill();
  if(V.hm.length>1)tag75(x,V,S,2.9)}};
{const c=document.createElement('style');c.textContent='body.gl108 #sw79{top:112px!important}';document.head.append(c);setInterval(()=>{const on=KD75()==='globe'&&TM.ph==='play';if(document.body.classList.contains('gl108')!==on)document.body.classList.toggle('gl108',on)},150)}
// stick on the left half, jump and dash on the right, and a drag anywhere else turns your head
{let id=null,lx=0;const ok=()=>D?.team&&TM?.ph==='play'&&!PZ9&&KD75()==='globe';addEventListener('pointerdown',e=>{if(!ok()||id!==null||e.target.closest?.('button,.ja,.ca,.fz,a,input'))return;const[x]=pt46(e);if(x<DV.w*.42)return;id=e.pointerId;lx=x},true);addEventListener('pointermove',e=>{if(e.pointerId!==id||!ok())return;const[x]=pt46(e);TM.vs.lk=clamp((TM.vs.lk||0)-(x-lx)/DV.w*26,-4,4);lx=x},true);for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===id)id=null},true)}
