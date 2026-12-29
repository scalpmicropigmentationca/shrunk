// ======== PLUTO: FLAP FLAP (Joe, 29 Dec 2026). One thumb. Tap anywhere: your wings flap. Hold: you glide down like a feather.
// Forty knitted gates, four skies, and a giant star at the end. All our own: name, gates, skies and rules.
// Nobody is ever out. Bump a gate and a bubble carries you through it; that gate just does not count
const FN82=40,FX82=-5.4,FG82=()=>yR()?19:25,FV82=()=>yR()?7.3:8.5;
Q76.flap={seed:12,ic:'x7str',
 set(S){const V=S.vs,lv=V.lv=clamp(PF.fl82||0,0,8),e=yR(),sp=(e?10.4:8.8)-Math.min(1,lv*.12);let y=5.6;V.gt=[];V.it=[];for(let k=0;k<FN82;k++){const q=k/FN82,g=Math.max(e?4.3:3.35,(e?5.6:4.55)-q*.75-lv*.1),m=k<3?1.2:e?2.7:3.7;y=clamp(y+(R()*2-1)*m,1.4+g/2,10.6-g/2);const mv=k>11&&k%4===3?(e?.55:1.05):0;V.gt.push({x:13+k*sp,y,g,mv,w:0,n:k+1});if(k%2)V.it.push({x:13+k*sp-sp/2,y:clamp(y+(R()-.5)*2.4,2,10),tk:{}})}
  V.xe=V.gt[FN82-1].x+13;Object.assign(V,{d:0,sp:0,best:PF.fb82||0,wn:null,c:{x:0,y:5.6,z:0,d:22}})},
 seat(S,p,i){const V=S.vs;Object.assign(p,{x:FX82-(i?1.25+(i-1)%5*1.15:0),y:6+(i%3-1)*.9,z:-(i%4)*.55,vy:0,sc:0,sr:0,nk:V.gt.findIndex(g=>g.x-V.d>FX82),bb:0,iv:1,hy:[],gl:0,fp:0,ht:-1,yaw:1.05});if(p.nk<0)p.nk=FN82},
 gy:(V,g,t)=>g.y+(g.mv?Math.sin(t*1.25+g.n)*g.mv:0),
 tick(S,V,dt){const A=V.f,e=yR(),G=FG82(),J=FV82(),hum=p=>vHum(p);
  if(V.ph==='in'){for(const p of A){p.y+=((6+(A.indexOf(p)%3-1)*.9+Math.sin(S.t*3.2+p.c)*.28)-p.y)*Math.min(1,dt*6);p.vy=0;p.fp+=dt*9;p.bo=0}if(V.T>.5&&A.some(p=>p.ja&&!bt20(p.c))||V.T>14){V.ph='go';V.T=0;nt75([523,659,784],.055,70)}else{for(const p of A)p.ja=0;return}}
  if(V.ph==='go'){const q=clamp(V.d/V.xe,0,1);V.sp+=((e?4.7:5.9)+q*(e?.9:1.7)+V.lv*.12-V.sp)*Math.min(1,dt*3);V.d+=V.sp*dt}else V.sp*=Math.exp(-dt*2.5);
  for(const g of V.gt)g.w=Math.max(0,g.w-dt*1.6);
  for(const p of A){p.iv=Math.max(0,p.iv);p.fp+=dt*(p.vy>1?26:p.gl?3:9);
   if(V.ph==='end'){const i=A.indexOf(p),a=S.t*1.3+i/A.length*6.283,r=A.length>1?4.3:3.9,X=V.xe-V.d+Math.cos(a)*r,Y=3.9+Math.sin(a)*r*.75;p.x+=(X-p.x)*Math.min(1,dt*3);p.y+=(Y-p.y)*Math.min(1,dt*3);p.vy=0;p.bb=0;p.ja=p.bo=0;continue}
   const nx=V.gt[p.nk],me=own40(p.c),H=bt20(p.c)?0:rem21(p.c)?me?.h:IN4[Math.max(0,V.lc.indexOf(p.c))]?.h;
   if(p.bb>0){p.bb-=dt;p.ja=p.bo=0;const Y=nx?this.gy(V,nx,S.t):6;p.y+=(Y-p.y)*Math.min(1,dt*4);p.vy=0;if(p.bb<=0){p.bb=0;p.iv=1.3;p.vy=J*.75;tPuff(p.x,p.y+.8,p.z,16,1);note(880,.12,.05,'triangle')}}
   else{if(p.ja){p.vy=J;p.sq=.42;p.fp=0;note(330+Math.min(8,p.sr)*22,.07,.035,'sine');tPuff(p.x-.3,p.y,p.z,2)}p.ja=p.bo=0;p.gl=H&&p.vy<0?1:0;p.vy-=G*dt;if(p.gl)p.vy=Math.max(p.vy,-2.1);p.vy=Math.max(p.vy,-13);p.y+=p.vy*dt;
    // the bottom is a soft wool cloud: it bounces you back up. The top is soft too
    if(p.y<.1){p.y=.1;p.vy=J*.95;p.sq=.7;note(150,.1,.04,'triangle')}if(p.y>11.2){p.y=11.2;p.vy=Math.min(0,p.vy)}
    if(nx&&p.iv<=0){const dx=Math.abs(nx.x-V.d-p.x),Y=this.gy(V,nx,S.t),b=p.y+.85;if(dx<1.6&&(b<Y-nx.g/2+.5||b>Y+nx.g/2-.5)){p.bb=.95;p.ht=p.nk;p.sr=0;p.st=.5;nx.w=1;nx.ws=b<Y?-1:1;giggle(p.c&1);nt75([330,262],.06,70);tPuff(p.x+.6,b,p.z,22,1)}}}
   if(nx&&nx.x-V.d<p.x-1.35){if(p.ht!==p.nk){p.sc++;p.sr++;if(!bt20(p.c)){note(NOTES[p.sr%8]*(p.sr>7?2:1),.13,.05);if(p.sr%5===0){p.ch=.7;S.stars++;nt75([784,988,1175],.05,55);tPuff(p.x,p.y+1,p.z,30,1)}}}p.nk++}
   for(const s of V.it){if(s.tk[p.c]||s.off)continue;if(Math.hypot(s.x-V.d-p.x,s.y-p.y-.75)<1.25){s.tk[p.c]=1;if(!bt20(p.c)){s.off=1;S.stars++;p.ch=.35;nt75([1047,1319],.045,55);tPuff(p.x+.6,s.y,p.z,14,1)}}}
   p.hy.unshift(p.y);if(p.hy.length>34)p.hy.length=34}
  if(V.ph==='go'&&V.d>V.xe-FX82-4.6){V.ph='end';V.T=0;const H=A.filter(p=>!bt20(p.c));V.wn=[...A].sort((a,b)=>b.sc-a.sc||bt20(a.c)-bt20(b.c))[0];const m=Math.max(0,...H.map(p=>p.sc));V.rec=m>(PF.fb82||0);if(V.rec)PF.fb82=m;PF.fl82=Math.min(8,(PF.fl82||0)+1);keep();for(const p of A)p.ch=99;V.c.x=0;V.c.y=4;win75(S,8);setTimeout(()=>TM===S&&fw14(6),300);setTimeout(()=>TM===S&&burst9({k:['conf','conf','bub'],T:1,w:1.5,n:calm?40:150,big:1,src:()=>[0,3,1],dst:[0,14,4]}),200)}},
 hud(x,w,h,S,V,u,A){const TA=Math.PI*2,me=A.find(p=>V.lc?.[0]===p.c)||A[0];
  // every gate has its number: count along
  for(const g of V.gt){const X=g.x-V.d;if(X<-9||X>15)continue;const[a,b]=GFX.spot(X,this.gy(V,g,S.t)-g.g/2-1.15,1.3);if(a>-20&&a<w+20&&b<h-4)nm76(x,g.n,a,b,25*u)}
  if(V.ph!=='end'){const W=Math.min(w*.42,250*u),X=w/2-W/2,q=clamp(V.d/(V.xe-FX82-4.6),0,1),f=17*u;pill75(x,X-6*u,6*u,W+12*u,f+8*u);x.fillStyle='#ffffff40';RR('#ffffff40',X+4*u,10*u+f*.32,W-26*u,f*.36,f*.18);RR('#ffd23d',X+4*u,10*u+f*.32,Math.max(f*.36,(W-26*u)*q),f*.36,f*.18);dr7(x,src7('x7str'),X+W-22*u,8*u,f+4*u);if(me)dr7(x,fc7(me.k),X-4*u+(W-26*u)*q,5*u,f+10*u);if(me)nm76(x,me.sc,w/2,h*.215,50*u*(1+me.sq*.12))}
  if(V.ph==='in'){const k=(S.t*1.3)%1,a=w*.5,b=h*.63;x.font=`700 ${27*u}px 'Baloo 2',ui-rounded,sans-serif`;x.textAlign='center';x.textBaseline='middle';const s='Tap to flap!',m=x.measureText(s).width;pill75(x,a-m/2-20*u,b-22*u,m+40*u,44*u,'#5a2f58e0');x.fillStyle='#fff6e6';x.fillText(s,a,b+2*u);x.textAlign='start';x.textBaseline='alphabetic';if(me){const[A1,B1]=GFX.spot(me.x,me.y+.8,me.z);x.strokeStyle='#fff6e6';x.lineWidth=4*u;x.globalAlpha=1-k;x.beginPath();x.arc(A1,B1,(26+k*40)*u,0,TA);x.stroke();x.globalAlpha=1}}
  if(V.ph==='end'){const s=Math.min(1,V.T*2.6),z=s*(1+Math.sin(s*Math.PI)*.25),a=w/2,b=h*.17;const W=190*u*z,H=62*u*z;pill75(x,a-W/2,b-H/2,W,H,'#5a2f58e0');nm76(x,me?.sc||0,a-38*u*z,b,46*u*z);x.fillStyle='#fff6e6';x.font=`700 ${26*u*z}px 'Baloo 2',ui-rounded,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('/ '+FN82,a+38*u*z,b+2*u);x.textBaseline='alphabetic';if(V.rec){x.font=`700 ${19*u*z}px 'Baloo 2',ui-rounded,sans-serif`;x.fillStyle='#ffd23d';x.strokeStyle='#5a2f58';x.lineWidth=5*u;x.strokeText('Your best yet!',a,b+H/2+20*u);x.fillText('Your best yet!',a,b+H/2+20*u)}x.textAlign='start'}
  if(A.length>1&&V.ph!=='in')for(const p of A)if(p!==me){const[a,b]=GFX.spot(p.x,p.y+2.75,p.z);nm76(x,p.sc,a,b,19*u)}
  if(V.ph!=='end')tag75(x,V,S,2.75)}};
// the others fly by themselves. They aim for the middle, and now and then they aim badly
function bF82(S,V,p,dt){if(V.ph!=='go'||p.bb>0)return;const g=V.gt[p.nk];if(p.k82!==p.nk){p.k82=p.nk;p.o82=R()<(yR()?.24:.17)?(R()<.5?-1:1)*(g?g.g*.62:2):(R()-.5)*.9}if(!g)p.o82=0;const Y=(g?Q76.flap.gy(V,g,S.t):6)-.95+(p.o82||0);p.c82=Math.max(0,(p.c82||0)-dt);if(p.y<Y&&p.vy<1.5&&p.c82<=0){p.ja=1;p.c82=.16+R()*.08}}
// the whole screen is the button here, so the stick steps aside
{const c=document.createElement('style');c.textContent='body.fl82 #dash #w4 :is(.fz,.fs,.ca){display:none!important}';document.head.append(c);setInterval(()=>{const on=KD75()==='flap'&&TM.ph==='play';if(document.body.classList.contains('fl82')!==on)document.body.classList.toggle('fl82',on)},150);
 const id=new Set();dc.addEventListener('pointerdown',e=>{if(!D?.team||KD75()!=='flap'||TM.ph!=='play'||PZ9||TM.vs.ph==='end')return;e.preventDefault();if(!ac)try{ac=new AudioContext()}catch{}id.add(e.pointerId);IN4[0].a++;IN4[0].h=1});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(id.delete(e.pointerId)&&!id.size)IN4[0].h=0})}
