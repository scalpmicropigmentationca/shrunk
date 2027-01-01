// ======== THE SPORTS AISLE TAKES TWO (1 Jan 2027). Same story, same order: the kicks, the ball into the goal, the slam dunk, the throw through the tire, high five
// The ball: run up to it together and it rolls on, left, right, into the goal. One alone only makes it wobble
// The dunk: two trampolines. Little: jump once for every beat of the word. Big: one of you jumps the tens, the other one the ones. Then to the yellow mat together, and the whole crew flies up for the dunk
// The throw: three tires, three colors. Stand on the same color together and you throw together. The tire you pick is the answer
// Little: clap the beats in a word (first with the drum and dots, then without). Big: multiply bigger numbers, one part each (teens, then to 49, then hundreds). A miss says why and the same one comes again. No timer
// word, picture, its beats
const WD176=[['star','r_star','star'],['cake','r_cake','cake'],['bear','r_bear','bear'],['bus','z_bus','bus'],['moon','r_moon','moon'],['goat','r_goat','goat'],['fox','r_fox','fox'],['boat','r_boat','boat'],
  ['rocket','rocket','rock-et'],['pumpkin','pumpkin','pump-kin'],['cactus','cactus','cac-tus'],['carrot','carrot','car-rot'],['taco','taco','ta-co'],['snowman','snowman','snow-man'],['balloon','balloon','bal-loon'],['lantern','lantern','lan-tern'],
  ['tomato','tomato','to-ma-to'],['umbrella','a_umb','um-brel-la'],['volcano','a_vol','vol-ca-no'],['jellyfish','a_jel','jel-ly-fish'],['banana','m9ban','ba-na-na'],
  ['avocado','k7avo','av-o-ca-do'],['helicopter','rk3','hel-i-cop-ter']].map(([w,p,b])=>({w,p,b,n:b.split('-').length})),
 by176=(n,no=[])=>pick(WD176.filter(q=>q.n===n&&!no.includes(q.w))),
 P176={
  hum:i=>soloR()?i===TM.me:!!hum4(i),
  up:()=>all4().filter(p=>p&&!p.gh&&!p.cz&&!p.fort&&p.x>-100),
  // the ones somebody is playing right now
  aw(){const A=all4();return this.up().filter(p=>{const i=A.indexOf(p);return i<2?this.hum(i):hum4(i)})},
  lv(k){const q=(bk104(id4(soloR()?TM.me:0)).s||{})[k];return q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0)},
  drum(n,d=0){for(let i=0;i<n;i++)setTimeout(()=>{if(TM?.st===4){note(165,.14,.08,'triangle');note(330,.08,.04,'triangle')}},d+i*420)},
  // a two-part times problem
  mul(L){const a=3+ri(L===1?4:3),o=2+ri(8);let t,u;if(L===0){t=10;u=2+ri(5)}else if(L===1){t=10*(2+ri(3));u=o}else{t=100*(1+ri(2));u=10*(1+ri(4))}return{a,t,u,x:t+u,v:a*(t+u)}},
  yay(s){for(const p of TM.p)p.ch=1.2;tStar(4);say87(s);[523,659,784,1047].forEach((n,j)=>setTimeout(()=>note(n,.15,.055,'triangle'),j*70))},
  aww(s){say87(s);note(392,.14,.05,'triangle');note(440,.16,.05,'triangle')},
  // the help line stands at the bottom, away from the cards
 say(x,w,h,t){if(!(TM.tip72?.t>0))Q76.mount.tip(x,w,h,Math.min(w/844,h/390)*1.05,t)}};
// ---- the big soft ball: kick it on together, last kick is the goal
RT.drib={
 init(g,R){g.k=0;[g.bx,g.bz]=g.at[0];g.in=0;g.al=0;g.wt=.5},
 pos:(i,g)=>g.in?[i?1.6:-1.6,g.at.at(-1)[1]+4.5]:[g.at[g.k][0]+(i?1.3:-1.3),g.at[g.k][1]+1.7],
 tick(g,dt){const S=TM,a=g.at[g.k],k=1-Math.exp(-dt*3);const ox=g.bx,oz=g.bz;g.bx+=(a[0]-g.bx)*k;g.bz+=(a[1]-g.bz)*k;g.vx=(g.bx-ox)/Math.max(dt,.001);g.vz=(g.bz-oz)/Math.max(dt,.001);g.wb=Math.max(0,(g.wb||0)-dt);g.al=Math.max(0,g.al-dt);if((g.wt-=dt)>0)return;
  if(g.in){g.in+=dt;if(g.in>1)nxt();return}
  const near=P176.up().filter(p=>p.on&&Math.hypot(p.x-g.bx,p.z-g.bz)<3.1);if(!near.length)return;if(near.length<2){if(!g.wb){g.wb=.8;g.al=2.4;note(150,.08,.05,'triangle')}return}
  g.k++;g.wt=.75;S.R.h++;g.wb=.3;for(const p of near){p.ch=.5;p.yaw=Math.PI}note(150,.16,.1,'triangle');note(520+g.k*90,.1,.05,'triangle');tStar(2);tPuff(ox,g.y+1,oz+1,20,1);if(g.k>=g.at.length-1){g.in=.01;setTimeout(()=>{if(TM===S){fanfare();tPuff(0,g.y+2.5,g.at.at(-1)[1],60,1)}},420)}},
 hud(x,w,h,g){if(g.al>0)P176.say(x,w,h,'Kick it together!');else if(!g.k&&g.wt<-1.5)P176.say(x,w,h,'Run to the ball together!')}};
// ---- two trampolines, one amount each
RT.beat={
 mat:g=>[0,g.z-3.7],pad:(i,g)=>i?g.B:g.A,
 init(g,R){const e=grade()<3,k=e?'bts':'mlt',L=P176.lv(k);g.q176={e,k,L,c:[0,0],tr:{},w:0,T:-2.4,id:0,up:0,o:[0,0]};if(e){const q=by176(L?2+ri(3):1+ri(3));Object.assign(g.q176,{q,n:q.n})}else{const q=P176.mul(L);Object.assign(g.q176,{m:q,n:q.a})}},
 // the helper copies you: as many as you, and to the mat when you go
 pos(i,g){const Q=g.q176,m=RT.beat.mat(g);if(!Q)return[...RT.beat.pad(i,g),g.yb];if(Q.up)return[i?1.8:-1.8,g.z1-4,g.y];if(P176.hum(i))return Q.c[i]?null:[...RT.beat.pad(i,g),g.yb];const o=1-i,on=nearR(TM.p[o],m,2.3);return Q.c[i]!==Q.c[o]||!on?[...RT.beat.pad(i,g),g.yb]:[m[0]+(i?1:-1),m[1],g.yb]},
 jump(i,g){const Q=g.q176;Q.c[i]++;const c=Q.c[i];Q.o[i]=1;note(165,.14,.08,'triangle');note(330*Math.pow(1.05,Math.min(12,c)),.1,.05,'triangle');tPuff(RT.beat.pad(i,g)[0],g.yb+.6,RT.beat.pad(i,g)[1],8,1);if(c>Q.n+4)Q.c[i]=Math.max(1,Q.n-1);if(!Q.e&&i===(soloR()?TM.me:0))say87(''+c*(i?Q.m.u:Q.m.t))},
 tick(g,dt){const S=TM,Q=g.q176,m=RT.beat.mat(g);if(!Q)return;Q.T+=dt;if(Q.say&&(Q.say.t-=dt)<=0)Q.say=null;for(const i of[0,1])Q.o[i]=Math.max(0,Q.o[i]-dt*2.4);
  if(Q.up){Q.up+=dt;if(Q.up>.5&&!Q.dk){Q.dk=1;tPuff(0,g.y+3,g.z1-9.5,60,1);GFX.yarnFx?.('conf',0,g.y+3.5,g.z1-9,'',2.4)}if(S.p.every(p=>p.on&&p.y>g.y-.4)&&Q.up>1.6)nxt();else if(Q.up>4){pull90(g.z1-4,g.y,p=>p.y>g.y-.4);Q.up=1.2}return}
  if(!Q.sd&&Q.T>.9){Q.sd=1;if(Q.e){say87(Q.q.w);if(!Q.L||Q.mi)P176.drum(Q.n,900)}else say87(`${Q.m.a} times ${Q.m.x}`)}
  // leaving the net is one jump. The net throws you a little higher than the floor does
  for(const p of P176.up())for(const i of[0,1]){const a=RT.beat.pad(i,g),near=Math.hypot(p.x-a[0],p.z-a[1])<1.9;if(near&&p.o176&&!p.on&&p.vy>2&&!p.fly){p.vy*=1.18;RT.beat.jump(i,g)}}
  // the helper jumps by itself, never more than you did
  for(const i of[0,1])if(!P176.hum(i)){const p=S.p[i],o=1-i;if(p.on&&!p.gh&&Q.c[i]<Q.c[o]&&nearR(p,RT.beat.pad(i,g),1.5)&&(Q.hj=(Q.hj||0)+dt)>.35){Q.hj=0;p.vy=7.5;p.on=0;p.o176=0;RT.beat.jump(i,g)}if(Q.c[i]>Q.c[o]&&Q.c[o])Q.c[i]=Q.c[o]}
  for(const p of P176.up())p.o176=!!p.on;
  const A=P176.up().filter(p=>S.p.includes(p)||hum4(all4().indexOf(p))),on=A.filter(p=>nearR(p,m,2.3)),go=Q.c[0]&&Q.c[1]&&on.length===A.length,ck=Q.c[0]*99+Q.c[1];
  if(on.length<A.length&&(!on.length||Q.ck!==ck))Q.lk=0;if(Q.lk)Q.ck??=ck;else Q.ck=ck;Q.w=go&&!Q.lk?Q.w+dt/.8:0;if(Q.w>=1){Q.w=0;Q.lk=1;RT.beat.check(g);return}
  // somebody fell asleep: the crew jumps for them, and they hop over
  const aw=P176.aw();if(aw.length&&!go&&!Q.lk&&aw.every(p=>on.includes(p))&&S.p.some(p=>!aw.includes(p)&&!on.includes(p))){if((Q.id+=dt)>7){Q.id=0;const i=S.p.findIndex(p=>!aw.includes(p)&&!on.includes(p));if(i>=0){Q.c[i]=Q.c[1-i];tPuff(RT.beat.pad(i,g)[0],g.yb+1,RT.beat.pad(i,g)[1],24,1)}pull90(m[1],g.yb,p=>nearR(p,m,2.3),1)}}else Q.id=0},
 check(g){const S=TM,Q=g.q176,bad=[0,1].filter(i=>Q.c[i]!==Q.n);if(Q.e)for(const i of[0,1])if(P176.hum(i)&&!Q.tr[i]){Q.tr[i]=1;mark104('bts',!bad.includes(i),id4(i))}
  if(!bad.length){const m=Q.e?`${Q.q.w}: ${Q.n} ${Q.n===1?'beat':'beats'}!`:`${Q.m.a*Q.m.t} + ${Q.m.a*Q.m.u} = ${Q.m.v}!`;Q.ok=1;S.tip72={s:m,t:3};P176.yay(Q.e?`${Q.q.w}. ${Q.n} ${Q.n===1?'beat':'beats'}!`:m.replace('+','plus').replace('=','is'));Q.up=.01;const l=P176.up();l.forEach((p,i)=>flyTo(p,[(i-(l.length-1)/2)*2.4,g.y+.05,g.z1-3.6],5.5,1.15));S.shk=.2;return}
  const i=bad.find(i=>P176.hum(i))??bad[0],c=Q.c[i],m=Q.e?(c>Q.n?`${Q.q.w} has ${Q.n} ${Q.n===1?'beat':'beats'}. That was ${c}!`:`Listen: ${Q.q.b.replaceAll('-',' - ')}. ${Q.n} beats!`):`${Q.m.a} times! That was ${c}.`;Q.say={s:m,t:5};Q.mi=1;P176.aww(Q.e?Q.q.w:m);if(Q.e)P176.drum(Q.n,900);for(const j of bad)if(Q.c[j]>Q.n)Q.c[j]=0},
 hud(x,w,h,g){const Q=g.q176;if(!Q)return;const u=Math.min(w/844,h/390)*1.05,m=RT.beat.mat(g);if(Q.up||Q.T<0)return;if(Q.T<9)TM.say=[];
  const card=(X,Y,W,H,c)=>{RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,13*u);RR('#eeddce',X-W/2,Y-H/2,W,H,13*u);sewn13(x,X-W/2,Y-H/2,W,H,13*u,c)},dots=(n,X,Y,z,c,on=n)=>{for(let i=0;i<n;i++){x.fillStyle=i<on?c:'#1b3b6330';x.beginPath();x.arc(X+(i-(n-1)/2)*z*2.5,Y,z,0,7);x.fill()}};
  if(Q.e){font87(x,23*u);const see=!Q.L||Q.mi,t=Q.q.w,W=Math.max(118*u,x.measureText(t).width+84*u),Y=(see?84:78)*u,H=(see?66:52)*u;card(w/2,Y,W,H,'#c9902f');dr7(x,src7(Q.q.p),w/2-W/2+6*u,Y-25*u,50*u);word87(x,t,w/2+24*u,Y-(see?9:0)*u,23*u,'#1b3b63',null);if(see)dots(Q.n,w/2+24*u,Y+17*u,6*u,'#b4532c')}
  else{const t=`${Q.m.a} × ${Q.m.x}`;font87(x,27*u);card(w/2,76*u,x.measureText(t).width+44*u,44*u,'#c9902f');word87(x,t,w/2,77*u,27*u,'#1b3b63',null)}
  [0,1].forEach(i=>{const a=RT.beat.pad(i,g),s=GFX.spot(a[0],g.yb+3.4,a[1]-.6);if(!s)return;const c=Q.c[i],col=i?'#2b6a74':'#b4532c',X=clamp(s[0],70*u,w-158*u),Y=Math.max(s[1],118*u);if(Q.e){card(X,Y,Math.max(44,c*17+18)*u,30*u,col);dots(c,X,Y,6*u,col)}else{const p=i?Q.m.u:Q.m.t,t=c?''+c*p:`${Q.m.a} × ${p}`;font87(x,22*u);card(X,Y,Math.max(86*u,x.measureText(t).width+28*u),c?50*u:34*u,col);word87(x,t,X,Y-(c?8:0)*u,22*u,'#1b3b63',null);if(c)dots(c,X,Y+14*u,3.6*u,col)}});
  if(Q.w>0){const s=GFX.spot(m[0],g.yb+.3,m[1]);if(s)ring75(x,s[0],s[1],30*u,Q.w,7*u)}
  P176.say(x,w,h,Q.say?Q.say.s:!(Q.c[0]+Q.c[1])?(Q.e?'Jump once for every beat!':`${Q.m.a} jumps each! You do one part, I do the other!`):'Done? To the yellow mat together!')}};
// ---- three tires, throw together
RT.pick={
 X:[-4.2,0,4.2],near:(p,g)=>{if(!p.on)return-1;return RT.pick.X.findIndex(X=>Math.hypot(p.x-X,p.z-g.z)<1.9)},
 ask(g,ag){const e=grade()<3,k=e?'bts':'mlt',L=P176.lv(k);let q=ag;if(!q){if(e){const n=L?2+ri(3):1+ri(3),c=by176(n),o=shuf([1,2,3,4].filter(v=>v!==n&&(L||v<4))).slice(0,2).map(v=>by176(v));q={e,k,L,n,r:c,l:[c,...o],T:0}}
   else{const m=P176.mul(L),w=shuf([...new Set([m.a*m.t+m.u,m.v+m.t,m.v-m.a,m.v+10*(L===2?10:1),m.a*m.t])].filter(v=>v>0&&v!==m.v)).slice(0,2);q={e,k,L,m,r:m.v,l:[m.v,...w],T:0}}}
  const l=shuf([...q.l]);return{...q,l,c:l.indexOf(q.r),T:0,sd:0,tr:ag?1:0}},
 init(g,R){g.q176=RT.pick.ask(g);g.q176.T=-3.4;g.pk=-1;g.w=0;g.n0=0;g.id=0},
 // the helper comes to your color
 pos(i,g){if(P176.hum(i)||g.fl)return null;const l=RT.pick.near(TM.p[1-i],g);return l<0?[i?1.5:-1.5,g.z+2.8]:[RT.pick.X[l]+(i?.9:-.9),g.z+.3]},
 tick(g,dt){const S=TM,R=S.R,Q=g.q176;Q.T+=dt;if(g.say&&(g.say.t-=dt)<=0)g.say=null;if(!Q.sd&&Q.T>.9){Q.sd=1;if(Q.e){say87(`Which word has ${Q.n} ${Q.n===1?'beat':'beats'}?`);if(!Q.L)P176.drum(Q.n,1700)}else say87(`${Q.m.a} times ${Q.m.x}?`)}
  if(g.fl){const f=g.fl;f.t+=dt/.95;if(f.t<1)return;g.fl=null;const ok=f.l===Q.c;if(ok){g.n0++;R.c=g.n0;R.h++;R.j=1;g.hit={l:f.l,t:1};tPuff(RT.pick.X[f.l],g.y+3.6,g.tz,50,1);const m=Q.e?`${Q.r.w}: ${Q.n} ${Q.n===1?'beat':'beats'}!`:`${Q.m.a} × ${Q.m.x} = ${Q.m.v}!`;S.tip72={s:m,t:3};P176.yay(m.replace('×','times').replace('=','is'));if(g.n0>=g.n){nxt();return}g.q176=RT.pick.ask(g);g.q176.T=-1.6}
   else{g.hit={l:f.l,t:1,no:1};const b=Q.l[f.l],m=Q.e?`${b.b.replaceAll('-',' - ')}: ${b.n}. We need ${Q.n}!`:`${Q.m.a} × ${Q.m.t} + ${Q.m.a} × ${Q.m.u} = ${Q.m.a*Q.m.t} + ${Q.m.a*Q.m.u}`;g.say={s:m,t:6};P176.aww(Q.e?`${b.w} has ${b.n}. We need ${Q.n}!`:`${Q.m.a*Q.m.t} plus ${Q.m.a*Q.m.u}. Try again!`);if(Q.e)P176.drum(Q.n,2600);g.q176=RT.pick.ask(g,Q);g.q176.T=-3;g.q176.sd=1}g.lk=1;return}
  if(g.hit&&(g.hit.t-=dt)<=0)g.hit=null;
  const aw=P176.aw(),l=aw.map(p=>RT.pick.near(p,g)),a=l[0],all=aw.length&&a>=0&&l.every(v=>v===a),two=P176.up().filter(p=>RT.pick.near(p,g)===a).length>1;
  // after a throw everybody steps off once, so nobody throws by accident
  if(g.lk){if(!all||a!==g.pk)g.lk=0;else{g.w=0;return}}
  g.pk=a;g.w=all&&two&&Q.T>.4?g.w+dt/.9:0;if(l.filter(v=>v>=0).length&&!all)g.al=.3;else g.al=Math.max(0,(g.al||0)-dt);
  if(all&&!two){if((g.id+=dt)>4){g.id=0;pull90(g.z+.3,g.y,p=>RT.pick.near(p,g)===a);for(const p of S.p)if(RT.pick.near(p,g)!==a&&!aw.includes(p))p.x=RT.pick.X[a]}}else g.id=0;
  if(g.w>=1){g.w=0;g.fl={l:a,t:0};if(!Q.tr)for(const i of[0,1])if(P176.hum(i))mark104(Q.k,a===Q.c,id4(i));for(const p of P176.up())if(RT.pick.near(p,g)===a){p.yaw=Math.PI;p.bst=.35;p.ch=.3}note(180,.2,.1,'triangle');note(700,.2,.05,'triangle');fx100('swish',.5)}},
 hud(x,w,h,g){const Q=g.q176;if(!Q||Q.T<0&&!Q.tr)return;TM.say=[];const u=Math.min(w/844,h/390)*1.05,card=(X,Y,W,H,c,b='#eeddce')=>{RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,13*u);RR(b,X-W/2,Y-H/2,W,H,13*u);sewn13(x,X-W/2,Y-H/2,W,H,13*u,c)};
  const t=Q.e?`${Q.n} ${Q.n===1?'beat':'beats'}`:`${Q.m.a} × ${Q.m.x}`;font87(x,25*u);const d=Q.e?Q.n*16*u+8*u:0,W=x.measureText(t).width+44*u+d,Y=66*u;card(w/2,Y,W,42*u,'#c9902f');word87(x,t,w/2+d/2,Y+1*u,25*u,'#1b3b63',null);if(Q.e)for(let i=0;i<Q.n;i++){x.fillStyle='#b4532c';x.beginPath();x.arc(w/2-W/2+(24+i*16)*u,Y,6*u,0,7);x.fill()}
  // the picture hangs in the hole of its tire, the word right under it
  Q.l.forEach((v,i)=>{const s=GFX.spot(RT.pick.X[i],g.y+3.2,g.tz),s2=GFX.spot(RT.pick.X[i]+1.15,g.y+3.2,g.tz);if(!s||!s2)return;const on=g.pk===i&&!g.lk,r=Math.max(20*u,Math.abs(s2[0]-s[0])),z=on?1.12:1,X=s[0],Y=s[1];if(Q.e){x.fillStyle='#fff6e6';x.beginPath();x.arc(X,Y,r*.86*z,0,7);x.fill();dr7(x,src7(v.p),X-r*.8*z,Y-r*.8*z,r*1.6*z);font87(x,18*u*z);const W=x.measureText(v.w).width+20*u;card(X,Y+r+14*u,W,27*u*z,CL168[i]);word87(x,v.w,X,Y+r+15*u,18*u*z,'#1b3b63',null)}else{font87(x,24*u*z);const W=Math.max(r*1.8,x.measureText(nf168(v)).width+22*u);card(X,Y,W,36*u*z,CL168[i]);word87(x,nf168(v),X,Y+1*u,24*u*z,'#1b3b63',null)}});
  if(g.w>0&&g.pk>=0){const s=GFX.spot(RT.pick.X[g.pk],g.y+.3,g.z);if(s)ring75(x,s[0],s[1],30*u,g.w,7*u)}
  P176.say(x,w,h,g.say?g.say.s:g.al>0?'Same color, together!':Q.e?'Stand together on the right word!':'Stand together on the right number!')}};
// one thing at a time: the bag and the button counter step aside while you think
{const c=document.createElement('style');c.textContent='body.on176 #dash #bg143,body.on176 #ln22{opacity:0!important;pointer-events:none!important}';document.head.append(c);setInterval(()=>{const S=TM,g=S?.st===4&&S.ph==='play'&&!S.cn&&S.W?.steps?gR():null;document.body.classList.toggle('on176',!!g&&(g.ty==='beat'||g.ty==='pick')&&(!S.R?.mk))},150)}
Object.assign(window,{P176,WD176});
