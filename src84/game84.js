// ======== HAUMEA: WANDER (Joe, 29 Dec 2026). One big island and no walls. Walk anywhere you like, for as long as you like.
// Your thumb works on the whole screen. Climb the snowy peak, swim in the pond, bounce, glide down like a leaf, and find the six lost lambs.
// Nobody ever loses and it never ends. All our own: island, lambs and rules
const HX84=[[34,-34,12,9],[-12,-36,5,6],[26,4,4.5,5.5],[38,29,5,6.5],[-42,-4,4.5,6],[-30,28,-4.6,6.8],[-34,-34,2.6,9]],WY84=-.7,
 H84=(x,z)=>{const r=Math.hypot(x,z);let h=.55*Math.sin(x*.13+1)*Math.cos(z*.11)+.35*Math.sin(x*.07+z*.09);for(const[a,b,k,s]of HX84){const d=(x-a)*(x-a)+(z-b)*(z-b);if(d<s*s*11)h+=k*Math.exp(-d/(2*s*s))}const f=clamp((r-8)/9,0,1);h=.9+h*f*f*(3-2*f);const e=clamp((r-53)/11,0,1);return h+(-3.6-h)*e*e*(3-2*e)},
 bio84=(x,z)=>Math.hypot(x,z)>51?'sea':Math.hypot(x-34,z+34)<19?'snow':Math.hypot(x+34,z+34)<19?'wood':Math.hypot(x-38,z-29)<14?'pump':Math.hypot(x+30,z-28)<13?'pond':Math.hypot(x,z)<14?'home':'',
 NM84={snow:'Snowy Peak',wood:'Maple Woods',pump:'Pumpkin Hill',pond:'Duck Pond',sea:'Beach',home:'Home'},BR84=[0,-8],
 SP84=[[34,-34],[-38,-40],[-12,-37],[42,31],[-45,-6],[-36,41],[46,-6],[8,47],[-27,-25],[26,4],[18,-47],[-50,14],[24,42],[-14,20],[48,-22],[-20,-52]];
// the island is the same every time, so you can learn your way around it
const W84=(()=>{let s=8401;const r=()=>(s=s*16807%2147483647)/2147483647,T=[],F=[],G=[],K=[],far=(x,z,l,d)=>l.every(q=>Math.hypot(q[0]-x,q[1]-z)>d);
 const no=[[0,0],BR84,[-9,-3],[9,-3],[-8,7],...SP84];for(let i=0;i<1500&&T.length<150;i++){const a=r()*6.283,q=Math.sqrt(r())*50,x=Math.cos(a)*q,z=Math.sin(a)*q,b=bio84(x,z);if(b==='home'||H84(x,z)<.2||b!=='wood'&&b!=='snow'&&r()<.45||b==='snow'&&Math.hypot(x-34,z+34)<6||!far(x,z,no,3.4)||!far(x,z,T.map(t=>[t.x,t.z]),b==='wood'?2.7:3.6))continue;T.push({x,z,y:H84(x,z)-.1,k:b==='snow'?1:0,s:.85+r()*.5,c:b==='wood'?['#ff8a3d','#ffb02e','#f0603f','#ffd23d'][Math.floor(r()*4)]:b==='pump'?'#8fcf6a':['#5fc46a','#7bd36c','#4db36a','#ff9fc4'][r()<.13?3:Math.floor(r()*3)],r:r()*6})}
 for(let i=0;i<700;i++){const a=r()*6.283,q=Math.sqrt(r())*52,x=Math.cos(a)*q,z=Math.sin(a)*q,b=bio84(x,z),y=H84(x,z);if(y<.15||b==='sea')continue;if(b==='pump'&&i%2)G.push({x,z,y,k:2,s:.5+r()*.6,r:r()*6});else if(i%3===0)F.push({x,z,y,c:['#ff7fa8','#ffd23d','#fff6e6','#b48aff','#ff8a5c'][i%5],s:.8+r()*.5,r:r()*6});else G.push({x,z,y,k:b==='snow'?1:i%17===1?3:0,s:.7+r()*.6,r:r()*6})}
 for(const[x,z]of[[-18,-18],[14,16],[30,16],[-44,8],[20,-26],[2,34],[-24,44],[46,8]])K.push({x,z,y:H84(x,z),w:0});
 return{T,F,G,K,H:H84,b:bio84,ho:[[-9,-3,'#ffb3cf','#ff7fa8',.5],[9,-3,'#bfe0ff','#5fa8ff',-.5],[-8,7,'#fff0c0','#ffb02e',1]],br:BR84,wy:WY84,so:[...T.map(t=>[t.x,t.z,.75]),[-9,-3,2.3],[9,-3,2.3],[-8,7,2.3],[0,-11,3.1]]}})();
Q76.roam={seed:14,ic:'x9lam',
 set(S){const V=S.vs;V.W=W84;const q=PF.rm84||{r:0,h:0};Object.assign(V,{rd:q.r,bs:[],pty:0,nm:null,bi:'',c:{x:0,y:1,z:4,d:22}});this.hide(V,q.h);for(let i=0;i<46;i++){const a=i*2.39996,r=9+Math.sqrt(i/46)*42,x=Math.cos(a)*r,z=Math.sin(a)*r;if(H84(x,z)>.1)V.bs.push({x,z,y:H84(x,z)+.75})}for(const k of W84.K)V.bs.push({x:k.x,z:k.z,y:k.y+7,big:1});for(const[x,z]of[[34,-34],[-12,-36],[38,29],[-42,-4]])V.bs.push({x:x+1.6,z,y:H84(x+1.6,z)+.9,big:1})},
 hide(V,home=0){V.lm=Array.from({length:6},(_,i)=>{const[x,z]=SP84[(i*5+V.rd*3+(V.rd>>2))%16],h=i<home,p=this.pen(i);return h?{i,x:p[0],z:p[1],y:H84(...p),st:2,yaw:0,w:R()*6}:{i,x,z,y:Math.max(H84(x,z),WY84-.5),st:0,yaw:R()*6,w:R()*6}})},
 pen:i=>[BR84[0]+(i-2.5)*1.15,BR84[1]+1.7+(i%2)*.9],
 seat(S,p,i){Object.assign(p,{x:(i%5-2)*1.5*(i?1:0)+(i?.4:0),z:3+(i?1.5:0)+(i>4?1.5:0),y:.9,vx:0,vz:0,vy:0,on:1,yaw:0,sw84:0,ds:0,tr84:[],gl:0})},
 back(p,L){const a=R()*6.283;p.x=L.x+Math.cos(a)*1.7;p.z=L.z+Math.sin(a)*1.2;p.y=Math.max(H84(p.x,p.z),L.y)+2;p.vx=p.vz=p.vy=0;p.on=0;p.tr84=[];tPuff(p.x,p.y,p.z,18,1)},
 save(V){PF.rm84={r:V.rd,h:V.lm.filter(l=>l.st===2).length};keep()},
 tick(S,V,dt){const A=V.f,lead=A.find(p=>V.lc?.[0]===p.c)||A[0];if(!lead)return;if(V.ph==='in'&&V.T>.35){V.ph='go';V.T=0}
  for(const k of W84.K)k.w=Math.max(0,k.w-dt*1.8);
  for(const p of A){const m=Math.min(1,Math.hypot(p.ix||0,p.iz||0)),g0=H84(p.x,p.z),sw=g0<WY84-.75&&p.y<WY84+.1,H=bt20(p.c)?0:rem21(p.c)?own40(p.c)?.h:IN4[Math.max(0,V.lc.indexOf(p.c))]?.h;p.swm=sw?1:0;
   if(p.bo&&p.ds<=0){p.ds=.45;p.sq=.45;nt75([330,523],.045,50);tPuff(p.x,p.y+.3,p.z,7)}p.bo=0;p.ds=Math.max(-.35,p.ds-dt);
   const v=(sw?5:8.6)*(p.ds>0?1.75:1),n=m||1,a=p.ds>0&&m<.1?[Math.sin(p.yaw),Math.cos(p.yaw)]:m>.1?[p.ix/n*Math.min(1,m*1.15),p.iz/n*Math.min(1,m*1.15)]:[0,0],k=1-Math.exp(-dt*(p.on||sw?11:5));p.vx+=(a[0]*v-p.vx)*k;p.vz+=(a[1]*v-p.vz)*k;p.x+=p.vx*dt;p.z+=p.vz*dt;const sp=Math.hypot(p.vx,p.vz);p.run=sp>.7?1:0;p.v84=sp;if(sp>.7)p.yaw=Math.atan2(p.vx,p.vz);
   for(const[x,z,r]of W84.so){const dx=p.x-x,dz=p.z-z;if(Math.abs(dx)>4||Math.abs(dz)>4)continue;const d=Math.hypot(dx,dz)||.01,q=r+.42;if(d<q&&p.y<H84(x,z)+(r>1?5:4.6)){p.x=x+dx/d*q;p.z=z+dz/d*q}}
   const e=Math.hypot(p.x,p.z);if(e>67){p.x*=67/e;p.z*=67/e}
   const g=Math.max(H84(p.x,p.z),WY84-.95);
   if(p.ja&&(p.on||sw)){p.vy=sw?8.4:10;p.on=0;p.sq=.4;squeak9(p.c,.05);tPuff(p.x,p.y+.1,p.z,5)}p.ja=0;
   if(p.on){if(g<p.y-.55){p.on=0;p.vy=0}else p.y=g}
   if(!p.on){p.vy-=25*dt;const was=p.gl;p.gl=H&&p.vy<0&&p.y>g+.8?1:0;if(p.gl){p.vy=Math.max(p.vy,-2.2);if(!was)note(660,.16,.03,'sine')}p.y+=p.vy*dt;
    if(p.y<=g){if(p.vy<-9){p.sq=.6;tPuff(p.x,g+.2,p.z,8);note(130,.08,.035,'triangle')}p.y=g;p.vy=0;p.on=1;p.gl=0}}
   if(p.vy<=0)for(const b of W84.K)if(Math.hypot(p.x-b.x,p.z-b.z)<1.5&&p.y<b.y+1.5){p.vy=18.5;p.on=0;p.y=b.y+1.5;p.sq=.8;b.w=1;nt75([392,587,784],.05,55);tPuff(b.x,b.y+1.5,b.z,14,1)}
   for(const b of V.bs)if(!b.off&&Math.abs(b.x-p.x)<1.5&&Math.hypot(b.x-p.x,b.z-p.z)<(b.big?1.7:1.35)&&Math.abs(b.y-p.y-.7)<1.9){if(bt20(p.c))continue;b.off=1;p.sr=(p.sr||0)+1;S.stars+=b.big?3:1;note(NOTES[p.sr%8]*(b.big?2:1),.12,.045);tPuff(b.x,b.y,b.z,b.big?22:9,1);if(b.big)p.ch=.5}
   const t=p.tr84[0];if(!t||Math.hypot(t[0]-p.x,t[2]-p.z)>.45){p.tr84.unshift([p.x,p.y,p.z]);if(p.tr84.length>40)p.tr84.length=40}
   // too far behind for the picture? A little puff, and you are together again. Nobody ever gets lost
   if(p!==lead&&Math.hypot(p.x-lead.x,p.z-lead.z)>(bt20(p.c)?17:24))this.back(p,lead)}
  // the lambs
  for(const p of A)p.nl=0;
  for(const l of V.lm){l.w+=dt;if(l.st===0){l.y=Math.max(H84(l.x,l.z),WY84-.5)+Math.abs(Math.sin(l.w*3))*(Math.sin(l.w*.9)>.3?.5:.05);const d=Math.hypot(lead.x-l.x,lead.z-l.z);l.yaw=Math.atan2(lead.x-l.x,lead.z-l.z);if(d<15&&(l.b=(l.b||0)-dt)<0){l.b=3;nt75([740,620],.028,130,'sine')}
    for(const p of A)if(!bt20(p.c)&&Math.hypot(p.x-l.x,p.z-l.z)<1.9&&Math.abs(p.y-l.y)<2.6){l.st=1;l.by=p.c;p.ch=.7;tPuff(l.x,l.y+1,l.z,26,1);nt75([523,659,784,1047],.055,80);break}}
   if(l.st===1){const p=A.find(q=>q.c===l.by)||lead;const j=++p.nl,t=p.tr84[Math.min(p.tr84.length-1,j*4)]||[p.x-j,p.y,p.z],k=1-Math.exp(-dt*7),dx=t[0]-l.x,dz=t[2]-l.z,d=Math.hypot(dx,dz);l.x+=dx*k;l.z+=dz*k;if(d>.12)l.yaw=Math.atan2(dx,dz);l.y+=(Math.max(H84(l.x,l.z),WY84-.5,t[1]-.2)+(d>.15?Math.abs(Math.sin(l.w*11))*.3:0)-l.y)*Math.min(1,dt*14);
    if(Math.hypot(l.x-BR84[0],l.z-BR84[1]-2)<5.5||Math.hypot(p.x-BR84[0],p.z-BR84[1]-2)<4.5){l.st=2;S.stars+=5;p.ch=.8;nt75([659,784,1047,1319],.06,90);tPuff(l.x,l.y+1,l.z,30,1);this.save(V);if(V.lm.every(q=>q.st===2)&&!V.pty){V.pty=16;fanfare();for(const q of A)q.ch=2.5;setTimeout(()=>TM===S&&fw14(6),400)}}}
   if(l.st===2){const[x,z]=this.pen(l.i),k=1-Math.exp(-dt*3);l.x+=(x-l.x)*k;l.z+=(z-l.z)*k;l.y=H84(l.x,l.z)+Math.abs(Math.sin(l.w*(V.pty>8?9:2.4)))*(V.pty>8?.8:.1);l.yaw+=(Math.sin(l.w*.5)*.6-l.yaw)*k}}
  if(V.pty>0&&(V.pty-=dt)<=0){V.pty=0;V.rd++;for(const l of V.lm)tPuff(l.x,l.y+1,l.z,18,1);this.hide(V);for(const b of V.bs)b.off=0;this.save(V);nt75([784,659,784,988],.05,110);V.nm={n:'They want to play again!',t:0}}
  const b=bio84(lead.x,lead.z);if(b!==V.bi){V.bi=b;if(NM84[b]&&(b!=='home'||V.nm))V.nm={n:NM84[b],t:0}}if(V.nm)V.nm.t+=dt;
  // the picture follows you wherever you go, and rises over the hills
  const L=A.filter(p=>p===lead||!bt20(p.c)),c=V.c,k=c.go?1-Math.exp(-dt*4.5):1;c.go=1;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of L){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)}const X=(x0+x1)/2+lead.vx*.22,Z=(z0+z1)/2+lead.vz*.16;c.x+=(X-c.x)*k;c.z+=(Z-c.z)*k;c.y+=(lead.y-c.y)*k*.7;c.d+=(Math.max(21,14+(x1-x0)*.95,14+(z1-z0)*1.5)-c.d)*k*.5;let lift=0;for(let q=2;q<=20;q+=3){const z=c.z+q,h=H84(c.x,z)+1.6-(c.y+1+q/19*c.d*.5);lift=Math.max(lift,h*19/q)}c.l=(c.l||0)+(Math.min(26,lift)-(c.l||0))*(1-Math.exp(-dt*3))},
 hud(x,w,h,S,V,u,A){const me=A.find(p=>V.lc?.[0]===p.c)||A[0];if(!me)return;const f=24*u,W=f*1.12*6+14*u,X=w/2-W/2;pill75(x,X,6*u,W,f+9*u);V.lm.forEach((l,i)=>{x.globalAlpha=l.st===2?1:l.st===1?.75+Math.sin(S.t*6)*.25:.26;dr7(x,src7('x9lam'),X+7*u+i*f*1.12,10*u,f)});x.globalAlpha=1;
  // a soft arrow at the rim of the picture: the nearest lost lamb, or home when some are with you
  const tail=V.lm.some(l=>l.st===1),lo=V.lm.filter(l=>l.st===0).sort((a,b)=>Math.hypot(a.x-me.x,a.z-me.z)-Math.hypot(b.x-me.x,b.z-me.z))[0],ar=(X2,Z2,ic,n)=>{const dx=X2-me.x,dz=Z2-me.z,d=Math.hypot(dx,dz);if(d<13)return;const a=Math.atan2(dz,dx),R0=Math.min(w*.36,h*.62),Rz=h*.33,px=w/2+Math.cos(a)*R0,py=h*.5+Math.sin(a)*Rz,z=30*u*(1+Math.sin(S.t*4+n)*.05);x.globalAlpha=.92;x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#fff6e6';x.beginPath();x.moveTo(z*1.05,0);x.lineTo(z*.5,-z*.42);x.lineTo(z*.5,z*.42);x.closePath();x.fill();x.restore();pill75(x,px-z*.66,py-z*.66,z*1.32,z*1.32,n?'#ff7fa8d8':'#5a2f58c8');dr7(x,src7(ic),px-z*.48,py-z*.5,z*.96);x.globalAlpha=1};
  if(!V.pty){if(lo)ar(lo.x,lo.z,'x9lam',0);if(tail)ar(BR84[0],BR84[1],'x9brn',1)}
  const n=V.nm;if(n&&n.t<2.8){const q=Math.min(1,n.t*3,(2.8-n.t)*2),z=27*u;x.globalAlpha=q;x.font=`700 ${z}px 'Baloo 2',ui-rounded,sans-serif`;x.textAlign='center';x.textBaseline='middle';const m=x.measureText(n.n).width,Y=h*.22-(1-q)*10*u;pill75(x,w/2-m/2-18*u,Y-z*.75,m+36*u,z*1.5,'#5a2f58d0');x.fillStyle='#fff6e6';x.fillText(n.n,w/2,Y+2*u);x.textAlign='start';x.textBaseline='alphabetic';x.globalAlpha=1}
  if(V.hm.length>1)tag75(x,V,S,2.9)}};
// your plushies on this phone come along with you
function bR84(S,V,p,dt,L,i){if(!L||L===p)return;const s=i%2?1:-1,x=L.x+s*(1.6+(i>>1)*.8)-p.x,z=L.z+1.1+(i>>1)*.6-p.z,d=Math.hypot(x,z);if(d<.7||!p.g84&&d<2.6){p.g84=0;p.s84=0;return}p.g84=1;const k=Math.min(1,.3+d*.17);p.ix=x/d*k;p.iz=z/d*k;p.s84=(p.v84||0)<1.6?(p.s84||0)+dt:0;if(p.s84>.8&&p.on){p.ja=1}if(p.s84>2.4){p.s84=0;Q76.roam.back(p,L)}if(L.y>p.y+1.6&&!L.on&&p.on&&R()<dt*2)p.ja=1}
// the whole screen is the stick: put your thumb down anywhere and go
{const c=document.createElement('style');c.textContent='body.rm84 #dash #w4:not(.two) #fz0{width:100%!important;top:0!important;z-index:0}body.rm84 #dash #w4 :is(.ja,.ca,button){z-index:3}';document.head.append(c);setInterval(()=>{const on=KD75()==='roam'&&TM.ph==='play';if(document.body.classList.contains('rm84')!==on)document.body.classList.toggle('rm84',on)},150)}
