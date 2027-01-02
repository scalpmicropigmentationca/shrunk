// ======== THE RESORT, STEERING THE SHIP, AND THE RED BRIDGE (Joe, 1 Jan 2027: "We want to be in the water pulling up to a beach resort with a beach and kids swimming pool a bunch of loungers and like a resort and I want to steer the ship around and shoot myself out of the cannon", "you placed the bridge inside a ditch")
// The day starts out at sea. The ship sails in by itself, and the stick takes the wheel at any time. BOOM whenever you like, from wherever you are on the water. Close to the beach a button lets everybody hop off
const B194={
 sea:105,
 su(W,b,P){const[e,n]=W.rel(b.C,P),x=Math.sin(b.th),y=Math.cos(b.th);return[e*x+n*y,e*y-n*x]},
 // the land itself has chosen the bay (mk137)
 make(W){if(W.bch||!W.bay)return W.bch;W.addB(W.bay);return W.bch=W.bay},
 // everything that stands still, and the rings
 set(V,W,b){const H=P=>RI137.H(W,P),g=(k,s,u,z=1,ds=1,du=0,far)=>{const P=b.at(s,u);return{k,P,h:H(P)-.04,f:B193.f(W,b,s,u,ds,du),z,far}},L=[];for(let u=-6;u<=6;u+=2.4)L.push([-17.2,u,1,0]);for(const s of[-21.5,-24.5,-27.5,-30.5])L.push([s,-11,0,1],[s,11,0,-1]);
  const lg=L.map(([s,u,ds,du])=>({...g('lng',s,u,1,ds,du),s,u})),c=b.at(-26,0);
  return{pc:c,ph:H(c),lg,st:[g('hot',-49,0,1.05,1,0,190),g('poo',-26,0),g('sli',-35.2,-3.5,1,1,.32),g('bar',-25,21,1.1,0,-1),g('arc',-12.6,-1.6,1,1,0),...[[-19,-9],[-23,-13.4],[-29,-13.4],[-23,13.4],[-29,13.4],[-19,9]].map(([s,u])=>g('umb',s,u,1)),...[[-38,-16],[-38,16],[-31,-26],[-18,26],[-33,27]].map(([s,u],i)=>g('plm',s,u,1.2,i%2?1:0,i%2?0:1,140)),...lg],fou:{...g('fou',-26,2.6)},drk:[],
   rg:[{k:'bar',P:b.at(-25,17.2),r:1.9,c:0},{k:'sli',P:b.at(-40.4,-5.3),r:1.6,c:0},{k:'hot',P:b.at(-42.6,0),r:2,c:0}],so:[[-49,0,4.5],[-49,-8,4.4],[-49,8,4.4],[-26,2.6,.7],[-25,20.6,2.2]].map(([s,u,r])=>[b.at(s,u),r])}},
 put(W,p,P,h){if(W.ball){p.n=P;p.h=h;p.vt=[0,0,0]}else{p.x=P[0];p.z=P[1];p.y=h;p.vx=p.vz=0}p.vy=0},
 tick(S,V,W,me,dt){const b=W.bch,q=V.q193;if(!b||!q)return;const z=V.z194||=(()=>{const r=this.set(V,W,b);r.st.push(r.fou);return r})(),P=A137.P(W,me);if(W.dist(P,b.C)>90)return;
  if(!q.r4){q.r4=1;const f=(k,s,u)=>{const P=b.at(s,u);return{k,P,h:z.ph,f:B193.f(W,b,s,u,1,0),z:1}};q.toy.push(f('fla',-24,-4),f('tur',-29,-3.4));const d=q.toy.find(y=>y.k==='duc');d.P=b.at(-22.5,2)}
  for(const y of q.toy){const i=W.dist(y.P,z.pc)<6.6;y.pl=i&&!y.up?.5:0;if(i)y.flo=1}
  const free=!V.ri&&!V.mv&&V.ph!=='in',hu=hu9(V),all=V.pal?[...V.f,V.pal]:V.f;
  // splashing in the pool
  for(const p of all){const T=A137.P(W,p),i=free&&W.dist(T,z.pc)<6.5;if(!i){p.i4=0;continue}if(!p.i4){p.i4=1;fx100('splash',.35);if(p===me&&!z.sd){z.sd=1;if(!mute)say87('Splash! The kids’ pool!')}}const m=p.l4?W.dist(p.l4,T):0;p.l4=T;if(m>.03&&(p.w4=(p.w4||0)-dt)<0){p.w4=.28;A137.puff(V,W,T,.7,3);nz52(.06,.025,2600)}}
  // loungers: lie down, and the sun does the rest
  for(const p of all)p.ly=0;for(const g of z.lg){const p=free&&all.find(p=>W.dist(A137.P(W,p),g.P)<1);if(!p||Math.hypot(p.ix||0,p.iz||0)>.15){g.c=0;continue}g.c=(g.c||0)+dt;if(g.c>.35){const s0=g.P;this.put(W,p,s0,g.h+.72);p.on=1;p.ly=1;if(W.ball)p.fw=g.f;else p.yaw=Math.atan2(g.f[0],g.f[1]);if(g.c>1&&!g.d){g.d=1;fx100('twinkle',.4);if(p===me&&!mute)say87('Ahh. Time to relax.');if(V.kd==='ville')p.q4=mx191(p)}}if(g.c<.35)g.d=0}
  // the slide into the pool
  for(const p of all)if(p.s4>0){p.s4+=dt;const u=Math.min(1,p.s4/1.9),k=u<.32?u/.32:(u-.32)/.68,s=u<.32?-40+k*3:-37+k*9.6,uu=-5.1+(s+40.4)*.32,y=u<.32?.2+k*3.1:3.3*(1-k)**1.5+.5;this.put(W,p,b.at(s,uu),z.ph+y);p.on=1;if(!W.ball)p.yaw=Math.atan2(...B193.f(W,b,-35,-3,1,.32));if(u>=1){p.s4=0;p.ch=1;fx100('splash',.7);A137.puff(V,W,b.at(-27,-1),1.2,24);S.stars++}}
  for(const g of z.rg){const p=free&&hu.find(p=>!(p.s4>0)&&W.dist(A137.P(W,p),g.P)<g.r);if(!p){g.c=0;g.d=0;continue}if(g.d&&g.k!=='sli')continue;const k=g.c;g.c+=dt/.55;if((k*4|0)<(g.c*4|0))note(392+g.c*300,.07,.04,'triangle');if(g.c<1)continue;g.c=0;g.d=1;
   if(g.k==='sli'){p.s4=.01;fx100('swish',.5);if(!mute)say87('Wheee!')}
   else if(g.k==='bar'){const n=z.n=((z.n??-1)+1)%3;p.fd=100;p.ch=1.2;fx100('munch',.5);z.drk.push({P:W.at(g.P,1,1),h:RI137.H(W,g.P)+1.6,f:b.at&&B193.f(W,b,-25,17,0,1),t:0});tell101('rsdrk',['Mango juice','Strawberry juice','Pineapple juice'][n]+'! Water and fruit keep you going in the sun');if(!mute)say87(['Mango juice!','Strawberry juice!','Pineapple juice!'][n])}
   else{for(const o of all){o.ch=1.2;if(V.kd==='ville')o.q4=mx191(o)}fx100('win',.4);A137.puff(V,W,g.P,2,34);tell101('xAhea','Welcome to the resort!');if(!mute)say87('Welcome to the resort! Your room looks at the sea.')}}
  for(const d of z.drk){d.t+=dt;d.h+=dt*.35}z.drk=z.drk.filter(d=>d.t<1.8)}};
B193.make=W=>B194.make(W);window.B194=B194;
// walls you can't walk through, and a bridge you can walk over
{const b0=B193.tick;B193.tick=function(S,V,W,me,dt){if(!W.n194){W.n194=1;const n0=W.near;W.near=function(P,r=3){const l=n0.call(this,P,r).filter(q=>!W.PL.some(p=>p.brg&&(W.ball?q[0]===p.P:q[0]===p.P[0]&&q[1]===p.P[1]))),z=TM?.vs?.z194;if(z&&W.bch&&W.dist(W.bch.C,P)<75)for(const[T,c]of z.so)if(W.dist(T,P)<c+r+2)l.push(W.ball?[T,c]:[T[0],T[1],c,W.H(T[0],T[1])+5]);return l}}b0.call(this,S,V,W,me,dt);B194.tick(S,V,W,me,dt)}}
// nothing parks in the bay, and the rides by a bridge stand on dry land
{const s0=RI137.set;RI137.set=function(V,W){s0.call(this,V,W);const b=W.bch;if(b)V.vh=V.vh.filter(v=>{if(v.l7)return 1;const[s,u]=B194.su(W,b,v.P);return!(s>-64&&s<(v.k===BT174?60:B194.sea)&&Math.abs(u)<46)});for(const p of W.PL)if(p.brg)for(const v of V.vh)if(v.k<5&&W.dist(v.P,p.P)<24){v.P=p.brg.at(25,7);v.f=this.nor(W,v.P,v.f);v.h=null}}}
{const g1=D190.good;D190.good=function(W,l){if(W.bch){const[s,u]=B194.su(W,W.bch,l.C);if(s>-70-l.r&&s<B194.sea+l.r+8&&Math.abs(u)<52+l.r)return 0}return(!W.PL.some(p=>p.brg&&Math.abs(W.dist(p.P,l.C)-l.r)<30))&&g1.call(this,W,l)}}
// cows, poop, monsters and treasure stay off the beach
{const k0=EE191.ok;EE191.ok=function(V,W,P,m){if(W.bch){const[s,u]=B194.su(W,W.bch,P);if(s>-62&&s<20&&Math.abs(u)<40)return 0}return k0.call(this,V,W,P,m)}}
// ---- the wheel
if(!window.CAN192&&!BUS172){const b0=C159.board,t0=CN172.tick,s0=CN172.seat;
 window.shpz192=()=>0;RK137[CL159].n='Pirate Ship';
 C159.board=function(S,V,W,v){const first=!V.a194;b0.call(this,S,V,W,v);const c=v.cn;if(!c.sea)return;V.a194=1;c.sw=0;c.v=0;const b=W.bch;if(first){c.P=v.P=b.at(92,22);v.f=B193.f(W,b,92,22,-1,-.22);c.v=12}else{c.ph=1;c.t=0;c.hp=.01;v.f=v.sf}c.h=v.h=W.o.wy-1.05;v.cs=.72;if(W.ball)V.c.f=v.f;else V.c.yw=Math.atan2(-v.f[0],-v.f[1]);W.lp=null;W.grow(v.P,90)};
 const ok=(W,P,f,g)=>RI137.H(W,C159_go(W,P,f,g*6.6))<W.o.wy-.9&&RI137.H(W,P)<W.o.wy-.9,C159_go=(W,P,f,s)=>RI137.go(W,P,s<0?f.map(a=>-a):f,Math.abs(s))[0];
 CN172.tick=function(S,V,W,v,all,dt,x,A,z=0){const c=v.cn;if(!c.sea||c.ph>1)return t0.call(this,S,V,W,v,all,dt,x,A);if(c.hp)c.hp+=dt;v.cs=.72;
  let d=-z*17;if(c.ph===0){c.a=(c.a||0)+dt;const[s,u]=B194.su(W,W.bch,v.P);d=s<40?6:13;if(s<20||Math.abs(x)>.25||Math.abs(z)>.25||A.length){c.ph=1;c.t=0;if(!mute)say87('You steer! Then into the cannon!')}else{const D=B193.f(W,W.bch,s,u,-1,-u/Math.max(12,s));const r=RI137.rt(W,v.P,v.f);x=clamp(RI137.dot(D,r)*3,-.5,.5)}}
  // the wind in the sail, and the shore is soft
  c.v=(c.v||0)+(d-(c.v||0))*(1-Math.exp(-dt*(d?1.1:.9)));v.P=c.P;const P0=v.P,f0=v.f;if(c.ph===0)C159.turn(W,v,x*.6*dt);
  if(Math.abs(c.v)>.05){C159.go(W,v,v.f,c.v*dt);if(!ok(W,v.P,v.f,Math.sign(c.v))){v.P=P0;v.f=RI137.nor(W,P0,v.f);if(Math.abs(c.v)>5&&!(c.b9>0)){c.b9=1;fx100('bonk',.3);if(!mute&&c.ph)say87('Land ahoy!')}c.v*=-.25}}c.b9=Math.max(0,(c.b9||0)-dt);c.P=v.P;v.h=c.h;
  if(Math.abs(c.v)>4&&(c.w4=(c.w4||0)-dt)<0){c.w4=.5;nz52(.35,.02,700)}
  if(c.ph===1){if(!c.lit.length)c.t=Math.min(c.t,3);const n=c.lit.length;t0.call(this,S,V,W,v,all,dt,x*.8,A);if(c.ph===2){c.v=0;v.cs=.72}if(!n&&c.lit.length&&!mute&&all.length>1&&c.ph===1)say87('Everybody tap!')}else{v.pi=v.ro=0;c.t=0}
  v.ro=-x*.07*Math.min(1,Math.abs(c.v)/8);v.sp=x;if(W.ball)V.c.f=RI137.nor(W,V.c.n,v.f)};
 // on deck while we sail, one of us at the wheel. Then hop, into the cannon
 const DK=[[0,8.5,-5.75],[1.9,5.85,-3.2],[-1.9,5.85,-3.2],[2.7,5.8,.6],[-2.7,5.8,.6],[1.9,6,3.6],[-1.9,6,3.6],[1.6,8.5,-6],[-1.6,8.5,-6]];
 CN172.seat=function(W,V,v,p,i,n,rt){const c=v.cn;if(!c.sea||c.ph>2)return s0.call(this,W,V,v,p,i,n,rt);const s=.72,G=(z,x)=>RI137.go(W,RI137.go(W,v.P,v.f,z*s)[0],RI137.nor(W,v.P,rt),x*s)[0],q=DK[i%9],D=[G(q[2],q[0]),v.h+q[1]*s+(Math.abs(c.v||0)>1?Math.abs(Math.sin(v.t*3+i))*.06:0)],mix=(a,b,k,up)=>{const P=W.ball?v108.n(a[0].map((e,j)=>e*(1-k)+b[0][j]*k)):a[0].map((e,j)=>e*(1-k)+b[0][j]*k);return[P,a[1]*(1-k)+b[1]*k+Math.sin(k*Math.PI)*up]};
  if(c.ph===2){const a=i/n*6.283+.5,r=n<2?0:n<4?.62:1.02,sk=Math.max(0,c.t-.55)*8,M=[G(3.28+Math.cos(a)*r*.87-sk*.5,Math.sin(a)*r),v.h+(11.95-Math.cos(a)*r*.5)*s-.55-sk*.87*s],k=clamp((c.t-i*.03)/.45,0,1);return mix(D,M,k,2.6)}
  if(c.hp&&p.r7){const k=clamp((c.hp-i*.08)/.6,0,1);if(k<1)return mix(p.r7,D,k,4)}return D};
 CN172.cam=(k0=>v=>v.cn?.sea&&v.st===0&&v.cn.ph<3?v.cn.ph===2?[19,13,24,7]:[25,15.5,34,1.5]:k0(v))(CN172.cam);
 // look past the cannon, not at it
 const m0=C159.cam;C159.cam=function(V,W,v,dt){m0.call(this,V,W,v,dt);const m=V.cm159,c=v.cn;if(!m||!c?.sea||v.st!==0)return;const k=m.sd=(m.sd??9)+((c.ph<3?9:0)-(m.sd??9))*(1-Math.exp(-dt*2));if(k>.05){const r=RI137.rt(W,v.P,v.f);m.P=RI137.go(W,m.P,RI137.nor(W,m.P,r),k)[0];m.Q=RI137.go(W,m.Q,RI137.nor(W,m.Q,r),-k*.35)[0]}};
 // hop off at the beach
 const hb=document.createElement('button');hb.id='hop194';hb.hidden=true;hb.textContent='Hop off at the beach';$('dash').append(hb);const st=document.createElement('style');st.textContent=`#dash #hop194{position:absolute;z-index:7;left:50%;top:calc(max(10px,var(--st)) + 4px);right:auto;bottom:auto;transform:translateX(-50%);height:52px;padding:0 24px;margin:0;border:3px dashed #fff6e6;border-radius:26px;background:#46b06a;color:#fff;font:800 20px 'Baloo 2',ui-rounded,sans-serif;box-shadow:0 4px 0 #2a104a66;touch-action:none;white-space:nowrap}#dash #hop194[hidden]{display:none!important}`;document.head.append(st);
 const can=()=>{const V=TM?.vs,v=V?.ri,c=v?.cn,W=V?.W?.big;if(!c?.sea||c.ph!==1||v.st!==0||!W?.bch||c.lit.length)return null;const[s,u]=B194.su(W,W.bch,v.P);return s<36&&Math.abs(u)<34?V:null};
 setInterval(()=>{const a=!can();if(hb.hidden!==a)hb.hidden=a},200);
 hb.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();const V=can();if(!V)return;const W=V.W.big,v=V.ri,all=V.pal?[...V.f,V.pal]:V.f,T=W.bch.at(-3.4,-.4);v.P=T;v.st=0;RI137.out(TM,V,W,all);V.cm159&&=null;A137.puff(V,W,T,1.4,26);fx100('land',.4);all.forEach((p,i)=>{p.ch=1;B194.put(W,p,W.bch.at(-3.2-(i%2)*1.1,(i-(all.length-1)/2)*1.3),RI137.H(W,T)+.4)});if(!W.ball)V.c.yw=W.bch.th+Math.PI/2;hb.hidden=true})}
