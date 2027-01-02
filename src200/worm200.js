// ======== WIGGLE WORMS, the big one (Joe, 2 Jan 2027): ten times more ice, a star that lets you run through everybody and take their beads, three lives,
// and if somebody's head touches your side, they pop and you play on. You come back whole, but the long body needs time to grow back. WORM200 is the old round, kept in Q76.worm0
Q76.worm0={...Q76.worm};
const WM200={LV:3,BD:400,CR:12,cap:120,
 free(V){let b=null,m=-1;for(let i=0;i<14;i++){const a=R()*6.283,r=Math.sqrt(R())*.85,x=Math.cos(a)*r*RX76,z=Math.sin(a)*r*RZ76;let d=1e9;for(const o of[...V.f,...V.cr]){if(o.dd>0||o.out)continue;d=Math.min(d,Math.hypot(o.x-x,o.z-z));for(let j=0;j<o.sg.length;j+=3)d=Math.min(d,Math.hypot(o.sg[j][0]-x,o.sg[j][2]-z))}if(d>m){m=d;b=[x,z]}}return b},
 mine:(V,p)=>(V.lc||[]).includes(p.c),hum:V=>V.f.filter(p=>!bt20(p.c)&&!NZ.on[p.c]),
 // a head that touches a side: every bead of the body falls out, and whoever wants them eats them
 pop(S,V,p,o){const n=Math.floor(p.len);p.sg.forEach((s,j)=>{if(j%(n>50?2:1)===0&&V.bd.length<this.BD+260)Q76.worm.bead(V,s[0]+(R()-.5)*.9,s[2]+(R()-.5)*.9,1)});tPuff(p.x,1,p.z,34,1);nt75([392,294,220],.06,60);p.tr=[];p.sg=[];p.sp=p.vy=p.y=0;p.zm=p.sw9=0;
  if(o&&!o.wm){o.ch=.8;S.stars++;if(this.mine(V,o)&&!this.mine(V,p))say87('Pop! They ran into you!')}
  if(p.wm){p.dd=3;return}giggle(p.c&1);p.lv--;p.gb=Math.max(p.gb||0,n);p.len=0;p.by=o;if(p.lv<=0)p.out=1;else p.dd=2.2;
  if(this.mine(V,p))say87(p.out?'Oh no! That was your last life. Cheer for your friends!':p.lv===2?'Pop! Two lives left!':'Pop! One life left!')},
 back(V,p){const[x,z]=this.free(V);Object.assign(p,{x,z,y:0,vy:0,sp:0,yaw:Math.atan2(-x,-z),tr:[],sg:[],len:p.wm?6+ri(5):5,iv:p.wm?1:yR()?4.5:3,dd:0,st:0,gt:0,cut:0,tg:null});tPuff(x,1,z,24,1);if(!p.wm){nt75([523,659,784],.05,70);squeak9(p.c,.06)}},
 // the star: falls somewhere near the players, never on top of one
 star(S,V,dt){const s=V.su;if(s){s.t+=dt;if(s.t>26){V.su=null;V.sn=6}return}if(V.f.some(p=>p.sw9>0)||(V.sn-=dt)>0)return;const H=this.hum(V).filter(p=>!p.out),q=H.length?H[ri(H.length)]:V.f[0];if(!q)return;const a=R()*6.283,r=14+R()*12;let x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;const k=in76(x,z,4);if(k>1){x/=Math.sqrt(k);z/=Math.sqrt(k)}V.su={x,z,t:0};V.sn=14+R()*16;nt75([784,988,1175,1568],.05,80);if(!mute)say87('A star! Who gets it?')}};
Object.assign(Q76.worm,{TT:180,
 set(S){const V=S.vs;Object.assign(V,{bd:[],cr:[],f:V.f||[],cl:this.TT,cc:0,ct:12,id:0,su:null,sn:9+R()*8,best:PF.wm76||0,c:{x:0,y:0,z:0,d:30}});for(let i=0;i<WM200.BD;i++)this.bead(V);for(let i=0;i<WM200.CR;i++)V.cr.push(this.crit(i))},
 crit:i=>{const a=i*2.4+.8,r=.42+(i%4)*.14;return{wm:1,c:-1-i,x:Math.cos(a)*r*RX76,z:Math.sin(a)*r*RZ76,y:0,yaw:a+3,sp:0,vy:0,len:6+(i*5)%13,tr:[],sg:[],st:0,iv:1,ch:0,sq:0,col:['#8fdcb4','#ffc27a','#d6c2ff','#ff9fb8'][i%4],w:R()*6,hp76:0,tg:null,dd:0}},
 bead(V,x,z,big,c){if(V.bd.length>WM200.BD+300)return;if(x==null){const a=R()*6.283,r=Math.sqrt(R())*.97;x=Math.cos(a)*r*RX76;z=Math.sin(a)*r*RZ76}const q=in76(x,z,1);if(q>1){const k=1/Math.sqrt(q);x*=k;z*=k}V.bd.push({x,z,c:c??ri(6),b:big?1:0,p:R()*6,id:V.id++,t:0})},
 seat(S,p,i){const a=i*2.4+1.57,r=i?8+(i%3)*4:0;Object.assign(p,{x:Math.cos(a)*r,z:Math.sin(a)*r*.8,y:0,yaw:a+Math.PI/2,sp:0,vy:0,len:8,tr:[],sg:[],iv:3,hp76:0,lv:WM200.LV,dd:0,out:0,gb:0,gt:0,mx:8,sw9:0,cut:0,by:null})},
 tick(S,V,dt){const A=V.f,W=[...A,...V.cr],go=V.ph==='go',up=p=>!(p.dd>0)&&!p.out;if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0;nt75([392,523,659],.05,90);if(!mute)say87('Eat beads and grow! Watch your nose!')}
  if(go){V.cl-=dt;if((V.ct-=dt)<=0){V.ct=12;V.cc=(V.cc+1+ri(5))%6;nt75([659,880],.045,80)}for(let i=0;i<4&&V.bd.length<WM200.BD;i++)if(R()<dt*9)this.bead(V);WM200.star(S,V,dt);
   const H=WM200.hum(V);if(H.length&&H.every(p=>p.out)){if((V.ov=(V.ov||0)+dt)>2.4)V.cl=0}else V.ov=0;
   // who was the longest at any moment of the round wears the crown, also when the last life is gone
   if(V.cl<=0){V.cl=0;V.ph='end';V.T=0;V.su=null;for(const p of A){if(p.out||p.dd>0){const m=Math.min(20,p.mx);if(p.out)WM200.back(V,p);p.out=p.dd=0;p.len=m}p.ch=99;p.sw9=0}V.wn=[...A].sort((a,b)=>b.mx-a.mx)[0];const n=Math.floor(V.wn?.mx||0);V.rec=n>(PF.wm76||0);if(V.rec){PF.wm76=n;keep()}V.c.x=V.wn?.x||0;V.c.z=V.wn?.z||0;win75(S,6)}}
  for(const p of W){if(p.wm){for(const k of['st','iv','ch'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6)}p.cut=Math.max(0,(p.cut||0)-dt);
   if(p.out){p.ja=p.bo=0;continue}if(p.dd>0){p.ja=p.bo=0;if((p.dd-=dt)<=0)WM200.back(V,p);continue}
   // the long body grows back, one bead at a time
   if(go&&p.gb>p.len&&(p.gt=(p.gt||0)+dt)>.9){p.gt=0;p.len++;p.sq=Math.max(p.sq,.15);if(p.len>=p.gb)p.gb=0}
   if(p.sw9>0){p.sw9=Math.max(0,p.sw9-dt);if(!p.sw9)note(392,.2,.05,'triangle')}
   let ix=p.ix||0,iz=p.iz||0;
   if(p.wm&&V.ph!=='in'){p.w-=dt;if(!p.tg||p.tg.off||p.w<0){p.w=2+R()*2;let b=null,m=1e9;for(const q of V.bd){const d=Math.abs(q.x-p.x)+Math.abs(q.z-p.z)+R()*6;if(d<m){m=d;b=q}}p.tg=b}if(p.tg){const dx=p.tg.x-p.x,dz=p.tg.z-p.z,d=Math.hypot(dx,dz)||1;ix=dx/d*.62;iz=dz/d*.62}
    const lx=p.x+Math.sin(p.yaw)*2,lz=p.z+Math.cos(p.yaw)*2;for(const o of W)if(o!==p&&up(o)&&Math.abs(o.x-p.x)+Math.abs(o.z-p.z)<60)for(let j=0;j<o.sg.length;j+=2){const s=o.sg[j],d=Math.hypot(s[0]-lx,s[2]-lz);if(d<1.7){ix+=(p.x-s[0])*.45;iz+=(p.z-s[2])*.45}}}
   const m=Math.min(1,Math.hypot(ix,iz)),mv=m>.15&&V.ph!=='in'&&V.ph!=='end'&&p.st<=0;
   if(mv){const w=Math.atan2(ix,iz),e=Math.atan2(Math.sin(w-p.yaw),Math.cos(w-p.yaw));p.yaw+=clamp(e,-1,1)*Math.min(1,dt*(p.wm?4:7))}
   p.zm=Math.max(0,(p.zm||0)-dt);if(p.bo&&go){if(p.zm<=.1&&p.len>5){p.zm=.9;if(!(p.sw9>0)){p.len-=1;const s=p.sg[p.sg.length-1];if(s)this.bead(V,s[0],s[2])}p.sq=.5;nt75([262,392,523],.045,45)}else if(p.len<=5)note(190,.07,.03,'triangle')}p.bo=0;
   if(p.ja&&go&&p.y<=0){p.vy=9.5;p.sq=.4;squeak9(p.c,.05)}p.ja=0;
   p.sp+=((p.st>0?0:p.zm>0?13:mv?(p.wm?4.4:p.sw9>0?9.5:7.6)*Math.max(.45,m):0)-p.sp)*Math.min(1,dt*6);p.run=p.sp>1;
   p.x+=Math.sin(p.yaw)*p.sp*dt;p.z+=Math.cos(p.yaw)*p.sp*dt;p.vy-=24*dt;p.y+=p.vy*dt;if(p.y<=0){if(p.vy<-6)p.sq=.4;p.y=0;p.vy=0}
   const q=in76(p.x,p.z,1);if(q>1){const k=1/Math.sqrt(q);p.x*=k;p.z*=k}
   if(go)for(const b of V.bd)if(!b.off&&p.y<1.3&&Math.abs(b.x-p.x)<1.6&&Math.hypot(b.x-p.x,b.z-p.z)<1.25+b.b*.3){b.off=1;const hit=b.c===V.cc&&!p.wm,g=hit?3:1;p.len=Math.min(p.wm?18:WM200.cap,p.len+g);if(!p.wm&&!(bt20(p.c)&&!WM200.mine(V,p))){note(NOTES[Math.floor(p.len)%8]*(hit?2:1),.09,.035);if(hit){p.ch=.35;tPuff(b.x,1,b.z,10,1);S.stars++}}}
   const s=V.su;if(go&&s&&s.t>.5&&!p.wm&&Math.hypot(s.x-p.x,s.z-p.z)<1.9){V.su=null;p.sw9=yR()?13:10;p.ch=.8;fx100('win',.5);tPuff(s.x,1.5,s.z,40,1);if(!mute)say87('Star power! Run through everybody!')}
   this.body(p);if(!p.wm)p.mx=Math.max(p.mx||0,Math.floor(p.len))}
  V.bd=V.bd.filter(b=>!b.off);for(const b of V.bd)b.t+=dt;
  if(go)for(const p of W){if(!up(p)||p.st>0)continue;const star=p.sw9>0;if(!star&&p.iv>0)continue;let hit=null;
   for(const o of W){if(o===p||!up(o)||hit)continue;if(star){
     // run right through: everything behind the nose comes along with you
     if(o.cut>0)continue;let j=Math.hypot(o.x-p.x,o.z-p.z)<1.4?0:-1;if(j<0)for(let i=0;i<o.sg.length;i++)if(Math.hypot(o.sg[i][0]-p.x,o.sg[i][2]-p.z)<1.15){j=i;break}if(j<0)continue;const k=Math.max(3,j),n=Math.floor(o.len)-k;o.cut=.5;if(n<=0)continue;o.len=k;o.gb=0;o.sq=.7;p.len=Math.min(WM200.cap,p.len+n);p.ch=.5;S.stars++;tPuff(p.x,1,p.z,22,1);nt75([523,659,784,1047],.05,40);V.ps200=[...(V.ps200||[]),{x:p.x,z:p.z,n,t:0}].slice(-6);continue}
    for(let j=0;j<o.sg.length;j++){const s=o.sg[j];if(Math.abs(s[0]-p.x)<.86&&Math.hypot(s[0]-p.x,s[2]-p.z)<.86&&Math.abs(s[1]-p.y)<.85){hit=o;break}}}
   if(hit)WM200.pop(S,V,p,hit)}
  for(const q of V.ps200||[])q.t+=dt;V.ps200=(V.ps200||[]).filter(q=>q.t<1.2);
  V.ld=A.length>1||V.ph==='end'?[...A].filter(up).sort((a,b)=>V.ph==='end'?b.mx-a.mx:b.len-a.len)[0]:null;
  // the picture stays with whoever plays on this phone. Two on one phone stay together
  const L=A.filter(p=>WM200.mine(V,p));if(L.length>1&&up(L[0])&&up(L[1])){const[a,b]=L,dx=b.x-a.x,dz=b.z-a.z,k=Math.max(Math.abs(dx)/34,Math.abs(dz)/20);if(k>1){const q=(1-1/k)/2;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  this.cam(V.c,V,L,dt)},
 cam(c,V,L,dt){if(!c.go)c.snap=1;const up=p=>!(p.dd>0)&&!p.out;let P=V.ph==='end'&&V.wn?[V.wn]:L.filter(up);if(!P.length){const p=L[0],o=p?.out?V.ld||V.f.find(up)||V.cr.find(up):null;P=[o||{x:p?.x||0,z:p?.z||0,len:8}]}const far=Math.hypot(P[0].x-c.x,P[0].z-c.z)>45;if(far)c.go=0;fit75({c},P.map(p=>[p.x,p.z]),dt,{ax:'z',min:V.ph==='end'?20:25+Math.min(11,Math.max(...P.map(p=>p.len||0))*.14),py:6,px:8})},
 hud(x,w,h,S,V,u,A){const f=26*u,W=f*3.9,X=w/2-W/2,ids=V.me9!=null?[V.me9]:V.lc||[],L=V.f.filter(p=>ids.includes(p.c));pill75(x,X,6*u,W,f+8*u);ring75(x,X+f*.75,10*u+f/2,f*.36,V.cl/this.TT,4.5*u,V.cl<15?'#ff7a5c':'#ffd23d');
  const a=X+f*2,b=10*u+f/2,r=f*(.4+(V.ct>11.3?.18*Math.sin((12-V.ct)*4.5):0));x.fillStyle=cl76[V.cc];x.strokeStyle='#fff6e6';x.lineWidth=3*u;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke();nm75(x,3,X+f*3.15,b,f*.95);
  // three lives
  L.forEach((p,j)=>{const z=19*u,X1=w/2+(j-(L.length-1)/2)*z*4.2;for(let i=0;i<WM200.LV;i++){x.globalAlpha=i<p.lv?1:.22;dr7(x,src7('xAhea'),X1+(i-1.5)*z*1.05,f+18*u,z)}x.globalAlpha=1;if(L.length>1){x.fillStyle=p.col;x.beginPath();x.arc(X1-z*2,f+18*u+z/2,5*u,0,7);x.fill()}});
  const c=V.c,near=p=>Math.abs(p.x-c.x)<c.d*.9&&Math.abs(p.z-c.z)<c.d*.75;
  for(const p of V.f){if(p.out||p.dd>0||!near(p))continue;const[a,b]=GFX.spot(p.x,p.y+3.5,p.z);nm76(x,p.len,a,b,26*u*(1+p.sq*.3));if(p.sw9>0)ring75(x,a,b-26*u,11*u,p.sw9/13,5*u,'#ffd23d')}if(V.f.length>1)tag75(x,Object.assign(Object.create(V),{f:V.f.filter(p=>!p.out&&!(p.dd>0)&&near(p))}),S,4.6);
  for(const q of V.ps200||[]){if(!near(q))continue;const[a,b]=GFX.spot(q.x,2+q.t*3,q.z);x.globalAlpha=1-q.t/1.2;word87(x,'+'+q.n,a,b,30*u,'#ffd23d','#5a2f58');x.globalAlpha=1}
  // the whole ice, small: you, your friends, the others and the star
  const mw=104*u,mh=mw*RZ76/RX76,mx=w-mw/2-(V.f.length>1&&V.me9==null?84:14)*u,my=mh/2+12*u,at=(X,Z)=>[mx+X/RX76*mw*.47,my+Z/RZ76*mh*.47],dot=(X,Z,r,c,e)=>{const[a,b]=at(X,Z);x.beginPath();x.arc(a,b,r*u,0,7);x.fillStyle=c;x.fill();if(e){x.lineWidth=1.8*u;x.strokeStyle=e;x.stroke()}};
  x.fillStyle='#dff0fae0';x.strokeStyle='#5a2f58c8';x.lineWidth=4*u;x.beginPath();x.ellipse(mx,my,mw/2,mh/2,0,0,7);x.fill();x.stroke();for(const p of V.cr)if(!(p.dd>0))dot(p.x,p.z,2.2,p.col);for(const p of V.f)if(!p.out&&!(p.dd>0))dot(p.x,p.z,ids.includes(p.c)?5:4,p.col,ids.includes(p.c)?'#3a1a3c':'#ffffff');
  if(V.su){const[a,b]=at(V.su.x,V.su.z),z=(13+Math.sin(S.t*7)*3)*u;dr7(x,src7('xAsta'),a-z/2,b-z/2,z);
   // and an arrow to it at the edge of the picture
   const p=L.find(p=>!p.out&&!(p.dd>0));if(p&&!(Math.abs(V.su.x-c.x)<c.d*.55&&Math.abs(V.su.z-c.z)<c.d*.42)){const g=Math.atan2(V.su.z-p.z,V.su.x-p.x),px=w/2+Math.cos(g)*Math.min(w*.36,h*.66),py=h*.53+Math.sin(g)*h*.3,q=27*u*(1+Math.sin(S.t*6)*.07);x.save();x.translate(px,py);x.rotate(g);x.fillStyle='#fff6e6';x.beginPath();x.moveTo(q*1.05,0);x.lineTo(q*.5,-q*.42);x.lineTo(q*.5,q*.42);x.closePath();x.fill();x.restore();pill75(x,px-q*.66,py-q*.66,q*1.32,q*1.32,'#5a2f58e0');dr7(x,src7('xAsta'),px-q*.5,py-q*.5,q)}}
  const p=L[0],t=p&&V.ph==='go'?p.out?'Cheer for your friends!':p.dd>0?'You pop back in '+Math.ceil(p.dd)+'!':p.sw9>0?'Star power! Run through them!':p.gb>p.len&&p.iv>0?'Your body grows back!':V.T<7?'Eat beads! Keep your nose away from the others!':'':'';
  if(t){const z=17*u;x.font=`800 ${z}px 'Baloo 2',ui-rounded,sans-serif`;const q=x.measureText(t).width+30*u;pill75(x,w/2-q/2,f+44*u,q,28*u,p.sw9>0?'#e08a1ee8':'#4a2050e0');word87(x,t,w/2,f+59*u,z,'#fff6e6',null)}}});
// a joined friend has their own picture, so nobody has to stay close to anybody
function vworm200(q,e,dt,t){const S=TM,V=S.vs,p=vF(q.c);q.ap=0;if(!p)return;if(q.sv200!==V){q.sv200=V;q.sc200={x:p.x,y:0,z:p.z,d:28}}Q76.worm.cam(q.sc200,V,[p],dt);e.own=1;if(e.odd^=1)return;const W=Object.create(S);W.v2=1;W.vs=Object.create(V);W.vs.c=q.sc200;W.vs.me9=q.c;show40(e,()=>GFX.team3(W,DV,t,{}));if(!e.own)return;const x=e.x;x.save();try{x.scale(e.c.width/DV.w,e.c.height/DV.h);Q76.worm.hud(x,DV.w,DV.h,S,W.vs,clamp(DV.h/340,.9,1.35),V.f)}catch{}x.restore()}
