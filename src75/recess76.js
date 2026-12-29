
// ======== CERES: RECESS. Dodgeball and Kickball, three against three. Nobody is ever sent off: a hit is a point, and everybody keeps playing ========
// Dodgeball: walk over a ball to pick it up, press to throw, press just before a ball lands to catch it. First to 5 wins a round, two rounds win the match.
// Kickball: press as the ball rolls in, then run. Every base is a point. Fielders pick the ball up and throw it at the runner; standing on a base is safe.
const PG76={dodge:3,kick:4},BS76=[[0,3.9],[6.6,-.2],[0,-4.1],[-6.6,-.2]],pl76=()=>pick([1,-1]);
function set76(S,k){const V=S.vs;V.pg=k;V.sp=PG76[k];V.db=[];V.kb=null;V.hj='';for(const p of V.f)p.hb=null;crew7(S);if(k==='kick'){V.kb={in:0,n:0,to:12,ord:[0,0]};turn76(S)}else placeD76(S)}
function placeD76(S){const V=S.vs,n=[0,0];for(const p of V.f){const j=n[p.tm]++;Object.assign(p,{x:(p.tm?1:-1)*(6+(j%2)*2),z:[0,-3.2,3.2,-1.6,1.6,0][j%6],y:1,vx:0,vy:0,vz:0,st:0,sw:0,hb:null,wt:0,yaw:p.tm?-1.57:1.57})}V.db=[-3.4,0,3.4].map((z,i)=>({id:i,x:0,y:.6,z,vx:0,vy:0,vz:0,by:null,tm:-1}));Object.assign(V.b,{x:0,y:-9,z:0,vx:0,vy:0,vz:0})}
function out76(S,b,v=0){b.tm=-1;if(v)tPuff(b.x,b.y,b.z,8)}
const lead76=(p,q,T)=>[clamp(q.x+q.vx*T*.7,-SX+.6,SX-.6),clamp(q.z+q.vz*T*.7,-SZ,SZ)];
function throwD76(S,p,q){const V=S.vs,b=p.hb,hu=vHum(p),big=p.gg>=1;if(!b)return;const o=V.f.filter(e=>e.tm!==p.tm);if(!q){const az=p.z+(p.iz||0)*4;q=o.sort((a,c)=>Math.abs(a.z-az)+(a.iv>0?4:0)-Math.abs(c.z-az)-(c.iv>0?4:0))[0]}if(!q)return;const d=Math.hypot(q.x-p.x,q.z-p.z),T=(big?.32:.42)+d*(big?.012:.03),[x,z]=lead76(p,q,T*(hu?1:big75()?.9:.4)),e=hu?(yR()?.2:.5):big75()?1.1:2;
 p.hb=null;b.by=null;b.tm=p.tm;b.sr=p;b.x=p.x+(p.tm?-1:1)*.9;b.y=p.y+1.5;b.z=p.z;b.big=big?1:0;lob75(b,x+(R()-.5)*e,q.y*.5+1,z+(R()-.5)*e,T,16);p.yaw=Math.atan2(x-p.x,z-p.z);p.sw=.4;p.hd=1;if(big)p.gg=0;squeak9(p.c,.05);nt75(big?[196,392,784]:[330,520],.06,45)}
function botD76(S,p,dt){const V=S.vs,big=big75(),ez=1-Math.min(.4,V.ez*.14),h=p.tm?1:-1,my=V.f.filter(q=>q.tm===p.tm),i=my.indexOf(p);let x=h*(5.5+(i%2)*2.2),z=[0,-3,3,-1.6,1.6,0][i%6]+Math.sin(S.t*.7+i*2)*1.1;
 if(p.hb){p.wt=(p.wt||0)+dt;x=h*3;if(p.wt>(big?.7:1.7)/ez+p.ai*.6){p.wt=0;throwD76(S,p,pick(V.f.filter(q=>q.tm!==p.tm&&q.iv<=0)))}}
 else{const b=V.db.filter(b=>!b.by&&b.tm<0&&b.x*h>-.9&&my.every(q=>q===p||q.hb||vHum(q)||Math.hypot(q.x-b.x,q.z-b.z)>=Math.hypot(p.x-b.x,p.z-b.z))).sort((a,c)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(c.x-p.x,c.z-p.z))[0];if(b){x=b.x;z=b.z}
  const a=V.db.find(b=>b.tm>=0&&b.tm!==p.tm&&b.vx*h>0&&Math.abs(b.x-p.x)<6);if(a){const zz=a.z+a.vz*Math.abs((p.x-a.x)/(a.vx||1));if(Math.abs(zz-p.z)<1.4&&!(a.seen||={})[p.c]){a.seen[p.c]=1;const r=R();if(r<(big?.5:.22)*ez)p.ja=1;else if(r<(big?.68:.28)*ez)p.bo=1;else p.sd=r<(big?.85:.5)*ez?zz>p.z?-1:1:0;p.sT=.5}}}
 if((p.sT=(p.sT||0)-dt)>0&&p.sd){z=p.z+p.sd*3;x=p.x}
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),k=(big?.8:.5)*ez;p.ix=d>.35?dx/d*k:0;p.iz=d>.35?dz/d*k:0}
function hit76(S,p,b){const V=S.vs,t=1-p.tm;p.st=.7;p.iv=1.7;p.vx=Math.sign(b.vx)*6;p.vy=5;p.on=0;b.tm=-1;b.vx*=-.25;b.vy=5;b.vz*=.3;tPuff(p.x,p.y+1.3,p.z,30,1);note(150,.16,.07,'triangle');giggle(p.c&1);if(b.sr)gig7(b.sr,.34);gig7(p,.2);if(p.hb){const h=p.hb;p.hb=null;h.by=null;h.y=1.2;h.vx=h.vz=0;h.vy=4}pnt76(S,t)}
function pnt76(S,t){const V=S.vs;if(V.ph!=='go')return;V.g[t]++;for(const p of V.f)if(p.tm===t)p.ch=.7;nt75([659,880],.05,80);if(V.f.some(p=>p.tm===t&&vHum(p)))S.stars++}
function tickD76(S,V,dt){
 if(V.ph==='go'){V.cl=Math.max(0,V.cl-dt);if(Math.max(...V.g)>=5||V.cl<=0&&V.g[0]!==V.g[1]){const t=V.g[0]>V.g[1]?0:1,me=vF(V.lc[0]);V.w[t]++;V.ez=me&&me.tm!==t?V.ez+1:0;V.ph='goal';V.T=0;for(const p of V.f)p.ch=p.tm===t?2.2:0;nt75([523,659,784,1047],.06,90)}}
 if(V.ph==='goal'&&V.T>2.3){if(Math.max(...V.w)>=2)return end76(S,V.w[0]>V.w[1]?0:1);V.g=[0,0];V.cl=80;V.ph='in';V.T=0;placeD76(S)}
 for(const p of V.f){if(p.bo&&V.ph==='go'&&p.st<=0){if(p.hb)throwD76(S,p);else if(p.sw<=0){p.sw=.4;p.hd=0;note(300,.08,.03,'triangle')}}p.bo=0;
  if(!p.hb&&V.ph==='go'&&p.st<=0){const b=V.db.find(b=>!b.by&&(b.tm<0||b.tm===p.tm)&&b.sr!==p&&b.y<2&&Math.hypot(b.x-p.x,b.z-p.z)<1.25)||V.db.find(b=>!b.by&&b.tm<0&&b.y<1.4&&Math.hypot(b.x-p.x,b.z-p.z)<1.15);if(b){b.by=p;b.tm=-1;b.seen=null;p.hb=b;p.wt=0;note(440,.08,.04,'triangle')}}}
 for(const b of V.db){if(b.by){const p=b.by;if(!V.f.includes(p)){b.by=null;continue}b.x=p.x+Math.sin(p.yaw)*.55;b.z=p.z+Math.cos(p.yaw)*.55;b.y=p.y+2.75;b.sr=null;continue}
  b.vy-=16*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  if(b.tm>=0&&V.ph==='go')for(const p of V.f){if(p.tm===b.tm||p.iv>0||Math.hypot(b.x-p.x,b.z-p.z)>1.15||Math.abs(b.y-p.y-1.1)>1.45)continue;if(p.sw>0&&!p.hd&&!p.hb){p.hd=1;b.tm=-1;b.by=p;p.hb=b;b.seen=null;p.ch=.8;p.wt=0;tPuff(p.x,p.y+1.8,p.z,24,1);nt75([784,1047,1319],.05,60);if(vHum(p))cute2('Great catch!');gig7(p,.4);pnt76(S,p.tm)}else{hit76(S,p,b);b.seen=null}break}
  if(b.y<.55){if(b.vy<-3)note(120,.06,.035,'triangle');b.y=.55;b.vy=Math.abs(b.vy)*.5;if(b.vy<1)b.vy=0;b.tm=-1;b.sr=null;b.seen=null;const f=Math.exp(-dt*(b.vy?8:2));b.vx*=f;b.vz*=f}
  if(Math.abs(b.z)>SZ){b.z=Math.sign(b.z)*SZ;b.vz*=-.6}if(Math.abs(b.x)>SX){b.x=Math.sign(b.x)*SX;b.vx*=-.5}}
}
// ---- kickball
function turn76(S){const V=S.vs,K=V.kb,t=K.in&1,L=V.f.filter(p=>p.tm===t),H=L.filter(vHum),Q=H.length?H:L;K.k=Q[K.ord[t]++%Q.length];Object.assign(K,{t:0,ph:'pit',ms:0,nb:1,sc:0,ov:0,hd:null,ht:0,fly:0,go:0});let i=0,j=0;
 for(const p of V.f){p.hb=null;p.sw=p.st=0;p.vx=p.vz=0;p.ch=0;if(p===K.k)Object.assign(p,{x:-.1,z:4.75,yaw:Math.PI});else if(p.tm===t)Object.assign(p,{x:(i%2?1:-1)*(3.6+(i>>1)*1.6),z:4.8,yaw:Math.PI,i:i++});else Object.assign(p,{x:[0,4.4,-4.4,2.4,-2.4,0][j%6],z:[-1.1,-2.6,-2.6,-.6,-.6,-3.6][j%6],yaw:0,j:j++})}
 ball76(V);if(vHum(K.k))setTimeout(()=>TM===S&&V.kb?.ph==='pit'&&cute2('Your turn! Kick!'),500)}
function ball76(V){Object.assign(V.b,{x:0,y:1.6,z:-.2,vx:0,vy:0,vz:0,big:0});V.kb.ph='pit';V.kb.t=0;V.kb.thr=-1}
function boot76(S,p,au){const V=S.vs,K=V.kb,b=V.b,big=p.gg>=1,hu=vHum(p),q=au?.3:1-Math.min(1,Math.abs(b.z-p.z+.9)/1.9),a=clamp((p.ix||0)*.95+(R()-.5)*(hu?.35:1.5),-1.15,1.15),v=big?21:9+q*6.5;if(big)p.gg=0;else gig7(p,.34);b.vx=Math.sin(a)*v;b.vz=-Math.cos(a)*v*.8;b.vy=big?9:5.5+q*4;b.y=Math.max(b.y,.9);b.big=big?1.2:0;b.q=1;K.ph='run';K.t=0;K.fly=1;p.hd=1;if(!p.sw)p.sw=.4;tPuff(b.x,b.y,b.z,big?30:14,big?1:0);squeak9(p.c,.06);nt75(big?[196,392,784]:[220,440],.07,45);if(hu)cute2('Run to the bases!')}
const safe76=(K,p)=>BS76.some((q,i)=>i>0&&i<K.nb&&Math.hypot(p.x-q[0],p.z-q[1])<1.35);
function over76(S,why){const V=S.vs,K=V.kb;if(K.ov)return;K.ov=1;K.t=0;K.ph='done';const p=K.k;if(why==='out'){p.st=.8;p.vy=5;p.on=0;tPuff(p.x,p.y+1.3,p.z,30,1);note(150,.2,.07,'triangle');giggle(p.c&1);if(vHum(p))cute2(K.sc?'Tagged! '+K.sc+(K.sc>1?' points!':' point!'):'Tagged! Next time!');for(const q of V.f)if(q.tm!==p.tm)q.ch=1.2}else{for(const q of V.f)if(q.tm===p.tm)q.ch=1.4;if(why==='home'){fanfare();tPuff(p.x,p.y+2,p.z,44,1);if(vHum(p))cute2('Home run!')}}}
function throwK76(S,p){const V=S.vs,K=V.kb,b=V.b,r=K.k,hu=vHum(p),d=Math.hypot(r.x-p.x,r.z-p.z),T=.3+d*.045,[x,z]=lead76(p,r,T*(hu?1:big75()?.95:.5)),e=hu?.3:big75()?1.2:2.6;K.hd=null;K.thr=p.tm;K.ts=p;K.tt=.35;p.sw=.4;p.hd=1;b.x=p.x+(x-p.x)/(d||1)*.9;b.z=p.z+(z-p.z)/(d||1)*.9;b.y=p.y+1.6;lob75(b,x+(R()-.5)*e,1,z+(R()-.5)*e,T,20);p.yaw=Math.atan2(x-p.x,z-p.z);nt75([330,520],.05,45)}
function botK76(S,p,dt){const V=S.vs,K=V.kb,b=V.b,r=K.k,big=big75(),ez=1-Math.min(.4,V.ez*.14);let x=p.x,z=p.z,k=(big?.84:.5)*ez;
 if(p===r){k=big?.9:.72;if(K.ph==='rol'){if(b.z>p.z-1.7&&!K.hs){K.hs=1;if(R()<.85)p.bo=1}x=p.x;z=p.z}else if(K.ph==='run'){const n=BS76[K.nb%4],s=safe76(K,p),dg=K.hd?1:Math.hypot(b.x-p.x,b.z-p.z)<4.5;if(!s||!dg&&K.t<9){x=n[0];z=n[1]}}}
 else if(p.tm===r.tm){x=(p.i%2?1:-1)*(3.6+(p.i>>1)*1.6);z=4.8}
 else if(K.ph==='run'){const F=V.f.filter(q=>q.tm===p.tm),near=F.every(q=>q===p||vHum(q)||Math.hypot(q.x-b.x,q.z-b.z)>=Math.hypot(p.x-b.x,p.z-b.z));if(K.hd===p){p.wt=(p.wt||0)+dt;const s=safe76(K,r);if(!s){x=r.x;z=r.z;k*=.7}if(!s&&p.wt>(big?.45:1.1)/ez){p.wt=0;throwK76(S,p)}}else if(near&&!K.hd){x=b.x+b.vx*.25;z=b.z+b.vz*.25}else{const q=BS76[(K.nb+(p.j||0))%4];x=q[0]*.8;z=q[1]*.8}}
 else{x=[0,4.4,-4.4,2.4,-2.4,0][(p.j||0)%6];z=[-1.1,-2.6,-2.6,-.6,-.6,-3.6][(p.j||0)%6]}
 const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);p.ix=d>.3?dx/d*k:0;p.iz=d>.3?dz/d*k:0}
function tickK76(S,V,dt){const K=V.kb,b=V.b;if(!V.f.includes(K.k)){turn76(S);return}const p=K.k;V.cl=80*(1-K.n/K.to);if(V.ph!=='go'){for(const q of V.f)q.bo=0;b.y=1.6+Math.sin(S.t*3)*.1;return}K.t+=dt;K.tt=Math.max(0,(K.tt||0)-dt);
 if(K.ph==='pit'){b.y=1.6+Math.sin(S.t*4)*.12;if(K.t>1.1){K.ph='rol';K.hs=0;b.y=.8;b.vz=(big75()?6.6:4.4)-K.ms*.7;note(260,.1,.04,'triangle')}}
 else if(K.ph==='rol'){b.y=.8;b.z+=b.vz*dt;if(b.z>SZ+.2){K.ms++;tPuff(b.x,.8,SZ,10);if(K.ms>1)K.au=1;ball76(V)}else if(K.au&&b.z>p.z-.9){K.au=0;boot76(S,p,1)}}
 for(const q of V.f){if(q.bo&&q.st<=0){if(K.hd===q&&K.ph==='run')throwK76(S,q);else if(q===p&&q.sw<=0){q.sw=.4;q.hd=0;note(300,.08,.03,'triangle')}}q.bo=0}
 if(K.ph==='rol'&&p.sw>.05&&!p.hd&&Math.hypot(b.x-p.x,b.z-p.z)<2.3){K.au=0;boot76(S,p)}
 if(K.ph==='run'||K.ph==='done'){if(K.hd){const h=K.hd;if(!V.f.includes(h))K.hd=null;else{b.x=h.x+Math.sin(h.yaw)*.6;b.z=h.z+Math.cos(h.yaw)*.6;b.y=h.y+2.9;b.vx=b.vy=b.vz=0}}else{b.vy-=20*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.y<.8){if(b.vy<-3){b.q=.7;note(110,.08,.045,'triangle')}b.y=.8;b.vy=Math.abs(b.vy)*.55;if(b.vy<1)b.vy=0;K.fly=0;K.thr=-1;const f=Math.exp(-dt*(b.vy?5:1.4));b.vx*=f;b.vz*=f}if(Math.abs(b.z)>SZ){b.z=Math.sign(b.z)*SZ;b.vz*=-.55;K.fly=0}if(Math.abs(b.x)>SX){b.x=Math.sign(b.x)*SX;b.vx*=-.55;K.fly=0}}}
 if(K.ph==='run'){if(!K.hd)for(const q of V.f)if(q.tm!==p.tm&&q.st<=0&&K.t>.35&&!(K.ts===q&&K.tt>0)&&Math.hypot(b.x-q.x,b.z-q.z)<1.35&&b.y-q.y<2.5){K.hd=q;K.ht=0;q.wt=0;note(440,.08,.04,'triangle');if(K.fly&&!yR()&&K.t>.5){q.ch=1;if(vHum(q))cute2('Great catch!');over76(S,'out');return}K.fly=0;K.thr=-1;break}
  const s=safe76(K,p),n=BS76[K.nb%4];
  if(Math.hypot(p.x-n[0],p.z-n[1])<1.25){K.sc++;pnt76(S,p.tm);gig7(p,.12);tPuff(n[0],.4,n[1],16,1);if(K.nb===4){over76(S,'home');return}K.nb++}
  else if(!s&&K.t>.7&&(K.thr>=0&&Math.hypot(b.x-p.x,b.z-p.z)<1.3&&Math.abs(b.y-p.y-1.1)<1.5||K.hd&&Math.hypot(K.hd.x-p.x,K.hd.z-p.z)<1.3&&Math.abs(K.hd.y-p.y)<1.3)){b.vx*=-.3;b.vz*=-.3;b.vy=5;K.hd=null;over76(S,'out');return}
  K.ht=K.hd&&s?K.ht+dt:0;if(K.ht>1.6||K.t>16)over76(S,'safe')}
 else if(K.ph==='done'&&K.t>1.9){K.n++;if(K.n%3===0)K.in++;if(K.n>=K.to){if(V.g[0]!==V.g[1]){const t=V.g[0]>V.g[1]?0:1,me=vF(V.lc[0]);V.ez=me&&me.tm!==t?1:0;return end76(S,t)}K.to+=6}turn76(S)}}
function end76(S,t){const V=S.vs;V.ph='end';V.T=0;V.wt=t;for(const p of V.f)p.ch=p.tm===t?99:2;win75(S,6)}
function tickP76(S,V,dt){const K=V.kb;V.ln=null;V.b.q=Math.max(0,(V.b.q||0)-dt*4);V.b.big=Math.max(0,(V.b.big||0)-dt);if(V.ph==='in'&&V.T>1.9){V.ph='go';V.T=0;nt75([523,784],.06,120)}
 for(const p of V.f){const hu=vHum(p);if(!hu){p.ix=p.iz=0;if(V.ph==='go')K?botK76(S,p,dt):botD76(S,p,dt)}else if(K&&p===K.k&&K.ph==='run'&&V.ph==='go'&&Math.hypot(p.ix,p.iz)<.2&&!(safe76(K,p)&&(K.hd||!yR()))){const n=BS76[K.nb%4],d=Math.hypot(n[0]-p.x,n[1]-p.z)||1;p.ix=(n[0]-p.x)/d*.85;p.iz=(n[1]-p.z)/d*.85}
  const still=K&&(p===K.k&&K.ph!=='run'||p.tm===K.k?.tm&&p!==K.k),mv=V.ph!=='in'&&p.st<=0&&!still,m=Math.hypot(p.ix,p.iz),L=Math.max(1,m);if(still&&p===K.k&&K.ph==='rol')p.vx=0;p.run=m>.15&&mv?1:0;const k=Math.min(1,dt*(p.on?12:6));if(mv){p.vx+=(p.ix/L*7.2-p.vx)*k;p.vz+=(p.iz/L*6.2-p.vz)*k}else if(p.st<=0)p.vx=p.vz=0;if(p.run&&p.sw<=0)p.yaw=Math.atan2(p.ix,p.iz);
  p.jb=p.ja?.16:Math.max(0,(p.jb||0)-dt);p.ja=0;if(p.jb>0&&p.on&&p.st<=0&&V.ph!=='in'){p.jb=0;p.on=0;p.vy=10.6;squeak9(p.c,.045)}
  p.vy-=27*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<=0){if(!p.on&&p.vy<-6)p.sq=.45;p.y=0;p.vy=0;p.on=1}const lo=!K&&p.tm?.8:-SX+.6,hi=!K&&!p.tm?-.8:SX-.6;p.x=clamp(p.x,lo,hi);p.z=clamp(p.z,-SZ+.3,SZ-.3)}
 for(let i=0;i<V.f.length;i++)for(let j=0;j<i;j++){const p=V.f[i],q=V.f[j];if(K&&p.tm!==q.tm)continue;const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz)||.01;if(d<1.05&&Math.abs(p.y-q.y)<1.4){const e=(1.05-d)/2/d;p.x+=dx*e;p.z+=dz*e;q.x-=dx*e;q.z-=dz*e}}
 K?tickK76(S,V,dt):tickD76(S,V,dt);const b=V.b;if(K&&!(K.hd)){b.ry=(b.ry||0)+b.vx*dt*1.2;b.rx=(b.rx||0)+b.vz*dt*1.2}V.c.x+=(0-V.c.x)*Math.min(1,dt*2)}
