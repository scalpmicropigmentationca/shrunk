// ======== ZOMBIE GARDEN, on Hygiea (Jaxon, 2 Jan 2027: a garden that keeps the zombies away). Our own plants, our own sheep, and the zombies from the cover
// Drag a plant from the tray into the garden. Dew bushes make the drops that pay for more. Button blooms, mint puffs and tulips throw soft things down their row, the cactus gives hugs that hold a zombie up
// A zombie who has had enough puts on a flower crown, dances and goes home. Nobody is hurt, nothing blows up. Every row has one sheep who helps once, and the house has three hearts
// The skill: what a plant needs. Now and then one stops: dry and droopy, in the shade, or crowded by weeds. Little: give it what it asks for, then find out by looking. Big: from what you see, then from what its roots and leaves do. Help it right and it gets star strong
const GP202={dew:{n:'Dew Bush',c:2,hp:5,cd:5.5},but:{n:'Button Bloom',c:4,hp:6,cd:1.3},cac:{n:'Hug Cactus',c:3,hp:26,cd:0},min:{n:'Mint Puff',c:5,hp:6,cd:1.5},tri:{n:'Tulip Trio',c:7,hp:7,cd:1.4}},GK202=['dew','but','cac','min','tri'],GT202=['can','sun','glo'],
 X202=c=>-7.7+c*2.2,Z202=r=>-4+r*2,
 AS202={can:['It is thirsty! Give it water.','Drooping leaves, dry soil. What does it need?','Its roots have nothing to drink. What does it need?','Roots drink the water!'],
  sun:['It is too dark! Give it light.','Pale leaves, and a cloud above it. What does it need?','Its leaves cannot make food here. What does it need?','Leaves make food from light!'],
  glo:['It has no room! Pull the weeds.','Something crowds it. What does it need?','Something else drinks the water in its soil. What does it need?','Now its roots have room!']},
 NO202={can:{sun:'It has enough light. Look at the dry soil.',glo:'There are no weeds here. Look at the droopy leaves.'},sun:{can:'The soil is wet already. Look up at the cloud.',glo:'There are no weeds here. Look up at the cloud.'},glo:{can:'The weeds would drink that water. Look around its feet.',sun:'It has enough light. Look around its feet.'}};
Q76.gard={...Q76.brawl,seed:42,ic:'g2but',
 set(S){const V=S.vs,n=Math.max(1,PF.gd202||1),e=yR(),k=e?'pln':'plb',q=(bk104(me104()).s||{})[k],mx=ST104[k]-1;Object.assign(V,{hp:[],lv:n,e5:e,sk:k,L5:q?.dn?mx:Math.min(mx,q?.L||0),pl:[],zs:[],st:[],dr:[],sp:[0,1,2,3,4].map(()=>({x:-10.3,on:0})),co:e?10:8,hh:3,el:0,sky:2.5,sel:null,dg:null,hv:null,btn:[],nx5:e?16:13,nd:0,id:0,u:1,pops:[],nt5:null,big:0,c:{x:-1,y:0,z:-.9,d:30}});
  // who comes, where and when. The last third comes together
  const N=Math.min(42,Math.round(e?6+n*1.5:8+n*2.4)),gp=Math.max(e?3.6:2.7,(e?8.5:7)-n*.35),H=Math.round(N*.36);let t=e?17:14;V.q=[];for(let i=0;i<N;i++){const a=R(),kd=n>=2&&a<.16+n*.012?'pot':n>=3&&a<.34+n*.01?'run':n>=4&&a>.95-n*.008?'big':'';V.q.push({t,k:kd,r:i<2?1+ri(3):ri(5)});t+=i>=N-H-1?(i===N-H-1?7:1.5+R()):gp*(.7+R()*.6)}V.hw=V.q[N-H].t;V.N=N;V.out=0;V.av=GK202.slice(0,n>=3?5:n>=2?4:3)},
 seat(S,p,i){Object.assign(p,{x:-12.4+(i%2)*.9,z:5.3-(i>>1)*1.3-(i%2)*.5,y:0,yaw:1,vx:0,vy:0,vz:0,on:1,cu:null,se:0,hx:0,ai5:1,spin:0})},
 help(){},hum:V=>V.f.filter(p=>!bt20(p.c)),
 say(V,t,s=3){V.nt5={t:s,s:t};if(!mute)say87(t)},
 at:(V,c,r)=>V.pl.find(q=>q.c===c&&q.r===r),
 // a plant goes in
 plant(S,V,k,c,r,p){const G=GP202[k];if(V.ph!=='go'||!V.av.includes(k)||this.at(V,c,r))return 0;if(V.co<G.c){fx100('nope',.4);this.say(V,`${G.n} costs ${G.c} drops. You have ${V.co}.`,2.4);return 0}V.co-=G.c;V.pl.push({k,c,r,hp:G.hp,t:0,cd:k==='dew'?3:.4,at:0,hit:0,nd:null,pw:0,age:0});fx100('build',.4);nt75([392,523],.05,60);if(p)p.ch=.3;return 1},
 // and a tool helps one that stopped
 tool(S,V,k,c,r,p){const q=this.at(V,c,r);if(!q)return 0;if(!q.nd){this.say(V,'This one feels fine!',1.8);return 0}const ok=q.nd===k;if(!q.tr){q.tr=1;mark104(V.sk,ok,p?.c??V.lc?.[0])}
  if(!ok){fx100('nope',.35);this.say(V,NO202[q.nd][k],3.6);return 0}this.say(V,AS202[k][3],3);q.nd=null;q.pw=V.e5?14:11;q.t=.1;q.hp=GP202[q.k].hp;V.nd=V.e5?17:13;S.stars++;fx100('twinkle',.6);nt75([523,659,784],.05,70);if(p)p.ch=.5;return 1},
 act(S,V,s,c,r,p){return s==null?0:GT202.includes(s)?this.tool(S,V,s,c,r,p):this.plant(S,V,s,c,r,p)},
 hurt(S,V,z,d,cold){if(z.hap)return;z.hp-=d;z.hit=.15;if(cold)z.sl=2.6;if(z.hat&&z.hp<=z.mh*.45){z.hat=0;fx100('tap',.4)}if(z.hp<=0){z.hap=.01;z.sl=0;V.out++;S.stars++;note(523,.1,.04,'triangle');setTimeout(()=>note(784,.14,.04,'triangle'),90)}},
 shot(V,q,r,k){V.st.push({x:X202(q.c)+.7,y:1.15,z:Z202(r),z0:Z202(q.r),r,k,c:['#ff6f9f','#ffd23d','#5fa8ff','#ff8f3d'][V.id++%4],d:q.pw>0?2:1})},
 tick(S,V,dt){const A=this.crew(V),e=V.e5;S.p=A;this.cam(V);for(const p of V.f){p.y=0;p.yaw=1;p.cu??=null}if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;
  if(V.ph==='in'&&V.T>.8){V.ph='go';V.T=0;this.say(V,V.lv===1?'Zombies are coming! Drag plants into the garden.':`Garden ${V.lv}! Keep them away from the house.`,4)}
  // a stick, keys or a friend's phone: a light walks over the garden. Jump picks the next thing, the button uses it
  for(const p of this.hum(V)){const m=Math.hypot(p.ix||0,p.iz||0);p.rp=Math.max(0,(p.rp||0)-dt);const all=[...V.av,...GT202];if(m>.5&&p.rp<=0){p.cu??={c:1,r:2};p.rp=.19;if(Math.abs(p.ix)>.4)p.cu.c=clamp(p.cu.c+Math.sign(p.ix),0,7);if(Math.abs(p.iz)>.4)p.cu.r=clamp(p.cu.r+Math.sign(p.iz),0,4);note(660,.04,.02,'sine')}if(p.ja){p.cu??={c:1,r:2};p.se=((p.se||0)+1)%all.length;note(520+p.se*40,.07,.03,'triangle')}if(p.bo&&p.cu)this.act(S,V,all[p.se||0],p.cu.c,p.cu.r,p);p.ja=p.bo=0}
  for(const z of V.zs){z.hit=Math.max(0,z.hit-dt);z.sl=Math.max(0,z.sl-dt)}
  if(V.ph==='go'){V.el+=dt;
   // drops from the sky
   if((V.sky-=dt)<0){V.sky=e?4:4.6;V.dr.push({x:X202(ri(8)),z:Z202(ri(5))+.5,y:9,g:.45,t:0})}
   while(V.q.length&&V.q[0].t<V.el){const q=V.q.shift(),hp=({pot:11,run:3.4,big:24}[q.k]||5)*(1+(V.lv-1)*.07)*(e?.8:1);V.zs.push({k:q.k,hat:q.k?1:0,v:V.id%4,id:V.id++,r:q.r,x:12.4,hp,mh:hp,sl:0,hit:0,hap:0});if(!V.fz){V.fz=1;note(98,.45,.05,'sawtooth');setTimeout(()=>note(82,.5,.045,'sawtooth'),260)}}
   if(!V.big&&V.el>V.hw-2.5){V.big=1;V.bg=3;this.say(V,'Here they all come!',3);nt75([196,196,262],.06,160)}}
  V.bg=Math.max(0,(V.bg||0)-dt);
  for(const d of V.dr){d.t+=dt;if(d.y>d.g)d.y=Math.max(d.g,d.y-dt*6);if(d.t>(e?3:4.2)&&V.ph==='go')this.take(S,V,d,1)}V.dr=V.dr.filter(d=>!d.x9);
  // one of them needs something
  if(V.ph==='go'&&(V.nx5-=dt)<0){const l=V.pl.filter(q=>!q.nd&&q.age>6&&!(q.pw>0));if(V.pl.some(q=>q.nd)||!l.length)V.nx5=1.5;else{const q=l[ri(l.length)],r=GT202.filter(k=>k!==V.lk);q.nd=r[ri(r.length)];V.lk=q.nd;q.tr=0;q.na=0;V.nx5=e?17:13;this.say(V,AS202[q.nd][e?(V.L5?1:0):V.L5?2:1].replace(e&&V.L5?/^.*\. /:/^$/,''),5);note(311,.2,.05,'triangle')}}
  for(const q of V.pl){q.t+=dt;q.age+=dt;q.at=Math.max(0,q.at-dt);q.hit=Math.max(0,q.hit-dt);q.pw=Math.max(0,q.pw-dt);if(q.nd){q.na+=dt;if(q.na>12&&q.na-dt<=12)this.say(V,AS202[q.nd][V.L5?1:e?0:1],4);continue}if(V.ph!=='go')continue;const G=GP202[q.k];q.cd-=dt*(q.pw>0?1.8:1);if(q.cd>0||!G.cd)continue;
   if(q.k==='dew'){q.cd=G.cd*(e?.85:1);q.at=.25;V.dr.push({x:X202(q.c)+(R()-.5)*1.1,z:Z202(q.r)+.75,y:1.6,g:.45,t:0});continue}
   const rows=q.k==='tri'?[q.r-1,q.r,q.r+1].filter(r=>r>=0&&r<5):[q.r];if(!V.zs.some(z=>!z.hap&&rows.includes(z.r)&&z.x>X202(q.c)-.3&&z.x<10.6)){q.cd=.15;continue}q.cd=G.cd;q.at=.25;for(const r of rows)this.shot(V,q,r,q.k);note(q.k==='min'?740:587,.05,.018,'triangle')}
  for(const s of V.st){s.x+=dt*10;const z0=V.zs.filter(z=>!z.hap&&z.r===s.r&&Math.abs(z.x-s.x)<.55)[0];if(s.z0!==s.z&&s.x0==null)s.x0=s.x;if(z0){s.x9=1;this.hurt(S,V,z0,s.d*(s.k==='min'?.8:1),s.k==='min')}else if(s.x>12.5)s.x9=1}V.st=V.st.filter(s=>!s.x9);
  // the zombies
  for(const z of V.zs){if(z.hap){z.hap+=dt;if(z.hap>1.3)z.x+=dt*4.2;if(z.x>14)z.x9=1;continue}if(V.ph!=='go')continue;const c=V.pl.find(q=>q.r===z.r&&z.x-X202(q.c)<1.15&&z.x-X202(q.c)>-.5),sl=z.sl>0?.5:1;
   if(c){c.hp-=dt*(z.k==='big'?2.6:z.k==='run'?.8:1.1)*sl*(e?.7:1);c.hit=.1;if((z.mu=(z.mu||0)-dt)<0){z.mu=.7;fx100('munch',.22)}if(c.hp<=0){c.x9=1;tPuff(X202(c.c),.8,Z202(c.r),6);note(220,.15,.04,'triangle')}}
   else z.x-=dt*({run:1.15,big:.36,pot:.5}[z.k]||.52)*(e?.85:1)*(1+Math.min(.3,V.lv*.02))*sl;
   const s=V.sp[z.r];if(z.x<-9.1&&!s.on&&s.x<0){s.on=1;this.say(V,'The sheep helps! It can do that once.',2.4);squeak9(5,.06);note(330,.25,.05,'sawtooth')}
   if(z.x<-11.3){z.x9=1;V.hh--;V.sh98=.15;fx100('bonk',.5);this.say(V,V.hh>0?`One got in! ${V.hh} ${V.hh>1?'hearts':'heart'} left.`:'They are having dinner in your kitchen!',3)}}
  V.pl=V.pl.filter(q=>!q.x9);V.zs=V.zs.filter(z=>!z.x9);
  for(const s of V.sp)if(s.on&&s.x<15){s.x+=dt*11;const r=V.sp.indexOf(s);for(const z of V.zs)if(!z.hap&&z.r===r&&Math.abs(z.x-s.x)<1.3)this.hurt(S,V,z,999)}
  for(const s of V.sp)if(s.x>=15)s.x=99;
  if(V.ph==='go'){if(V.hh<=0){V.ph='end';V.T=0;V.win=0;this.say(V,'They got in! Try that garden again.',6);fx100('lose',.35)}else if(!V.q.length&&V.zs.every(z=>z.hap)){V.ph='end';V.T=0;V.win=1;PF.gd202=V.lv+1;S.stars+=4+V.hh;keep();for(const p of A)p.ch=99;win75(S,5);const w=V.lv===1?'Mint Puff':V.lv===2?'Tulip Trio':'';this.say(V,w?`You did it! New plant: ${w}!`:'You did it! The garden is safe!',8)}}},
 take(S,V,d,self){if(d.x9)return;d.x9=1;V.co=Math.min(99,V.co+1);note(self?784:988,.07,.03,'sine');V.pc=.3},
 cam(V){const a=(DV.w||16)/(DV.h||9);V.c.x=-1.6;V.c.d=Math.max(24.5,14.4/(.3057*a));V.c.z=a>1.6?-1.9:-1.2},
 // ---- fingers. Drag from the tray, or tap it and then tap the garden
 cell(x,y){let b=null,m=1e9;const[x0]=GFX.spotR(X202(3),.3,0),[x1]=GFX.spotR(X202(4),.3,0),w=Math.abs(x1-x0);for(let c=0;c<8;c++)for(let r=0;r<5;r++){const[a,d]=GFX.spotR(X202(c),.5,Z202(r)),q=Math.hypot(a-x,(d-y)*1.15);if(q<m){m=q;b=[c,r]}}return m<w*.75?b:null},
 down(S,V,id,x,y){const b=V.btn.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);if(b){fx100('tap',.4);V.sel=V.sel===b.k?null:b.k;V.dg={id,k:b.k,x,y,x0:x,y0:y,mv:0};return}
  for(const d of V.dr){const[a,c]=GFX.spotR(d.x,d.y+.2,d.z);if(Math.hypot(a-x,c-y)<30){this.take(S,V,d);return}}
  const c=this.cell(x,y);if(c&&V.sel){const s=V.sel;if(this.act(S,V,s,c[0],c[1],V.f[0])&&!(GP202[s]&&V.co>=GP202[s].c))V.sel=null}else if(c){const q=this.at(V,...c);if(q?.nd)this.say(V,AS202[q.nd][V.e5?(V.L5?1:0):V.L5?2:1],4);else if(!V.sel&&!q)this.say(V,'Pick a plant first!',1.6)}},
 move(S,V,id,x,y){const d=V.dg;if(!d||d.id!==id){return}d.x=x;d.y=y;if(Math.hypot(x-d.x0,y-d.y0)>12)d.mv=1;if(d.mv){const c=this.cell(x,y);V.hv=c?[...c,GT202.includes(d.k)?!!this.at(V,...c)?.nd:!this.at(V,...c)&&V.co>=GP202[d.k].c]:null}},
 up(S,V,id,no){const d=V.dg;if(!d||d.id!==id)return;V.dg=null;V.hv=null;if(no||!d.mv)return;V.sel=null;const c=this.cell(d.x,d.y);if(c)this.act(S,V,d.k,c[0],c[1],V.f[0])},
 hud(x,w,h,S,V,u,A){const ks=w/DV.w,o=V.me9!=null,z=50*u,X0=78*u,Y0=7*u,B=[];const need=V.pl.some(q=>q.nd);
  // drops, like coins
  V.pc=Math.max(0,(V.pc||0)-.016);pill75(x,X0,Y0,58*u,z,'#2f5f8ae8');dr7(x,src7('g2drop'),X0+15*u,Y0+1*u,(28+V.pc*16)*u);word87(x,V.co,X0+29*u,Y0+38*u,19*u,'#ffffff',null);
  const me=V.f.find(p=>p.c===(o?V.me9:V.lc?.[0])),all=[...V.av,...GT202],slot=(k,X,hot)=>{const t=GT202.includes(k),on=V.sel===k||V.dg?.k===k||me?.cu&&all[me.se||0]===k,c=GP202[k]?.c,ok=t||V.co>=c;RR(on?'#ffd23d':t?(hot?'#ffe9f2':'#d9c8dce0'):'#fff6e6',X,Y0,z,z,11*u);x.setLineDash([4*u,3*u]);x.lineWidth=1.8*u;x.strokeStyle=t?'#c77aa8':'#8fb56a';x.beginPath();x.roundRect(X+3*u,Y0+3*u,z-6*u,z-6*u,9*u);x.stroke();x.setLineDash([]);x.globalAlpha=ok&&(!t||hot)?1:.45;const s=hot&&t?1+Math.sin(S.t*6)*.06:1,q=(t?40:36)*u*s;dr7(x,src7('g2'+k),X+z/2-q/2,Y0+(t?z/2:20*u)-q/2,q);x.globalAlpha=1;if(c){dr7(x,src7('g2drop'),X+8*u,Y0+z-16*u,13*u);word87(x,c,X+z/2+7*u,Y0+z-9*u,14*u,ok?'#2f5f8a':'#b0506a',null)}B.push({k,x:X/ks,y:Y0/ks,w:z/ks,h:z/ks})};
  V.av.forEach((k,i)=>slot(k,X0+64*u+i*(z+5*u),0));GT202.forEach((k,i)=>slot(k,w-(3-i)*(z+5*u)-9*u,need));if(!o)V.btn=B;
  // how far the night is, and the hearts of the house
  const L=V.av.length,X1=X0+70*u+L*(z+5*u),X2=w-3*(z+5*u)-20*u,W=X2-X1;if(W>60*u){const k=1-(V.q.length/V.N);pill75(x,X1,Y0+4*u,W,17*u,'#3a5a34d0');RR('#8fe07a',X1+4*u,Y0+8*u,Math.max(9*u,(W-8*u)*k),9*u,4*u);for(let i=0;i<3;i++){x.globalAlpha=i<V.hh?1:.25;dr7(x,src7('xAhea'),X1+W/2+(i-1.5)*19*u,Y0+26*u,18*u)}x.globalAlpha=1}
  // a little bubble over the one that needs help. For the smallest it shows what
  for(const q of V.pl)if(q.nd){const[a,b]=GFX.spot(X202(q.c),q.nd==='sun'?3.4:2.5,Z202(q.r)),r=17*u*(1+Math.sin(S.t*5)*.06);x.fillStyle='#ffffff';x.strokeStyle='#e0608f';x.lineWidth=3*u;x.beginPath();x.arc(a,b-r*.4,r,0,7);x.fill();x.stroke();if(V.e5&&!V.L5||q.na>14)dr7(x,src7('g2'+q.nd),a-r*.8,b-r*1.2,r*1.6);else word87(x,'?',a,b-r*.35,23*u,'#e0608f',null)}
  const d=V.dg;if(d?.mv&&!o){const q=64*u;dr7(x,src7('g2'+d.k),d.x*ks-q/2,d.y*ks-q*.85,q)}
  if(V.bg>0){x.globalAlpha=Math.min(1,V.bg);word87(x,'Here they all come!',w/2,h*.42,38*u,'#fff6e6','#5a2f58');x.globalAlpha=1}
  const t=V.nt5?.s||(V.ph==='go'&&!V.pl.length?'Drag a Dew Bush and a Button Bloom into the garden!':me?.cu?GP202[all[me.se||0]]?.n||'':'');if(t&&!(V.bg>0&&t==='Here they all come!')){let f=17*u;x.font=`800 ${f}px 'Baloo 2',ui-rounded,sans-serif`;let m=x.measureText(t).width;if(m>w*.8){f*=w*.8/m;m=w*.8}pill75(x,w/2-m/2-15*u,h-37*u,m+30*u,29*u,'#4a2050e8');word87(x,t,w/2,h-21.5*u,f,'#fff6e6',null)}
  if(V.hm.length>1)tag75(x,V,S,2.6)}};
{const ok=()=>D?.team&&TM?.st===7&&TM.ph==='play'&&TM.vs?.kd==='gard'&&TM.vs.ph==='go'&&!PZ9&&!sn9,G=Q76.gard;
 dc.addEventListener('pointerdown',e=>{if(!ok()||e.button)return;e.preventDefault();if(!ac)try{ac=new AudioContext()}catch{}try{dc.setPointerCapture(e.pointerId)}catch{}G.down(TM,TM.vs,e.pointerId,...pt46(e))});
 addEventListener('pointermove',e=>{if(ok())G.move(TM,TM.vs,e.pointerId,...pt46(e))});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(ok())G.up(TM,TM.vs,e.pointerId,n==='pointercancel')});
 setInterval(()=>{const on=!!(D?.team&&TM?.st===7&&TM.ph==='play'&&TM.vs?.kd==='gard');if(document.body.classList.contains('gd202')!==on)document.body.classList.toggle('gd202',on)},120);
 const c=document.createElement('style');c.textContent='body.gd202 :is(#w4,#sw79,#sw43,#ho138){display:none!important}';document.head.append(c)}
