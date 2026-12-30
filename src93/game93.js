// ======== GANYMEDE: MINI GOLF (Joe, 29 Dec 2026). Pull back anywhere, let go, and your yarn ball rolls. Nine little holes, all our own.
// Own move: tap while it rolls and the ball HOPS, over a fence, a puddle or the windmill's arms.
// Everybody plays at the same time with a ball of their own, so nobody ever waits. A splash only puts you back where you were
const GC93=1.5,GW93=22,GH93=10,gx93=c=>(c-(GW93-1)/2)*GC93,gz93=r=>(r-(GH93-1)/2)*GC93,RB93=.42,
 // each hole: rugs [x,y,w,h], puddles, sand, fences you can hop, bouncy buttons, start, cup, par, moving things
 GL93=[
 {n:'First Putt',par:2,f:[[2,3,18,4]],b:[4,4.5],c:[17,4.5],o:[]},
 {n:'Round the Corner',par:3,f:[[2,1,5,8],[2,6,18,3]],b:[4,2],c:[17.5,7],o:[[9.5,7]]},
 {n:'Duck Pond',par:3,f:[[2,2,18,6]],w:[[9,2,2,6]],b:[4,4.5],c:[17,4.5],o:[[14,3],[14,6]],hop:1},
 {n:'Windmill',par:3,f:[[2,3,7,4],[9,4,4,2],[13,2,7,6]],b:[3.6,4.5],c:[17.5,4.5],o:[],m:[{k:'mill',x:10.5,z:4.5,r:1.9,w:1.15}]},
 {n:'Crooked Street',par:4,f:[[2,1,4,8],[6,6,4,3],[9,1,4,8],[13,1,4,3],[16,1,4,8]],b:[3.5,2],c:[17.5,7.5],o:[]},
 {n:'Trolley Time',par:3,f:[[2,2,18,6]],b:[4,4.5],c:[17.5,4.5],o:[[14.5,2.6],[14.5,6.4]],m:[{k:'trol',x:10.5,z:4.5,w:1.6,d:4.4,ax:'z',am:5,sp:.75}]},
 {n:'Sandy Beach',par:4,f:[[2,1,18,8]],s:[[7,1,4,5],[13,4,3,5]],w:[[7,7,4,2]],b:[3.6,7],c:[18,7],o:[[11.6,3]]},
 {n:'Button Bounce',par:3,f:[[2,1,18,8]],b:[3.6,4.5],c:[18,4.5],h:[[15,2.6,.5,4.8]],o:[[8,3],[8,6],[10.5,4.5],[13,2.6],[13,6.4]]},
 {n:'The Big Bridge',par:4,f:[[2,2,5,6],[7,4,8,2],[15,2,5,6]],b:[3.6,4.5],c:[18,4.5],o:[],w:[],h:[[8.7,4,.4,2]],m:[{k:'mill',x:11.8,z:4.5,r:1.7,w:-1.3}],br:1}],
 ins93=(l,c,r)=>(l||[]).some(q=>c>=q[0]-.5&&c<q[0]+q[2]-.5&&r>=q[1]-.5&&r<q[1]+q[3]-.5),
 cel93=(L,x,z)=>[x/GC93+(GW93-1)/2,z/GC93+(GH93-1)/2],
 hole93=i=>{const q=GL93[i],G=[];for(let r=0;r<GH93;r++){G.push([]);for(let c=0;c<GW93;c++)G[r].push(ins93(q.f,c,r)?1:0)}const p=([a,b])=>[gx93(a),gz93(b)];return{...q,i,G,B:p(q.b),C:p(q.c),O:(q.o||[]).map(p),F:(q.h||[]).map(([x,y,w,h])=>({x:gx93(x+w/2-.5),z:gz93(y+h/2-.5),w:w*GC93/2,d:h*GC93/2})),M:(q.m||[]).map(m=>({...m,X:gx93(m.x),Z:gz93(m.z)}))}},
 // where a moving thing is at time t
 mov93=(m,t)=>m.k==='mill'?{x:m.X,z:m.Z,a:t*m.w}:{x:m.X,z:m.Z+Math.sin(t*m.sp)*m.am*GC93,a:0},
 // one small step of a rolling ball. The same rules for everybody, and for the plushies that play by themselves
 step93=(L,b,t,dt,q)=>{b.x+=b.vx*dt;b.z+=b.vz*dt;if(b.y>0||b.vy>0){b.vy-=26*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.vy=b.vy<-5?-b.vy*.25:0;if(q)q.land=1}}
  const c=Math.round(b.x/GC93+(GW93-1)/2),r=Math.round(b.z/GC93+(GH93-1)/2);let hit=0;
  const box=(x,z,w,d)=>{const X=clamp(b.x,x-w,x+w),Z=clamp(b.z,z-d,z+d);let dx=b.x-X,dz=b.z-Z,e=Math.hypot(dx,dz);if(e>=RB93)return 0;if(e<1e-4){const a=w-Math.abs(b.x-x),f=d-Math.abs(b.z-z);if(a<f){dx=Math.sign(b.x-x)||1;dz=0;e=1;b.x=x+dx*(w+RB93)}else{dz=Math.sign(b.z-z)||1;dx=0;e=1;b.z=z+dz*(d+RB93)}}else{dx/=e;dz/=e;b.x=X+dx*RB93;b.z=Z+dz*RB93}const v=b.vx*dx+b.vz*dz;if(v<0){b.vx-=dx*v*1.78;b.vz-=dz*v*1.78;hit=Math.max(hit,-v)}return 1};
  for(let i=r-1;i<=r+1;i++)for(let j=c-1;j<=c+1;j++)if(!L.G[i]?.[j])box(gx93(j),gz93(i),GC93/2,GC93/2);
  if(b.y<.55)for(const f of L.F)box(f.x,f.z,f.w,f.d);
  if(b.y<.9)for(const[x,z]of L.O){const dx=b.x-x,dz=b.z-z,e=Math.hypot(dx,dz)||.01,R1=RB93+.62;if(e<R1){b.x=x+dx/e*R1;b.z=z+dz/e*R1;const v=(b.vx*dx+b.vz*dz)/e;if(v<0){const s=Math.min(17,-v*.95+4.5);b.vx+=dx/e*(-v+s);b.vz+=dz/e*(-v+s);hit=9;if(q)q.bmp=[x,z]}}}
  for(const m of L.M){const p=mov93(m,t);if(m.k==='trol'){if(box(p.x,p.z,m.w*GC93/2,m.d/2)){b.vz+=Math.cos(t*m.sp)*m.am*m.sp*.25}}else if(b.y<.8)for(const s of[0,1]){const a=p.a+s*Math.PI/2,ux=Math.cos(a),uz=Math.sin(a),dx=b.x-p.x,dz=b.z-p.z,k=clamp(dx*ux+dz*uz,-m.r,m.r),ex=dx-ux*k,ez=dz-uz*k,e=Math.hypot(ex,ez)||.01,R1=RB93+.16;if(e<R1){const nx=ex/e,nz=ez/e;b.x=p.x+ux*k+nx*R1;b.z=p.z+uz*k+nz*R1;const sx=-uz*k*m.w,sz=ux*k*m.w,v=(b.vx-sx)*nx+(b.vz-sz)*nz;if(v<0){b.vx-=nx*v*1.6;b.vz-=nz*v*1.6;hit=Math.max(hit,3)}}}}
  const cc=b.x/GC93+(GW93-1)/2,rr=b.z/GC93+(GH93-1)/2,sand=b.y<=.05&&ins93(L.s,cc,rr);let v=Math.hypot(b.vx,b.vz);if(b.y<=.05){const d=(sand?11:1.7)*dt+v*(sand?2.4:.62)*dt,k=v>0?Math.max(0,v-d)/v:0;b.vx*=k;b.vz*=k;v*=k}
  if(q)q.hit=hit;const dc=Math.hypot(b.x-L.C[0],b.z-L.C[1]);if(b.y<.35){if(dc<(q?.big??.72)&&v<(q?.vm??11))return 2;if(dc<1.7&&v<6){b.vx+=(L.C[0]-b.x)*dt*5;b.vz+=(L.C[1]-b.z)*dt*5}}
  if(!q?.fl&&b.y<=.02&&(ins93(L.w,cc,rr)))return 3;return v<.22&&b.y<=0&&b.vy===0?1:0},
 V093=p=>4.5+p*17.5;
Q76.golf={seed:20,ic:'x9glf',
 set(S){const V=S.vs;V.li=(PF.gf93||0)%GL93.length;Object.assign(V,{tot:0,ptot:0,c:{x:0,y:2,z:0,d:30},tm:0});this.fresh(S)},
 fresh(S){const V=S.vs;V.L=hole93(V.li);V.wt=0;V.bw={}},
 seat(S,p,i){const L=S.vs.L;Object.assign(p,{b:{x:L.B[0],z:L.B[1]+(i?(i%2?1:-1)*Math.min(1.1,(i+1>>1)*.95):0),y:0,vx:0,vz:0,vy:0},lx:0,lz:0,an:Math.PI/2,pw:0,ag:0,rl:0,n93:0,hu:0,in93:0,sw93:0,sp93:0,ro:0,ht:0,on:1,run:0,yaw:Math.PI/2,tr:[],th:1+R()*1.5,sm:null});p.wet93=0;p.hj=0;p.lx=p.b.x;p.lz=p.b.z;p.x=p.b.x-1;p.z=p.b.z-.2;p.y=0},
 shoot(S,V,p,an,pw){if(p.rl||p.in93||V.ph!=='go'||p.sp93>0)return;pw=clamp(pw,.05,1);p.an=an;p.lx=p.b.x;p.lz=p.b.z;p.rl=1;p.hu=0;p.n93++;p.sw93=.35;const v=V093(pw);p.b.vx=Math.sin(an)*v;p.b.vz=Math.cos(an)*v;p.ag=0;p.pw=0;p.rt=0;V.st93=1;note(330+pw*220,.09,.06,'triangle');nz52(.06,.08,900);if(!bt20(p.c))V.tot++},
 hop(p){if(!p.rl||p.hu||p.b.y>0||p.in93)return 0;p.hu=1;p.b.vy=8.6;p.b.y=.01;note(523,.09,.05,'sine');note(784,.12,.04,'sine');tPuff(p.b.x,.3,p.b.z,8);V093.h=1;if(TM.vs)TM.vs.hp93=1;return 1},
 tick(S,V,dt){const A=V.f,L=V.L,hu=A.filter(p=>!bt20(p.c));if(V.ph==='in'){if(V.T>.4){V.ph='go';V.T=0;V.st93=0}}V.tm+=dt;const e=yR();
  for(const p of A){const b=p.b,bot=bt20(p.c),me=own40(p.c),I=rem21(p.c)?me:IN4[Math.max(0,V.lc.indexOf(p.c))],H=bot?0:I?.h;p.sw93=Math.max(0,p.sw93-dt);p.run=0;
   if(p.sp93>0){p.sp93-=dt;if(p.sp93<=0){b.x=p.lx;b.z=p.lz;b.y=2.2;b.vy=0;b.vx=b.vz=0;p.sp93=0;p.drp=1;tPuff(b.x,1,b.z,12,1)}}
   else if(p.drp){b.vy-=26*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.vy=0;p.drp=0;note(262,.08,.04,'triangle')}}
   else if(p.rl){if(p.ja||p.bo||p.hj&&p.rt>=p.hj){p.hj=0;this.hop(p)}const q={big:e?1:.78,vm:e?14:11.5,fl:p.wet93>2||p.n93>L.par+3};if(q.fl&&b.y<=0&&L.F.some(f=>Math.abs(b.z-f.z)<f.d+.3&&(f.x-b.x)*b.vx>0&&Math.abs(b.x-f.x)<f.w+.9+Math.abs(b.vx)*.12)){b.vy=8;b.y=.01;b.vx=Math.sign(b.vx)*Math.max(5.5,Math.abs(b.vx));note(523,.09,.05,'sine')}let r=0;for(let k=0;k<6&&!r;k++){r=step93(L,b,V.tm+k*dt/6,dt/6,q);if(q.hit>2.2&&(p.hs||0)<=0){p.hs=.09;note(q.bmp?700+R()*300:190,.07,Math.min(.07,.02+q.hit*.005),'triangle');if(q.bmp){V.bw[q.bmp.join()]=1;S.stars++;tPuff(b.x,.5,b.z,10,1);q.bmp=null}else tPuff(b.x,.4,b.z,3)}}
     p.hs=(p.hs||0)-dt;p.rt+=dt;p.ro+=Math.hypot(b.vx,b.vz)*dt/RB93;if(p.rt>14)r=r||1;
     p.tr.unshift([b.x,b.y,b.z]);if(p.tr.length>26)p.tr.length=26;
     if(r===2){p.rl=0;p.in93=.01;p.ch=1.8;b.x=L.C[0];b.z=L.C[1];b.vx=b.vz=0;const u=p.n93-L.par;if(!bot){S.stars+=u<0?5:u===0?3:2;V.wrd={s:p.n93===1?'Hole in one!':u<0?'Under par!':u===0?'Par!':'In the cup!',t:0};say87(V.wrd.s)}nt75([523,659,784,1047],.06,75);tPuff(b.x,1,b.z,34,1)}
     else if(r===3){p.rl=0;p.sp93=.75;p.tr=[];if((p.wet93=(p.wet93||0)+1)===3&&!bot){V.wrd={s:'Duck will help you!',t:-.8};say87('Duck will help you across!')}nt75([392,294,220],.055,70,'sine');for(let i=0;i<3;i++)tPuff(b.x+(R()-.5),.3,b.z,12);giggle(p.c&1)}
     else if(r===1){p.rl=0;b.vx=b.vz=0;p.th=1+R()*1.2;p.sm=null;p.tr=[]}}
   else if(!p.in93&&V.ph==='go'){if(bot)this.bot(S,V,p,dt);else if(!p.dg93){const m=Math.hypot(p.ix||0,p.iz||0);
      // stick and button: point with the stick, hold the button to wind up, let go to putt
      if(m>.35&&!p.wd){const a=Math.atan2(p.ix,p.iz),d=Math.atan2(Math.sin(a-p.an),Math.cos(a-p.an));p.an+=d*Math.min(1,dt*9);p.ag=1}if((p.ja||p.bo)&&!p.wd){p.wd=.001;p.ag=1}if(p.wd){p.wd+=dt;p.pw=.08+.92*Math.abs(Math.sin(p.wd*1.25));if(!H&&p.wd>.12){const w=p.pw;p.wd=0;this.shoot(S,V,p,p.an,w)}}}}
   p.ja=p.bo=0;if(p.in93)p.in93+=dt;
   // your plushie walks over to stand by the ball
   const a=p.an,sd=p.in93?[Math.sin(p.c*2.1)*2,1.3+(p.c%2)*.5]:[-Math.sin(a)*1.15-Math.cos(a)*.4,-Math.cos(a)*1.15+Math.sin(a)*.4],X=b.x+sd[0],Z=b.z+sd[1],dx=X-p.x,dz=Z-p.z,d=Math.hypot(dx,dz),go=!p.rl||p.rt>.7;if(go&&d>.08&&!p.sp93){const s=Math.min(d,Math.max(7,d*3)*dt);p.x+=dx/d*s;p.z+=dz/d*s;p.run=d>.5?1:0;if(d>.5)p.yaw=Math.atan2(dx,dz)}if(!p.run)p.yaw=p.in93?0:p.rl?Math.atan2(b.x-p.x,b.z-p.z):a}
  for(const k in V.bw)V.bw[k]=Math.max(0,V.bw[k]-dt*2.2);if(V.wrd&&(V.wrd.t+=dt)>1.7)V.wrd=null;
  if(V.ph==='go'){const l=hu.filter(p=>!NZ.on[p.c]);if(l.some(p=>p.in93))V.wt+=dt;if(l.length&&l.every(p=>p.in93>1.7)||V.wt>45){V.ph='pic';V.T=0;V.ptot+=L.par*Math.max(1,l.length);for(const p of A)p.ch=1.5}}
  if(V.ph==='pic'&&V.T>.7){if(V.li<GL93.length-1){V.li++;PF.gf93=V.li;keep();this.fresh(S);S.seed++;V.ph='in';V.T=0;V.f.forEach((p,i)=>{const n=p.tn93=(p.tn93||0)+p.n93;this.seat(S,p,i);p.tn93=n;p.ch=0})}else{V.ph='end';V.T=0;PF.gf93=0;keep();for(const p of A){p.tn93=(p.tn93||0)+p.n93;p.ch=99}win75(S,10);setTimeout(()=>TM===S&&fw14(6),300);say87('You finished all nine holes!')}}},
 // a plushie that plays by itself imagines a few putts, a couple at a time, and takes the best one. Not always perfectly
 dist(L){if(L.D)return L.D;const D=L.G.map(r=>r.map(()=>99)),c=Math.round(GL93[L.i].c[0]),r=Math.round(GL93[L.i].c[1]),Q=[[r,c]];D[r][c]=0;while(Q.length){const[y,x]=Q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(L.G[y+a]?.[x+b]&&D[y+a][x+b]>D[y][x]+1){D[y+a][x+b]=D[y][x]+1;Q.push([y+a,x+b])}}return L.D=D},
 sim(L,b,an,pw,hp,t){const v=V093(pw),q={x:b.x,z:b.z,y:0,vy:0,vx:Math.sin(an)*v,vz:Math.cos(an)*v},o={};for(let k=0;k<900;k++){const T=k/90;if(hp>0&&T>=hp){hp=-1;q.vy=8.6;q.y=.01}const r=step93(L,q,t+T,1/90,o);if(r===2)return-5;if(r===3)return 60;if(r===1)break}const D=this.dist(L),y=clamp(Math.round(q.z/GC93+(GH93-1)/2),0,GH93-1),x=clamp(Math.round(q.x/GC93+(GW93-1)/2),0,GW93-1);return D[y][x]+Math.hypot(q.x-L.C[0],q.z-L.C[1])*.06},
 bot(S,V,p,dt){if((p.th-=dt)>0)return;const L=V.L,s=p.sm||={i:0,b:1e9,a:0,w:.5,h:0};for(let k=0;k<2&&s.i<44;k++,s.i++){const an=s.i<6?Math.atan2(L.C[0]-p.b.x,L.C[1]-p.b.z)+(R()-.5)*.12:R()*6.283,pw=.2+R()*.8,h=R()<(L.hop||L.F.length||L.M.length?.5:.1)?.12+R()*.7:0,v=this.sim(L,p.b,an,pw,h,V.tm);if(v<s.b)Object.assign(s,{b:v,a:an,w:pw,h})}p.an+=Math.atan2(Math.sin(s.a-p.an),Math.cos(s.a-p.an))*Math.min(1,dt*6);if(s.i>=44){const j=yR()?.09:.045;this.shoot(S,V,p,s.a+(R()-.5)*j,s.w);p.hj=s.h;p.sm=null;}},
 hud(x,w,h,S,V,u,A){const L=V.L,me=A.find(p=>V.lc?.[0]===p.c)||A[0];if(!me)return;font87(x,19*u);const t1=(V.li+1)+' of 9',t2='Par '+L.par,W1=x.measureText(t1).width+24*u,W2=x.measureText(t2).width+24*u,WW=W1+W2+62*u,X=w/2-WW/2;pill75(x,X,6*u,WW,32*u);word87(x,t1,X+W1/2,22*u,19*u,'#fff6e6',null);word87(x,t2,X+W1+W2/2,22*u,19*u,'#ffd23d',null);dr7(x,src7('x9glf'),X+W1+W2,9*u,26*u);nm76(x,me.n93,X+W1+W2+42*u,22*u,24*u);
  for(const p of A){const b=p.b;if(p.rl||p.in93||p.sp93>0||bt20(p.c)||V.ph!=='go'||!(p.ag||p.dg93))continue;const[a,c]=GFX.spot(b.x,.3,b.z);
    // the dotted line shows the way, and grows with the power
    const n=Math.round(4+p.pw*9);for(let i=1;i<=n;i++){const r=(i/n)*(1.6+p.pw*6.5)+.5,[X2,Y2]=GFX.spot(b.x+Math.sin(p.an)*r,.3,b.z+Math.cos(p.an)*r);x.fillStyle='#5a2f58';x.beginPath();x.arc(X2,Y2,(6.4-i/n*2)*u,0,7);x.fill();x.fillStyle=i/n>.75&&p.pw>.75?'#ff5f7a':'#ffe04d';x.beginPath();x.arc(X2,Y2,(4.8-i/n*2)*u,0,7);x.fill()}ring75(x,a,c,24*u,p.pw,5*u,p.pw>.75?'#ff5f7a':p.pw>.4?'#ffb02e':'#5fd08a')}
  const tip=s=>{const z=24*u;font87(x,z);const m=x.measureText(s).width,Y=h-30*u;pill75(x,w/2-m/2-18*u,Y-z*.8,m+36*u,z*1.6,'#5a2f58e0');word87(x,s,w/2,Y+1*u,z,'#fff6e6',null)};
  if(V.ph==='go'&&!me.in93){if(!V.st93&&V.li<2)tip('Pull back, then let go!');else if((L.hop||L.F.length)&&!V.hp93)tip('Tap while it rolls to hop!')}
  if(V.ph==='in'||V.ph==='go'&&V.T<1.3)word87(x,L.n,w/2,h*.24,36*u,'#fff6e6','#5a2f58',.22);if(V.wrd){const k=clamp(V.wrd.t*5,0,1);word87(x,V.wrd.s,w/2,h*.36,48*u*(k+Math.sin(k*3.14)*.3),'#ffd23d','#5a2f58',.24)}
  if(V.ph==='end'){word87(x,'All nine holes!',w/2,h*.2,42*u,'#ffd23d','#5a2f58',.24);const l=[...A].sort((a,b)=>a.tn93-b.tn93);if(l.length===1)word87(x,me.tn93+' putts',w/2,h*.33,30*u,'#fff6e6','#5a2f58',.22);else l.forEach((p,i)=>{const X3=w/2+(i-(l.length-1)/2)*62*u;dr7(x,fc7(p.k),X3-20*u,h*.27,40*u);nm76(x,p.tn93,X3,h*.27+52*u,24*u)})}
  if(A.length>1&&V.ph!=='end')tag75(x,V,S,2.6)}};
{const c=document.createElement('style');c.textContent='body.gf93 #dash #w4:not(.two) :is(.fz,.fs,.ja,.ca){display:none!important}';document.head.append(c);setInterval(()=>{const on=KD75()==='golf'&&TM.ph==='play';if(document.body.classList.contains('gf93')!==on)document.body.classList.toggle('gf93',on)},150);
 let q=null;const ok=()=>D?.team&&TM?.ph==='play'&&!PZ9&&KD75()==='golf'&&TM.loc!==2,me=()=>TM.vs.f.find(p=>p.c===TM.vs.lc?.[0]);
 dc.addEventListener('pointerdown',e=>{if(!ok()||q)return;const p=me();if(!p)return;e.preventDefault();if(!ac)try{ac=new AudioContext()}catch{}NZ.id[p.c]=0;if(p.rl){Q76.golf.hop(p);return}if(p.in93||p.sp93>0||TM.vs.ph!=='go')return;const[x,y]=pt46(e);q={id:e.pointerId,x,y};p.dg93=1;p.pw=0});
 addEventListener('pointermove',e=>{if(!q||e.pointerId!==q.id||!ok())return;const p=me();if(!p)return;const[x,y]=pt46(e),a=q.x-x,b=(q.y-y)/.86,m=Math.hypot(a,b);p.pw=clamp((m-10)/(Math.min(DV.w,DV.h)*.46),0,1);if(m>10){p.an=Math.atan2(a,b);p.ag=1}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(!q||e.pointerId!==q.id)return;q=null;const p=ok()&&me();if(!p)return;p.dg93=0;p.ag=0;if(n==='pointerup'&&p.pw>.04)Q76.golf.shoot(TM,TM.vs,p,p.an,p.pw);p.pw=0})}
