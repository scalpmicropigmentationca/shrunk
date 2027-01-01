// ======== THE DROP, done over (Joe, 1 Jan 2027: "there's a battle bus and you can see where you want to drop it very easy to identify, ours looks super busy. The gliders usually can be put away and they can dive down too")
// One thing at a time, and nothing else on the screen. 1: the big cloud flies over the whole land by itself, the towns stand there as giants with their name. 2: jump, and dive. 3: your own little cloud comes out and you glide. The one button puts it away again to dive faster
// The crew falls together and everybody steers, each plushie also with its own stick. Low over the ground the cloud always comes out, so a landing is always soft
const D160={bus:84,run:330,v:25,low:30,c:[[36,20,44,-44],[9,15,7,-11],[17,8,14,-7]]};
Object.assign(C159,{
 // how far to the right, and how far ahead, seen from the way you fly
 way(V,W,P){const v=V.ri,r=this.right(W,v),d=W.dist(v.P,P),D=W.ball?v108.to(v.P,P).map(a=>a*d):[P[0]-v.P[0],P[1]-v.P[1]];return[RI137.dot(D,r),RI137.dot(D,v.f)]},
 right:(W,v)=>W.ball?v108.x(v.f,v.P):[-v.f[1],v.f[0]],
 turn(W,v,a){const r=this.right(W,v),C=Math.cos(a),N=Math.sin(a);v.f=RI137.nor(W,v.P,v.f.map((f,i)=>f*C+r[i]*N))},
 go(W,v,d,s){if(Math.abs(s)<1e-5)return;v.P=RI137.go(W,v.P,RI137.nor(W,v.P,d.map(a=>a*Math.sign(s))),Math.abs(s))[0];v.f=RI137.nor(W,v.P,v.f);if(!W.ball){const l=Math.hypot(...v.P),M=W.o.RN-12;if(l>M)v.P=v.P.map(a=>a*M/l)}},
 gr:(W,P)=>Math.max(RI137.H(W,P),W.o.wy),
 // once, when you come in. Coming back out of a doorway in the village you are already there
 start(S,V,W){if(V.cd159||V.men||V.x9?.ps||V.ph==='in'||!V.vh||V.ri||V.mv||V.T<.05)return;V.cd159=1;const P=A137.P(W,me137(V));V.st159=P;const v=V.cl159=RI137.mk(W,'cloud',CL159,W.at(P,-7.5,3));v.pk=v.P;v.h=RI137.H(W,v.P);v.lk=1;V.vh.push(v);if(V.bk159||PZ9||V.tk||V.kd==='globe'&&V.fl)return;this.board(S,V,W,v)},
 board(S,V,W,v){this.lod(W);const all=V.pal?[...V.f,V.pal]:V.f,P=A137.P(W,me137(V)),a=R()*6.283;v.P=P;v.f=RI137.nor(W,P,RI137.n0(W,P));this.turn(W,v,a);Object.assign(v,{st:0,t:0,sp:0,vy:0,h:this.gr(W,P)+1,o:P,B:null,to:null,dn:0,pi:0,ro:0,c:0,gt:0,tg:null});V.ri=v;for(const p of all){p.r7=W.ball?[p.n,p.h]:[[p.x,p.z],p.y];p.o5=[0,0];p.ch=.6}V.m137&&(V.m137.sn=V.sn);if(W.ball){V.dn8=null;V.trl=null;V.c.f=v.f}else V.c.yw=Math.atan2(-v.f[0],-v.f[1]);V.cm159={b:0,d:1,q:[...D160.c[0]]};nt75([330,440,554,659,880],.05,90);fx100('ready',.4);if(!mute)say87('Pick a town, then jump!')},
 on:V=>!!(V.ri&&RK137[V.ri.k].cl),
 fly(S,V,W,all,dt){const v=V.ri;v.t+=dt;let x=0,z=0,pr=0;for(const p of all){const hu=p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c];if(hu){x+=p.ix||0;z+=p.iz||0;pr|=p.ja||p.bo?1:0}p.ja=p.bo=p.ro=0;p.jb=0;p.sq=Math.max(0,(p.sq||0)-dt*2.6);p.ch=Math.max(0,(p.ch||0)-dt)}x=clamp(x,-1,1);z=clamp(z,-1,1);const g=this.gr(W,v.P);
  if(v.st===0){v.sp+=((v.t>.5?D160.v:0)-v.sp)*(1-Math.exp(-dt*1.2));this.turn(W,v,x*.4*dt);this.go(W,v,v.f,v.sp*dt);v.h+=(D160.bus+Math.sin(v.t*1.1)*.6-v.h)*(1-Math.exp(-dt*1.25));v.ro+=(x*.16-v.ro)*(1-Math.exp(-dt*3));v.B={P:v.P,h:v.h,f:v.f,pi:0,ro:v.ro};
   if(pr&&v.t>1.8||W.dist(v.P,v.o)>Math.min(D160.run,(W.o.RN||999)-90)){v.st=1;v.vy=4;v.h+=1.5;v.gt=0;v.bt=0;nt75([880,784,659,523],.05,60);fx100('swish',.6);for(const p of all){p.ch=.4;squeak9(p.c,.05)}}}
  else{const B=v.B;if(B){v.bt+=dt;B.h+=dt*5;const r=RI137.go(W,B.P,B.f,D160.v*dt);B.P=r[0];B.f=r[1];if(v.bt>5)v.B=null}
   const up=v.h-g;if(pr&&up>D160.low+4){v.st=v.st===1?2:1;v.gt=0;v.st===2?(nt75([523,659,784],.05,50),fx100('ready',.3)):(nt75([784,587],.05,50),fx100('swish',.6))}
   if(v.st===1&&up<D160.low){v.st=2;v.gt=0;nt75([523,659,784],.05,50);fx100('ready',.3)}v.gt+=dt;const gl=v.st===2;v.vy+=((gl?-9:-31)-v.vy)*(1-Math.exp(-dt*(gl?4.2:1.7)));
   if(!v.to&&up<20){const h=W.home,near=W.dist(v.P,h)<(W.ball?16:W.o.R0+4)&&V.kd!=='roam';v.to=near?V.st159:RI137.spot(W,v.P)}
   if(v.to){if(v.h-g<9)RI137.poof(S,V,W,v,3.4);const d=W.dist(v.P,v.to),T=Math.max(.15,(v.h-this.gr(W,v.to))/9);if(d>.05){const D=W.ball?v108.to(v.P,v.to):[v.to[0]-v.P[0],v.to[1]-v.P[1]];this.go(W,v,D,Math.min(d,(d/T+1.5)*dt))}if(v.h<=this.gr(W,v.to)+.5&&d<1){this.land(S,V,W,v,all);return}}
   else{this.turn(W,v,x*(gl?1:.75)*dt);this.go(W,v,v.f,(gl?15-z*9:8-z*11)*dt);this.go(W,v,this.right(W,v),x*(gl?8:12)*dt)}
   v.h=Math.max(v.h+v.vy*dt,this.gr(W,v.P)+(v.to?.45:1));v.ro+=(x*(gl?.35:.2)-v.ro)*(1-Math.exp(-dt*4));if(!mute&&(v.mt=(v.mt||0)-dt)<0){v.mt=.13;nz52(gl?.012:.03,.13,gl?500:900)}}
  // which town are you over: the nearest one to where you come down
  let b=null,m=46;for(const p of this.pls(V,W)){const d=W.dist(p.P,v.P);if(d<m){m=d;b=p}}v.tg=b;
  const n=all.length,rt=this.right(W,v),s=ST137.cloud;all.forEach((p,i)=>{let P,h;if(v.st===0){const q=s[i%s.length];P=RI137.go(W,RI137.go(W,v.P,v.f,q[2]*1.7)[0],RI137.nor(W,v.P,rt),q[0]*1.7)[0];h=v.h+q[1]*1.55}else{const o=p.o5||=[0,0],hu=p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c],k=1-Math.exp(-dt*3);o[0]+=((hu?p.ix||0:0)*1.6-o[0])*k;o[1]+=((hu?p.iz||0:0)*1.6-o[1])*k;const X=(i-(n-1)/2)*3+o[0];P=RI137.go(W,RI137.go(W,v.P,v.f,-Math.abs(i-(n-1)/2)*1.2-o[1])[0],RI137.nor(W,v.P,rt),X)[0];h=v.h+Math.sin(v.t*2+i*2)*.15}
   const o=p.r7,u=Math.min(1,v.t/.8);if(o&&u<1&&v.st===0){P=W.ball?v108.n(P.map((a,j)=>o[0][j]*(1-u)+a*u)):P.map((a,j)=>o[0][j]*(1-u)+a*u);h=o[1]*(1-u)+h*u+Math.sin(u*Math.PI)*2}
   if(W.ball){p.n=P;p.h=h;p.fw=RI137.nor(W,P,v.f);p.vt=[0,0,0];p.sp8=0}else{p.x=P[0];p.z=P[1];p.y=h;p.yaw=Math.atan2(v.f[0],v.f[1]);p.vx=p.vz=0;p.v84=0}p.vy=v.st===1?-9:0;p.on=v.st===1?0:1;p.run=p.wet=p.swm=p.cb=0;p.gl=0;p.rl=-.3;p.ds=0});
  for(const b of W.objs(v.P,'C',6))if(!b.off&&W.dist(b.P,v.P)<3.2&&Math.abs((b.y??b.h)-v.h)<4){b.off=1;S.stars++;fx100('coin',.4);A137.puff(V,W,b.P,1,7)}
  this.cam(V,W,v,dt);if(!W.ball){const c=V.c;c.x=v.P[0];c.z=v.P[1];c.y=v.h+1.7;c.go=1;c.yw=Math.atan2(-v.f[0],-v.f[1]);c.pt=c.pt==null?c.pt:.34}else V.c.f=RI137.nor(W,V.c.n,v.f)},
 // the camera: behind and above, looking at the land. It glides from one job to the next and back to the normal one after the landing
 cam(V,W,v,dt){const m=V.cm159;if(!m)return;const w=D160.c[v.st],k=1-Math.exp(-dt*2);m.d=1;m.b=Math.min(1,m.b+dt/1.5);m.q=m.q.map((a,i)=>a+(w[i]-a)*k);const back=RI137.go(W,v.P,v.f.map(a=>-a),m.q[0])[0];m.P=back;m.h=Math.max(v.h+m.q[1],this.gr(W,back)+3);m.Q=RI137.go(W,v.P,v.f,m.q[2])[0];m.lh=v.h+m.q[3];m.up=clamp((v.h-this.gr(W,v.P)-14)/52,0,1)},
 land(S,V,W,v,all){const F=fd137(V.kd),p=this.pls(V,W).filter(p=>W.dist(p.P,v.to)<24).sort((a,b)=>W.dist(a.P,v.to)-W.dist(b.P,v.to))[0];v.P=v.to;RI137.out(S,V,W,all);A137.puff(V,W,v.to,1,26);for(const q of all){q.ch=.8;q.sq=.5}fx100('land',.4);PF.cl9=(PF.cl9||0)+1;keep();v.P=v.pk;v.h=RI137.H(W,v.P);v.B=null;v.st=0;if(p&&!p.home&&!F[p.id]){F[p.id]=1;keep();A137.found(S,V,W,p,me137(V))}},
 tick(S,V,W,dt){this.start(S,V,W);const m=V.cm159;if(m&&!V.ri){m.b-=dt/1.2;m.up=Math.max(0,(m.up||0)-dt*2);if(m.b<=0)V.cm159=null}},
 // the whole land, far away, in one coarse piece of knitting. Made once for each world
 lod(W){if(W.lod)return;const B=W.ball,pos=[],cl=[],ix=[],kt=[],add=(P,i,j)=>{const c=W.tint(P),h=Math.max(W.H?B?W.H(P):W.H(P[0],P[1]):0,W.o.wy)-2.2;B?pos.push(P[0]*(B+h),P[1]*(B+h),P[2]*(B+h)):pos.push(P[0],h,P[1]);cl.push(c);kt.push(i*3,j*3)};
  if(B){const a=128,b=64;for(let j=0;j<=b;j++)for(let i=0;i<=a;i++){const t=i/a*6.28319,u=clamp(j/b,.002,.998)*Math.PI;add([Math.cos(t)*Math.sin(u),Math.cos(u),Math.sin(t)*Math.sin(u)],i,j)}for(let j=0;j<b;j++)for(let i=0;i<a;i++){const p=j*(a+1)+i,q=p+a+1;ix.push(p,p+1,q,p+1,q+1,q)}}
  else{const n=100,S2=Math.min(W.o.RN+40,640),s=S2*2/n;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)add([-S2+i*s,-S2+j*s],i,j);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const p=j*(n+1)+i,q=p+n+1;ix.push(p,q,p+1,p+1,q,q+1)}}
  W.lod={pos,cl,ix,kt}},
 // nothing but names: the towns ahead while you ride, the one you are over while you fall
 hud(x,w,h,S,V,u){const W=V.W.big,v=V.ri,m=V.cm159;if(!W||!v||!m||V.x9?.ps)return;const bus=v.st===0,L=[];for(const p of this.pls(V,W)){const d=W.dist(p.P,v.P),[R,F]=this.way(V,W,p.P);if(bus?d>300||F<14||Math.abs(R)>F*1.1:p!==v.tg)continue;// the name stands at the feet of its town, and only when you can see that town
   let[a,b]=this.px(V,W,p.P,RI137.H(W,p.P));if(a<60*u||a>w-60*u||b<(bus?34:16)*u||b>h*.74||bus&&Math.abs(a-w/2)<85*u&&b<88*u)continue;b+=17*u;L.push([bus?Math.abs(a-w/2)+Math.abs(b-h*.42):0,p,a,b])}
  L.sort((a,b)=>a[0]-b[0]);const D=[];for(const[,p,a,b]of L){if(D.length>=(bus?3:1))break;const z=(D.length?17:25)*u;font87(x,z,800);const W2=x.measureText(p.n).width;if(D.some(q=>Math.abs(q[0]-a)<(q[2]+W2)/2+14*u&&Math.abs(q[1]-b)<40*u))continue;D.push([a,b,W2]);x.globalAlpha=D.length>1?.9:1;word87(x,p.n,clamp(a,W2/2+(b<84*u?84*u:8),w-W2/2-8),b,z,'#fff',D.length>1?'#1b3b63':'#b4532c');x.globalAlpha=1}
  // one line of help, for the first few flights only
  if((PF.cl9||0)<4){const t=bus?v.t>1.6?'Press the arrow to jump!':'':v.h-this.gr(W,v.P)<D160.low+4?'':v.st===1?'Cloud out: glide!':'Cloud away: dive!';if(t)tip91(x,w,h-20*u,u,t)}}});
{const t0=RI137.tick,b0=RI137.board;RI137.tick=function(S,V,W,all,dt){return C159.on(V)?C159.fly(S,V,W,all,dt):t0.call(this,S,V,W,all,dt)};RI137.board=function(S,V,W,v,all){return RK137[v.k].cl?C159.board(S,V,W,v):b0.call(this,S,V,W,v,all)};
 // the screen is empty but for the stick and one button: an arrow to jump or dive, a cloud to glide
 for(const k of['globe','roam','ville','woods']){const o=Q76[k],h=o.hud,d=Object.getOwnPropertyDescriptor(o,'ic');o.hud=function(x,w,z,S,V,u,A){if(C159.on(V)&&!V.x9?.ps){try{C159.hud(x,w,z,S,V,u)}catch(e){console.error(e)}return}return h.call(this,x,w,z,S,V,u,A)};Object.defineProperty(o,'ic',{configurable:true,enumerable:true,get(){const V=TM?.vs;return V&&C159.on(V)?V.ri.st===1?'rk5':'dn136':d.get.call(o)}})}
 setInterval(()=>document.body.classList.toggle('sky159',!!(TM?.st===7&&TM.vs?.cm159&&C159.on(TM.vs)&&!TM.vs.x9?.ps)),60);
 const c=document.createElement('style');c.textContent='body.sky159 :is(#ja0,#ja1,#iv68,#mm137,#fb77,#ts101,#nt20,#swp,.bk7){opacity:0!important;pointer-events:none!important;animation:none!important}body.sky159 #dash #w4 .ca{right:max(20px,calc(var(--sr) + 6px));bottom:calc(20px + var(--sb));width:clamp(92px,26vmin,128px);height:clamp(92px,26vmin,128px)}';document.head.append(c)}
