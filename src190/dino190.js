// ======== GIANT DINOSAURS (Joe, 1 Jan 2027: "We need dinosaurs giant ones on the map moving around too")
// Four kinds walk their own big rounds through the four big lands, day and night, and you can watch them move on both maps. Come close and one stops, bends down and says its name, one drum for every beat.
// Stay in the ring and everybody climbs on: the stick steers, the up arrow is a big run with a roar, the down arrow is down again. Nobody is ever stepped on, chased or scared. DINO190=0 sends them all home
const DN7=RK137.length,DS190=[
 {n:'Brachiosaurus',b:['Brach','i','o','saur','us'],f:'Its front legs are longer than its back legs!',v:12,bx:null},
 {n:'Triceratops',b:['Tri','cer','a','tops'],f:'Its name means three horned face!',v:15,bx:[3.1,5]},
 {n:'Stegosaurus',b:['Steg','o','saur','us'],f:'It only ate plants!',v:13,bx:[2.9,5]},
 {n:'Tyrannosaurus Rex',b:['Ty','ran','no','saur','us','Rex'],f:'It had two fingers on each hand! This one only eats salad.',v:17,bx:[2.3,2.4]}];
window.DINO190??=1;
DS190.forEach((d,i)=>RK137.push({n:d.n,t:'car',v:d.v,dn:1,r:7.5,s:'dn'+i}));
ST137.dn0=[[0,11.9,2.6],[0,11.55,1],[0,11.15,-.7],[0,10.3,-2.5],[-1.2,11.2,1.6],[1.2,11.2,1.6],[-1.3,10.9,0],[1.3,10.9,0],[-1.2,10.3,-1.6],[1.2,10.3,-1.6]];
ST137.dn1=[[-.75,7.05,.6],[.75,7.05,.6],[-.75,7.1,-.9],[.75,7.1,-.9],[-.7,6.6,-2.3],[.7,6.6,-2.3],[-1.8,6.5,0],[1.8,6.5,0],[-1.8,6.4,-1.5],[1.8,6.4,-1.5]];
ST137.dn2=[[-1.25,7.55,.1],[1.25,7.55,.1],[-1.25,7.6,-1.3],[1.25,7.6,-1.3],[-1.15,6.6,1.5],[1.15,6.6,1.5],[-1.15,6.9,-2.7],[1.15,6.9,-2.7],[-1.9,6.9,-.6],[1.9,6.9,-.6]];
ST137.dn3=[[0,9.95,.1],[0,9.4,-1.2],[0,8.6,-2.5],[-1,9.6,.4],[1,9.6,.4],[-1.1,9.1,-.8],[1.1,9.1,-.8],[-1,8.4,-2],[1,8.4,-2],[0,8,-3.6]];
const D190={
 on:v=>v.k>=DN7&&v.k<DN7+4,
 // one round: a wobbly ring around a middle
 at(W,l,a){const r=l.r*(1+.16*Math.sin(a*2+l.p)+.08*Math.sin(a*3+l.p*2));return W.at(l.C,Math.cos(a)*r,Math.sin(a)*r)},
 // dry, gentle land away from houses, parked rides and the old middle
 ok(W,P){if(!W.ball){const d=Math.hypot(...P);if(d<W.o.R0+7||d>W.o.RN-16)return null}else if(W.dist(P,W.home)<34)return null;if(W.PL.some(p=>W.dist(p.P,P)<(p.r||7)+16)||(W.pk7||[]).some(q=>W.dist(q.P,P)<18))return null;const h=RI137.H(W,P);return h<W.o.wy+.35||h>8?null:h},
 good(W,l){const n=Math.ceil(l.r*6.4/5);let a=null,f=null;for(let i=0;i<n;i++){const h=this.ok(W,this.at(W,l,i*2.399963%6.28319));if(h===null)return 0}for(let i=0;i<n;i++){const h=RI137.H(W,this.at(W,l,i/n*6.28319));if(a!==null&&Math.abs(h-a)>2.6)return 0;if(i===0)f=h;a=h}return Math.abs(a-f)<2.6},
 // the same rounds every time: one of each kind as near to home as there is room, the rest all over the land
 rounds(W){if(W.dn190)return W.dn190;const L=[],far=W.ball?W.ball*2.7:W.o.RN*.92,r0=W.ball?40:W.o.R0+12,add=(a,d,R)=>{const C=W.at(W.home,Math.cos(a)*d,Math.sin(a)*d);for(const r of R){if(L.some(q=>W.dist(q.C,C)<(q.r+r)*1.25+9))continue;const l={C,r,p:(L.length*1.9)%6.28,k:L.length%4,w:L.length%2?-1:1,a0:hs137(L.length,7,3)*6.28};if(this.good(W,l)){L.push(l);return 1}}return 0};
  for(const[R,m]of[[[34,27,21],r0+75],[[16,12.5],far]])for(let d=r0;d<m&&L.length<5;d+=7)for(let i=0;i<14&&L.length<5;i++)add(i*2.399963+d*.7,d,R);
  for(const[R,m]of[[[44,34,27],16],[[21,16],22]])for(let i=0;i<420&&L.length<m;i++)add(i*2.399963*1.07+1,r0+(far-r0)*Math.sqrt((i+.5)/420),R);
  return W.dn190=L},
 // no trees on their path: a giant makes its own trail
 trail(W){const T=[];if(window.DINO190)for(const l of this.rounds(W)){const n=Math.ceil(l.r*6.4/6);for(let i=0;i<n;i++)T.push(this.at(W,l,i/n*6.28319))}return T},
 // where somebody stands, seen from the dinosaur: [to its right, in front]
 loc(W,v,P){const[e,n]=W.rel(v.P,P);let b;if(W.ball){const N=v108.N(v.P),E=v108.x(N,v.P);b=Math.atan2(v108.dot(v.f,E),v108.dot(v.f,N))}else b=Math.atan2(v.f[0],-v.f[1]);const S=Math.sin(b),C=Math.cos(b);return[e*C-n*S,e*S+n*C,S,C]},
 thud(V,W,v,d){const k=Math.max(0,1-d/46);if(!k||V.mv)return;if(!mute){note(58+(v.k-DN7)*7,.22,.1*k*k,'sine');nz52(.05*k*k,.09,190)}if(d<30)A137.puff(V,W,RI137.go(W,v.P,v.f,v.st2=-(v.st2||1.6))[0],.2,3);if(d<20&&!W.ball&&V.ri!==v)V.sh98=Math.max(V.sh98||0,.05)},
 hello(V,W,v){const D=DS190[v.k-DN7],M=V.hi190||={},n=M[v.k]=(M[v.k]||0)+1;if(n>3)return;tell101('rkd'+(v.k-DN7),n===2?D.f:D.b.join(' · '));if(!mute){if(n===2)say87(D.f);else{say87(D.n+'!');D.b.forEach((b,i)=>setTimeout(()=>{note(i%2?110:147,.18,.11,'sine')},1500+i*330))}}},
 roar(v){if(mute)return;const b=[196,262,233,165][v.k-DN7];[1,1.25,1.12,.84].forEach((m,i)=>setTimeout(()=>note(b*m,.2,.06,'triangle'),i*95))},
 tick(S,V,W,me,dt){const P=A137.P(W,me),foot=!V.ri&&!V.mv;let lu=0;for(const v of V.vh){if(!this.on(v))continue;const l=v.l7;if(V.ri===v){v.hi=0;v.w0=Math.floor((v.wh||0)/RKs190[v.k-DN7]*2);continue}
   const d=W.dist(v.P,P);
   // somebody rode it away from its path: it has a snack there, and is back on its round once nobody looks
   if(v.aw){if(d>135||v.aw>1&&(v.aw+=dt)>240&&d>60)v.aw=0;else{if(v.aw===1)v.aw=1.01;v.sp*=Math.exp(-dt*4);v.hi+=((d<15?1:.25+.25*Math.sin(S.t*.5))-v.hi)*(1-Math.exp(-dt*2));this.push(W,v,V,d);continue}}
   // two that meet on the same round: they roar, bump heads, and part as friends. Only each other, never a player
   const o=v.pr;if(o&&!o.aw&&V.ri!==o){let g=(o.a7-v.a7)*l.w%6.28319;if(g<0)g+=6.28319;const m=l.r*g;if(!v.fg&&!v.fc&&m<11.5&&m>2){v.fg=o.fg=.01;v.fc=o.fc=1;v.fl=1;o.fl=0;if(d<60)this.roar(v),setTimeout(()=>this.roar(o),700)}if(v.fc&&!v.fg&&m>20&&m<6.28319*l.r-20)v.fc=0;
    if(v.fg){v.fg+=dt;const u=v.fg,b=Math.floor(u/1.3);v.sp=0;v.hi=u<7?.25:0;v.lu=Math.max(0,Math.sin((u/1.3-b)*Math.PI))**3*(u<7?1:0);if(v.fl&&b!==v.bb){v.bb=b;if(u<7&&b>0&&d<60){const M=RI137.go(W,v.P,v.f,5)[0];A137.puff(V,W,M,4.5,26);fx100('whack',d<30?.5:.2,.6)}}if(u>8){v.fg=0;v.lu=0;v.hi=0}else{this.still(W,v,dt);this.push(W,v,V,d);continue}}}
   // leaves for lunch, every now and then
   v.ea=(v.ea??(4+v.hu*3%9))-dt;const eat=v.ea<0;if(v.ea<-4.5)v.ea=12+(v.hu*7%11);if(eat&&d<26&&(v.mu=(v.mu||0)-dt)<0){v.mu=.9;nz52(.04,.09,900)}
   // on its path it waits for whoever stands close, so nobody is ever under a foot
   const stop=foot&&d<14;if(d>17)v.sd=0;if(stop&&!v.sd&&d<12.5&&(W.ball?me.h:me.y)-(v.h??0)<9){v.sd=1;this.hello(V,W,v)}
   v.sp+=((stop||eat?0:DSp190[v.k-DN7])-v.sp)*(1-Math.exp(-dt*(stop||eat?5:1.2)));v.a7+=l.w*v.sp*dt/l.r;v.wh=(v.wh||0)+v.sp*dt;v.P=this.at(W,l,v.a7);
   if(d>150){v.h=null;continue}const q=this.at(W,l,v.a7+l.w*.06);v.f=W.ball?v108.to(v.P,q):RI137.nor(W,v.P,[q[0]-v.P[0],q[1]-v.P[1]]);
   const h=RI137.H(W,v.P),A=RI137.H(W,RI137.go(W,v.P,v.f,3)[0]),B=RI137.H(W,RI137.go(W,v.P,v.f,-3)[0]),g=Math.max(W.o.wy-.3,(h*2+A+B)/4-.08);if(v.h===null){v.h=g;v.pi=0}v.h+=(g-v.h)*(1-Math.exp(-dt*6));v.pi+=(clamp(Math.atan2(A-B,6),-.22,.22)-v.pi)*(1-Math.exp(-dt*3));
   v.hi=(v.hi||0)+((eat&&!(stop&&d<13)?1.9+Math.sin(S.t*6)*.12:stop&&d<13?1:0)-(v.hi||0))*(1-Math.exp(-dt*2.4));if(d<30){const[r,z]=this.loc(W,v,P);v.lo=(v.lo||0)+(clamp(Math.atan2(-r,Math.max(z,.5)),-.6,.6)*-1-(v.lo||0))*(1-Math.exp(-dt*2))}
   const w=Math.floor(v.wh/RKs190[v.k-DN7]*2);if(w!==v.w0){if(v.w0!=null)this.thud(V,W,v,d);v.w0=w}
   if(foot&&d<14.5&&v.sd){lu=1;const u=[6.3,3.2,3.4,5.2][v.k-DN7];V.lh190=V.lu190>.05?V.lh190+(u-V.lh190)*Math.min(1,dt*3):u}this.push(W,v,V,d)}
  V.lu190=(V.lu190||0)+(lu-(V.lu190||0))*(1-Math.exp(-dt*(V.ri?6:2.2)))},
 still(W,v,dt){const h=RI137.H(W,v.P);if(v.h===null)v.h=h;v.h+=(Math.max(W.o.wy-.3,h-.08)-v.h)*(1-Math.exp(-dt*6));v.pi*=Math.exp(-dt*3)},
 // soft as a pillow: you walk around it, not through it
 push(W,v,V,d){const b=DS190[v.k-DN7].bx;if(!b||d>24||V.ri||V.mv||v.h===null)return;for(const p of V.pal?[...V.f,V.pal]:V.f){const Q=A137.P(W,p),y=W.ball?p.h:p.y;if(y>v.h+8||W.dist(Q,v.P)>8)continue;const[r,z,S,C]=this.loc(W,v,Q),k=Math.hypot(r/b[0],z/b[1]);if(k>=1)continue;const m=1/Math.max(k,.05),r2=k<.05?b[0]:r*m,z2=k<.05?0:z*m,T=W.at(v.P,r2*C+z2*S,-r2*S+z2*C);if(W.ball)p.n=v108.n(T);else{p.x=T[0];p.z=T[1]}}},
 // both maps: they walk there too
 map(x,V,L,proj,see,S0,all){if(!window.DINO190)return;const t=performance.now()/1000;for(const v of V.vh||[]){if(!this.on(v)||V.ri===v)continue;const a=proj(v.P);if(!see(a))continue;const s=S0*(all?1.5:1.9),y=Math.abs(Math.sin(t*3.2+v.k))*s*.07;x.fillStyle='#2a104a30';x.beginPath();x.ellipse(a[0],a[1]+s*.3,s*.32,s*.09,0,0,7);x.fill();dr7(x,src7('rkd'+(v.k-DN7)),a[0]-s/2,a[1]-s*.56-y,s)}}};
// how fast each kind strolls, and its step
const DSp190=[3.4,3.1,2.7,4],RKs190=[9,6.5,6.5,8.5];
{const s0=RI137.set,t0=RI137.tick,o0=RI137.out,b0=RI137.board,a0=A137.tick;
 RI137.set=function(V,W){s0.call(this,V,W);if(!window.DINO190)return;this.home(W);D190.rounds(W).forEach((l,i)=>{const v=this.mk(W,'dn'+i,DN7+l.k,D190.at(W,l,l.a0));v.l7=l;v.a7=l.a0;v.hu=i;v.hi=v.lo=0;v.wh=i*2;V.vh.push(v);if(l.r>19&&i%2===0){const l2={...l,w:-l.w,k:(l.k+[1,2,1,2][l.k])%4,a0:l.a0+3.1},o=this.mk(W,'do'+i,DN7+l2.k,D190.at(W,l2,l2.a0));o.l7=l2;o.a7=l2.a0;o.hu=i+.5;o.hi=o.lo=0;o.wh=i*3;o.pr=v;v.pr=o;V.vh.push(o)}})};
 RI137.board=function(S,V,W,v,all){b0.call(this,S,V,W,v,all);if(D190.on(v)){v.aw=0;v.hi=0;v.cm7=null;D190.roar(v)}};
 RI137.out=function(S,V,W,all){const v=V.ri;o0.call(this,S,V,W,all);if(v&&D190.on(v))v.aw=1};
 RI137.tick=function(S,V,W,all,dt){const v=V.ri;if(!v||!D190.on(v))return t0.call(this,S,V,W,all,dt);v.mt=9;const tb=v.tb||0;t0.call(this,S,V,W,all,dt);if(V.ri!==v)return;if((v.tb||0)>tb+.5)D190.roar(v);this.poof(S,V,W,v,3.4);
  const w=Math.floor((v.wh||0)/RKs190[v.k-DN7]*2);if(w!==v.w0){if(v.w0!=null)D190.thud(V,W,v,0);v.w0=w}
  // a giant needs more room in the picture
  if(!W.ball){const c=V.c,i=v.k-DN7,k=1-Math.exp(-dt*3),A=V.kd==='roam',g=v.cm7||=[c.d,c.pt||0,c.y],T=[A?40:i?25:30,[.5,.5,.5,.6][i],v.h+[11,7.5,7.5,9.5][i]];for(let n=0;n<3;n++)g[n]+=(T[n]-g[n])*k;c.d=g[0];if(!A)c.pt=g[1];c.y=g[2]}};
 A137.tick=function(S,V,dt){a0.call(this,S,V,dt);const W=V.W?.big,me=me137(V);if(window.DINO190&&W&&V.vh&&me&&!(!W.ball&&me.x>1500))D190.tick(S,V,W,me,dt)}}
window.D190=D190;
