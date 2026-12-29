// ======== AS MANY FAIRIES AS YOU WANT (Jade, 29 Dec 2026): tap a fruit or veggie and it joins, tap it again and it goes home. One, seven, or all of them ========
const L83=v=>{const l=Array.isArray(v)?[...new Set(v.filter(ok77))].slice(0,FZ77.length):ok77(v)?[v]:[];return l.length?l:null},
 all77=c=>{const q=Object.values(LK.pl).find(q=>q.c===c);return L83(q?q.f:X77[c]??PF.fz?.[ch9(c)])||[ch9(c)%12]};
function put83(c,l){l=L83(l);if(!l)return;const v=l.length>1?l:l[0];if(LK.g||Number.isInteger(c)){PF.fz={...(PF.fz||{}),[ch9(c)]:v};keep()}else X77[c]=v;const g=LK.g;if(g?.sv)g.rm.presence({f:v}).catch(()=>{});draw77()}
const sing83=(l,g=55)=>l.forEach((n,i)=>setTimeout(()=>note(n,.12,.035,'triangle'),i*g));
// a tap: join or go home. There is always at least one
function tog83(c,k,add){const l=all77(c);if(l.includes(k)){if(add)return;if(l.length<2){sing83([659,784]);return}sing83([784,587]);return put83(c,l.filter(q=>q!==k))}sing83([784,988,1319].map(n=>n*(1+(k%5)*.03)));put83(c,[...l,k])}
// the flock: the first fairy still shows the way by the shoulder, all the others swirl around like a merry-go-round
function flock83(S,dt,A,F,poster){const O=S.fx83||[],N=[],LS=[];A.forEach((p,i)=>{const f=F[i];if(!p||!f)return;const l=all77(f.ci);if(l.length>1)LS.push([p,f,l])});
 // a full sky, but never so many that the phone gets slow: everybody gets a fair share
 let room=44-F.filter(Boolean).length;for(let j=1;room>0&&LS.some(q=>q[2].length>j);j++)for(const[p,f,l]of LS)if(l.length>j&&room>0){room--;const n=l.length-1,m=j-1,k=l[j],id=f.ci+'|'+k,z=poster?.875:.7;let o=O.find(o=>o.id===id);
   if(!o)o={id,k:'',x:f.x,y:f.y+.2,z:f.z,vx:0,vy:0,vz:0,t:Math.random()*6,s:0,yaw:f.yaw,ci:f.ci,show:0,joy:0};N.push(o);o.k0=k;o.t+=dt;o.s+=(z*(n>12?.74:n>5?.84:.93)-o.s)*Math.min(1,dt*4);
   const kn=FZ77[k][0];if(o.k!==kn){o.k=kn;o.sw=.6}o.sw=Math.max(0,(o.sw||0)-dt);o.joy=p.ch>0?.4:Math.max(0,o.joy-dt);if(o.an){o.at+=dt;if(o.at>1.1){o.an=0;o.at=0}}else if((o.aw=(o.aw??1+Math.random()*4)-dt)<0){o.aw=4+Math.random()*5;o.an=1+Math.floor(Math.random()*3);o.at=0}
   const per=poster?9:8,ly=Math.floor(m/per),inL=Math.min(per,n-ly*per),u=(m%per+.5)/inL;let X,Y,Z;
   if(poster){const a=Math.PI*(1.12-u*1.24)+Math.sin(S.t*.5+ly)*.07,nw=clamp(DV.w/Math.max(1,DV.h)/1.9,.42,1),R=(2.5+ly*1.05)*nw+(1-nw)*.5;X=p.x+Math.cos(a)*R*1.12;Y=p.y+1.35+Math.sin(a)*(1.5+ly*.62);Z=p.z-.35-ly*.5}
   else{const q=S.st===5?0:S.cv??0,a=u*Math.PI*2+(S.t||0)*(ly%2?-.42:.5),R=1.75+ly*.8,dx=Math.cos(a)*R,dz=Math.sin(a)*R*(S.st===5?.35:.8)-.35;X=p.x+Math.cos(q)*dx+Math.sin(q)*dz;Z=p.z-Math.sin(q)*dx+Math.cos(q)*dz;Y=p.y+1.75+ly*.62}
   Y+=Math.sin(o.t*2.6)*.13;if(Math.hypot(X-o.x,Y-o.y,Z-o.z)>12){o.x=X;o.y=Y+1;o.z=Z;o.vx=o.vy=o.vz=0}
   const e=Math.min(dt,.05),K=20+m%5*2,C=7;o.vx+=((X-o.x)*K-(o.vx-(f.ax||0)*.7)*C)*e;o.vy+=((Y-o.y)*K-o.vy*C)*e;o.vz+=((Z-o.z)*K-(o.vz-(f.az||0)*.7)*C)*e;o.x+=o.vx*e;o.y+=o.vy*e;o.z+=o.vz*e;
   const v=o.v=Math.hypot(o.vx,o.vz),w=poster?-Math.sign(o.x-p.x)*.25:v>2.4?Math.atan2(o.vx,o.vz):S.cv??0;o.yaw+=Math.atan2(Math.sin(w-o.yaw),Math.cos(w-o.yaw))*Math.min(1,dt*5)}
 S.fx83=N}
