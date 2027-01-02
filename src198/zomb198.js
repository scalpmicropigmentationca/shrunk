// ======== ZOMBIES IN THE BIG LANDS (Joe, 2 Jan 2027: "I want it in our dinosaur game with the cars. And the 99 nights in the forest")
// The two from the cover and their cousins shuffle about where the dinosaurs and the cars are. They only want a hug, nobody loses a heart. Bop one, tag one or bump one with a car: it tumbles, laughs and is gone
// Ten make a round. Little: every one is counted out loud. Big: how many more make ten. In Forest Nights they walk to the fire at night. In the village they come in the dark instead of the dust grumps
// ZOMB198=0 sends them home
window.ZOMB198??=1;
const ZM198={
 say(V,n){const e=yR(),W=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];if(n>=10){tell101('zb0',e?'10 zombies! +10 coins':'10 of 10! +10 coins');if(!mute)say87('Ten zombies! You did it!');return}
  tell101('zb'+n%4,e?`${n} ${n>1?'zombies':'zombie'}!`:`${n} + ${10-n} = 10`);if(!mute)say87(e?W[n]+'!':`${n}. ${10-n} more make ten!`)},
 pop(S,V,W,b,p,car){b.out=.01;fx100(car?'bonk':'pop',.6);[330,294,262,392].forEach((n,i)=>setTimeout(()=>note(n,.09,.05,'triangle'),i*80));A137.puff(V,W,b.P,1.6,26);S.stars++;if(!p||bt20(p.c)||NZ.on[p.c])return;p.ch=.4;
  const n=V.zc198=(V.zc198||0)%10+1;this.say(V,n);if(n===10){pay101(10);fx100('win',.6);for(const q of V.f)q.ch=1.3;keep()}},
 tick(S,V,W,me,dt){const q=V.q191;if(!q||!window.ZOMB198)return;const E=EE191,P=A137.P(W,me),ri=V.ri,free=!V.mv&&!V.cm159&&!V.x9?.ps&&V.ph!=='in',L=q.zo||=[],fight=KD9.includes(V.kd),
   off=V.kd==='woods'&&V.md!=='day'||V.kd==='ville'&&SW191().og?.tm>175,N=yR()?4:6;
  if(!off&&free&&L.length<N&&(q.zg=(q.zg??1.5)-dt)<0){const n=q.zn=(q.zn||0)+1,T=E.spot(V,W,P,n<3?11:18,n<3?20:38,2);q.zg=T?n<4?.5:3:.5;if(!T)q.zn--;else L.push({P:T,h:RI137.H(W,T),f:E.to(W,T,P),v:n%2?(n>>1)%2?2:0:(n>>1)%2?1:3,s:'walk',t:0,t2:0,w:R()*9,cd:0})}
  for(const b of L){b.t+=dt;b.t2+=dt;if(b.out){b.out+=dt;if(b.out>.8)b.x=1;continue}if(b.s!=='sit')b.w+=dt;const d0=W.dist(b.P,P);if(d0>90||off&&d0>34){b.x=1;continue}if(off){b.out=.01;A137.puff(V,W,b.P,1,10);continue}
   // a car, a dinosaur or anything you ride: it goes flying, and lands in a laugh
   if(ri&&Math.abs(ri.sp||0)>2.5&&Math.abs(ri.h-b.h)<4&&W.dist(ri.P,b.P)<(ri.k>=7?4.6:3.3)){this.pop(S,V,W,b,me,1);continue}
   let p=null,d=1e9;if(!ri)for(const k of V.f){if(k.dn>0||k.rl>0)continue;const e=W.dist(A137.P(W,k),b.P);if(e<d&&Math.abs((W.ball?k.h??b.h:k.y)-b.h)<5){d=e;p=k}}
   const hu=p&&!bt20(p.c)&&!NZ.on[p.c];
   if(free&&d<14&&!b.h1){b.h1=1;note(98,.45,.05,'sawtooth');setTimeout(()=>note(82,.5,.045,'sawtooth'),260);if(!V.zs198){V.zs198=1;A137.say?.(V,fight?'Zombies! Bop them, or bump them with a car. Get ten!':'Zombies! Tag them, or bump them with a car. Get ten!')}}
   if(free&&p&&p.at>.25&&d<3.3){this.pop(S,V,W,b,p);continue}
   if(!W.ball){const a=(V.ar171||[]).find(a=>Math.hypot(a.x-b.P[0],a.z-b.P[1])<(a.r||1)+.9&&a.y<b.h+4&&a.y>b.h-1);if(a){if(!['ani','ban','bub'].includes(a.w))a.l=0;this.pop(S,V,W,b,a.p);continue}}
   if(free&&d<1.5){if(!fight&&hu){this.pop(S,V,W,b,p);continue}if(b.s==='walk'&&b.cd<=0){b.s='sit';b.t=0;b.cd=5;const T=E.to(W,b.P,A137.P(W,p));if(!W.ball&&hu){p.vx=T[0]*5;p.vz=T[1]*5;p.vy=3;p.on=0}giggle(p.c&1);fx100('hop',.4)}}
   b.cd=Math.max(0,b.cd-dt);if(b.s==='sit'){if(b.t>2.4){b.s='walk';b.t=0}continue}
   if(free&&p&&d<13&&b.cd<=2.5&&d>1.2){E.turn(W,b,E.to(W,b.P,A137.P(W,p)),1-Math.exp(-dt*2.5));E.step(V,W,b,(yR()?1.5:2.1)*dt)}else if(b.t>5||!E.step(V,W,b,1*dt)){b.t=0;b.f=E.f0(W,b.P)}}
  q.zo=L.filter(b=>!b.x)}};
window.ZM198=ZM198;
{const a0=EE191.tick;EE191.tick=function(S,V,W,me,dt){a0.call(this,S,V,W,me,dt);if(!V.mv&&S.vs===V)ZM198.tick(S,V,W,me,dt)}}
// they are on both maps too
{const m0=D190.map;D190.map=function(x,V,L,proj,see,S0,all){m0.call(this,x,V,L,proj,see,S0,all);if(!window.ZOMB198)return;for(const b of V.q191?.zo||[]){if(b.out)continue;const a=proj(b.P);if(!see(a))continue;const s=S0*(all?.8:1.1);dr7(x,src7('zb'+b.v),a[0]-s/2,a[1]-s*.6,s)}}}
