// ======== NOODLE BIRDS: THE BIG FINISH (Joe, 29 Dec 2026). Last berry: a golden thread flies to the star and it wakes up.
// Star caught: the world holds its breath, the camera leans in, the star pops, a knitted rainbow opens, fireworks, and the whole bird turns rainbow and dances
const RB81=['#ff5f7a','#ffb02e','#ffe04d','#5fd08a','#5fb4ff','#b48aff'],
 at81=V=>[(V.L.e%64-(V.L.w-1)/2)*U76,(V.L.e>>6)*U76+1.75],
 star81=(x,a,b,r,k=0,n=5)=>{x.beginPath();for(let i=0;i<n*2;i++){const q=k-Math.PI/2+i*Math.PI/n,s=i%2?r*.46:r;x.lineTo(a+Math.cos(q)*s,b+Math.sin(q)*s)}x.closePath()};
function wake81(S,V,p){V.wk81={t:0,c:p.c};const[x,y]=at81(V);nt75([523,659,784,988,1175,1319,1568],.055,70);setTimeout(()=>{if(TM!==S)return;nt75([1047,1319,1568,2093],.05,55,'sine');tPuff(x,y,.6,46,1)},520);p.ch=.9;p.sq=.5}
function fin81(S,V,p){const[x,y]=at81(V),big=V.li===LV76.length-1;V.fn81={t:0,c:p.c,x,y,n:0,big};S.hz=calm?0:.34;p.dn81=1;
 if(on9()){drum9(.3,0,52);str9([-12,0,4,7,12],2.6,.05,{a:.05,r:1.4,f0:600,f1:2600,fx:1});harp9([0,4,7,12,16,19,24,28],.05,.055,.04)}
 tPuff(x,y,.6,70,1);setTimeout(()=>TM===S&&V.fn81&&burst9({k:['conf','conf','bub'],T:.9,w:1.5,n:calm?40:150,big:1,src:()=>[x,y-.6,.5],dst:[x,y+9,4]}),420);setTimeout(()=>TM===S&&V.fn81&&fw14(big?7:4),700)}
function tick81(S,V,dt){const A=V.f,all=(1<<V.L.f.length)-1;if(V.L81!==V.L){V.L81=V.L;V.wk81=V.fn81=null;for(const p of A)p.dn81=p.al81=0}
 for(const p of A){if(p.m===all&&!p.hm76){if(!p.al81){p.al81=1;if(!bt20(p.c)&&!V.fn81)wake81(S,V,p)}}else if(p.m!==all)p.al81=0;if(p.hm76&&!p.dn81){if(bt20(p.c))p.dn81=1;else fin81(S,V,p)}}
 if(V.wk81&&!A.some(p=>p.m===all))V.wk81=null;if(V.wk81)V.wk81.t+=dt;
 const f=V.fn81;if(f){f.t+=dt;
  // sparks run down the whole bird, one ball of wool after the other
  const p=A.find(p=>p.c===f.c);if(p?.sg&&f.t>.25+f.n*.075&&f.n<p.sg.length*3){const q=p.sg[f.n%p.sg.length];tPuff(q[0],q[1]+.9,.7,5,1);if(f.n<p.sg.length)note(523*Math.pow(2,[0,2,4,7,9][f.n%5]/12+(f.n/5|0)*.5),.12,.04,'triangle');f.n++}}}
function hud81(x,w,h,S,V,u){const wk=V.wk81,f=V.fn81;if(!wk&&!f)return;const[X,Y]=at81(V),m=GFX.spot(X,Y,0);if(!m)return;const[a,b]=m,TA=Math.PI*2;x.save();x.lineCap='round';
 const rays=(r,al,sp,n=12)=>{x.save();x.globalCompositeOperation='lighter';x.translate(a,b);x.rotate(calm?.2:S.t*sp);const G=x.createRadialGradient(0,0,r*.08,0,0,r);G.addColorStop(0,'#fff2b8');G.addColorStop(.35,'#ffcf4d90');G.addColorStop(1,'#ffb84d00');x.fillStyle=G;x.globalAlpha=al;for(let i=0;i<n;i++){const q=i/n*TA,d=TA/n*(i%2?.2:.31);x.beginPath();x.moveTo(0,0);x.arc(0,0,r*(i%2?.72:1),q-d/2,q+d/2);x.closePath();x.fill()}x.restore()},
  ring=(r,al,c,l)=>{if(r<=0||al<=0)return;x.globalAlpha=al;x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(a,b,r,0,TA);x.stroke();x.strokeStyle='#fff6e6';x.lineWidth=Math.max(1.5,l*.22);x.setLineDash([l*.8,l*.7]);x.beginPath();x.arc(a,b,r,0,TA);x.stroke();x.setLineDash([])};
 if(wk&&!f){const t=wk.t,p=V.f.find(p=>p.c===wk.c),on=clamp((t-.45)/.5,0,1);rays(h*(.3+Math.sin(S.t*3)*.02)*on,.5*on,.5);ring(h*.62*ez9((t-.5)/.9),1-clamp((t-.5)/.9,0,1),'#ffd23d',9*u);
  for(let i=0;i<6;i++){const q=S.t*1.1+i*TA/6,r=h*(.13+.02*Math.sin(S.t*4+i)),z=(6+3*Math.sin(S.t*6+i*2))*u*on;x.globalAlpha=.95;x.fillStyle=RB81[i];star81(x,a+Math.cos(q)*r,b+Math.sin(q)*r*.8,z,q);x.fill()}
  // the golden thread
  if(t<1.25&&p?.sg){const s=GFX.spot(p.sg[0][0],p.sg[0][1]+.8,.6);if(s){const c=[(s[0]+a)/2,Math.min(s[1],b)-h*.22],B=k=>[(1-k)*(1-k)*s[0]+2*k*(1-k)*c[0]+k*k*a,(1-k)*(1-k)*s[1]+2*k*(1-k)*c[1]+k*k*b],k1=clamp(t/.55,0,1),k0=clamp((t-.5)/.6,0,1);x.globalAlpha=1;x.strokeStyle='#ffd23d';x.lineWidth=6*u;x.beginPath();for(let i=0;i<=20;i++){const q=B(k0+(k1-k0)*i/20);i?x.lineTo(...q):x.moveTo(...q)}x.stroke();x.strokeStyle='#fff6e6';x.lineWidth=2*u;x.setLineDash([6*u,6*u]);x.stroke();x.setLineDash([]);if(k1<1){const q=B(k1);x.fillStyle='#fff';star81(x,q[0],q[1],15*u,S.t*9);x.fill()}}}}
 if(f){const t=f.t,out=1-clamp((t-2.7)/.7,0,1);
  // the rainbow, knitted row by row
  const k=ez9((t-.3)/.8),R1=Math.min(h*.62,w*.34),cx=clamp(a,R1*.6,w-R1*.6),cy=Math.max(b+h*.2,h*.62);if(k>0)RB81.forEach((c,i)=>{const r=R1-i*13*u;if(r<10)return;x.globalAlpha=.88*out;x.strokeStyle=c;x.lineWidth=12.5*u;x.lineCap='butt';x.beginPath();x.arc(cx,cy,r,Math.PI,Math.PI*(1+k));x.stroke();x.strokeStyle='#ffffff70';x.lineWidth=2*u;x.setLineDash([5*u,5*u]);x.beginPath();x.arc(cx,cy,r,Math.PI,Math.PI*(1+k));x.stroke();x.setLineDash([])});x.lineCap='round';
  rays(h*.75*ez9(t/.4),.75*out*(1-clamp((t-1)/2.2,0,.75)),.9,16);
  for(let i=0;i<4;i++){const q=(t-i*.17)/1.1;ring(h*1.05*ez9(q),q<0?0:1-clamp(q,0,1),RB81[(i*2+1)%6],12*u)}
  // stars fly out in a spiral, and fall
  for(let i=0;i<(calm?10:34);i++){const q=(t-.05-i%4*.06)/(1.5+h9(i,2)*.7);if(q<=0||q>=1)continue;const g=i*2.399+q*1.5,r=ez9(q)*h*(.3+h9(i,1)*.55),z=(7+h9(i,3)*11)*u*(1-q*.7);x.globalAlpha=1-q*q;x.fillStyle=RB81[i%6];x.strokeStyle='#fff6e6';x.lineWidth=2*u;star81(x,a+Math.cos(g)*r*1.25,b+Math.sin(g)*r+q*q*h*.3,z,g*3);x.fill();x.stroke()}
  // the caught star: pops up big, spins, and flies into the counter on top
  {const e=t<.45?ez9(t/.45)*(1+Math.sin(Math.min(1,t/.45)*Math.PI)*.35):1,q=clamp((t-1.7)/.7,0,1),q2=q*q*(3-2*q),A1=a+(w/2-a)*Math.min(1,ez9((t-.2)/.7)),B1=b+(h*.36-b)*Math.min(1,ez9((t-.2)/.7)),z=h*.17*e*(1-q2*.86),px=A1+(w/2-A1)*q2,py=B1+(20*u-B1)*q2;if(q<1){const G=x.createRadialGradient(px,py,2,px,py,z*2);G.addColorStop(0,'#fff6c8c0');G.addColorStop(1,'#ffd23d00');x.globalAlpha=1;x.fillStyle=G;x.fillRect(px-z*2,py-z*2,z*4,z*4);const wob=Math.sin(t*7)*.16*(1-q);x.fillStyle='#ffd23d';x.strokeStyle='#fff6e6';x.lineWidth=5*u;x.lineJoin='round';star81(x,px,py,z,wob+q2*6);x.fill();x.stroke();x.strokeStyle='#d98a1e';x.lineWidth=2.2*u;x.setLineDash([6*u,5*u]);star81(x,px,py,z*.8,wob+q2*6);x.stroke();x.setLineDash([]);
   // a happy face
   if(q<.4){x.save();x.translate(px,py+z*.06);x.rotate(wob);x.fillStyle='#4a2a4a';for(const s of[-1,1]){x.beginPath();x.ellipse(s*z*.2,-z*.05,z*.062,z*.095,0,0,TA);x.fill()}x.strokeStyle='#4a2a4a';x.lineWidth=z*.045;x.beginPath();x.arc(0,z*.06,z*.13,.25,Math.PI-.25);x.stroke();x.fillStyle='#ff8fb0';for(const s of[-1,1]){x.beginPath();x.arc(s*z*.33,z*.1,z*.06,0,TA);x.fill()}x.restore()}}}
  // one soft golden wink of light, never a hard flash
  if(t<.4&&!calm){x.globalCompositeOperation='lighter';x.globalAlpha=.42*(1-t/.4);const G=x.createRadialGradient(a,b,5,a,b,w*.6);G.addColorStop(0,'#fff0b0');G.addColorStop(1,'#ffd23d00');x.fillStyle=G;x.fillRect(0,0,w,h)}}
 x.restore()}
