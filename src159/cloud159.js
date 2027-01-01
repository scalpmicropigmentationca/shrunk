// ======== THE GOLDEN CLOUD (Joe, 1 Jan 2027: "one big map and individual towns that you can drop into ... with a glider. If not a glider maybe a cloud"). The magic cloud of the old novel Journey to the West, drawn our own way
// You come into every big world high up on the cloud. The places below show as pictures, the one you are over lights up, and the down arrow drops everybody in. Afterwards the cloud waits beside you, and comes along when you walk far
// It is a ride like the helicopter (RI137), so everybody flies together and a friend with a code steers too
const CL159=RK137.length,near159=58;RK137.push({n:'Golden Cloud',t:'heli',v:33,a:25,cl:1});ST137.cloud=[[0,1.25,.6],[-1.25,1.2,-.3],[1.25,1.2,-.3],[0,1.25,-1.3],[-2.2,1.1,-1.2],[2.2,1.1,-1.2],[-1.1,1.2,1.5],[1.1,1.2,1.5],[0,1.2,-2.4],[0,1.15,2.3]];
const C159={
 on:V=>!!(V.ri&&RK137[V.ri.k].cl),
 // the places you can drop into. Team Work never shows the lamps the compass clue is about
 pls:(V,W)=>V.pl159||=[{P:W.home,n:HN137[V.kd],home:1,id:'home'},...W.PL.filter(p=>!p.old)],
 // once, when you come in. Coming back out of a doorway in the village you are already there
 start(S,V,W){if(V.cd159||V.men||V.x9?.ps||V.ph==='in'||!V.vh||V.ri||V.mv||V.T<.05)return;V.cd159=1;const me=me137(V),P=A137.P(W,me),v=(V.st159=P,V.cl159=RI137.mk(W,'cloud',CL159,W.at(P,0,V.at?-6:0)));V.vh.push(v);v.h=RI137.H(W,v.P);v.lk=1;if(V.bk159||PZ9||V.tk||V.kd==='globe'&&V.fl)return;
  RI137.board(S,V,W,v,V.pal?[...V.f,V.pal]:V.f);v.h+=38;v.g=RK137[CL159].a;v.in=1;if(!W.ball)V.c.y=v.h+1.7},
 tick(S,V,W,dt){this.start(S,V,W);const v=V.cl159;if(!v)return;
  if(this.on(V)){let b=null,m=near159;for(const p of this.pls(V,W)){const d=W.dist(p.P,v.P);if(d<m){m=d;b=p}}if(!v.dn){if(b!==v.tg&&v.t>1.2){v.tg=b;if(b){note(660,.08,.035,'triangle');if(!mute)say87(b.n)}}}
   else if(v.tg&&!v.d9){v.d9=1;v.to=v.tg.home?V.st159:RI137.spot(W,(a=>W.at(v.tg.P,9.6*Math.sin(a),-9.6*Math.cos(a)))(W.ball||V.kd==='roam'?0:V.c.yw));fx100('swish',.6)}
   v.w9=1;return}
  // just landed: this place is found
  if(v.w9){v.w9=0;const p=v.tg;v.d9=0;v.tg=null;const F=fd137(V.kd);if(p&&!p.home&&W.dist(p.P,v.P)<22&&!F[p.id]){F[p.id]=1;keep();A137.found(S,V,W,p,me137(V))}}
  // the cloud does not stay behind
  if(!V.ri&&!V.mv&&(v.cl=(v.cl||0)+dt)>2){v.cl=0;const P=A137.P(W,me137(V));if(!(!W.ball&&P[0]>1500)&&W.dist(P,v.P)>55){const T=RI137.spot(W,W.at(P,7.5,3));if(W.dist(T,P)<30){v.P=T;v.f=RI137.nor(W,T,RI137.n0(W,T).map((a,i)=>a+(W.ball?0:[.4,0][i])));v.h=RI137.H(W,T);v.lk=0;A137.puff(V,W,T,1.5,18)}}}},
 // where something on the land is in the picture
 px(V,W,P,h){if(W.ball){const q=Q76.globe.at(Q76.globe.view(V.c),P,h);return GFX.spotR(q[0],q[1],q[2])}return GFX.spotR(P[0],h,P[1])},
 // how far to the right, and how far ahead
 way(V,W,P){const c=V.c,o=V.ri.P;if(W.ball){const d=W.dist(o,P),t=v108.to(o,P);return[v108.dot(t,v108.x(c.f,o))*d,v108.dot(t,c.f)*d]}const a=V.kd==='roam'?0:c.yw,x=P[0]-o[0],z=P[1]-o[1];return[x*Math.cos(a)-z*Math.sin(a),-x*Math.sin(a)-z*Math.cos(a)]},
 hud(x,w,h,S,V,u){const W=V.W.big,v=V.ri;if(!W||!this.on(V)||V.x9?.ps)return;const bt=(V.kd==='woods'?118:64)*u;const F=fd137(V.kd),L=[];
  // the nearest places always show: on the ground when you can see them, at the edge of the screen when you have to turn
  const mw=V.f.find(p=>V.lc?.includes(p.c))||V.f[0],C=GFX.spotR(mw.x,mw.y+.8,mw.z);
  for(const p of this.pls(V,W)){const d=W.dist(p.P,v.P);if(d<330)L.push([d,p])}L.sort((a,b)=>a[0]-b[0]);L.length=Math.min(L.length,7);
  const B=[];for(const[d,p]of L){const on=p===v.tg,k=clamp(1.15-d/260,.35,1),r=(on?26+Math.sin(S.t*6)*1.5:12+12*k)*u,[R,F2]=this.way(V,W,p.P),m=58*u+r;let a=-1,b=0,e=0;if(F2>4)[a,b]=this.px(V,W,p.P,RI137.H(W,p.P)+(p.home?4:7));
   if(!(F2>4&&a>r&&a<w-r&&b>56*u&&b<h-r)){e=Math.atan2(-F2,R);a=w/2+Math.cos(e)*(w/2-m-60*u);b=h*.5+Math.sin(e)*(h/2-m);e+=9}
   a=clamp(a,r+66*u,w-r-66*u);b=clamp(b,r+(Math.abs(a-w/2)<190*u?160:84)*u,h-r-bt);
   // never on top of the crew
   const dx=a-C[0],dy=b-C[1]+14*u,g=92*u+r*.4;if(Math.abs(dx)<g&&Math.abs(dy)<84*u)a=C[0]+(dx<0||b+r>h*.62?-g:g);if(on&&b+r>h*.62&&a+r>w*.64)a=w*.64-r;
   a=clamp(a,r+66*u,w-r-66*u);for(const q of B){const s=q[2]+r+3*u;if(Math.abs(a-q[0])<s&&Math.abs(b-q[1])<s)b=q[1]+(b<q[1]?-s:s)}if(!on&&(b<r+40*u||b>h-r-bt+14*u||Math.abs(a-C[0])<80*u&&b>C[1]-70*u&&b<C[1]+110*u))continue;B.push([a,b,r,d,p,on,k,e])}
  for(const[a,b,r,d,p,on,k,e]of B.reverse()){x.globalAlpha=on?1:.45+.5*k;if(e){const q=e-9;x.fillStyle='#fff6e6';x.beginPath();x.moveTo(a+Math.cos(q)*(r+11*u),b+Math.sin(q)*(r+11*u));x.lineTo(a+Math.cos(q+.5)*r,b+Math.sin(q+.5)*r);x.lineTo(a+Math.cos(q-.5)*r,b+Math.sin(q-.5)*r);x.closePath();x.fill()}
   x.fillStyle='#0f243c60';x.beginPath();x.arc(a,b+3*u,r,0,7);x.fill();x.fillStyle=on?'#ffe04d':'#fff6e6';x.beginPath();x.arc(a,b,r,0,7);x.fill();x.lineWidth=2.4*u;x.strokeStyle=F[p.id]||p.home?'#46b06a':'#b4532c';x.setLineDash([4*u,3*u]);x.stroke();x.setLineDash([]);
   if(p.home){x.fillStyle='#b4532c';const q=r*.55;x.beginPath();x.moveTo(a,b-q);x.lineTo(a+q,b);x.lineTo(a+q*.66,b);x.lineTo(a+q*.66,b+q*.8);x.lineTo(a-q*.66,b+q*.8);x.lineTo(a-q*.66,b);x.lineTo(a-q,b);x.closePath();x.fill()}else dr7(x,ic137(p.k),a-r*.78,b-r*.78,r*1.56);
   if(on){font87(x,19*u);const t=p.n,W2=x.measureText(t).width+24*u,y=b-r-18*u;RR('#8e3a2aee',clamp(a-W2/2,4,w-W2-4),y-14*u,W2,28*u,14*u);word87(x,t,clamp(a,W2/2+4,w-W2/2-4),y,19*u,'#fff6e6',null)}x.globalAlpha=1}
  if(!v.dn)Q76.mount.tip(x,w,V.kd==='woods'?h-62*u:h,u,v.tg?'Down arrow: drop in!':'Fly to a place you like!')}};
// the round button shows what it does in every ride: a down arrow
for(const k of['globe','roam','ville','woods']){const o=Q76[k],d=Object.getOwnPropertyDescriptor(o,'ic');Object.defineProperty(o,'ic',{configurable:true,enumerable:true,get(){return TM?.vs?.ri?'dn136':d?.get?d.get.call(o):d?.value}})}
// back out of a doorway in the village: you are already there
{const o=Q76.ville.set;Q76.ville.set=function(S){const b=BKV1,r=o.call(this,S);S.vs.bk159=b;return r}}
{const t9=A137.tick;A137.tick=function(S,V,dt){t9.call(this,S,V,dt);const W=V.W.big;if(W)C159.tick(S,V,W,dt)};
 for(const k of['globe','roam','ville','woods']){const h=Q76[k].hud;Q76[k].hud=function(x,w,z,S,V,u,A){const r=h.call(this,x,w,z,S,V,u,A);if(!V.mv)try{C159.hud(x,w,z,S,V,u)}catch{}return r}}}
