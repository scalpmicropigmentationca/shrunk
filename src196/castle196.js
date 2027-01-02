// ======== INSIDE THE CASTLE (Joe, 1 Jan 2027: "make the castle experience ... when we walk to any door that belongs to a castle it goes to the place you build and the exit where they came in from, like Luigi's Mansion")
// One castle for the whole world. Every castle door outside leads into the same Great Hall, and the front door always brings you back to the door you used. The land outside waits, exactly as you left it (`V.par`)
// Seven rooms, one picture each, real doors between them. A room is dim until its royal jewel is found, then the candles light up. Nothing in here can hurt anybody
// The skill is the clue. Little: place words (on, under, in, behind, next to, in front of). Two hiding places share one piece of furniture, so the little word decides. Big: two or three clues that only together leave one place (`clu2`, an old one that comes back)
// x: half as wide as the room, z0, z1: back and front. so: what you can not walk through [x, z, half wide, half deep]. sp: hiding places [stand x, z, jewel x, y, z, place word, thing]
// doors: to, x, z, side (l, r, b = back, f = front)
const RM196={
 hall:{n:'Great Hall',x:16,z0:-8,z1:8.6,d:[['out',0,8.4,'f','Outside'],['kit',-15.8,1.5,'l'],['arm',15.8,1.5,'r'],['gal',0,-7.7,'b','Upstairs']],so:[[-3.5,-5.9,.4,2.9],[3.5,-5.9,.4,2.9],[-10,-5.6,1.5,1.2],[10,-5.4,1,.9],[-8,4,1.7,1.1],[9,4.2,1,1]],
  sp:[[-10,-3.3,-10,1.75,-5,'on','throne'],[-13,-6.2,-11.7,.5,-6.9,'behind','throne'],[12.5,-4.6,11.6,.5,-4.8,'next to','suit of armor'],[-8,6.2,-8,.45,4.6,'under','table'],[9,6.3,9,2.3,4.2,'in','big vase']]},
 kit:{n:'Royal Kitchen',x:12,z0:-5.4,z1:7,d:[['hall',11.8,1,'r']],so:[[0,1.4,3.3,1.1],[-7,-4.7,2.2,1.1],[5,-4.8,2.6,.8],[-10,5.2,.95,.95]],
  sp:[[1.6,3.7,1.2,.45,1.9,'under','table'],[-1.6,-.9,-1.4,1.75,1,'on','table'],[-7,-2.4,-7,2.35,-4.3,'in','soup pot'],[-7.9,5.9,-8.7,.5,5.6,'next to','barrel'],[5,-2.8,5,2.6,-4.5,'on','shelf']]},
 arm:{n:'Armory',x:12,z0:-5.4,z1:7,d:[['hall',-11.8,1,'l']],so:[[8.4,3.4,1.3,.8],[-4.6,3.9,1,1],[1.6,2.6,1.5,.35],[-9.6,6,.9,.9]],
  sp:[[8.4,5.2,8.4,1.2,3.5,'in','treasure chest'],[-4.6,6,-4.6,1.85,3.9,'on','drum'],[1.6,1,1.6,.6,2,'behind','big shield'],[1.6,4.6,1.6,.6,3.4,'in front of','big shield'],[-7.5,5.2,-8.3,.5,5.6,'next to','barrel']]},
 gal:{n:'Music Gallery',x:13,z0:-5.6,z1:7,d:[['hall',0,6.9,'f','Downstairs'],['ward',-12.8,1,'l'],['bed',12.8,1,'r'],['tow',0,-5.5,'b','The Tower']],so:[[7.6,-4.9,.9,.7],[-7.6,4.7,1.7,.7],[8,4.7,.9,.9]],
  sp:[[-6.6,-3.7,-6.6,.6,-5,'behind','curtain'],[5.5,-3.9,6.2,.5,-4.3,'next to','clock'],[-8.8,6.5,-8.4,.4,5.1,'under','bench'],[-6.3,3.1,-6.8,1.35,4.4,'on','bench'],[8,6.6,8,2.1,4.7,'in','flower pot']]},
 ward:{n:'Dress-Up Room',x:12,z0:-5.4,z1:7,d:[['gal',11.8,1,'r']],so:[[-8.6,3.6,1.5,.8],[-3,2.9,1.3,.3],[4.2,4,1,.8]],
  sp:[[-8.6,5.4,-8.6,1.25,3.7,'in','trunk'],[-3,1.3,-3,.6,2.3,'behind','mirror'],[-3,4.8,-3,.6,3.6,'in front of','mirror'],[3.2,6,3.8,.4,4.5,'under','chair'],[5.5,2.5,4.5,1.5,3.8,'on','chair']]},
 bed:{n:'Royal Bedroom',x:12,z0:-5.4,z1:7,d:[['gal',-11.8,1,'l']],so:[[6.9,-4.5,.7,.7],[8.3,3.8,1.3,.8],[-6.4,4,1,.8]],bd:[0,-2.3,2.6,2.7],
  sp:[[-3.9,-.7,-2.8,.4,-1,'under','bed'],[4.9,-3.4,5.8,.5,-3.9,'next to','lamp'],[8.3,5.7,8.3,1.2,3.9,'in','toy box'],[-8.4,-3.7,-8.4,.6,-4.9,'behind','curtain'],[-7.4,6,-6.8,.4,4.5,'under','chair'],[-5,2.5,-6.1,1.5,3.8,'on','chair']]},
 tow:{n:'The Tower',x:10.5,z0:-5,z1:6.6,d:[['gal',0,6.5,'f','Downstairs']],so:[[-7,2.4,.9,.9],[7.2,3.4,.95,.95],[6,-4.2,.35,.35]],
  sp:[[-4.9,3.6,-5.8,.5,3,'next to','telescope'],[7.2,5.4,7.2,1.75,3.4,'in','barrel'],[7.8,-3.9,7,.6,-4.5,'behind','flag'],[0,-3,0,.5,-3.9,'under','bell'],[-5.4,-3.3,-5.4,2.05,-5,'on','wall']]}},
 O196=Object.keys(RM196),J196={hall:'#ff5f7a',kit:'#ffb02e',arm:'#5fb4ff',gal:'#b48aff',ward:'#ff8fd0',bed:'#5fd0b0',tow:'#ffe04d'},
 PK196=['cam','cho','bld','coo','sco','ani','fir','gua'],wx196=i=>-8.05+i*2.3,KX196=i=>-6.3+i*1.8,
 st196=()=>PF.cs196||(PF.cs196={g:{},n:0}),near196=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r;
Object.assign(window,{RM196,O196,J196,PK196,wx196,KX196,st196});
Q76.castl={...Q76.dress,seed:40,ic:'x7str',
 set(S){const V=S.vs;Object.assign(V,{e5:yR(),hp:[],pops:[],nt5:null,ph:'go',rm:'hall',ir:.9,sw:null,dr:null,dc:0,q:null,t5:0,st9:0,wl:[],pg:0,key:{},bell:0,lt:0,c:{x:0,y:0,z:0,d:0}})},
 // ---- in and out. The land outside is put away as it is and comes back as it was
 enter(g){const S=TM,V0=S?.vs;if(!V0?.W?.big||S.st!==7)return;try{shut192();BM137.close()}catch{}const s=st196();if(O196.every(k=>s.g[k])){s.g={};s.n++;keep()}
  const V=S.vs={kd:'castl',f:[],hm:[],w:[0,0],r:1,ph:'go',T:0,ez:0,men:0,sv:{},par:V0,gt:g,sd0:S.seed};this.set(S);S.seed=this.sd(V);for(const q of IN4)Object.assign(q,{x:0,z:0});crew7(S);V.f.forEach((p,i)=>this.seat(S,p,i));S.p=V.f;
  const a=V.par.pal?.c;V.pc=a;fx100('ready',.4);this.hi(V)},
 sd:V=>900000+O196.indexOf(V.rm),
 leave(S,V){const V0=V.par,g=V.gt,W=V0.W.big;S.vs=V0;S.seed=V.sd0;S.p=V0.f;V0.g196=g;g.d=1;g.c=0;for(const q of IN4)Object.assign(q,{x:0,z:0});
  const all=V0.pal?[...V0.f,V0.pal]:V0.f,r=RI137.nor(W,g.P,RI137.rt(W,g.P,g.f));all.forEach((p,i)=>{const P=i?RI137.go(W,g.P,r.map(v=>v*(i%2?1:-1)),.9+(i>>1)*.9)[0]:g.P;B194.put(W,p,P,RI137.H(W,P)+.35);p.on=0;p.ch=.6;p.ja=p.bo=0;p.tr84=[];p.o7=1;if(W.ball)p.fw=RI137.nor(W,P,g.f);else p.yaw=Math.atan2(g.f[0],g.f[1])});
  const c=V0.c;if(W.ball){c.n=g.P;c.f=RI137.nor(W,g.P,g.f);V0.trl=null;V0.tt=9}c.go=0;for(const l of V0.lm||[])if(l.st===1){l.x=g.P[0];l.z=g.P[1]}W.lp=null;fx100('hop',.4)},
 seat(S,p,i){const V=S.vs,d=RM196[V.rm].d.find(d=>d[0]===(V.fr||'out'))||RM196[V.rm].d[0],[a,b]=this.inn(d,i);Object.assign(p,{x:a,z:b,y:this.fl(V,a,b),vx:0,vy:0,vz:0,on:1,cd:0,spin:0,wr:null,yaw:{l:1.571,r:-1.571,b:0,f:Math.PI}[d[3]],wt:0,sit:0,hw:0,ky:-1})},
 // a few steps into the room, next to each other
 inn(d,i){const s=i?(i%2?1:-1)*(1.3+(i>>1)*.9):0,k=2.5;return d[3]==='l'?[d[1]+k,d[2]+s]:d[3]==='r'?[d[1]-k,d[2]+s]:d[3]==='b'?[d[1]+clamp(s,-2,2),d[2]+k]:[d[1]+s,d[2]-k]},
 // the stairs of the hall are real steps
 fl:(V,x,z)=>V.rm==='hall'&&Math.abs(x)<3.3&&z<-3?Math.min(4,(-3-z)*.9):0,
 hi(V){const R=RM196[V.rm],s=st196();V.q=s.g[V.rm]?null:this.ask(V);V.lt=s.g[V.rm]?1:0;if(V.rm==='ward')this.rack(V,0);const l=V.q?this.read(V):'';say87(R.n+'! '+(V.q&&V.T<2&&V.rm==='hall'&&!Object.keys(s.g).length?'A royal jewel is hiding in every room. ':'')+l)},
 rack(V,pg){V.pg=pg;V.wl=list165(this.gb(V.f[0]))[pg].map((q,i)=>({...q,x:(i-4.5)*1.66,z:-4.1}))},
 // everybody goes through a door together
 go(S,V,to){V.fr=V.rm;V.rm=to;S.seed=this.sd(V);for(const p of this.crew(V)){p.sit=0;p.hw=0}this.crew(V).forEach((p,i)=>this.seat(S,p,i));V.c.d=0;V.key={};V.nt5=V.jw=V.pk=null;V.pops=[];V.mw=0;V.dr=null;V.dc=0;this.hi(V)},
 // ---- the clue
 w:s=>`${s[5]} the ${s[6]}`,
 ask(V){const L=RM196[V.rm].sp,T=pick(L),q={T,tr:{},bad:null,t:0};if(V.e5)return q;
  const sd=s=>s[0]<-1?'left':s[0]>1?'right':'',C=[];if(sd(T))C.push([`It is on the ${sd(T)} side.`,s=>sd(s)===sd(T)]);for(const o of['left','right'])if(!sd(T))C.push([`It is not on the ${o} side.`,s=>sd(s)!==o]);C.push([`It is ${T[5]} something.`,s=>s[5]===T[5]]);
  for(const r of new Set(L.map(s=>s[5])))if(r!==T[5])C.push([`It is not ${r} anything.`,s=>s[5]!==r]);for(const o of new Set(L.map(s=>s[6])))if(o!==T[6])C.push([`It is not by the ${o}.`,s=>s[6]!==o]);
  // no clue alone is enough, together they leave one place
  const one=l=>L.filter(s=>l.every(c=>c[1](s))).length===1,D=shuf(C.filter(c=>!one([c])));let b=null;for(let i=0;i<D.length&&!b;i++)for(let j=0;j<i&&!b;j++)if(one([D[i],D[j]]))b=[D[j],D[i]];
  for(let i=0;i<D.length&&!b;i++)for(let j=0;j<i&&!b;j++)for(let k=0;k<j&&!b;k++)if(one([D[i],D[j],D[k]]))b=[D[k],D[j],D[i]];q.cl=b||[[`Look ${this.w(T)}.`,s=>s===T]];return q},
 read(V){const q=V.q;return q.cl?q.cl.map(c=>c[0]).join(' '):`Look ${this.w(q.T)}!`},
 look(S,V,p,s){const q=V.q,ok=s===q.T;if(!q.tr[p.c]){q.tr[p.c]=1;mark104(V.e5?'pos':'clu2',ok,p.c)}V.pk={s,t:0,ok};
  if(ok){const g=st196();g.g[V.rm]=1;keep();V.jw={t:0,x:s[2],y:s[3],z:s[4]};V.q=null;S.stars+=2;pay101(2);for(const o of this.crew(V))o.ch=1.6;nt75([523,659,784,1047],.06,80);fx100('win',.5);tPuff(s[2],s[3]+.4,s[4],40,1);const n=O196.filter(k=>g.g[k]).length,m=`${s[5][0].toUpperCase()+s[5].slice(1)} the ${s[6]}! You found it!`;V.nt5={t:3.4,s:m};
   if(n===7){say87(m+' That is all seven! The crown is whole!');S.stars+=10;pay101(20);setTimeout(()=>{if(TM!==S||S.vs!==V)return;fanfare();fw14(6);V.nt5={t:5,s:'All seven jewels! The crown is whole!'};for(const o of this.crew(V))o.ch=3},1700)}else say87(`${m} ${n===1?'One jewel':n+' jewels'}!`)}
  else{const c=q.cl?.find(c=>!c[1](s)),m=q.cl?`${s[5][0].toUpperCase()+s[5].slice(1)} the ${s[6]}? Look at this clue: ${c?c[0]:q.cl[0][0]}`:`This is ${this.w(s)}. Look ${this.w(q.T)}!`;V.nt5={t:5,s:m};say87(m);nt75([392,440],.05,120);tPuff(s[2],s[3]+.2,s[4],6)}},
 help(S,V){const H=V.f.map(p=>p.c),want=V.f.length===1;for(const h of V.hp)if(!want||H.includes(h.c)){h.off=1;tPuff(h.x,h.y+1,h.z,18,1)}V.hp=V.hp.filter(h=>!h.off);if(want&&!V.hp.length){const c=[V.pc,0,1,2,3,4,5].find(c=>c!=null&&!H.includes(c)),p=mkV(c,0);p.help=1;p.col=CC4[c];this.seat(S,p,1);V.hp.push(p)}},
 use(S,V,p){p.ch=.5;p.spin=.4;squeak9(p.c,.05);const s=V.q&&RM196[V.rm].sp.find(s=>near196(p,s[0],s[1],1.3));if(s&&!p.help){p.wt=0;p.ls=s;this.look(S,V,p,s)}},
 mind(S,V,p,dt,hu){p.ix=p.iz=0;const L=hu[0];if(!L||V.sw)return;const i=this.crew(V).indexOf(p),s=i%2?1:-1,tx=L.x+s*(1.3+(i>>1)*.5),tz=L.z+.9,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(Math.hypot(L.x-p.x,L.z-p.z)>8.5){tPuff(p.x,p.y+1,p.z,10,1);p.x=L.x+s;p.z=L.z+.6;p.y=L.y;tPuff(p.x,p.y+1,p.z,16,1);return}if(d>1.1){const k=Math.min(1,d*.45);p.ix=dx/d*k;p.iz=dz/d*k}if(L.y>1.2&&p.on&&V.rm==='bed'&&R()<dt*2)p.ja=1},
 walk(S,V,p,dt,A,hu){const Rm=RM196[V.rm],ai=p.help||bt20(p.c);p.spin=Math.max(0,(p.spin||0)-dt);p.cd=Math.max(0,(p.cd||0)-dt);p.hw=Math.max(0,(p.hw||0)-dt);if(ai)this.mind(S,V,p,dt,hu);if(V.sw){p.ix=p.iz=0;p.ja=p.bo=0}
  if(p.bo&&!p.cd){p.cd=.4;this.use(S,V,p)}p.bo=0;const m=Math.hypot(p.ix||0,p.iz||0),on=m>.15;
  if(p.sit){p.run=0;if(on||p.ja){p.sit=0;p.z+=1.9;p.y=1;p.vy=5;p.on=0;p.ns=S.t+1.5}else{p.x=-10;p.z=-4.9;p.y=1.3;p.yaw=0;p.on=1;p.ja=0;return}}
  const L=Math.max(1,m),v=(V.e5?7.8:8.8)*(ai?.95:1),k=1-Math.exp(-dt*(p.on?(on?24:18):9));p.run=on?1:0;if(on)p.yaw=Math.atan2(p.ix,p.iz);p.vx+=((on?p.ix/L*v:0)-p.vx)*k;p.vz+=((on?p.iz/L*v:0)-p.vz)*k;
  if(p.ja){if(p.on){p.on=0;p.vy=10.5;p.dj=0;squeak9(p.c,.05)}else if(!p.dj){p.dj=1;p.vy=9;p.spin=.4}}p.ja=0;
  p.vy-=26*dt;p.x=clamp(p.x+p.vx*dt,-Rm.x+.7,Rm.x-.7);p.z=clamp(p.z+p.vz*dt,Rm.z0+.7,Rm.z1-.4);p.y+=p.vy*dt;
  for(const[x,z,a,b]of Rm.so){const dx=p.x-x,dz=p.z-z,ox=a+.5-Math.abs(dx),oz=b+.5-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=Math.sign(dx||1)*ox;else p.z+=Math.sign(dz||1)*oz}}
  let f=this.fl(V,p.x,p.z);const B=Rm.bd;if(B){const dx=p.x-B[0],dz=p.z-B[1],ox=B[2]+.3-Math.abs(dx),oz=B[3]+.3-Math.abs(dz);if(ox>0&&oz>0){if(p.y>.75){if(p.y<=1.35&&p.vy<=0){p.y=1.35;p.vy=12.5;p.on=0;p.dj=0;p.sq=.7;p.bn=(p.bt>S.t?p.bn||0:0)+1;p.bt=S.t+2.5;fx100('hop',.45);note(300+Math.min(12,p.bn)*40,.12,.05,'triangle');if(!ai&&p.bn<21&&!V.q)say87(String(p.bn))}f=1.35}else if(ox<oz)p.x+=Math.sign(dx||1)*ox;else p.z+=Math.sign(dz||1)*oz}}
  if(p.y<=f||p.on&&p.y<f+.5&&p.vy<=0){if(!p.on&&p.vy<-6)p.sq=Math.max(p.sq,.45);p.y=f;p.vy=0;p.on=1;p.dj=0}else if(p.y>f+.1)p.on=0},
 tick(S,V,dt){V.t5+=dt;this.help(S,V);const A=this.crew(V),hu=this.hum(V),Rm=RM196[V.rm];S.p=A;for(const p of V.hp){p.ch=Math.max(0,p.ch-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<1.1);if(V.pk&&(V.pk.t+=dt)>.9)V.pk=null;if(V.jw&&(V.jw.t+=dt)>3.2)V.jw=null;V.bell=Math.max(0,V.bell-dt*.5);if(V.q)V.q.t+=dt;
  const lit=st196().g[V.rm]?1:0;V.lt+=(lit-V.lt)*(1-Math.exp(-dt*2.2));
  for(const p of A)this.walk(S,V,p,dt,A,hu);
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.05&&Math.abs(a.y-b.y)<1.5&&!a.sit&&!b.sit){const q=(1.05-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  // the picture closes like an eye, the room changes behind it, and it opens again
  if(V.sw){V.sw.t+=dt;V.ir=Math.max(0,1-Math.max(0,V.sw.t-.25)/.35);if(V.sw.t>.72){const to=V.sw.to;V.sw=null;if(to==='out'){this.leave(S,V);return}this.go(S,V,to)}return}V.ir=Math.min(1,V.ir+dt/.45);
  // doors: stand in front of one. Alone it opens right away, with friends it waits a moment so nobody is left behind
  let D=null;for(const d of Rm.d)if(V.t5>.7&&hu.some(p=>near196(p,d[1],d[2],1.75)))D=d;if(D!==V.dr){V.dr=D;V.dc=0}
  if(D){const al=hu.filter(p=>!NZ.on[p.c]).every(p=>near196(p,D[1],D[2],4)),o=V.dc;V.dc+=dt/(al?.5:2);if((o*4|0)<(V.dc*4|0))note(330+V.dc*260,.07,.04,'triangle');if(V.dc>=1){V.sw={to:D[0],t:0,d:D};V.t5=0;fx100('swish',.5);note(196,.3,.05,'sine');return}}
  // looking into a hiding place: stop there for a moment
  for(const p of hu){const s=Rm.sp.find(s=>near196(p,s[0],s[1],1.1));if(!s||p.run){p.wt=0;if(!s)p.ls=null}else if(V.q&&p.ls!==s&&p.on&&V.q.t>.8){p.wt=(p.wt||0)+dt;if(p.wt>.55){p.wt=0;p.ls=s;this.look(S,V,p,s)}}}
  this.toys(S,V,A,hu,dt)},
 // ---- something to do in every room
 toys(S,V,A,hu,dt){const k=V.rm;if(k==='hall'&&!V.q)for(const p of hu)if(!p.run&&p.on&&near196(p,-10,-3.3,1)&&!(p.ns>S.t)&&!A.some(o=>o.sit)){p.sit=1;p.ch=.8;fx100('ready',.4);if(!mute)say87('Your royal highness!')}
  if(k==='kit')for(const p of hu)if(!p.cd&&p.on&&!p.run&&[-4.6,4.6].some(x=>near196(p,x,1.4,.95))){p.cd=3;p.ch=1;p.sq=.5;fx100('munch',.6);tPuff(p.x,p.y+1.7,p.z,14,1);V.pops.push({x:p.x,y:p.y+3,z:p.z,t:0,s:'Yum!',c:'#ffd23d'})}
  if(k==='arm')for(const p of hu){const i=PK196.findIndex((w,i)=>near196(p,wx196(i),-3.1,.95)),w=PK196[i];if(i<0||p.run){p.wp=0;if(i<0)p.lw=null}else if(p.lw!==w){p.wp=(p.wp||0)+dt;if(p.wp>.5){p.wp=0;p.lw=w;(PF.wq143??={})[String(p.c)]=w;(PF.st171??={})[p.c]=0;keep();p.hw=9;p.hk=w;p.ch=.9;snd143(w);tPuff(p.x,p.y+1.4,p.z,22,1);V.pops.push({x:p.x,y:p.y+3,z:p.z,t:0,s:W143[w].n9,c:'#ffd23d'});if(!mute)say87(W143[w].n9+'!')}}}
  if(k==='gal')for(const p of A){const i=p.on&&p.z>-.9&&p.z<2.1?Math.round((p.x+6.3)/1.8):-1,o=i>=0&&i<8&&Math.abs(p.x-KX196(i))<.9?i:-1;if(o!==p.ky){p.ky=o;if(o>=0){V.key[o]=1;note([262,294,330,349,392,440,494,523][o],.5,p.help?.03:.07,'triangle')}}}for(const i in V.key)V.key[i]=Math.max(0,V.key[i]-dt*2);
  if(k==='ward'){for(const p of hu){const w=p.on&&!p.run&&p.z<-2.2?V.wl.find(w=>Math.abs(w.x-p.x)<.83):null;if(!w){p.wt9=0;p.wn=null}else if(p.wn!==w.k){p.wt9=(p.wt9||0)+dt;if(p.wt9>.6){p.wt9=0;p.wn=w.k;this.put(S,V,p,w.k)}}}
   const mo=hu.some(p=>p.on&&!p.run&&near196(p,0,-.6,1));V.mw=mo?V.mw>=0?(V.mw||0)+dt/.55:V.mw:0;if(V.mw>=1){V.mw=-1;this.rack(V,1-V.pg);nt75([392,523,659],.05,60)}}
  if(k==='tow'){const on=hu.some(p=>p.on&&!p.run&&near196(p,0,1.6,1.5));V.mw=on?V.mw>=0?(V.mw||0)+dt/.9:V.mw:0;if(V.mw>=1){V.mw=-1;fw14(6);for(const p of A)p.ch=2;if(!mute)say87('Fireworks!')}const be=hu.some(p=>near196(p,0,-3,1.1));if(be&&!V.bo6){V.bell=1;[523,1047].forEach(n=>note(n,1.4,.06,'sine'))}V.bo6=be}},
 hud(x,w,h,S,V,u,A){const all=this.crew(V),hu=this.hum(V),Rm=RM196[V.rm],P=(a,y,b)=>GFX.spotR(a,y,b),ME=all.find(p=>p.c===V.lc?.[0])||all[0],g=st196().g;
  // seven jewels for the crown
  {const W=7*24*u+18*u,X=w/2-W/2;pill75(x,X,7*u,W,28*u,'#2a1740e6');O196.forEach((k,i)=>{const a=X+(21+i*24)*u,b=21*u,r=(k===V.rm?9:7.5)*u;x.beginPath();x.moveTo(a,b-r);x.lineTo(a+r*.85,b-r*.2);x.lineTo(a,b+r);x.lineTo(a-r*.85,b-r*.2);x.closePath();x.fillStyle=g[k]?J196[k]:'#ffffff26';x.fill();x.lineWidth=(k===V.rm?2.4:1.6)*u;x.strokeStyle=k===V.rm?'#ffe9a8':'#fff6e6a0';x.stroke()})}
  if(V.ir>=.6&&!V.sw){for(const d of Rm.d){const s=d[3],[a,b]=P(d[1]+(s==='l'?.6:s==='r'?-.6:s==='f'?-4.3:0),s==='f'?.5:s==='b'?(V.rm==='hall'?8.4:4.9):5,d[2]),t=d[4]||RM196[d[0]].n;font87(x,16*u);const W=x.measureText(t).width+18*u,X=clamp(a,W/2+6*u,w-W/2-6*u),Y=clamp(b,(s==='l'?150:50)*u,h-(s==='f'?80:96)*u);RR(V.dr===d?'#ffd23df0':'#2a1740d8',X-W/2,Y-12*u,W,24*u,12*u);word87(x,t,X,Y,16*u,V.dr===d?'#4a2050':'#fff6e6',null);if(V.dr===d&&V.dc>0){const[c,e]=P(d[1],.4+this.fl(V,d[1],d[2]),d[2]);ring75(x,c,e,30*u,Math.min(1,V.dc),8*u)}}
   if(V.q)for(const s of Rm.sp){const[a,b]=P(s[0],.75,s[1]),n=hu.some(p=>near196(p,s[0],s[1],1.3));word87(x,'?',a,b+Math.sin(S.t*3+s[0])*3*u,(n?30:21)*u,n?'#ffd23d':'#fff6e6','#4a2050')}}
  for(const p of hu)if(p.wt>.05&&V.q){const[a,b]=P(p.x,p.y+3.1,p.z);ring75(x,a,b,15*u,Math.min(1,p.wt/.55),5*u)}
  if(V.mw>0&&(V.rm==='ward'||V.rm==='tow')){const[a,b]=V.rm==='ward'?P(0,.3,-.6):P(0,.3,1.6);ring75(x,a,b,28*u,Math.min(1,V.mw),7*u)}
  for(const q of V.pops){const[a,b]=P(q.x,q.y+q.t*1.1,q.z);x.globalAlpha=Math.min(1,(1.1-q.t)*2);word87(x,q.s,clamp(a,90*u,w-90*u),Math.max(b,60*u),21*u,q.c,'#4a2050');x.globalAlpha=1}
  if(hu.length>1||V.T<4)for(const p of hu){const[X,Y]=P(p.x,p.y+3.2,p.z),k=4+Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y-k);x.lineTo(X-9*u,Y-k-13*u);x.lineTo(X+9*u,Y-k-13*u);x.closePath();x.stroke();x.fill()}
  // the big kids' clues stay on a card
  if(V.q?.cl&&!V.sw){const n=V.q.cl.length,z=15*u;font87(x,z);const W=Math.max(...V.q.cl.map(c=>x.measureText(c[0]).width))+26*u,H=(n*20+12)*u,X=w-W/2-72*u,Y=(X-W/2>w/2+98*u?8:42)*u;RR('#fff1dc',X-W/2,Y,W,H,14*u);sewn13(x,X-W/2,Y,W,H,14*u,'#c9902f');V.q.cl.forEach((c,i)=>word87(x,c[0],X,Y+(16+i*20)*u,z,'#4a2050',null))}
  let t='';if(V.nt5)t=V.nt5.s;else if(V.dr&&V.dc>0&&hu.length>1)t='Wait for everybody!';else if(V.q)t=V.e5?this.read(V):V.q.t<9?'Find the place that fits every clue!':'';else if(V.t5<9)t={hall:'Sit on the throne, or pick a door!',kit:'Stand by the table for a snack!',arm:'Pick a weapon! It comes along with you',gal:'Walk on the piano!',ward:'Stand under something to put it on!',bed:'Jump on the bed!',tow:'Stand on the star for fireworks!'}[V.rm];if(t&&ME&&!V.sw)this.tip(x,w,h,u,t);
  if(V.ir<1){const c=V.sw?.d,[a,b]=c?P(c[1],1.5+this.fl(V,c[1],c[2]),c[2]):ME?P(ME.x,ME.y+1.2,ME.z):[w/2,h/2],e=V.ir*V.ir*(3-2*V.ir),r=e*Math.hypot(w,h)*1.05;x.fillStyle='#1b0f30';x.beginPath();x.rect(-9,-9,w+18,h+18);x.arc(clamp(a,0,w),clamp(b,0,h),Math.max(.01,r),0,Math.PI*2,true);x.fill('evenodd');if(r>4){x.lineWidth=7*u;x.strokeStyle='#ffd98a';x.setLineDash([12*u,9*u]);x.beginPath();x.arc(clamp(a,0,w),clamp(b,0,h),r,0,7);x.stroke();x.setLineDash([])}}}};
window.Q196=Q76.castl;
// ---- every castle door outside: the two of the Big Park, and the front door of each castle on the map
const C196={
 set(V,W){const L=[];for(const p of W.PL)if(p.k===14&&!p.old){const P=W.at(p.P,0,-4.05),Q=W.at(p.P,0,-9);L.push({P,f:W.ball?v108.to(P,Q):RI137.nor(W,P,[Q[0]-P[0],Q[1]-P[1]]),r:1,c:0,d:0})}const b=W.pkc;if(b)for(const s of[1,-1])L.push({P:b.at(s*7.7,0),f:B193.f(W,b,s*7.7,0,s,0),r:1.6,c:0,d:0,h:b.h0});return L},
 tk(S,V,W,me,dt){if(!V.vh||!W.vk||!V.z195)return;const L=V.d196||=this.set(V,W),P=A137.P(W,me),free=!V.ri&&!V.mv&&!V.cm159&&!V.x9?.ps&&!V.x9?.pn&&!V.fl&&!(V.kd==='woods'&&V.bs)&&V.ph!=='in'&&!V.z195.sh&&!sn9&&!PZ9,hu=hu9(V);
  for(const g of L){if(W.dist(g.P,P)>40){g.c=0;continue}const on=free&&hu.some(p=>!p.q5&&W.dist(A137.P(W,p),g.P)<g.r);if(!on){if(free){g.c=0;g.d=0}if(!V.t196&&free&&W.dist(g.P,P)<14){V.t196=1;tell101('pk14','A castle! Walk up to the door to go in')}continue}if(g.d)continue;const k=g.c;g.c+=dt/.55;if((k*4|0)<(g.c*4|0))note(392+g.c*300,.07,.04,'triangle');if(g.c<1)continue;g.c=0;g.d=1;fx100('swish',.5);if(!mute)say87('Into the castle!');soft9('zoom',()=>{if(TM===S&&S.vs===V)Q76.castl.enter(g)});return}}};
window.C196=C196;
{const a0=EE191.tick;EE191.tick=function(S,V,W,me,dt){a0.call(this,S,V,W,me,dt);if(!V.mv&&S.vs===V)C196.tk(S,V,W,me,dt)}}
