// ======== THE HOT AIR BALLOON (Joe, 31 Dec 2026: his daughter wants to go in the balloon and ride it). Two of them: one by the square, one at the Balloon Field.
// Stand in the gold ring and everybody hops in. The stick flies, the up arrow lights the burner, the down arrow lands on a good flat spot. Everybody in the basket steers together
// The skill stays: the compass and the clue work from the sky too, and a job only starts once you are back on the ground
const BA136=[off108([0,1,0],5.8,11.8),sf108(W108.S[4],0,6)],UP136=10.5,
 // how high is safe here: over the lighthouse, the tree house and the hills
 top136=n=>Math.max(UP136,H108(n)+6.5,v108.d(n,W108.S[2])<17?15:0,v108.d(n,W108.S[7])<15?13:0);
W108.so=W108.so.filter(q=>v108.d(q[0],BA136[1])>.5&&!(q[1]===.75&&v108.d(q[0],BA136[0])<5.5));
for(const k of['T','F','G'])W108[k]=W108[k].filter(q=>v108.d(q.n,BA136[0])>(k==='T'?5.5:3.4));
for(let i=0;i<30;i++){const y=1-(i+.5)/15,a=i*2.39996,r=Math.sqrt(1-y*y);W108.B.push({n:[Math.cos(a)*r,y,Math.sin(a)*r],h:UP136+1.6+(i%3)*2.6,big:1,sky:1})}
const B136={
 reset(V){V.bl=BA136.map(n=>({n,h:H108(n),f:[1,0,0],c:0,lk:0}));V.fl=null;V.sn=null},
 hum:(V,p)=>p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c],
 // a flat place with nothing in the way, as near as can be. A home spot is always good
 spot(V,b){const other=n=>V.bl.every(q=>q===b||v108.d(q.n,n)>7),hm=BA136.filter(n=>v108.d(n,b.n)<9&&other(n)).sort((x,y)=>v108.d(x,b.n)-v108.d(y,b.n))[0];if(hm)return hm;
  const ok=n=>{const h=H108(n);return h>-.15&&other(n)&&W108.S.every(q=>v108.d(q,n)>8.3)&&W108.so.every(q=>v108.dot(q[0],n)<.985||v108.d(q[0],n)>q[1]+3)&&W108.K.every(q=>v108.d(q.n,n)>4)&&[[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]].every(q=>Math.abs(H108(off108(n,q[0],q[1]))-h)<1.1)};
  for(let r=0;r<46;r+=1.5)for(let i=0;i<(r?14:1);i++){const n=off108(b.n,Math.cos(i*.4488)*r,Math.sin(i*.4488)*r);if(ok(n))return n}return BA136.find(other)||BA136[0]},
 board(S,V,b,all){V.fl=b;Object.assign(b,{t:0,c:0,dn:0,g:UP136,vt:[0,0,0],vy:0,fi:1});V.sn=v108.d(b.n,W108.O)<17?'sq':W108.S.findIndex(q=>v108.d(q,b.n)<17);for(const p of all){p.b136=[p.n,p.h];p.ch=.6}nt75([392,523,659,784,1047],.05,95);this.burn(1);Q76.globe.say(V,'Up, up and away! The stick flies the balloon.');teamUI()},
 burn(k){nz52(.16*k,.55,520);nz52(.07*k,.4,1900)},
 // the trail (Joe, 31 Dec 2026: little dots to eat, a trail to the spot, not only a compass). The lesson stays: the clue still names the direction, and once a kid knows it the first dot is farther off, so you pick the way first and the dots say you were right
 trail(S,V,all,me,dt,go,l,n){if(!go){V.trl=null;return}const far=V.trl&&!V.fl&&(V.tf=(V.tf||0)+dt)>2.5&&!V.trl.some(q=>!q.off&&v108.d(q.n,me.n)<13);if(V.trl&&V.tf>2.5)V.tf=0;if(V.fl&&V.trl&&V.fl.t<1)V.trl=null;
  if(!V.trl||far&&l>12){V.tf=0;V.tn=0;V.trl=[];const big=!yR(),st=g104('dir108',0),a=Math.min(l*.45,big?15:st<1?3:9),d=v108.to(me.n,n),e=l-(V.q<V.rt.length?6:5);for(let q=a;q<e&&V.trl.length<34;q+=1.9){const p=v108.go(me.n,d,q);if(W108.so.every(o=>v108.dot(o[0],p)<.99||v108.d(o[0],p)>o[1]+.5))V.trl.push({n:p,h:Math.max(H108(p),W108.WY)+.75,k:V.trl.length,off:0})}}
  if(!V.fl)for(const q of V.trl)if(!q.off)for(const p of all)if(v108.dot(p.n,q.n)>.9994&&v108.d(p.n,q.n)<1.5&&Math.abs(p.h+.7-q.h)<2.2){q.off=1;const k=V.tn++;note(NOTES[k%8]*(1+(k>>3)%2),.1,.045,'triangle');nz52(.035,.05,1500);if(k%3===2)S.stars++;p.sq=Math.max(p.sq||0,.22);Q76.globe.puff(V,q.n,q.h,7,1);break}},
 // on the ground: is somebody standing in the gold ring?
 wait(S,V,all,me,dt){if(V.tk||V.pop||V.pty>0){for(const b of V.bl){b.c=0;if(V.tk)b.lk=0}return}
  for(const b of V.bl){let on=0,nr=0;for(const p of all)if(this.hum(V,p)){const d=v108.d(p.n,b.n);if(d<4.8&&Math.abs(p.h-b.h)<3){nr=1;if(d<3.5||p.sp8<5)on=1}}if(!nr)b.lk=0;
   if(!V.hb&&v108.d(me.n,b.n)<10){V.hb=1;Q76.globe.say(V,'Stand in the gold ring to ride the balloon!')}
   if(on&&!b.lk){const o=b.c;b.c+=dt/1.1;if((o*5|0)<(b.c*5|0))note(440+b.c*330,.08,.04,'triangle');if(b.c>=1)return this.board(S,V,b,all)}else b.c=Math.max(0,b.c-dt*2)}},
 fly(S,V,all,me,dt,F){const b=V.fl,G=Q76.globe;b.t+=dt;b.fi=Math.max(0,(b.fi||0)-dt);let x=0,z=0,up=0,dn=0;
  for(const p of all){if(this.hum(V,p)){x+=p.ix||0;z+=p.iz||0;up|=p.ja?1:0;dn|=p.bo?1:0}p.jb=p.ja||p.bo?1:0;p.ja=p.bo=0;p.sq=Math.max(0,(p.sq||0)-(p===V.pal?dt*2.6:0));if(p===V.pal)p.ch=Math.max(0,p.ch-dt)}
  if(up&&b.t>.6){b.fi=.9;this.burn(.8);note(330,.2,.035,'triangle');if(b.dn){b.dn=0;b.g=UP136}else b.g=Math.min(30,Math.max(UP136,b.g)+6)}
  if(dn&&b.t>1.5&&!b.dn){b.dn=1;b.to=this.spot(V,b);nt75([784,659,523],.045,110);G.say(V,'Down we go!')}
  if(!b.dn&&b.fi<=0&&b.g>UP136)b.g=Math.max(UP136,b.g-dt*1.3);
  const m=Math.min(1,Math.hypot(x,z)),w=m>.12&&!b.dn?v108.n(v108.t([0,1,2].map(i=>F.r[i]*x+F.b[i]*z),b.n)):null,l=b.dn?v108.d(b.n,b.to):0,low=clamp((b.h-3)/8,0,1);
  let g=[0,0,0],k=1-Math.exp(-dt*1.9);if(b.dn){if(l>.02){const d=v108.to(b.n,b.to),v=Math.min(11,l*1.6+.3);g=d.map(q=>q*v);k=1-Math.exp(-dt*4)}}else if(w)g=w.map(q=>q*11*m*low);
  for(let i=0;i<3;i++)b.vt[i]+=(g[i]-b.vt[i])*k;const sp=Math.hypot(...b.vt);if(sp>.01)b.n=v108.n(v108.go(b.n,b.vt.map(q=>q/sp),sp*dt));if(b.dn&&l<.25)b.n=b.to;b.vt=v108.t(b.vt,b.n);b.f=v108.n(v108.t(b.f,b.n));
  if(b.t>.75){const gd=H108(b.n),T=b.dn?(l>5?Math.max(UP136-2,gd+6,top136(b.n)-1):l>.6?gd+2+l*1.6:gd):Math.max(b.g,top136(b.n))+Math.sin(b.t*1.1)*.5,v=clamp((T-b.h)*(b.dn?1.5:1),-6.5,6);b.vy+=((b.dn&&l<=.6?Math.min(v,-.9):v)-b.vy)*(1-Math.exp(-dt*3));b.h=Math.max(gd,b.h+b.vy*dt)}
  // everybody has a place in the basket, looks where you fly, and turns around to smile when you float
  const n=all.length,R=v108.x(b.f,b.n);all.forEach((p,i)=>{const a=i/n*6.283+.6,r=n<2?0:n<6?.92:1.15,q=v108.n(b.n.map((v,j)=>v+(b.f[j]*Math.cos(a)+R[j]*Math.sin(a))*r/R0108)),h=b.h+1.05,o=p.b136,e=o?Math.min(1,b.t/.6):1;
   p.n=e<1?v108.n(q.map((v,j)=>o[0][j]*(1-e)+v*e)):q;p.h=e<1?o[1]*(1-e)+h*e+Math.sin(e*Math.PI)*2.2:h;p.vt=[0,0,0];p.vy=0;p.on=e<1?0:1;p.wet=p.run=0;p.ds=0;p.sp8=p===me?sp*.45:0;const t=w||(b.dn?F.b:v108.n(F.b.map((v,j)=>v+F.r[j]*(i%2?-.6:.6)))),c=1-Math.exp(-dt*(w?7:2.5));p.fw=v108.n(v108.t(p.fw.map((v,j)=>v+(t[j]-v)*c+(v108.dot(p.fw,t)<-.9?F.r[j]*.12:0)),p.n))});
  for(const q of V.bs)if(!q.off&&q.sky&&v108.dot(q.n,b.n)>.996&&v108.d(q.n,b.n)<4.4&&Math.abs(q.h-b.h-2)<5.5){q.off=1;me.sr=(me.sr||0)+1;S.stars+=3;nt75([NOTES[me.sr%8],NOTES[me.sr%8]*1.5],.05,70);G.puff(V,q.n,q.h,24,1);for(const p of all)p.ch=.5}
  // what is down there?
  if(!b.dn&&b.t>3.5){const i=W108.S.findIndex(q=>v108.d(q,b.n)<11),sq=v108.d(W108.O,b.n)<11,id=sq?'sq':i<0?null:i,tg=V.q<V.rt.length?V.rt[V.q]:'sq';if(id!==null&&id!==V.sn){V.sn=id;const nm=sq?'the square':'the '+SN108[i][0];if(id===tg){nt75([659,880],.045,90);G.say(V,`There is ${nm}! Tap the down arrow to land.`)}else G.say(V,`Look down! That is ${nm}.`)}if(id===null&&V.sn!==null&&v108.d(V.sn==='sq'?W108.O:W108.S[V.sn]||W108.O,b.n)>17)V.sn=null}
  if(b.dn&&l<.3&&b.h-H108(b.n)<.12){V.fl=null;b.n=b.to;b.h=H108(b.n);b.dn=0;b.lk=1;b.c=0;V.dn8=null;V.tt=9;this.burn(.3);G.puff(V,b.n,b.h+.2,22);nt75([523,659,784],.05,80);
   all.forEach((p,i)=>{const s=(i-(n-1)/2)*.5,d=v108.n(F.b.map((v,j)=>v*Math.cos(s)+F.r[j]*Math.sin(s)));p.n=v108.n(v108.go(b.n,v108.n(v108.t(d,b.n)),3.7));p.h=b.h+1;p.vy=6;p.on=0;p.ch=.7;p.b136=null});teamUI()}}};
