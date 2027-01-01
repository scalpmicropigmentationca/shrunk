// ======== STORY LEVELS A KID GETS WITHOUT READING (Joe, 1 Jan 2027: "racing and looks like they have to lift something while they're racing ... super unclear ... make it more of a hop course and avoiding walls. Plenty of stuff like that in the other levels too").
// Carrying, pushing, ladders and hold-the-button bridges are hop courses now: low walls to hop over, tall walls to run around, stairs, stepping stones. Cooking, loading, aiming and fishing happen by themselves while you stand there.
// On every ride you steer around the walls and hop. Nothing has to be lifted. The old steps are kept (B.old138)
const HI138=[[[0,'Hop over! Run around!']],[[1,'Follow me! Hop, hop!']],[[0,'Up the stairs!']],[[1,'Hop from stone to stone!']]];
function hop138(B){B.old138={carry:B.carry,push:B.push,boost:B.boost,hold:B.hold};let n=0;const by=(a)=>{const o=a.at(-1);return o&&typeof o==='object'?o:{}},
  fin=(p,o,h)=>B.s('go',{z:p.z1+2.2,bz:p.z0,hi:HI138[h],by:o.by,hop7:1}),
  course=(o,len)=>{len=Math.max(26,len||26);const p=B.plat(len),k=n++,E=B.y;for(let z=p.z0-7,i=0;z>p.z1+6;z-=6.2,i++){if((i+k)%2===0){B.box.push(WB(0,E+.85,z,B.w-1,1,.85,'hp7',{lo7:1}));for(const x of[-2.4,0,2.4])B.st.push([x,E+2.9,z])}else{const s=(i+k)%4===1?1:-1,w=B.w*.6;B.box.push(WB(s*(B.w/2-w/2),E+3.1,z,w,1.1,3.1,'wl7',{s}));B.st.push([-s*(B.w*.3),E+1,z])}}return p};
 B.carry=(m,o={})=>fin(course(o,o.len),o,n%2);B.push=(m,o={})=>fin(course(o,o.len),o,n%2);
 // up we go: wide steps, one little hop each
 B.boost=(h,o={})=>{const p=B.plat(7),c=Math.max(3,Math.ceil(h/1.15)),y0=B.y;for(let i=1;i<=c;i++){B.y=y0+h*i/c;B.box.push(WB(0,B.y,B.z-1.6,B.w-3,3.2,h*i/c+1.2,i%2?'rl':'rp'));if(i%2)B.st.push([0,B.y+1,B.z-1.6]);B.z-=3.2}const q=B.plat(8);return B.s('go',{z:q.z1+2.2,bz:p.z0-.5,y:y0,hi:o.hi||HI138[2],by:o.by,hop7:1,yt:B.y})};
 B.hold=(a,len,o={})=>{const p=B.plat(7);B.isl(Math.max(2,Math.round(len/5)),{d:4.8,w:7.5,g:2,x:1.1});const q=B.plat(8);return B.s('go',{z:q.z1+2.2,bz:p.z0,hi:HI138[3],by:o.by,hop7:1})}}
{// while you stand there, it happens
 const ok=()=>!(tnet&&!tnet.host),T=(k,f)=>{const t=RT[k].tick;RT[k].tick=function(g,dt){const s=TM.R.s;if(ok())f(g,TM.R,dt);if(TM.R.s===s&&gR()===g)t.call(this,g,dt)}};let w=0;
 T('act',(g,R,dt)=>{const a=RT.act.act(g.who,g);if(a){if((w+=dt)>.6){w=0;a.f()}}else w=0});
 T('shoot',(g,R,dt)=>{const i=[0,1].find(i=>RT.shoot.act(i,g)),a=i!=null&&RT.shoot.act(i,g);if(!a){w=0;return}w+=dt;if(!R.a?w>.5:w>.35&&Math.abs(RT.shoot.tx(g,R)-g.ap[0])<1.5){w=0;a.f()}});
 T('fish',(g,R)=>{for(const i of[0,1])if(R['p'+i]===1&&R['q'+i]>.45&&nearR(TM.p[i],RT.fish.pos(i,g),2.2))RT.fish.up(i,g)})}
// rides: steer with the stick, any button hops. The yellow pads bounce you by themselves
{const r0=rideR;rideR=function(){const Q=r0(),t0=Q.tick,i0=Q.init;Q.init=(g,R)=>{if(!g.s138){g.s138=1;g.pit=[];g.hop=Math.max(3.2,g.hop||0);g.ob||='wall';g.d1='Steer around the walls!';g.d2='Tap to hop!';g.mis=g.sev||'Hop!';g.rival=0}i0(g,R)};
  Q.act=(i,g)=>{const R=TM.R;return!R.b?null:{k:'wup',hot:false,f:()=>{if(R.j>.25)return;R.j=1;fx100('hop',.5);nt75([392,523,659],.045,50);for(const p of TM.p)p.jg=(p.jg||0)+1}}};
  Q.tick=(g,dt)=>{const S=TM,R=S.R;if(R.b===1)g.ev.forEach((e,k)=>{if(!(R.m>>k&1)&&R.z<=e+4.8){R.m|=1<<k;R.j=1;R.hs=0;R.n=0;if(g.boss)R.h=Math.min(3,R.h+1);tStar(2);[523,659,880].forEach((n,j)=>setTimeout(()=>note(n,.14,.05,'triangle'),j*70));tPuff(R.x,g.y+1,R.z,18,1)}});t0(g,dt)};return Q};RT.ride=rideR()}
// ======== THE CHARGED SPIN (Joe, 1 Jan 2027: "we also like charged spin attacks", "with led light effects"). Hold the action button: lights race around you, faster and faster. Let go and you spin in a ring of light.
// Trees and stones go poof, night creatures tumble away. Works in all four big worlds, for both players on one phone
const SP138={// magic dust: tiny lights that whirl off and hang in the air for a while (Joe: "magical led looking dust")
 dust(V,W,p,r,n){const l=V.du8||=[],P=A137.P(W,p),h=W.ball?p.h:p.y;for(let i=0;i<n&&l.length<150;i++){const a=R()*6.283,q=r*(.55+R()*.5);l.push({P:W.at(P,Math.cos(a)*q,Math.sin(a)*q),h:h+.2+R()*1.8,v:.5+R()*1.9,a:a+1.6,s:.6+R()*2,t:0,m:.9+R()*1.3,c:ri(7),z:.45+R()*.75})}},
 tick(S,V,W,dt){if(V.du8?.length){for(const d of V.du8){d.t+=dt;d.h+=d.v*dt;d.v*=Math.exp(-dt*1.1);d.a+=dt*1.5;d.P=W.at(d.P,Math.cos(d.a)*d.s*dt,Math.sin(d.a)*d.s*dt)}V.du8=V.du8.filter(d=>d.t<d.m)}
  (V.lc||[]).slice(0,2).forEach((c,j)=>{const p=V.f.find(q=>q.c===c),I=IN4[j];if(!p)return;if(V.ri||V.mv||p.dn>0||p.cb||V.ph==='in'||V.x9?.ps||V.x9?.pn||V.x9?.cp){p.cg8=p.sn8=0;return}
  if(p.sn8>0){p.sn8-=dt;p.a8=(p.a8||0)+dt*26;if(W.ball){const r=v108.x(p.fw,p.n),C=Math.cos(dt*26),N=Math.sin(dt*26);p.fw=v108.n(v108.t(p.fw.map((f,i)=>f*C+r[i]*N),p.n))}else p.yaw=p.a8;this.dust(V,W,p,p.r8,3);if((p.h8-=dt)<0){p.h8=.14;this.hit(S,V,W,p)}return}
  if(I.ch){p.w8=(p.w8||0)+dt;if(p.w8>.22){if(R()<dt*40)this.dust(V,W,p,2,1);const o=p.cg8||0;p.cg8=Math.min(1,o+dt/.75);if((o*6|0)<(p.cg8*6|0))note(330*Math.pow(2,(p.cg8*6|0)/6),.09,.045,'triangle');if(o<1&&p.cg8>=1){fx100('ready',.5);p.sq=.4}}}
  else{if(p.cg8>.3){p.sn8=.55+p.cg8*.5;p.p8=p.cg8;p.r8=3+p.cg8*3;p.h8=0;p.a8=p.yaw||0;p.ch=Math.max(p.ch||0,.2);fx100('swish',.7,.7);fx100('zap',.4,1.3);V.sh98=.15;if(!PF.sp8){PF.sp8=1;keep()}}p.cg8=0;p.w8=0}})},
 hit(S,V,W,p){const P=A137.P(W,p),h=W.ball?p.h:p.y;if(W.ball||p.x<1500)RI137.poof(S,V,W,{P,h},p.r8-.6);if(V.kd==='woods'){for(const e of[...V.en])if(Math.hypot(e.x-p.x,e.z-p.z)<p.r8+1)Q76.woods.hurt(S,V,e,Q76.woods.dmg(V,p)*(.8+p.p8),p);for(const t of[...WW1.T,...WW1.K])if(!t.g&&Math.hypot(t.x-p.x,t.z-p.z)<p.r8){t.g=1;t.so[4]=1;tPuff(t.x,t.y+2,t.z,16);fx100('pop',.4);const w=WW1.T.includes(t);if(w)cnt101('chop');for(let i=0;i<4;i++)V.dr.push({k:w?'w':'s',x:t.x,z:t.z,y:t.y+1.5,vx:(R()-.5)*5,vz:(R()-.5)*5,vy:4+R()*3,t:0})}}
  for(const v of W.objs(P,'C',6))if(!v.off&&W.dist(v.P,P)<p.r8){v.off=1;S.stars++;fx100('coin',.35)}}};
{const t0=A137.tick;let h=0;A137.tick=function(S,V,dt){t0.call(this,S,V,dt);if(!V.W.big||!V.m137)return;SP138.tick(S,V,V.W.big,dt);if(!PF.sp8&&!V.ri&&!V.mv&&V.ph!=='in'&&(h+=dt)>28){h=-90;tell101('xAsta','Hold the round button, let go: spin!');if(!mute)say87('Hold the round button, then let go. Super spin!')}}}
