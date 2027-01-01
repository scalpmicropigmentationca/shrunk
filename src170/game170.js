// ======== THE STAFF COMES ALIVE (Joe, 1 Jan 2027: "make his staff do cool effects"). The moves are ours, drawn in gfx170.js. Here: the sounds, and what a long staff can reach on the mountain ========
window.sd170=(k,p)=>{const V=TM?.vs,me=V?.lc?.includes(p?.c),v=me?1:.35;
 if(k==='wheel')fx100('swish',.45*v,1.25);else if(k==='eight'){fx100('swish',.4*v,1);setTimeout(()=>fx100('swish',.4*v,1.35),230)}else if(k==='whirl'){fx100('swish',.5*v,.75);fx100('whistle',.16*v,1.3)}else if(k==='slam')fx100('zap',.25*v,.7);
 else if(k==='hit'){fx100('boom',.4*v,1.25);fx100('twinkle',.45*v);if(me&&V&&!calm)V.sh98=.16}};
{// the charged spin works on Flower Fruit Mountain too: hold, let go, and every peach tree around you drops one
 const t0=Q76.mount.tick,peach=(S,V,p,r)=>{for(const t of V.W.T)if(Math.hypot(t.x-p.x,t.z-p.z)<r){t.wb=.5;if(!(t.cd>0)){t.cd=14;fx100('whack',.3);const a=Math.atan2(p.x-t.x,p.z-t.z)+(R()-.5);V.pc.push({x:t.x+Math.sin(a)*1.9,z:t.z+Math.cos(a)*1.9,y:t.y+3.4,gy:1,t:0,once:1})}}};let h=0;
 Q76.mount.tick=function(S,V,dt){t0.call(this,S,V,dt);if(V.ph!=='go')return;
  (V.lc||[]).slice(0,2).forEach((c,j)=>{const p=V.f.find(q=>q.c===c),I=IN4[j];if(!p)return;if(p.rd150||p.fl150||p.dn>0){p.cg8=p.sn8=0;p.w8=0;return}
   if(p.sn8>0){p.sn8-=dt;p.a8=(p.a8||0)+dt*19;p.yaw=-p.a8;if((p.h8-=dt)<0){p.h8=.14;peach(S,V,p,p.r8)}return}
   if(I.ch){p.w8=(p.w8||0)+dt;if(p.w8>.22){const o=p.cg8||0;p.cg8=Math.min(1,o+dt/.75);if((o*6|0)<(p.cg8*6|0))note(330*Math.pow(2,(p.cg8*6|0)/6),.09,.045,'triangle');if(o<1&&p.cg8>=1){fx100('ready',.5);p.sq=.4}}}
   else{if(p.cg8>.3){p.sn8=.55+p.cg8*.5;p.p8=p.cg8;p.r8=3+p.cg8*3;p.h8=0;p.a8=-(p.yaw||0);fx100('swish',.7,.7);fx100('zap',.4,1.3);if(!PF.sp8){PF.sp8=1;keep()}}p.cg8=0;p.w8=0}});
  if(!PF.sp8&&(h+=dt)>26){h=-90;tell101('xAgst','Hold the round button, let go: super spin!');if(!mute)say87('Hold the round button, then let go. Super spin!')}}}
