// ======== PLUSHIE BRAWL, first arena (Joe, 30 Dec 2026). One woolly stage, a crew of three, and soft yarn bots who should be in bed. All our own
// Moves are the ones from the Multiplayer levels: run, jump and double jump, left-right-spin punches, and the wound-up charge
// The skill is the charge: every bot wears a number. Hold the button and count up (little) or go up a times table (big), let go on the bot's number and it is fast asleep
// Nobody is hurt. Out of hearts is a yawn, a sleep mask and a nap, and a friend beside you wakes you up. Nobody is ever out
const BX105=10.4,BZ105=4,HP105=5,STP105=[[2,5,10],[3,4],[6,7,8,9]],C105=['#3b9aa3','#e0a63f','#85559a','#c9623c'];
Q76.brawl={seed:28,ic:'x10pun',
 set(S){const V=S.vs,e=yR(),b=bk104(me104()).s||{},n=g104('brl105',0);V.n5=n;V.e5=e;
  // which numbers today: the step this plushie is on, and every third stage an older one comes back
  if(e){const L=b.cnt?.dn?1:Math.min(1,b.cnt?.L||0);V.u=1;V.lim=L?9:5}else{const L=b.mul?.dn?2:Math.min(2,b.mul?.L||0),k=L&&n%3===2?ri(L):L,l=STP105[k];V.u=l[n%l.length]}
  Object.assign(V,{bt:[],hp:[],w5:0,brk:1.2,pops:[],rg:[],lit:0,nz:0,nt5:null,ex:0,naps:0,wakes:0,c:{x:0,y:2,z:0,d:26}})},
 waves:V=>V.e5?[2,3,3]:[3,4,5],
 seat(S,p,i){Object.assign(p,{x:-6+(i%3)*1.9,y:3+i*.3,z:-1.6+(i%3)*1.6,hp:HP105,yaw:1.57,hl:0,pT:-9,pn:0,nx:0,fv:0,wk5:0,dn5:0,tgt:null,dash:null,ai5:R()})},
 up:p=>p.hp>0,crew:V=>[...V.f,...V.hp],
 // empty places in the crew are filled with helper plushies. A friend who joins simply takes one
 help(S,V){const H=V.f.map(p=>p.c),want=Math.max(0,3-V.f.length);for(const h of V.hp)if(H.includes(h.c)||H.some(c=>KK9[ch9(c)]===h.k))h.off=1;let live=V.hp.filter(h=>!h.off);while(live.length>want)live.pop().off=1;for(const h of V.hp)if(h.off)tPuff(h.x,h.y+1,h.z,22,1);V.hp=V.hp.filter(h=>!h.off);
  while(V.hp.length<want){const u=[...V.f,...V.hp].map(p=>p.k),c=[2,4,1,0,5,7,3,6,8,9,10,11].find(c=>!u.includes(KK9[c])&&!H.includes(c));if(c===undefined)break;const p=mkV(c,0);p.help=1;p.col=CC4[c];this.seat(S,p,V.f.length+V.hp.length);V.hp.push(p);tPuff(p.x,p.y,p.z,18,1)}},
 // how many bonks a bot stays awake for
 num(V){const e=V.e5,w=V.w5;if(e)return Math.min(V.lim,[2,3,4][w]+ri(V.lim>5?[2,3,6][w]:2));return[2,3,5][w]+ri([3,4,5][w])},
 wave(S,V){for(const b of V.bt)if(b.nap&&!b.hid){b.hid=1;tPuff(b.x,b.y+1,b.z,16)}const n=this.waves(V)[V.w5]+Math.max(0,V.f.filter(p=>!bt20(p.c)).length-1);for(let i=0;i<n;i++){const k=this.num(V);V.bt.push({id:V.nz++,x:3+(i%2)*3.6+R()*1.4,z:-3+6*(i+.5)/n,y:9+i*1.6,vx:0,vy:0,vz:0,on:0,yaw:-1.57,n:k*V.u,n0:k*V.u,k,cd:1.6+R()*1.6,wu:0,st:0,sq:0,nap:0,t:R()*6,c:(V.nz+V.w5)%4,sw:0,hi:0,ws:0})}nt75([330,392,494],.05,90)},
 near(p,L,r=99){let b=null,m=r;for(const o of L){const d=Math.hypot(o.x-p.x,(o.z-p.z)*1.1);if(d<m){m=d;b=o}}return b},
 awake:V=>V.bt.filter(b=>!b.nap),
 // take some sleepiness off a bot's number
 bonk(S,V,p,b,n,big){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;b.vx=dx/d*(big?10:5.5);b.vz=dz/d*(big?5:3);b.vy=big?7:3.4;b.on=0;b.st=big?.7:.36;b.sq=1;b.wu=0;b.cd=Math.max(b.cd,V.e5?1.4:.7);b.n=Math.max(0,b.n-n);tPuff(b.x,b.y+1.3,b.z,big?18:9);GFX.yarnFx?.('puff',b.x,b.y+1.2,b.z,C105[b.c],big?1.7:1.1);V.pops.push({x:b.x+(R()-.5)*.6,y:b.y+3.1,z:b.z,t:0,s:'-'+n,c:p.col||'#ffd23d'});note(big?98:131,.12,.07,'sine');squeak9((b.c*3+5)%12,.05);if(b.n<=0)this.sleep(S,V,b)},
 sleep(S,V,b){b.nap=1;b.t=0;b.wu=0;V.naps++;S.stars++;setTimeout(()=>TM===S&&nt75([523,466,392,330],.045,190,'sine'),160)},
 tick(S,V,dt){V.t5=(V.t5||0)+dt;this.help(S,V);const A=this.crew(V),B=this.awake(V);S.p=A;
  for(const p of V.hp){for(const k of['iv','ch','st'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<.9);
  if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0;if(!V.sd5){V.sd5=1;say87(V.e5?'Tuck in the bots! Hold the button and count to their number!':`Tuck in the bots! Count up in ${V.u}s.`)}}
  if(V.ph==='go'){if(!B.length){V.brk-=dt;if(V.bt.length&&!V.wd){V.wd=1;V.w5++;V.brk=V.w5>=3?1.5:1.8;for(const p of A)if(p.hp>0){p.ch=1.2;p.hp=Math.min(HP105,p.hp+1)}}if(V.brk<=0){if(V.w5>=3){V.ph='wake';V.T=0}else{V.wd=0;this.wave(S,V)}}}
   // the whole crew asleep at once? A little group nap, and then everybody is up again. The bots keep their numbers
   if(A.length&&A.every(p=>p.hp<1)){V.gn=(V.gn||0)+dt;if(V.gn>2.2){V.gn=0;for(const p of A)this.rise(S,V,p,3);for(const b of B){b.vx=9;b.vy=5;b.on=0;b.cd=2.6}}}else V.gn=0}
  // the stage is done: everybody wakes up, bots too, and they all dance together
  if(V.ph==='wake'){if(V.T>.8&&!V.wu5){V.wu5=1;nt75([784,988,784,988,1175,1568],.06,110);for(const p of A)if(p.hp<1)this.rise(S,V,p,HP105);V.bt.forEach((b,i)=>{b.nap=0;b.hid=0;b.up=1;b.vy=8+i%3;b.on=0;b.n=0;tPuff(b.x,1,b.z,16,1)})}if(V.T>2){V.ph='end';V.T=0;for(const p of A)p.ch=99;p104('brl105',V.n5+1);win75(S,5);say87('Good morning, everybody!')}}
  const dn=V.ph==='end'||V.wu5;if(dn){const L=[...A,...V.bt.filter((b,i)=>i>=V.bt.length-6)],n=L.length;L.forEach((o,i)=>{const a=(i+.5)/n*Math.PI*2+V.t5*.18,k=1-Math.exp(-dt*2.6);o.tx=Math.sin(a)*6.4;o.tz=Math.cos(a)*2.4;o.x+=(o.tx-o.x)*k;o.z+=(o.tz-o.z)*k;o.vx=o.vz=0});V.bt.forEach((b,i)=>{if(i<V.bt.length-6)b.gone=1})}
  for(const p of A)this.step(S,V,p,dt,A,B,dn);for(const b of V.bt)if(!b.gone&&!b.hid)this.bot(S,V,b,dt,A,dn);
  // soft bodies: nobody stands inside anybody
  const M=[...A.filter(p=>p.hp>0&&!p.dash),...B];for(let i=0;i<M.length;i++)for(let j=0;j<i;j++){const a=M[i],b=M[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.25&&Math.abs(a.y-b.y)<1.6){const q=(1.25-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  for(const o of[...A,...V.bt]){if(Math.abs(o.x)>BX105){o.x=Math.sign(o.x)*BX105;if(Math.abs(o.vx)>5){V.rp=.5;note(190,.1,.05,'triangle')}o.vx*=-.6}if(Math.abs(o.z)>BZ105){o.z=Math.sign(o.z)*BZ105;o.vz*=-.6}}V.rp=Math.max(0,(V.rp||0)-dt)},
 rise(S,V,p,n){p.hp=n;p.iv=1.6;p.vy=7;p.on=0;p.ch=.8;p.wk5=0;p.sq=.6;tPuff(p.x,p.y+1,p.z,30,1);nt75([523,659,784],.05,80);squeak9(p.c,.06)},
 hold(V,p){if(p.help||bt20(p.c))return p.hd5||0;if(rem21(p.c))return own40(p.c)?.e;return IN4[Math.max(0,V.lc.indexOf(p.c))]?.ch},
 step(S,V,p,dt,A,B,dn){const ai=p.help||bt20(p.c),e=V.e5;p.spin=Math.max(0,(p.spin||0)-dt);p.pt=Math.max(0,(p.pt||0)-dt);
  if(dn){p.ix=p.iz=p.ja=p.bo=0;p.ch=9;p.yaw=0;if(p.on&&R()<dt*1.6){p.vy=7.5;p.on=0}}else if(ai)this.think(S,V,p,dt,A,B);
  if(p.hp<1&&!dn){// asleep. Your buttons blow soft snore bubbles, and a friend who stands next to you wakes you
   p.run=0;p.lv5=0;p.hl=0;p.vx*=1-Math.min(1,dt*6);p.vz*=1-Math.min(1,dt*6);if((p.ja||p.bo)&&p.cd<=0){p.cd=.6;bub15(p.x,p.y+1.2,p.z,8);note(420,.2,.04,'sine');const o=this.near(p,B,4.2);if(o){const d=Math.max(.6,Math.hypot(o.x-p.x,o.z-p.z));o.vx+=(o.x-p.x)/d*7;o.vz+=(o.z-p.z)/d*4;o.st=.3;o.sq=.4;o.wu=0}}p.ja=p.bo=0;
   const h=A.find(o=>o!==p&&o.hp>0&&Math.hypot(o.x-p.x,o.z-p.z)<1.9);p.wk5=h?p.wk5+dt:Math.max(0,p.wk5-dt);if(p.wk5>.7){V.wakes++;h.ch=.5;V.by5=h.c;this.rise(S,V,p,3)}}
  else if(p.dash){// let go: a spinning ball of yarn, straight to the bot
   const q=p.dash,b=q.b;q.t-=dt;p.iv=Math.max(p.iv,.3);if(b&&!b.nap){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;p.vx=dx/d*22;p.vz=dz/d*22;p.yaw=Math.atan2(dx,dz)}if((q.f=(q.f||0)-dt)<0){q.f=.03;GFX.yarnFx?.('tail',p.x,p.y+.8,p.z,p.col)}
   for(const o of B)if(o!==b&&!o.st&&Math.hypot(o.x-p.x,o.z-p.z)<1.5){o.vx+=(R()-.5)*9;o.vy=5;o.on=0;o.st=.5;o.sq=.7;o.wu=0}
   if(b&&!b.nap&&Math.hypot(b.x-p.x,b.z-p.z)<1.7){this.land(S,V,p,b,q);p.dash=null}else if(q.t<=0||b?.nap)p.dash=null;if(!p.dash){p.vx*=.15;p.vz*=.15;p.spin=.3}}
  else{const H=V.ph==='go'&&this.hold(V,p),ok=p.st<=0;
   // tap: left, right, and both mitts in a spin
   if(p.bo&&ok&&S.t-p.pT>=.17){p.pn=S.t-p.pT<.62?(p.pn+1)%3:0;p.pT=S.t;const big=p.pn===2,o=this.near(p,B,3.6);if(o)p.yaw=Math.atan2(o.x-p.x,o.z-p.z);const x=Math.sin(p.yaw),z=Math.cos(p.yaw);p.vx+=x*(big?9:5);p.vz+=z*(big?6:3);if(big)p.spin=.4;p.pt=.24;p.hl=0;note([262,330,196][p.pn],.09,.05,'triangle');V.cmb=(V.cmb||0)+(big?1:0);
    setTimeout(()=>{if(TM!==S||S.vs!==V)return;let hit=0;for(const b of this.awake(V)){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;if(d<(big?2.9:2.7)&&Math.abs(b.y-p.y)<2.4&&(big||(dx*x+dz*z)/d>.1)&&(!hit||big)&&!(ai&&V.f.some(q=>q.tgt===b&&!bt20(q.c)))){hit++;this.bonk(S,V,p,b,V.u,big);if(!ai)p.tgt=b}}if(!hit)note(131,.08,.03,'sine')},85)}
   // hold: yarn winds round you and the count goes up. Nobody bonks you in there
   if(H&&ok&&p.on){p.hl+=dt;if(p.hl>.36){const st=e?.72:.6,n=Math.min(10,1+Math.floor((p.hl-.36)/st));p.iv=Math.max(p.iv,.2);if(!p.lv5||p.tgt?.nap||!B.includes(p.tgt)){p.tgt=this.near(p,B)||null;p.at5=p.tgt?.n}if(n!==p.lv5){p.lv5=n;p.pu5=.25;note(262*Math.pow(1.122,n),.12,.05,'triangle');if(!ai&&(p.c===V.lc[0]))say87(String(n*V.u))}if((p.cn5=(p.cn5||0)-dt)<0){p.cn5=.1;GFX.yarnFx?.('wind',p.x,p.y,p.z,p.col,1+Math.min(1,n/6))}if(p.tgt)p.yaw=Math.atan2(p.tgt.x-p.x,p.tgt.z-p.z)}}
   else{if(p.lv5&&!H){const b=p.tgt&&!p.tgt.nap?p.tgt:this.near(p,B);if(b){p.dash={b,n:p.lv5,t:.9,a:p.at5};nt75([392,587,880],.045,45)}}p.lv5=0;if(!H)p.hl=0}
   p.pu5=Math.max(0,(p.pu5||0)-dt);
   const m=Math.hypot(p.ix,p.iz),on=m>.15,L=Math.max(1,m),v=(e?8.3:9.6)*(p.lv5?.4:1)*(ai?.62:1),k=1-Math.exp(-dt*(p.st>0?3:p.on?(on?30:22):12));p.run=on?1:0;if(on&&p.pt<=0&&!p.lv5&&ok)p.yaw=Math.atan2(p.ix,p.iz);p.vx+=((on&&ok?p.ix/L*v:0)-p.vx)*k;p.vz+=((on&&ok?p.iz/L*v*.8:0)-p.vz)*k;
   if(p.ja)p.jb=.16;p.jb=(p.jb||0)-dt;if(p.jb>0&&ok&&!p.lv5){if(p.on){p.jb=0;p.on=0;p.vy=11.3;p.dj=0;squeak9(p.c,.05);tPuff(p.x,p.y+.1,p.z,4)}else if(!p.dj){p.dj=1;p.jb=0;p.vy=9.8;p.spin=.4;note(700,.14,.045);tPuff(p.x,p.y+.2,p.z,6)}}p.ja=0}
  p.bo=0;p.vy-=26*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.y<=0){if(!p.on&&p.vy<-6){p.sq=Math.max(p.sq,.45);note(110,.08,.03,'triangle')}p.y=0;p.vy=0;p.on=1;p.dj=0}
  // jumping on a bot's soft head is a bonk too
  if(!p.on&&p.vy<-2&&p.hp>0)for(const b of B)if(Math.hypot(b.x-p.x,b.z-p.z)<1.2&&p.y<b.y+2.3&&p.y>b.y+1){p.vy=10;p.dj=0;p.sq=.5;this.bonk(S,V,p,b,V.u,0);break}},
 // the wound-up bonk lands. Right on the number? Straight to sleep. If not, it still counts, and the sum is told kindly
 land(S,V,p,b,q){const n=q.n*V.u,want=b.n,ok=n===want||n===q.a,me=!p.help&&!bt20(p.c);p.iv=.7;p.vy=6;p.on=0;p.sq=.7;for(const c of['poof','conf'])GFX.yarnFx?.(c,p.x,p.y+.5,p.z,'',2);S.k44=.8;
  if(me&&!q.md&&(q.n>1||want===V.u)){mark104(V.e5?'cnt':'mul',ok,p.c);V.tr=(V.tr||0)+1}
  if(ok){V.ex++;S.stars+=3;V.pops.push({x:b.x,y:b.y+4,z:b.z,t:-.5,s:V.e5?want+'!':`${q.n} × ${V.u} = ${n}`,c:'#ffd23d',z5:1.5});this.bonk(S,V,p,b,Math.max(n,want),1);nt75([659,784,988,1319],.055,60);GFX.yarnFx?.('conf',b.x,b.y+1.6,b.z,'',2)}
  else{this.bonk(S,V,p,b,n,1);const k=want/V.u;if(me){V.nt5={t:3,s:V.e5?(n<want?`That was ${n}. ${want} needs ${want-n} more!`:`That was ${n}. ${want} is ${n-want} less!`):`${want} is ${k} × ${V.u}. You did ${q.n} × ${V.u} = ${n}`};if(V.e5)say87(n<want?`${want-n} more!`:'Asleep!')}}},
 // helpers: wake a napping friend first, then bonk a bot that nobody else is counting on
 think(S,V,p,dt,A,B){p.ix=p.iz=0;p.hd5=0;if(V.ph!=='go'||p.hp<1)return;const nap=this.near(p,A.filter(o=>o!==p&&o.hp<1&&!A.some(q=>q!==p&&q.hp>0&&q.wb===o.c)));p.wb=null;const go=(x,z,s)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||1;p.ix=dx/d*s;p.iz=dz/d*s;return d};
  if(nap){p.wb=nap.c;if(Math.hypot(nap.x-p.x,nap.z-p.z)>1.4)go(nap.x,nap.z,1);return}
  const mine=A.filter(q=>!q.help&&!bt20(q.c)).map(q=>q.tgt),L=B.filter(b=>!mine.includes(b)),b=this.near(p,L);p.ai5-=dt;
  // the last ones belong to the kids: helpers only keep them company
  if(!b||B.length<=V.f.filter(q=>!bt20(q.c)).length){const o=this.near(p,B);if(o){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d>4.4)go(o.x,o.z,.6);else if(d<3)go(2*p.x-o.x,2*p.z-o.z,.6);else p.yaw=Math.atan2(o.x-p.x,o.z-p.z);if(p.ai5<0){p.ai5=1.4+R();p.ja=1}}return}
  const d=Math.hypot(b.x-p.x,b.z-p.z);if(d>2.1)go(b.x,b.z,.9);else if(p.ai5<0){p.ai5=(V.e5?1.7:1.15)+R()*.7;p.bo=1}else if(p.ai5>.5&&d<1.9)go(2*p.x-b.x,2*p.z-b.z,.4)},
 // the bots: little kid mode is slower, waits longer and shows the bonk much earlier
 bot(S,V,b,dt,A,dn){const e=V.e5;b.t+=dt;for(const k of['cd','st','sw','hi'])b[k]=Math.max(0,b[k]-dt);b.sq=Math.max(0,b.sq-dt*2.4);b.run=0;
  if(b.nap||b.st>0||dn||V.ph!=='go'){const k=1-Math.exp(-dt*(b.st>0?2:7));b.vx-=b.vx*k;b.vz-=b.vz*k;if(dn&&b.on&&R()<dt*1.7){b.vy=7;b.on=0}}
  else{const up=A.filter(p=>p.hp>0&&!p.dash),o=up.includes(b.o)&&R()>dt*.4?b.o:b.o=up[ri(up.length)]||null,sp=e?2.3:4.7;
   if(b.wu>0){b.vx*=1-Math.min(1,dt*9);b.vz*=1-Math.min(1,dt*9);if((b.wu-=dt)<=0){b.wu=0;b.sw=.34;note(196,.1,.05,'triangle');for(const p of up)if(p.iv<=0&&Math.hypot(p.x-b.x,p.z-b.z)<2.3&&p.y<1.5)this.oops(S,V,p,b)}}
   else if(o){const dx=o.x-b.x,dz=o.z-b.z,d=Math.hypot(dx,dz)||1,busy=V.bt.filter(q=>q.wu>0).length,want=b.cd>0?3.7:1.7,s=d>want+.25?1:d<want-.7?-.8:0,k=1-Math.exp(-dt*8);b.vx+=(dx/d*s*sp-b.vx)*k;b.vz+=(dz/d*s*sp+Math.sin(b.t*1.3+b.id)*(b.cd>0?1:0)-b.vz)*k;b.run=Math.hypot(b.vx,b.vz)>.6?1:0;b.yaw=Math.atan2(dx,dz);
    if(b.cd<=0&&d<2.1&&busy<(e?1:2)){b.wu=b.w0=e?1.15:.52;b.cd=(e?3.6:1.7)+R()*(e?1.6:.9);V.wt5=b.w0;note(240,.18,.03,'triangle')}}}
  b.vy-=24*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;if(b.y<=0){if(!b.on&&b.vy<-7){b.sq=.8;note(120,.09,.04,'triangle');tPuff(b.x,.2,b.z,7)}b.y=0;b.vy=0;b.on=1}},
 // a plushie gets bonked: one heart sleepier
 oops(S,V,p,b){const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz)||1;p.hp--;p.iv=V.e5?2.2:1.2;p.st=.35;p.sq=1;p.vx=dx/d*9;p.vz=dz/d*5;p.vy=5;p.on=0;p.lv5=0;p.hl=0;tPuff(p.x,p.y+1.2,p.z,14);squeak9(p.c,.07);note(150,.16,.08,'triangle');giggle(p.c&1);V.pops.push({x:p.x,y:p.y+3,z:p.z,t:0,ht:1});if(p.hp<1){p.wk5=0;V.zz5=(V.zz5||0)+1;nt75([523,466,392,330],.05,200,'sine');if(!p.help&&!bt20(p.c)&&!V.tz){V.tz=1;V.nt5={t:3.4,s:'A little nap! A friend beside you wakes you up'}}}},
 hud(x,w,h,S,V,u,A){const all=this.crew(V),e=V.e5,B=this.awake(V),P=(o,y)=>GFX.spot(o.x,o.y+y,o.z);
  // along the top: how sleepy everybody is, and three buttons for three waves
  {const n=all.length,hs=Math.min(15*u,(w*.62)/n/6.4),fs=hs*1.75,W=fs+hs*HP105+14*u,g=8*u,T=n*W+(n-1)*g+52*u,X0=Math.max(w*.5-T/2,Math.min(134,w*.2)),Y=8;let X=X0;for(const p of all){pill75(x,X,Y,W,fs+6*u,p.help?'#0f243cb0':'#0f243ce0');x.globalAlpha=p.hp>0?1:.5;dr7(x,fc7(p.k),X+4*u,Y+3*u,fs);x.globalAlpha=1;for(let i=0;i<HP105;i++){x.globalAlpha=i<p.hp?1:.32;dr7(x,src7(i<p.hp?'vhrt':'vhr0'),X+fs+6*u+i*hs,Y+3*u+(fs-hs)/2,hs)}x.globalAlpha=1;x.fillStyle=p.col||'#ffd23d';x.fillRect(X+fs+7*u,Y+fs+1*u,hs*HP105-3*u,2.4*u);X+=W+g}
   for(let i=0;i<3;i++){x.beginPath();x.arc(X+(8+i*17)*u,Y+(fs+6*u)/2,6.4*u,0,7);x.fillStyle=i<V.w5?'#ffd23d':'#0f243c90';x.strokeStyle='#fff6e6';x.lineWidth=2*u;x.fill();x.stroke()}}
  if(V.ph==='end'||V.wu5)return;
  // each bot's number. On the first wave it also shows what it is made of
  const me=all.find(p=>p.c===V.lc?.[0]),bd=(b,X,Y)=>{const q=b.n/V.u,hot=all.some(p=>p.tgt===b&&p.lv5),z=(hot?28:24)*u,t=String(b.n),W=z*(t.length>1?1.75:1.3);x.save();RR('#0f243c50',X-W/2,Y-z*.56,W,z*1.24,z*.5);RR(hot?'#ffd23d':'#fff6e6',X-W/2,Y-z*.62,W,z*1.2,z*.5);sewn13(x,X-W/2,Y-z*.62,W,z*1.2,z*.5,C105[b.c]);word87(x,t,X,Y,z,'#1b3b63',null);if(V.w5===0&&q<11){for(let i=0;i<q;i++){const a=X+(i-(q-1)/2)*(e?11:Math.min(17,90/q))*u,c=Y-z*.62-9*u;if(e){x.fillStyle='#ffd23d';x.strokeStyle='#1b3b63';x.lineWidth=2*u;x.beginPath();x.arc(a,c,4.4*u,0,7);x.fill();x.stroke()}else word87(x,''+V.u,a,c-1*u,12.5*u,'#ffd98a','#1b3b63',.3)}}x.restore()};
  const Q=B.map(b=>[b,...P(b,3.05)]).sort((a,b)=>a[2]-b[2]),T=[];for(const[b,X,Y]of Q){let y=Math.max(58*u,Y);for(let k=0;k<4;k++){const o=T.find(q=>Math.abs(q[0]-X)<46*u&&Math.abs(q[1]-y)<38*u);if(!o)break;y=o[1]+39*u}const X1=clamp(X,30*u,w-30*u);T.push([X1,y]);bd(b,X1,y)}
  for(const b of V.bt)if(b.nap&&!b.hid){const[X,Y]=P(b,2.1);for(let i=0;i<2;i++){const k=(b.t*.45+i*.5)%1;x.globalAlpha=1-k;word87(x,'z',X+(8+k*16)*u,Y-k*30*u,(11+k*9)*u,'#d8e6ff','#1b3b63')}x.globalAlpha=1}
  for(const p of all){const[X,Y]=P(p,3);if(p.hp<1){for(let i=0;i<2;i++){const k=(S.t*.45+i*.5)%1;x.globalAlpha=1-k;word87(x,'z',X+(10+k*16)*u,Y+(30-k*30)*u,(13+k*9)*u,'#ffd98a','#1b3b63')}x.globalAlpha=1;
    // the ring fills while a friend stands beside you
    const k=Math.min(1,p.wk5/.7),r=17*u;x.lineWidth=5*u;x.strokeStyle='#fff6e670';x.beginPath();x.arc(X,Y+26*u,r,0,7);x.stroke();if(k>0){x.strokeStyle='#ffd23d';x.beginPath();x.arc(X,Y+26*u,r,-Math.PI/2,-Math.PI/2+k*Math.PI*2);x.stroke()}continue}
   if(p.lv5){const n=p.lv5,q=1+(p.pu5||0)*1.6,z=(e?34:25)*u*q,t=e?''+n:V.w5===0?`${n} × ${V.u} = ${n*V.u}`:V.w5===1?''+n*V.u:`${n} × ${V.u}`;font87(x,z);const W=x.measureText(t).width+26*u,y=((y0,X1)=>{for(let k=0;k<5;k++){const o=T.find(q=>Math.abs(q[0]-X1)<W/2+24*u&&Math.abs(q[1]-y0)<z*.7+17*u);if(!o)break;y0=o[1]-z*.7-19*u}return Math.max(58*u,y0)})(Math.max(76*u,Y-(V.f.length>1&&!p.help?44:8)*u),clamp(X,W/2+6,w-W/2-6)),X1=clamp(X,W/2+6,w-W/2-6);RR('#8e3a2aee',X1-W/2,y-z*.72,W,z*1.34,z*.6);sewn13(x,X1-W/2,y-z*.72,W,z*1.34,z*.6,'#ffd98a');word87(x,t,X1,y,z,'#fff6e6',null);if(e)for(let i=0;i<n;i++){x.fillStyle='#ffd23d';x.beginPath();x.arc(X1+((i%5)-(Math.min(5,n)-1)/2)*11*u,y+z*.62+(8+(i>4?11:0))*u,4.4*u,0,7);x.fill()}
     // a stitched line to the bot you are winding up for
     if(p.tgt&&!p.tgt.nap){const[a,b]=GFX.spot(p.x,p.y+1.2,p.z),[c,d]=GFX.spot(p.tgt.x,p.tgt.y+1.2,p.tgt.z);x.setLineDash([9*u,8*u]);x.lineDashOffset=-S.t*30;x.strokeStyle='#ffd98a';x.lineWidth=3.4*u;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.setLineDash([])}}
   else if(!p.help&&!bt20(p.c)&&(V.hm.length>1||V.ph==='in'||V.T<4&&!V.w5)){const q=4+Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y-q);x.lineTo(X-9*u,Y-q-13*u);x.lineTo(X+9*u,Y-q-13*u);x.closePath();x.stroke();x.fill()}}
  for(const q of V.pops){const[a,b]=GFX.spot(q.x,q.y+Math.max(0,q.t)*1.3,q.z);x.globalAlpha=1-Math.max(0,q.t)/.9;if(q.ht)dr7(x,src7('vhrt'),a-13*u,b-13*u,26*u);else word87(x,q.s,clamp(a,40*u,w-40*u),Math.max(b,70*u),20*u*(q.z5||1),q.c,'#1b3b63');x.globalAlpha=1}
  const ty=h-20*u;if(V.nt5)tip91(x,w,ty,Math.min(u,w/620),V.nt5.s);else if(V.ph==='go'&&!V.ex&&V.w5<1&&B.length&&(V.T%9)<6)tip91(x,w,ty,Math.min(u,w/620),e?'Hold the mitt, count to the number, let go!':`Hold the mitt, count up in ${V.u}s, let go on the number!`)}};
