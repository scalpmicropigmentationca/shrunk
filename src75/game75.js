// ======== THREE NEW PLANETS (Joe, 29 Dec 2026): no more "soon". The Moon is Star Catchers, Jupiter is Sports, Saturn is Driving.
// They sit on the same seat, code and button wiring as Plushie Versus, so a friend who joins always has their own controls ========
const X75={moon:3,sport:5,drive:6},KD75=()=>TM?.vs?.kd,nt75=(l,v=.05,g=80,ty='triangle')=>l.forEach((n,i)=>setTimeout(()=>note(n,.16,v,ty),i*g));
function start75(k){const S=TM;stay21();Object.assign(S,{hub:0,pn:null,gm:'vs',cut:'',st:7,seed:1000*(X75[k]+1)+ri(900),ph:'play',t:0,night:0,nx:0,cn:null,ttl:null,tr:null,bt:'',wipe:0,ps:[],v:null,c4:null,stars:0,say:[],q:{},rb:{rd:0},stl:[],ch:0,loc:1,me:0,ngt:0,old:0,mgs:0,cam:{x:0,y:0,z:0}});for(const q of IN4)Object.assign(q,{x:0,z:0,bh:0,bn:0});
 S.vs={kd:k,f:[],hm:[],w:[0,0],r:1,ph:'in',T:0,ez:0,men:0,sv:{},c:{x:0,y:3,z:0,d:20}};({moon:setM75,sport:setS75,drive:setD75})[k](S);crew7(S);if(k==='sport')placeS75(S);S.p=S.vs.f;teamUI();nt75([262,392,523,659],.05,110)}
// everybody awake has a seat. Come back after a nap and you are where you were
function crew75(S){const V=S.vs,H=awake20().slice(0,10);if(H.join()===V.hj)return;V.hj=H.join();V.hm=H;for(const p of V.f)if(!H.includes(p.c)){V.sv[p.c]=p;tPuff(p.x,p.y+1,p.z,16,1)}V.f=V.f.filter(p=>H.includes(p.c));
 for(const c of H)if(!V.f.some(p=>p.c===c)){let p=V.sv[c];if(!p){p=mkV(c,V.f.length%2);p.col=CC4[c]||CC4[(ch9(c)*5+c)%12];(V.kd==='moon'?seatM75:seatD75)(S,p,V.f.length)}V.f.push(p);tPuff(p.x,p.y+1,p.z,24,1);squeak9(c,.06)}
 S.p=V.f;S.hm=H;const L=H.filter(c=>!rem21(c));S.loc=L.length>1?2:1;V.lc=L}
function in75(S){const V=S.vs;V.lc.slice(0,2).forEach((c,j)=>{const p=vF(c),I=IN4[j],o=V['i'+j]||=[I.a,I.c];if(!p)return;p.ix=I.x;p.iz=I.z;if(Math.hypot(I.x,I.z)>.05||I.a!==o[0]||I.c!==o[1])NZ.id[c]=0;if(I.a!==o[0])p.ja=1;if(I.c!==o[1])p.bo=1;o[0]=I.a;o[1]=I.c});for(const c of V.hm)if(rem21(c)&&!own40(c)){const p=vF(c);if(p)p.ix=p.iz=0}}
function tick75(dt){const S=TM,V=S.vs;dt=Math.min(dt,.05);crew7(S);S.p=V.f;V.T+=dt;in75(S);for(const p of V.f){for(const k of['sw','cd','st','iv','ch'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6);p.bk=p.bh=0}({moon:tickM75,sport:tickS75,drive:tickD75})[V.kd](S,V,dt);if(V.ph==='end'&&V.T>2.4)V.men=1}
const win75=(S,n)=>{fanfare();for(let i=0;i<5;i++)setTimeout(()=>TM===S&&S.vs?.ph==='end'&&tPuff(S.vs.c.x+(R()-.5)*9,S.vs.c.y+3+R()*2,S.vs.c.z,34,1),i*330);S.stars+=n};
const again75=()=>{const S=TM,k=S.vs.kd,f=S.vs.f;start75(k)};
// the shared picture always holds every player: it glides in and out, and never leaves anybody behind
function fit75(V,L,dt,o){if(!L.length)return;const a=(DV.w||16)/(DV.h||9),x0=Math.min(...L.map(p=>p[0])),x1=Math.max(...L.map(p=>p[0])),y0=Math.min(...L.map(p=>p[1])),y1=Math.max(...L.map(p=>p[1])),c=V.c,d=Math.max(o.min,((y1-y0)/2+o.py)/.3057,((x1-x0)/2+o.px)/(.3057*a)),k=c.go?1-Math.exp(-dt*3.2):1;c.go=1;c.x+=((x0+x1)/2-c.x)*k;c[o.ax]+=((y0+y1)/2-c[o.ax])*k;c.d+=(d-c.d)*(1-Math.exp(-dt*2.2))*(k===1?1/(1-Math.exp(-dt*2.2)):1)}

// ---------------- THE MOON: STAR CATCHERS. Low gravity. Own moves: puff in the air to float, and throw a yarn loop to pull a star in ----------------
// Every caught star flies up and lights one spot of a real star picture. The whole crew fills the sky together
const ST75=[{n:'Cassiopeia',s:[[-6,1.5],[-3,-1],[0,1],[3,-1.2],[6,1.4]],l:[[0,1],[1,2],[2,3],[3,4]]},{n:'Big Dipper',s:[[-8,1.8],[-5.2,1.9],[-3,.9],[-.6,.2],[-.2,-2.1],[4,-2.2],[4.6,.7]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},{n:'Orion',s:[[-3,3.4],[3,2.8],[-1,.1],[0,.35],[1,.6],[-2.6,-3],[3.2,-3.4]],l:[[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[0,1],[5,6]]}],
 AS75=[[-7,3.1,3.6],[6.6,3.9,3.6],[-.4,6.2,4]],GM75=9.5;
function setM75(S){Object.assign(S.vs,{cons:ST75,ci:0,lit:0,st:[],nx:.3,id:0,cm:{T:16,go:0,x:0,s:1},pf:[],show:0,c:{x:0,y:6.4,z:0,d:30}})}
function seatM75(S,p,i){Object.assign(p,{x:-4+(i%5)*2,y:3+i*.4,z:0,fp:3,lp:null,got:0})}
const star75=(V,x,y,big)=>V.st.push({id:V.id++,x,y,vx:(R()-.5)*.7,vy:-1-R()*.6,t:0,p:R()*6,by:null}),spot75=(V,i)=>{const s=ST75[V.ci].s[i];return[s[0]*1.05,11.2+s[1]*.72]};
function tickM75(S,V,dt){const A=V.f,C=ST75[V.ci],big=!yR();if(V.ph==='in'&&V.T>1.4){V.ph='go';V.T=0;nt75([523,784],.06,120)}
 if(V.ph==='go'){if((V.nx-=dt)<0&&V.st.length<6+A.length*2){V.nx=(big?1.25:.85)/Math.min(2,.7+A.length*.3);star75(V,(R()-.5)*20,9.5+R()*3)}
  // a sleepy comet floats by. Touch it and it sneezes a shower of stars
  const c=V.cm;if(c.go){c.x+=c.s*3.6*dt;c.y=4.6+Math.sin(S.t*1.6)*1.1;if(Math.abs(c.x)>15){c.go=0;c.T=20}else for(const p of A)if(Math.hypot(p.x-c.x,p.y+1-c.y)<1.9){c.go=0;c.T=22;p.ch=.8;p.vy=8;tPuff(c.x,c.y,0,40,1);nt75([440,554,659,880,1109],.055,60);for(let i=0;i<5;i++)star75(V,clamp(c.x+(i-2)*1.7,-10,10),c.y+2+R()*2);break}}else if((c.T-=dt)<0){c.go=1;c.s=R()<.5?1:-1;c.x=-c.s*14.5;c.y=5}}
 if(V.ph==='pic'&&V.T>3.4){if(V.ci<ST75.length-1){V.ci++;V.lit=0;V.ph='go';V.T=0}else{V.ph='end';V.T=0;for(const p of A)p.ch=99;win75(S,8)}}
 for(const p of A){const mv=V.ph!=='in',m=Math.min(1,Math.hypot(p.ix,p.iz));p.run=m>.15&&mv?1:0;const k=Math.min(1,dt*(p.on?9:2.6));if(mv)p.vx+=((p.on?6:7)*p.ix-p.vx)*k;if(p.run)p.yaw=Math.atan2(p.ix,p.iz||.001);p.z+=(0-p.z)*k;
  if(p.ja&&mv){if(p.on){p.vy=7.6;p.on=0;squeak9(p.c,.045);tPuff(p.x,p.y+.1,0,6)}else if(p.fp>0){p.fp--;p.vy=Math.max(p.vy,0)*.35+5.2;p.sq=.35;V.pf.push({x:p.x,y:p.y,t:0});note(392+p.fp*90,.12,.04,'sine')}}p.ja=0;
  // the yarn loop finds the nearest star by itself
  if(p.bo&&!p.lp&&V.ph==='go'){let b=null,d=6.4;for(const s of V.st)if(!s.by){const e=Math.hypot(s.x-p.x,s.y-p.y-1);if(e<d){d=e;b=s}}p.lp={s:b,t:0,x:p.x+Math.sin(p.yaw)*3.5,y:p.y+3};if(b){b.by=p;p.yaw=Math.atan2(b.x-p.x,.7)}p.sw=.4;nt75([330,440],.045,60)}p.bo=0;
  if(p.lp){const l=p.lp;l.t+=dt;if(l.s&&!V.st.includes(l.s))p.lp=null;else if(l.s&&l.t>.16){const dx=p.x-l.s.x,dy=p.y+1.1-l.s.y,d=Math.hypot(dx,dy)||1,v=Math.min(d,14*dt);l.s.x+=dx/d*v;l.s.y+=dy/d*v}if(p.lp&&l.t>(l.s?1.6:.38)){if(l.s)l.s.by=null;p.lp=null}}
  const y0=p.y;p.vy-=GM75*dt;if(p.vy<-6)p.vy=-6;p.x=clamp(p.x+p.vx*dt,-11,11);p.y=Math.min(12.4,p.y+p.vy*dt);let f=p.y<=0?0:null;if(p.vy<=0)for(const a of AS75)if(Math.abs(p.x-a[0])<a[2]/2+.2&&y0>=a[1]-.05&&p.y<=a[1])f=a[1];if(f!=null){if(!p.on){p.sq=.4;tPuff(p.x,f+.1,0,5);note(140,.07,.025,'triangle')}p.y=f;p.vy=0;p.on=1;p.fp=3}else p.on=0;
  if(V.ph==='go')for(const s of V.st)if(!s.off&&Math.hypot(s.x-p.x,s.y-p.y-1)<1.35){s.off=1;p.got++;p.ch=.35;if(p.lp?.s===s)p.lp=null;const i=V.lit++;if(i<C.s.length){const[X,Y]=spot75(V,i);V.fl=V.fl||[];V.fl.push({x:s.x,y:s.y,X,Y,i,ci:V.ci,t:0});note(NOTES[i%8]*2,.18,.05);S.stars++}if(V.lit>=C.s.length){V.ph='pic';V.T=0;V.st.forEach(s=>s.off=1);setTimeout(()=>TM===S&&fanfare(),700);for(const q of A)q.ch=2.6;break}}}
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],d=a.x-b.x;if(Math.abs(d)<.95&&Math.abs(a.y-b.y)<1.3){const q=(.95-Math.abs(d))/2*(d<0?-1:1);a.x+=q;b.x-=q}}
 for(const s of V.st){s.t+=dt;if(!s.by){s.x=clamp(s.x+(s.vx+Math.sin(S.t+s.p)*.5)*dt,-10.6,10.6);s.y+=s.vy*dt;if(s.y<.9){s.y=.9;s.dn=(s.dn||0)+dt;s.vx*=.9;if(s.dn>5)s.off=1}}}V.st=V.st.filter(s=>!s.off);
 for(const f of V.fl||[])f.t=Math.min(1,f.t+dt*1.5);for(const q of V.pf)q.t+=dt*2;V.pf=V.pf.filter(q=>q.t<1)}

// ---------------- JUPITER: SPORTS. Three sports, one ball. Own move: the big kick ----------------
const big75=()=>!yR(),SX=11,SZ=5.2,SN75=['soccer','hoops','volley'];
function setS75(S){Object.assign(S.vs,{sp:0,g:[0,0],b:{x:0,y:4,z:0,vx:0,vy:0,vz:0,r:.8,q:0},T:0,cl:80,c:{x:0,y:2,z:0,d:26}})}
function placeS75(S,sv=-1){S.vs.ra=0;const V=S.vs,n=[0,0],b=V.b;for(const p of V.f){const j=n[p.tm]++;Object.assign(p,{x:(p.tm?1:-1)*(5+j*1.6),z:(j%2?-1:1)*(j?1.8:0),y:1.5,vx:0,vy:0,vz:0,st:0,sw:0,cd:.4,hp:5,yaw:p.tm?-1.57:1.57})}Object.assign(b,{x:V.sp===2?(sv===0?-5:5)*(sv<0?-1:1):0,y:V.sp===2?6.5:4.5,z:0,vx:0,vy:0,vz:0,lt:-1,fr:.8})}
const gv75=V=>V.sp===2?9:V.sp===1?17:20,lob75=(b,x,y,z,T,g)=>{b.vx=(x-b.x)/T;b.vz=(z-b.z)/T;b.vy=(y-b.y+.5*g*T*T)/T};
function kick75(S,p){const V=S.vs,b=V.b,o=p.tm?-1:1,big=p.gg>=1,hu=vHum(p),am=p.iz||0;if(big)p.gg=0;else gig7(p,.2);p.hd=1;b.lt=p.tm;b.big=big?1.2:0;b.q=1;tPuff(b.x,b.y,b.z,big?26:10,big?1:0);squeak9(p.c,.05);nt75(big?[196,392,784]:[220,440],.07,45);
 if(V.sp===0){const tz=clamp(am*2+(R()-.5)*(hu?1.2:3.4),-2,2),dx=o*SX-b.x,dz=tz-b.z,d=Math.hypot(dx,dz)||1,v=big?24:15.5;b.vx=dx/d*v;b.vz=dz/d*v;b.vy=big?3.5:4.6}
 else if(V.sp===1){const X=o*9.4,d=Math.hypot(X-b.x,b.z),e=big?0:d*(hu?.05:big75()?.13:.24)*(yR()&&hu?.6:1);if(d>13&&!big){lob75(b,b.x+o*8,1,b.z*.5,1,17)}else lob75(b,X+(R()-.5)*e,3.7,(R()-.5)*e,.95+d*.035,17)}
 else{const T=big?1:Math.max(.95,1.55-(V.ra||0)*.02);lob75(b,o*(big?7.5:clamp(4.8+Math.abs(p.ix)*(p.ix*o>0?3.4:-2.2),2.6,8.6)),.8,clamp(am*3.6+(hu?0:(R()-.5)*5),-4,4),T,9);if(b.vy<7&&(V.ra||0)<15)b.vy=7}}
function pt75(S,t){const V=S.vs;if(V.ph!=='go')return;V.g[t]++;V.ph='goal';V.T=0;V.lp=t;V.w1=0;for(const p of V.f){if(p.tm===t)p.ch=2;gig7(p,.15)}tPuff(V.b.x,Math.max(1.5,V.b.y),V.b.z,40,1);[523,659,784,1047].forEach((n,i)=>setTimeout(()=>note(n,.2,.06),i*90));if(V.f.some(p=>p.tm===t&&vHum(p)))S.stars++}
function botS75(S,p,dt){const V=S.vs,b=V.b,o=p.tm?-1:1,big=!yR(),mates=V.f.filter(q=>q.tm===p.tm),i=mates.indexOf(p),near=mates.every(q=>q===p||vHum(q)||Math.hypot(q.x-b.x,q.z-b.z)>=Math.hypot(p.x-b.x,p.z-b.z));let x,z;
 if(V.sp===2){const T=Math.max(0,(b.vy+Math.sqrt(Math.max(0,b.vy*b.vy+18*(b.y-.8))))/9),lx=b.x+b.vx*T,lz=b.z+b.vz*T,my=lx*o<0;x=my&&near?lx-o*.3:-o*(3.5+i*2.4);z=my&&near?lz:(i%2?1.8:-1.8)*(mates.length>1?1:0);if(my&&b.y<2.6)p.wn75=1}
 else{x=near?b.x-o*.9:-o*(5+i*1.7);z=near?b.z:b.z*.4+(i%2?2:-2)}
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),k=(big?.86:.46)*(1-Math.min(.35,V.ez*.12))*(V.sp===2&&V.ra>12?Math.max(.45,1.2-V.ra*.025):1);p.ix=d>.35?dx/d*k:0;p.iz=d>.35?dz/d*k:0;const e=Math.hypot(b.x-p.x,b.z-p.z);if(e<2.1&&b.y<3.2&&p.cd<=0){p.bo=1;p.cd=(big?.9:2.4)+R()*.7}if(b.y>2.4&&e<2.2&&R()<dt*(big?2:.7))p.ja=1}
function tickS75(S,V,dt){const b=V.b,G=gv75(V),sp=V.sp;
 if(V.ph==='in'&&V.T>1.9){V.ph='go';V.T=0;nt75([523,784],.06,120)}
 if(V.ph==='go'){V.cl=Math.max(0,V.cl-dt);V.ra=(V.ra||0)+dt}
 if(V.ph==='goal'&&V.T>2){const done=Math.max(...V.g)>=3||V.cl<=0&&V.g[0]!==V.g[1];if(done){const t=V.g[0]>V.g[1]?0:1;V.w[t]++;V.lw=t;const me=vF(V.lc[0]);V.ez=me&&me.tm!==t?V.ez+1:0;if(sp===2){V.ph='end';V.T=0;V.wt=V.w[0]>V.w[1]?0:1;for(const p of V.f)p.ch=p.tm===V.wt?99:2;win75(S,6)}else{V.sp++;V.g=[0,0];V.cl=80;S.seed++;V.ph='in';V.T=0;placeS75(S,t)}}else{V.ph='go';V.T=0;placeS75(S,1-V.lp)}}
 if(V.ph==='go'&&V.cl<=0&&V.g[0]!==V.g[1]){V.ph='goal';V.T=1.2;V.lp=V.g[0]>V.g[1]?0:1}
 for(const p of V.f){if(!vHum(p)){p.ix=p.iz=0;if(V.ph==='go')botS75(S,p,dt)}const mv=V.ph!=='in'&&p.st<=0,m=Math.hypot(p.ix,p.iz),L=Math.max(1,m);p.run=m>.15&&mv?1:0;const k=Math.min(1,dt*(p.on?12:6));if(mv){p.vx+=(p.ix/L*7.2-p.vx)*k;p.vz+=(p.iz/L*6-p.vz)*k}if(p.run&&p.sw<=0)p.yaw=Math.atan2(p.ix,p.iz);
  p.jb=p.ja?.16:Math.max(0,(p.jb||0)-dt);p.ja=0;if(p.jb>0&&p.on&&mv){p.jb=0;p.on=0;p.vy=10.6;squeak9(p.c,.045)}
  if(p.bo&&V.ph==='go'&&p.sw<=0){p.sw=.4;p.hd=0;note(300,.08,.03,'triangle')}p.bo=0;
  // a big easy window: press a little early and the kick still lands
  const dx=b.x-p.x,dy=b.y-p.y-.9,dz=b.z-p.z,d=Math.hypot(dx,dz);if(p.sw>.08&&!p.hd&&V.ph==='go'&&d<2.5&&dy<2.6&&dy>-1.6){p.yaw=Math.atan2(p.tm?-1:1,p.iz);kick75(S,p)}
  // running into the ball nudges it along; in volleyball a head bump sends it softly up again
  else if(V.ph==='go'&&d<1.25&&Math.abs(dy)<1.55&&(p.nb||0)<S.t){p.nb=S.t+(sp===2?.4:.06);b.lt=p.tm;if(sp===2){lob75(b,clamp(p.x+(p.tm?-1:1)*1.6,-8,8),1.6,p.z,1.5,9);b.q=.8;note(392,.1,.045,'triangle')}else{const q=d||1;b.vx=b.vx*.4+p.vx*1.05+dx/q*3;b.vz=b.vz*.4+p.vz*1.05+dz/q*3;b.vy=Math.max(b.vy,sp===1?5.5:1.6);note(180,.05,.025,'triangle')}}
  p.vy-=27*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<=0){if(!p.on&&p.vy<-6)p.sq=.45;p.y=0;p.vy=0;p.on=1}const lo=sp===2&&p.tm?.9:-SX+.6,hi=sp===2&&!p.tm?-.9:SX-.6;p.x=clamp(p.x,lo,hi);p.z=clamp(p.z,-SZ+.3,SZ-.3)}
 for(let i=0;i<V.f.length;i++)for(let j=0;j<i;j++){const p=V.f[i],q=V.f[j],dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz)||.01;if(d<1.05&&Math.abs(p.y-q.y)<1.4){const e=(1.05-d)/2/d;p.x+=dx*e;p.z+=dz*e;q.x-=dx*e;q.z-=dz*e}}
 // the ball
 b.q=Math.max(0,b.q-dt*4);b.big=Math.max(0,(b.big||0)-dt);if(V.ph==='in'){b.vy=0;b.y+=((sp===2?6.5:4.5)+Math.sin(S.t*3)*.15-b.y)*.1;b.fr=.5}else if(sp===2&&b.fr>0&&V.ph==='go'){b.fr-=dt}else{b.vy-=G*dt;const px=b.x;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  if(b.y<b.r){if(sp===2&&V.ph==='go')pt75(S,b.x<0?1:0);if(b.vy<-3){b.q=.7;note(110,.08,.045,'triangle')}b.y=b.r;b.vy=Math.abs(b.vy)*(sp===1?.72:.55);if(b.vy<1)b.vy=0;const f=Math.exp(-dt*(b.vy?6:1.5));b.vx*=f;b.vz*=f}
  if(Math.abs(b.z)>SZ){b.z=Math.sign(b.z)*SZ;b.vz*=-.7;note(190,.06,.03,'triangle')}
  if(sp===0){if(Math.abs(b.x)>SX-.2&&Math.abs(b.z)<2.3&&b.y<3.1)pt75(S,b.x>0?0:1);if(V.ph==='go'&&Math.abs(b.x)>SX-.7&&(Math.abs(b.z)>=2.3||b.y>=3.1)){b.x=Math.sign(b.x)*(SX-.7);b.vx*=-.7;note(190,.06,.03,'triangle')}else if(Math.abs(b.x)>SX+1.2){b.x=Math.sign(b.x)*(SX+1.2);b.vx*=-.2}}
  else if(Math.abs(b.x)>SX){b.x=Math.sign(b.x)*SX;b.vx*=-.7;note(190,.06,.03,'triangle')}
  if(sp===1)for(const t of[0,1]){const X=t?-9.4:9.4;if(b.vy<0&&b.y<3.7&&b.y-b.vy*dt>=3.7&&Math.hypot(b.x-X,b.z)<1.15){pt75(S,t);b.vx*=.15;b.vz*=.15}else if(Math.abs(b.x)>10.5&&b.y>3.2&&b.y<6.4&&Math.abs(b.z)<1.6&&b.x*X>0&&b.x*b.vx>0){b.x=Math.sign(X)*10.5;b.vx*=-.45;note(240,.07,.04,'triangle')}}
  if(sp===2&&(px<0)!==(b.x<0)&&b.y<2.7){b.x=Math.sign(px||1)*.5;b.vx*=-.35;b.vy=Math.max(b.vy,3);note(200,.08,.03,'triangle')}
  const v=Math.hypot(b.vx,b.vz);if(v>27){b.vx*=27/v;b.vz*=27/v}
  // a ball stuck in a corner rolls back to the middle by itself
  b.idl=v<1&&b.y<1.1?(b.idl||0)+dt:0;if(b.idl>4&&V.ph==='go'){b.idl=0;b.vx=-b.x*.9;b.vz=-b.z*.9;b.vy=7}}
 b.ry=(b.ry||0)+b.vx*dt*1.2;b.rx=(b.rx||0)+b.vz*dt*1.2;if(sp===2&&V.ph==='go'&&!(b.fr>0)){const T=Math.max(0,(b.vy+Math.sqrt(Math.max(0,b.vy*b.vy+18*(b.y-.8))))/9);V.ln=[clamp(b.x+b.vx*T,-SX,SX),clamp(b.z+b.vz*T,-SZ,SZ)]}else V.ln=null;
 V.c.x+=(b.x*.12-V.c.x)*Math.min(1,dt*2)}

// ---------------- SATURN: DRIVING. A knitted town by the bay. Everybody has a car. Own move: hop and yarn boost ----------------
const RD75=[[-28,-14,4,-14],[-28,2,30,2],[-28,14,30,14],[-28,-14,-28,14],[-12,-14,-12,14],[4,-14,4,14],[28,-14.5,28,14]],BL75=[{n:1,k:'home',x:-20,z:8,w:6,d:5,px:-20,pz:14,c:'#ff9fb8'},{n:2,k:'cuts',x:-20,z:-5.4,w:7,d:5,px:-20,pz:2,c:'#fff8ee'},{n:3,k:'pizza',x:-4,z:8,w:7,d:5,px:-4,pz:14,c:'#ff7a5c'},{n:4,k:'tower',x:-4,z:-6,w:6,d:5,px:-4,pz:2,c:'#8fc4ff'},{n:5,k:'school',x:12,z:8,w:7,d:5,px:12,pz:14,c:'#ffd23d'},{n:6,k:'mart',x:21,z:8,w:6,d:5,px:21,pz:2,c:'#8fdcb4'},{n:7,k:'wheel',x:28,z:-19.6,w:6,d:2.4,px:28,pz:-14.6,c:'#d6c2ff'},{n:8,k:'plane',x:-20,z:-19.4,w:9,d:4,px:-20,pz:-14,c:'#ffb84d'}],
 CG75=['x7piz','x7gif','x7yrn','x7flo','x7bok','x7duk'],isl75=(x,z)=>x>20.4&&z<-11.6,wet75=(x,z)=>x>8.4&&z<-1.6&&!isl75(x,z)&&Math.abs(x-28)>2.5,
 rd75=(x,z)=>RD75.some(([a,b,c,d])=>x>a-2.3&&x<c+2.3&&z>b-2.3&&z<d+2.3),
 TX75=[[[-28,2],[-12,2],[-12,14],[-28,14]],[[4,14],[4,2],[28,2],[28,14]],[[-28,-14],[-12,-14],[-12,2],[-28,2]]];
function setD75(S){const T=[];for(let i=0;i<70&&T.length<26;i++){const x=-33+R()*66,z=-21+R()*42;if(rd75(x,z)||wet75(x+1.6,z-1.6)||wet75(x,z)||wet75(x-1.6,z+1.6)||BL75.some(b=>Math.abs(b.x-x)<b.w/2+1.5&&Math.abs(b.z-z)<b.d/2+1.5)||T.some(t=>Math.hypot(t[0]-x,t[1]-z)<3))continue;T.push([x,z,.8+R()*.5,ri(3)])}
 for(const b of BL75)b.lit=0;Object.assign(S.vs,{bl:BL75,rd:RD75,tr:T,ms:[],dn:0,go:8,tx:TX75.map((w,i)=>({w,i:0,x:w[0][0],z:w[0][1],yaw:0,v:0,h:0})),rp:[-12,-6],c:{x:-12,y:0,z:5,d:30}})}
function seatD75(S,p,i){Object.assign(p,{x:-12+(i%2?1.2:-1.2),z:9-(i>>1)*3.2,y:0,yaw:Math.PI,sp:0,vx:0,vz:0,bs:0,cg:null,lr:[-12,8],car:1})}
// a new parcel: the sign shows the house number. For big kids the number is a little sum
function job75(V){const u=V.ms.flatMap(m=>[m.a,m.b]),L=BL75.filter(b=>!u.includes(b)&&b!==V.lb),a=pick(L),b=pick(L.filter(q=>q!==a)),n=b.n,s=yR()||n<2?null:(q=>[q,n-q])(1+ri(n-1));V.ms.push({a,b,s,k:pick(CG75.filter(k=>!V.ms.some(m=>m.k===k))),by:null,id:V.ji=(V.ji||0)+1})}
function tickD75(S,V,dt){const A=V.f;if(V.ph==='in'&&V.T>.9){V.ph='go';V.T=0;nt75([392,523,659],.05,90)}
 const need=Math.min(V.go-V.dn,Math.max(1,Math.min(3,A.length)));if(V.ph==='go')while(V.ms.length<need)job75(V);
 // yarn taxis drive themselves, slowly, and wait when somebody is in front
 for(const t of V.tx){const g=t.w[(t.i+1)%4],dx=g[0]-t.x,dz=g[1]-t.z,d=Math.hypot(dx,dz);if(d<.4){t.i=(t.i+1)%4;continue}const w=Math.atan2(dx,dz),e=Math.atan2(Math.sin(w-t.yaw),Math.cos(w-t.yaw));t.yaw+=e*Math.min(1,dt*5);const bl=A.some(p=>Math.hypot(p.x-t.x-dx/d*2.6,p.z-t.z-dz/d*2.6)<2.1&&p.y<1);t.v+=((bl?0:3.4)-t.v)*Math.min(1,dt*4);const m=Math.min(d,t.v*dt);t.x+=dx/d*m;t.z+=dz/d*m;t.h=Math.max(0,t.h-dt*2)}
 for(const p of A){const m=Math.min(1,Math.hypot(p.ix,p.iz)),go=m>.12&&V.ph!=='in'&&!p.back;p.run=go?1:0;p.bs=Math.max(0,p.bs-dt);p.bc=Math.max(0,(p.bc||0)-dt);p.jb=p.ja?.15:Math.max(0,(p.jb||0)-dt);p.ja=0;
  if(p.bo&&p.bc<=0&&!p.back){p.bs=1.1;p.bc=2;p.sq=.5;nt75([262,330,392,523],.045,45);tPuff(p.x-Math.sin(p.yaw)*1.4,.5,p.z-Math.cos(p.yaw)*1.4,18)}else if(p.bo)nt75([587,587],.05,110);p.bo=0;
  if(go){const w=Math.atan2(p.ix,p.iz),e=Math.atan2(Math.sin(w-p.yaw),Math.cos(w-p.yaw));p.yaw+=clamp(e,-1,1)*Math.min(1,dt*7.5);p.tn=e}else p.tn=0;
  const road=rd75(p.x,p.z),top=(road?10.5:7.5)*(yR()?.85:1);p.sp+=((p.bs>0?17:go?top*m*Math.max(.35,Math.cos(clamp(p.tn,-1.3,1.3))):0)-p.sp)*Math.min(1,dt*(go||p.bs>0?3.4:4.5));const gr=p.on?7:1.5;p.vx+=(Math.sin(p.yaw)*p.sp-p.vx)*Math.min(1,dt*gr);p.vz+=(Math.cos(p.yaw)*p.sp-p.vz)*Math.min(1,dt*gr);
  if(p.jb>0&&p.on&&!p.back){p.jb=0;p.on=0;p.vy=9.6;p.sq=.5;squeak9(p.c,.05)}
  if(p.on&&Math.hypot(p.x-V.rp[0],p.z-V.rp[1])<1.7&&Math.hypot(p.vx,p.vz)>5){p.vy=13;p.on=0;p.ch=.6;nt75([392,523,784],.05,60);S.stars++}
  p.vy-=25*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;const w=wet75(p.x,p.z)&&!p.back;if(p.y<=(w?-.5:0)){if(w){p.back=.95;p.vy=11;p.vx*=-.35;p.vz*=-.35;p.sp=0;tPuff(p.x,.2,p.z,30);nt75([880,660,520,390],.05,60);giggle(p.c&1)}else{if(p.vy<-7)p.sq=.5;p.y=0;p.vy=0;p.on=1}}else if(p.y>.02)p.on=0;
  if(p.back>0){if((p.back-=dt)<=0){[p.x,p.z]=p.lr;p.y=2.6;p.vx=p.vz=p.vy=p.sp=0;p.back=0;tPuff(p.x,1.5,p.z,18,1)}continue}
  if(p.on&&road&&!wet75(p.x+1.5,p.z)&&!wet75(p.x-1.5,p.z)&&!wet75(p.x,p.z-1.5))p.lr=[p.x,p.z];
  if(p.y<6)for(const b of BL75){const dx=p.x-b.x,dz=p.z-b.z,ox=b.w/2+1-Math.abs(dx),oz=b.d/2+1-Math.abs(dz);if(ox>0&&oz>0){const v=Math.hypot(p.vx,p.vz);if(ox<oz){p.x+=Math.sign(dx)*ox;p.vx=Math.sign(dx)*v*.3}else{p.z+=Math.sign(dz)*oz;p.vz=Math.sign(dz)*v*.3}if(v>4){p.sp*=.3;p.sq=.4;note(130,.08,.04,'triangle')}}}
  if(p.y<1.6)for(const t of V.tr){const dx=p.x-t[0],dz=p.z-t[1],d=Math.hypot(dx,dz)||1,r=1.35;if(d<r){p.x=t[0]+dx/d*r;p.z=t[1]+dz/d*r;if(p.sp>4){t[4]=S.t;p.sq=.4;note(160,.07,.035,'triangle')}p.sp*=.6}}
  for(const t of V.tx){const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz)||1;if(d<2&&p.y<1.1){p.x=t.x+dx/d*2;p.z=t.z+dz/d*2;if(t.h<=0){t.h=1;p.sq=.4;nt75([494,587],.045,90)}p.vx+=dx/d*4;p.vz+=dz/d*4;p.sp*=.5}}
  p.x=clamp(p.x,-33.5,33.5);p.z=clamp(p.z,-21.5,20);
  if(V.ph==='go'&&!p.cg)for(const q of V.ms)if(!q.by&&Math.hypot(p.x-q.a.px,p.z-q.a.pz)<2.7&&p.y<2.4){q.by=p;p.cg=q;p.ch=.7;tPuff(p.x,2,p.z,20,1);nt75([523,659,784],.055,70);break}
  if(p.cg&&V.ph==='go'){const q=p.cg;if(Math.hypot(p.x-q.b.px,p.z-q.b.pz)<2.9&&p.y<2.4){p.cg=null;V.lb=q.b;q.b.lit=S.t;V.ms=V.ms.filter(o=>o!==q);V.dn++;p.ch=1.2;S.stars+=2;V.pop={x:q.b.px,y:3,z:q.b.pz,t:0};tPuff(p.x,2.4,p.z,44,1);nt75([523,659,784,1047,1319],.06,80);if(V.dn>=V.go){V.ph='end';V.T=0;for(const o of A)o.ch=99;win75(S,8)}}}}
 for(const q of V.ms)if(q.by&&!A.includes(q.by))q.by=null;// somebody went for a nap: their parcel waits at the start again
 if(V.pop&&(V.pop.t+=dt)>1)V.pop=null;
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.9&&Math.abs(a.y-b.y)<1.2){const e=(1.9-d)/2/d;a.x+=dx*e;a.z+=dz*e;b.x-=dx*e;b.z-=dz*e;a.vx+=dx/d*2;b.vx-=dx/d*2}}
 fit75(V,A.map(p=>[p.x+p.vx*.35,p.z+p.vz*.35]),dt,{ax:'z',min:27,py:7,px:8})}

// ---------------- what you see on top. It is painted into the picture, so a friend's phone shows it too ----------------
const nm75=(x,n,a,b,z)=>{if(!n){for(const[l,c]of[[z*.3,'#5a2f58'],[z*.2,'#fff6e6']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.ellipse(a,b,z*.2,z*.29,0,0,7);x.stroke()}return}try{dr7(x,GFX.num9(n),a-z/2,b-z/2,z)}catch{}},ring75=(x,a,b,r,f,lw,col='#ffd23d')=>{x.lineCap='round';x.lineWidth=lw;x.strokeStyle='#2a104a66';x.beginPath();x.arc(a,b,r,0,7);x.stroke();if(f>0){x.strokeStyle=col;x.beginPath();x.arc(a,b,r,-1.571,-1.571+6.283*Math.min(1,f));x.stroke()}},
 pill75=(x,a,b,w,h,col='#5a2f58c8')=>{RR(col,a,b,w,h,h/2);sewn13(x,a,b,w,h,h/2,'#fff6e6b0')},tag75=(x,V,S,up)=>{for(const p of V.f)if(vHum(p)&&(V.hm.length>1||V.ph==='in')&&!p.back){const[a,b]=GFX.spot(p.x,p.y+up,p.z),q=4+Math.sin(S.t*5)*3;x.fillStyle=CC4[p.c]||'#ffd23d';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(a,b-q);x.lineTo(a-8,b-q-12);x.lineTo(a+8,b-q-12);x.closePath();x.stroke();x.fill()}};
function hud75(x,w,h){const S=TM,V=S.vs,u=clamp(h/340,.9,1.35),A=V.f;drawBurst(x,w,h);x.save();
 if(V.kd==='moon'){const C=ST75[V.ci],n=C.s.length,f=21*u,W=n*f*1.1+14*u;pill75(x,w/2-W/2,6*u,W,f+10*u);for(let i=0;i<n;i++){x.globalAlpha=i<V.lit?1:.28;dr7(x,src7('x7str'),w/2-W/2+7*u+i*f*1.1,11*u,f)}x.globalAlpha=1;if(V.ph==='pic'){const s=Math.min(1,V.T*3);x.font=`700 ${26*u*s}px 'Baloo 2',ui-rounded,sans-serif`;x.textAlign='center';x.lineWidth=6*u;x.strokeStyle='#2a1a5c';x.fillStyle='#ffe9a8';x.strokeText(C.n,w/2,66*u);x.fillText(C.n,w/2,66*u);x.textAlign='start'}
  for(const p of A)if(!p.on&&vHum(p)){const[a,b]=GFX.spot(p.x,p.y+2.9,0);for(let i=0;i<3;i++){x.fillStyle=i<p.fp?'#cfe9ff':'#cfe9ff44';x.beginPath();x.arc(a+(i-1)*11*u,b,4*u,0,7);x.fill()}}tag75(x,V,S,3.4)}
 else if(V.kd==='sport'){const f=36*u;for(const t of[0,1]){const s=t?1:-1,L=A.filter(p=>p.tm===t).slice(0,3),W=f*(1.25+L.length*.8),X=t?w/2+22*u:w/2-22*u-W;pill75(x,X,6*u,W,f+8*u,t?'#5b8fe0d8':'#e87ba6d8');nm75(x,V.g[t],t?X+f*.6:X+W-f*.6,10*u+f/2,f*.95);L.forEach((p,i)=>dr7(x,fc7(p.k),t?X+W-f*(.95+i*.8):X+f*(.1+i*.8),11*u,f*.85));for(let i=0;i<2;i++){x.fillStyle=i<V.w[t]?'#ffd23d':'#2a104a55';x.beginPath();x.arc(w/2+s*(9*u),14*u+i*16*u,5.5*u,0,7);x.fill()}}
  ring75(x,w/2,54*u,8*u,V.cl/80,4*u,V.cl<15?'#ff7a5c':'#ffd23d');for(const p of A)if(vHum(p)){const[a,b]=GFX.spot(p.x,p.y+3,p.z);meter7(x,p,a-22*u,b,44*u,6*u,S.t)}tag75(x,V,S,3.4);if(V.ph==='in'){const z=h*.3*Math.min(1,V.T*4);dr7(x,src7(['x7soc','x7hop','x7vol'][V.sp]),w/2-z/2,h*.3-z*.3,z)}}
 else{const f=20*u,W=V.go*f*1.1+14*u;pill75(x,w/2-W/2,6*u,W,f+10*u);for(let i=0;i<V.go;i++){x.globalAlpha=i<V.dn?1:.3;dr7(x,src7('x7str'),w/2-W/2+7*u+i*f*1.1,11*u,f)}x.globalAlpha=1;
  for(const b of BL75){const[a,c]=GFX.spot(b.x,b.k==='tower'?9.6:b.k==='wheel'?8:5.4,b.z);if(a<-20||a>w+20)continue;const z=25*u;x.fillStyle='#fff6e6e8';x.beginPath();x.arc(a,c,z*.62,0,7);x.fill();ring75(x,a,c,z*.62,1,2.5*u,'#c98a5e');nm75(x,b.n,a,c,z*.9)}
  // the sign over every parcel, or over the car that carries it: this parcel goes to that number
  for(const q of V.ms){const p=q.by,[a0,b0]=p?GFX.spot(p.x,p.y+4.2,p.z):GFX.spot(q.a.px,4.6+Math.sin(S.t*3)*.2,q.a.pz),z=27*u,n=q.s?3:1,W=z*(1.25+n*.72),a=clamp(a0,W/2+8,w-W/2-8),b=clamp(b0,52*u,h-30*u);pill75(x,a-W/2,b-z*.62,W,z*1.24,p?'#2f8f7ae0':'#d0567ee0');dr7(x,src7(q.k),a-W/2+3*u,b-z/2,z);if(p){const X=a-W/2+z*1.32;if(q.s){nm75(x,q.s[0],X+z*.2,b,z*.8);x.strokeStyle='#fff6e6';x.lineWidth=4*u;x.beginPath();x.moveTo(X+z*.7,b);x.lineTo(X+z*1.1,b);x.moveTo(X+z*.9,b-z*.2);x.lineTo(X+z*.9,b+z*.2);x.stroke();nm75(x,q.s[1],X+z*1.6,b,z*.8)}else nm75(x,q.b.n,X+z*.2,b,z*.9)}else{x.fillStyle='#fff6e6';x.beginPath();const X=a+W*.2,Y=b;x.moveTo(X-z*.25,Y-z*.2);x.lineTo(X+z*.25,Y-z*.2);x.lineTo(X,Y+z*.25);x.closePath();x.fill()}
   // a yarn arrow by each car points the way: little kids to the exact spot, big kids until they are close to a parcel
   for(const o of A)if(p?o===p&&(!q.s||S.t-(q.t0||=S.t)>14):!o.cg&&V.ms.find(m=>!m.by)===q){const T=p?q.b:q.a,[X,Y]=GFX.spot(o.x,o.y+.8,o.z),[tx,ty]=GFX.spot(T.px,.3,T.pz),D=Math.hypot(tx-X,ty-Y);if(D<70*u)continue;const g=Math.atan2(ty-Y,tx-X),r=(46+Math.sin(S.t*6)*4)*u;x.save();x.translate(X+Math.cos(g)*r,Y+Math.sin(g)*r);x.rotate(g);x.fillStyle=p?'#4fe0b0':'#ffd23d';x.strokeStyle='#5a2f58';x.lineWidth=3;x.beginPath();x.moveTo(15*u,0);x.lineTo(-8*u,-12*u);x.lineTo(-3*u,0);x.lineTo(-8*u,12*u);x.closePath();x.stroke();x.fill();x.restore()}}
  tag75(x,V,S,3.2)}
 x.restore()}
const ic75=()=>({moon:'x7loo',sport:'x7kik',drive:'x7bst'})[KD75()];
