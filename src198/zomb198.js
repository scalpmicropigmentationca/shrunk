// ======== ZOMBIES IN THE BIG LANDS (Joe, 2 Jan 2027: "I want it in our dinosaur game with the cars. And the 99 nights in the forest")
// Later the same night: "Too much explosions. Maybe just make them friends. They can follow us around instead. The ones that attack us should still remain"
// By day the two from the cover and their cousins are friends: walk up to one, it puts on a flower crown and comes along behind you. Nobody pops, nobody is hurt. Five make the whole gang
// Little: every new friend is counted out loud. Big: how many more make five. The ones that come at night, in the village and in Forest Nights, still attack
// ZOMB198=0 sends them home
window.ZOMB198??=1;
const ZM198={MAX:5,
 say(V,n){const W=['','One zombie friend','Two zombie friends','Three zombie friends','Four zombie friends'],e=yR(),M=this.MAX;if(n>=M){tell101('zb0','5 zombie friends! +10 coins');if(!mute)say87('Five zombie friends! The whole gang!');return}
  tell101('zb'+n%4,e?`${n} zombie ${n>1?'friends':'friend'}!`:`${n} + ${M-n} = ${M}`);if(!mute)say87(e?W[n]+'!':`${n}. ${M-n} more make ${M}!`)},
 join(S,V,W,b,p){const L=V.q191.zo,n=L.filter(k=>k.by!=null).length+1;b.by=p.c;b.no=n;b.hop=.6;p.ch=.6;S.stars++;[330,392,494].forEach((n,i)=>setTimeout(()=>note(n,.12,.05,'triangle'),i*90));this.say(V,n);if(n===this.MAX){for(const k of L)k.hop=1.6;if(!V.zg198){V.zg198=1;pay101(10);keep()}fx100('win',.4)}},
 tick(S,V,W,me,dt){const q=V.q191;if(!q||!window.ZOMB198)return;const E=EE191,P=A137.P(W,me),ri=V.ri,free=!V.mv&&!V.cm159&&!V.x9?.ps&&V.ph!=='in',L=q.zo||=[],
   off=V.kd==='woods'&&V.md!=='day'||V.kd==='ville'&&SW191().og?.tm>175,N=yR()?3:4,fr=L.filter(b=>b.by!=null).length;
  if(!off&&free&&!ri&&fr<this.MAX&&L.length-fr<N&&(q.zg=(q.zg??1.5)-dt)<0){const n=q.zn=(q.zn||0)+1,T=E.spot(V,W,P,n<3?11:18,n<3?20:38,2);q.zg=T?n<4?.5:3:.5;if(!T)q.zn--;else L.push({P:T,h:RI137.H(W,T),f:E.to(W,T,P),v:n%2?(n>>1)%2?2:0:(n>>1)%2?1:3,s:'walk',t:0,t2:0,w:R()*9,hop:0})}
  for(const b of L){b.t+=dt;b.t2+=dt;b.hop=Math.max(0,b.hop-dt);const d0=W.dist(b.P,P);
   if(b.by!=null){const p=V.f.find(p=>p.c===b.by)||me,Q=A137.P(W,p),d=W.dist(b.P,Q);if(ri||V.mv)continue;
    // in a row behind you, and never lost: far away they come trotting from the side
    const i=L.filter(k=>k.by===b.by).indexOf(b),a=1+(i+1)*1.25,T=b.tr?.[i]||Q;if(d>46||(b.st=b.far&&d>a+7?(b.st||0)+dt:0)>4){const T2=E.spot(V,W,Q,5,11,0);if(T2){b.P=T2;b.h=RI137.H(W,T2);b.t2=0;b.st=0}}
    b.far=d>a+1.2||b.far&&d>a;if(b.far){b.w+=dt*1.5;E.turn(W,b,E.to(W,b.P,Q),1-Math.exp(-dt*5));const sp=Math.min(11,2.2+(d-a)*1.5)*dt;if(!E.step(V,W,b,sp)){const g=RI137.go(W,b.P,b.f,sp)[0],h=RI137.H(W,g);if(h>W.o.wy-.2&&Math.abs(h-b.h)<3){b.P=g;b.h=h}}}else{b.w+=dt*.4;E.turn(W,b,E.to(W,b.P,Q),1-Math.exp(-dt*3))}
    // not inside each other
    for(const k of L)if(k!==b&&k.by!=null&&W.dist(k.P,b.P)<1.15){const f=W.dist(k.P,b.P)<.05?E.f0(W,b.P):E.to(W,k.P,b.P);b.P=RI137.go(W,b.P,f,dt*2)[0]}
    if(p.at>.25&&d<3&&!b.hop)b.hop=.7;continue}
   b.w+=dt;if(d0>90||off){b.x=1;continue}
   // a car only makes them hop and laugh
   if(ri&&Math.abs(ri.sp||0)>2.5&&!b.hop&&W.dist(ri.P,b.P)<(ri.k>=7?4.6:3.3)){b.hop=1;fx100('hop',.5);giggle(1);continue}
   let p=null,d=1e9;if(!ri&&free)for(const k of V.f){if(k.dn>0||k.rl>0||bt20(k.c)||NZ.on[k.c])continue;const e=W.dist(A137.P(W,k),b.P);if(e<d&&Math.abs((W.ball?k.h??b.h:k.y)-b.h)<5){d=e;p=k}}
   if(p&&d<14&&!b.h1){b.h1=1;note(98,.45,.05,'sawtooth');setTimeout(()=>note(131,.5,.045,'sawtooth'),260);if(!V.zs198){V.zs198=1;A137.say?.(V,'Friendly zombies! Walk up to one, it will follow you.')}}
   if(p&&d<2.4&&fr<this.MAX){this.join(S,V,W,b,p);continue}
   if(p&&d<13){E.turn(W,b,E.to(W,b.P,A137.P(W,p)),1-Math.exp(-dt*2.5));E.step(V,W,b,(yR()?1.5:1.9)*dt)}else if(b.t>5||!E.step(V,W,b,1*dt)){b.t=0;b.f=E.f0(W,b.P)}}
  q.zo=L.filter(b=>!b.x)}};
window.ZM198=ZM198;
{const a0=EE191.tick;EE191.tick=function(S,V,W,me,dt){a0.call(this,S,V,W,me,dt);if(!V.mv&&S.vs===V)ZM198.tick(S,V,W,me,dt)}}
// they are on both maps too
{const m0=D190.map;D190.map=function(x,V,L,proj,see,S0,all){m0.call(this,x,V,L,proj,see,S0,all);if(!window.ZOMB198)return;for(const b of V.q191?.zo||[]){const a=proj(b.P);if(!see(a))continue;const s=S0*(all?.8:1.1);dr7(x,src7('zb'+b.v),a[0]-s/2,a[1]-s*.6,s)}}}
