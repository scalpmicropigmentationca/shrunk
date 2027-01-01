// ======== LUNAR NEW YEAR: THE LION DANCE (Joe, 1 Jan 2027, the event of the Lantern Season). Opens by itself on Feb 6, 2027, in the phone's own time, and never closes again
// A lion is two plushies: one is the head, one is the tail, the cloth ties them together. The head stands under a house, the tail lifts, and the lion picks the greens. That is how the real dance goes
// The skill is which house: the one whose sign comes next. Little: a pattern of pictures. Big: find the rule in the numbers
// Múa lân in Vietnam, wǔ shī in China: shown by their own names. No story is told here. To look before the day: add ?newyear to the address
const T161={x:[-8.4,-2.8,2.8,8.4],z:-3.1,sz:-4.7,rug:[0,3.9],w:10.9,z0:-3.6,z1:5.7,day:new Date(2027,1,6).getTime()},
 N161=['lantern','tangerine','blossom','drum'],K161=['x9tln','x9ttg','x9tbl','x9tdr'],
 open161=()=>Date.now()>=T161.day||/[?&]newyear/.test(location.search),
 // the planet sleeps until the day: a tap says how long
 wait161=k=>{if(k!=='tet'||open161())return 0;const n=Math.max(1,Math.ceil((T161.day-Date.now())/864e5));card158('Opens on February 6!',n===1?'One more sleep':n+' more sleeps','x9tet');say87(`The New Year party opens in ${n} ${n===1?'day':'days'}!`);return 1};
Object.assign(window,{T161});
Q76.tet={...Q76.cosw,seed:38,ic:'x9tet',
 set(S){const V=S.vs,e=yR(),k=e?'npt':'ptn',q=(bk104(me104()).s||{})[k];Object.assign(V,{e5:e,sk:k,L5:q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0),hp:[],li:[],pops:[],nt5:null,rg:0,ph:'in',md:0,mt:0,st9:0,q:null,sp:0,bm:0,c:{x:0,y:0,z:0,d:22}});setTimeout(()=>{if(TM===S&&S.vs===V)say87('Happy New Year! It is the Year of the Goat!')},700)},
 seat(S,p,i){const o=[[-1.2,3.2],[1.2,3.6],[-5,3],[-3,3.6],[5,3],[3,3.6]][i%6];Object.assign(p,{x:o[0],z:o[1],y:2+i*.3,vx:0,vy:0,vz:0,hp:HP105,yaw:0,cd:0,spin:0,st:0})},
 // every lion needs two. An odd plushie gets a helper, never two helpers together
 help(S,V){const H=V.f.map(p=>p.c),want=V.f.length%2;for(const h of V.hp)if(!want||H.includes(h.c)||H.some(c=>KK9[ch9(c)]===h.k)){h.off=1;tPuff(h.x,h.y+1,h.z,22,1)}V.hp=V.hp.filter(h=>!h.off);
  if(want&&!V.hp.length){const u=V.f.map(p=>p.k),c=[0,1,2,4,5,7,3,6,8].find(c=>!u.includes(KK9[c])&&!H.includes(c))??9,p=mkV(c,0);p.help=1;p.col=CC4[c];this.seat(S,p,1);V.hp.push(p);tPuff(p.x,p.y,p.z,18,1)}},
 ai:p=>p.help||bt20(p.c),
 // who is the head. Two friends take turns, somebody asleep or a helper is always the tail
 pair(V){const A=[...V.f,...V.hp],key=A.map(p=>p.c+(this.ai(p)?'z':'')).join()+V.sp;if(key===V.lk5)return;V.lk5=key;const old=V.li;V.li=[];for(let i=0;i+1<A.length;i+=2){let a=A[i],b=A[i+1];if(this.ai(a)&&!this.ai(b)||V.sp&&!this.ai(a)&&!this.ai(b))[a,b]=[b,a];const o=old.find(l=>l.a===a&&l.b===b||l.a===b&&l.b===a);V.li.push(Object.assign(o||{et:0,tr:0,up:null},{a,b,c:i/2}))}},
 // ---- one puzzle
 ask(S,V){const L=V.L5,q={t:0,ok:0,sh:{},no:[]};if(V.e5){const P=[[[0,1]],[[0,1],[0,0,1],[0,1,1]],[[0,1,2],[0,0,1,1],[0,1,0,2]]][L],p=V.st9===0?P[0]:pick(P),m=shuf([0,1,2,3]),s=i=>m[p[i%p.length]];
    q.n=p.length===2?4:p.length===3?5:6;q.s=Array.from({length:q.n},(_,i)=>s(i));q.an=s(q.n);const o=shuf([0,1,2,3].filter(v=>v!==q.an));if(!q.s.includes(o[0])&&!q.s.includes(o[1])&&!q.s.includes(o[2]))o.unshift(q.s[0]);q.op=shuf(L?[q.an,...o.slice(0,3)]:[q.an,...o.sort((a,b)=>q.s.includes(b)-q.s.includes(a)).slice(0,2),null])}
  else{const kind=L===0?0:L===1?(V.st9%2?1:2):(V.st9%2?3:4);let a,d,f;q.n=4;if(kind===0){d=pick([2,3,4,5,10]);a=d*ri(3)+ri(4)+1;f=i=>a+d*i;q.r=`Each step adds ${d}`}else if(kind===1){d=pick([6,7,8,9]);a=ri(9)+1;f=i=>a+d*i;q.r=`Each step adds ${d}`}else if(kind===2){d=pick([2,3,4,5,6]);a=d*5+ri(20)+5;f=i=>a-d*i;q.r=`Each step takes away ${d}`}else if(kind===3){a=1+ri(5);f=i=>a*2**i;q.r='Each step doubles'}else{a=ri(6)+1;f=i=>a+i*(i+1)/2;q.r='The steps grow: add 1, add 2, add 3'}
    q.s=[0,1,2,3].map(f);q.an=f(4);const b=q.s[3],g=q.an-b,o=[...new Set([b+1,b-1,q.an+1,q.an-1,b+Math.sign(g)*(Math.abs(g)+2),q.an+10,b-g])].filter(v=>v!==q.an&&v>=0&&!q.s.includes(v));q.op=shuf([q.an,...shuf(o).slice(0,3)]);q.why=kind===3?`${b} and ${b} more is ${q.an}`:g>0?`${b} plus ${g} is ${q.an}`:`${b} take away ${-g} is ${q.an}`}
  V.q=q;for(const l of V.li){l.et=0;l.tr=0;l.up=null}say87(this.read(V)+' What comes next?')},
 read:V=>V.q.s.map(v=>V.e5?N161[v]:v).join(', ')+'.',
 eat(S,V,l,i){const q=V.q,v=q.op[i],ok=v===q.an,w=!this.ai(l.a)?l.a:l.b;if(!l.tr){l.tr=1;mark104(V.sk,ok,w.c)}
  if(ok){l.et=1;l.a.ch=l.b.ch=.8;GFX.yarnFx?.('conf',T161.x[i],4.4,T161.z,'#6fbf5a',1.3);tPuff(T161.x[i],4.2,T161.z,26,1);nt75([523,659,784],.06,80);
   if(this.on(V).every(l=>l.et)){q.ok=1;q.t=0;S.stars++;V.st9++;const m=V.e5?`Yes! The ${N161[v]} comes next!`:`Yes! ${q.why}!`;V.nt5={t:2.6,s:m};say87(m);V.ck=1.6;if(V.st9>=5){V.md=1;V.mt=0;setTimeout(()=>{if(TM===S&&S.vs===V)say87('The whole street is happy! Dance to the gold star!')},2600)}}
   else{V.nt5={t:3,s:'Now the other lion!'};say87('Now the other lion!')}return}
  // not this one: that house closes for now, say why, and the same puzzle again
  q.no.push(i);q.sh[i]=1;nt75([392,440],.05,120);const m=V.e5?`That is ${v===0||v===3?'a':v===1?'a':'a'} ${N161[v]}. Look: ${this.read(V)} What comes next?`:`${q.r}. What comes after ${q.s[3]}?`;V.nt5={t:5,s:V.e5?`Not the ${N161[v]}. Look at the pattern!`:m};say87(m)},
 on(V){return V.li.filter(l=>!this.ai(l.a)||!this.ai(l.b))},
 at:p=>T161.x.findIndex(x=>Math.abs(p.x-x)<1.45&&Math.abs(p.z-T161.z)<1.35),
 tick(S,V,dt){V.t5=(V.t5||0)+dt;this.help(S,V);this.pair(V);const A=this.crew(V),hu=this.hum(V);S.p=A;
  for(const p of V.hp){p.ch=Math.max(0,p.ch-dt);p.cd=Math.max(0,p.cd-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;if(V.md)V.mt+=dt;if(V.q)for(const k in V.q.sh)V.q.sh[k]=Math.max(0,V.q.sh[k]-dt*1.6);
  if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0}
  // little paper firecrackers at the gate: soft pops, a few at a time
  if(V.ck>0){const a=V.ck;V.ck-=dt;if((a*7|0)!==(V.ck*7|0)){const s=V.ck*7&1?-1:1;tPuff(s*11.6,1.2+V.ck*2,-4.4,5);note(300+R()*160,.04,.03,'triangle')}}
  for(const p of A)this.walk(S,V,p,dt,A,hu);
  for(const l of V.li)this.lion(S,V,l,dt);
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.3&&Math.abs(a.y-b.y)<1.6){const q=(1.3-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  for(const p of A){p.x=clamp(p.x,-T161.w,T161.w);p.z=clamp(p.z,T161.z0,T161.z1)}
  // the drum plays while a lion dances
  if(V.ph==='go'&&V.li.some(l=>l.a.run||l.b.run)){V.bm-=dt;if(V.bm<=0){V.bb=((V.bb||0)+1)%8;V.bm=.2;if([1,0,0,1,0,1,1,0][V.bb])note(V.bb?98:73,.13,.07,'sine');if(V.bb===4)note(880,.05,.012,'triangle')}}
  if(V.ph!=='go')return;
  const q=V.q;if(!V.md){if(!q||q.ok&&(q.t+=dt)>2.7){if(q)V.sp^=1;this.pair(V);this.ask(S,V)}else if(!q.ok)q.t+=dt}else if(q)q.t+=dt;
  // all the lions on the star together
  const on=this.on(V),h=on.filter(l=>Math.hypot(l.a.x-T161.rug[0],l.a.z-T161.rug[1])<1.8);V.rg=V.md&&V.mt>2.4&&on.length&&h.length===on.length?V.rg+dt/1.2:Math.max(0,V.rg-dt*2);
  if(V.rg>=1){V.ph='end';V.T=0;V.q=null;for(const p of A)p.ch=99;V.nw=!own156('nlio');PF.cos??=[];if(V.nw)PF.cos.push('nlio');keep();win75(S,5);say87(V.nw?'Happy New Year! You won the lion hat for your wall!':'Happy New Year! What a dance!');card158(V.nw?'Lion hat!':'Happy New Year!','Lion dance: múa lân in Vietnam, wǔ shī in China','x9tet',1)}},
 // the cloth between head and tail. Nobody can run away from the other, and nobody has to follow: both pull
 lion(S,V,l,dt){const{a,b}=l,dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01,M=2.75;if(V.ph!=='end'&&d>M){const k=this.ai(b)?.06:this.ai(a)?.94:.5,q=(d-M)/d;a.x-=dx*q*k;a.z-=dz*q*k;b.x+=dx*q*(1-k);b.z+=dz*q*(1-k)}
  l.yw??=0;if(d>.6){const t=Math.atan2(dx,dz);l.yw+=((t-l.yw+Math.PI*5)%(Math.PI*2)-Math.PI)*(1-Math.exp(-dt*9))}
  const q=V.q,i=V.ph==='go'&&q&&!q.ok&&!l.et&&!l.up?this.at(a):-1,good=i>=0&&q.op[i]!=null&&!q.no.includes(i);l.at=good?i:-1;
  if(l.up){const u=l.up;u.t+=dt;a.x+=(T161.x[u.i]-a.x)*.12;a.y=Math.sin(Math.min(1,u.t/1.05)*Math.PI)*2.3;a.vx=a.vz=b.vx=b.vz=a.vy=0;a.on=0;b.ch=.3;if(u.t>.5&&!u.e){u.e=1;this.eat(S,V,l,u.i)}if(u.t>1.05){l.up=null;a.y=0;a.on=1;a.sq=.5;l.st=-.4}l.go=0;return}
  // the tail lifts: with its own jump button, a helper by itself once the head stands still
  l.st=good&&!a.run&&a.on&&b.on?(l.st||0)+dt:0;const go=good&&a.y<1.4&&(this.ai(b)?l.st>.42:b.lf);b.lf=0;
  if(go){l.up={i,t:0};b.sq=.6;nt75([330,440,587],.05,70);squeak9(a.c,.05)}},
 walk(S,V,p,dt,A,hu){const ai=this.ai(p),l=V.li.find(l=>l.a===p||l.b===p),tl=l?.b===p;p.spin=Math.max(0,(p.spin||0)-dt);
  if(V.ph==='end'){p.ix=p.iz=p.ja=p.bo=0;p.ch=9;const i=V.li.indexOf(l),n=V.li.length,X=(i-(n-1)/2)*6,k=1-Math.exp(-dt*2.6);p.x+=(X+(tl?-1.15:1.15)+Math.sin(V.T*2+i)*.4-p.x)*k;p.z+=((tl?1.9:3)-p.z)*k;p.yaw=.2;p.vx=p.vz=0;if(p.on&&R()<dt*1.3){p.vy=6.5;p.on=0}}
  else{if(ai){p.ix=p.iz=p.ja=0;if(tl&&l){const dx=l.a.x-p.x,dz=l.a.z-p.z,d=Math.hypot(dx,dz)||1;if(d>2.15){const s=Math.min(1,(d-2)*1.6);p.ix=dx/d*s;p.iz=dz/d*s}}}
   p.bo&&!ai&&(p.ja=1);const m=Math.hypot(p.ix,p.iz),on=m>.15&&!l?.up,L=Math.max(1,m),v=V.e5?6.9:7.6,k=1-Math.exp(-dt*(p.on?(on?24:18):10));p.run=on?1:0;if(on)p.yaw=Math.atan2(p.ix,p.iz);p.vx+=((on?p.ix/L*v:0)-p.vx)*k;p.vz+=((on?p.iz/L*v:0)-p.vz)*k;
   if(p.ja&&!l?.up){if(tl&&l.at>=0)p.lf=1;else if(p.on){p.on=0;p.vy=8.6;squeak9(p.c,.05);if(!tl&&l?.at>=0&&!ai&&!this.ai(l.b))V.nt5={t:2.4,s:`${nm9(l.b.c)}, press jump to lift!`}}}p.ja=0}
  p.bo=0;if(l?.up&&!tl)return;p.vy-=26*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.y<=0){if(!p.on&&p.vy<-6)p.sq=Math.max(p.sq,.4);p.y=0;p.vy=0;p.on=1}else if(p.y>.1)p.on=0},
 hud(x,w,h,S,V,u,A){const q=V.q,P=(X,y,z)=>GFX.spotR(X,y,z),ME=[...V.f].find(p=>p.c===V.lc?.[0])||V.f[0];
  if(V.ph==='end')return;
  {const W=164*u,X=w/2-W/2;pill75(x,X,7*u,W,28*u,'#0f243ce0');for(let i=0;i<5;i++){x.beginPath();x.arc(X+(26+i*28)*u,21*u,8.5*u,0,7);x.fillStyle=i<V.st9?'#ffd23d':'#ffffff2e';x.fill();x.lineWidth=2*u;x.strokeStyle='#fff6e6';x.stroke()}}
  if(q&&V.ph==='go'&&!(V.md&&q.t>2.4)){const n=q.s.length+1,z=(V.e5?44:54)*u,W=n*z+22*u,H=54*u,X=w/2-W/2,Y=41*u;RR('#0f243c55',X,Y+3*u,W,H,17*u);RR('#fff6e6',X,Y,W,H,17*u);sewn13(x,X,Y,W,H,17*u,'#c9902f');
   for(let i=0;i<n;i++){const a=X+11*u+z*(i+.5),b=Y+H/2,l=i===n-1,v=l?q.an:q.s[i];if(l){RR(q.ok?'#ffe9a8':'#8e3a2a',a-z*.44,Y+7*u,z*.88,H-14*u,11*u);if(!q.ok){word87(x,'?',a,b+1*u,28*u,'#fff6e6',null);continue}}if(V.e5)dr7(x,src7(K161[v]),a-20*u,b-20*u,40*u);else word87(x,''+v,a,b+1*u,(v>99?20:25)*u,l?'#8e3a2a':'#1b3b63',null)}}
  if(q&&!q.ok&&V.ph==='go'&&!V.e5)q.op.forEach((v,i)=>{if(v==null)return;const[a,b]=P(T161.x[i]+Math.sin((q.sh[i]||0)*22)*.2*(q.sh[i]||0),3.55,T161.sz+.25),no=q.no.includes(i);x.globalAlpha=no?.35:1;word87(x,''+v,a,b,(v>99?25:30)*u,'#8e3a2a','#fff6e6');x.globalAlpha=1});
  if(V.rg>0){const[a,b]=P(T161.rug[0],.3,T161.rug[1]);ring75(x,a,b,34*u,Math.min(1,V.rg),8*u)}
  for(const l of V.li)for(const[p,t]of[[l.a,'head'],[l.b,'tail']])if(!this.ai(p)&&(V.f.length>1||V.T<6)&&V.ph==='go'){const[a,b]=P(p.x,p.y-.35,p.z+.5);font87(x,15*u);const W=x.measureText(t).width+18*u;RR(p.col||'#8e3a2a',a-W/2,b-2*u,W,21*u,10*u);word87(x,t,a,b+8.5*u,15*u,'#fff','#1b3b63')}
  if(V.ph!=='go'||!ME)return;const l=V.li.find(l=>l.a===ME||l.b===ME),tl=l?.b===ME,pal=l&&(tl?l.a:l.b),solo=pal&&this.ai(pal);let t='';
  if(V.nt5)t=V.nt5.s;else if(l?.up)t='';else if(V.md&&V.mt>2.4)t='Dance to the gold star!';else if(q&&!q.ok)t=l?.et?'Yum! Now the other lion!':l?.at>=0?(tl?'Press jump to lift!':solo?'Stay here!':`${nm9(pal.c)} lifts you with jump!`):'Which house comes next?';
  if(t)this.tip(x,w,h,u,t)}};
window.Q76T=Q76.tet;
{const c=document.createElement('style');c.textContent='#dash .bo158 .hd .ny161{position:relative!important;inset:auto;transform:none;margin:0;width:auto;align-self:center;height:44px;padding:0 20px;border:0;border-radius:22px;background:#d9402e;color:#fff6e6;outline:2.5px dashed #ffd98a;outline-offset:-5px;font:800 20px/44px "Baloo 2",sans-serif;cursor:pointer}';document.head.append(c)}
