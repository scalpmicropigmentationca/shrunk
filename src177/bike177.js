// ======== THE BIKE AISLE TAKES TWO (1 Jan 2027). Same story, same order: helmets on, the long ride, the cart that can not stop, Big Bass and his dance
// One bike, two jobs. The front steers. The back rings the bell. At every charging pad the bike rolls out and waits in front of three gates: the front stands the bike before the right one, the bell opens it
// Then two kids swap seats, so both learn both jobs. Alone you stay in front, and your partner rings when you hold still. Nobody has to hurry: the bike waits as long as it takes
// Little: the days of the week (what comes next; then tomorrow and yesterday), every gate says its day out loud. Big: money stories (one step, two steps, then dollars and cents). A miss says why, and a new one of the same kind comes
const DY177=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],$177=c=>'$'+(c%100?(c/100).toFixed(2):c/100),
 // how it is said out loud
 sy177=c=>{const d=Math.floor(c/100),p=c%100;return`${d} ${d===1?'dollar':'dollars'}${p?` and ${p} cents`:''}`},
 T177={
  hum:i=>soloR()?i===TM.me:!!hum4(i),two:()=>!soloR()&&T177.hum(0)&&T177.hum(1),
  days(L){const n=ri(7),D=i=>DY177[(i%7+7)%7];let a,t,say,why;if(!L){a=D(n+2);t=`${D(n)}, ${D(n+1)}, ?`;say=`${D(n)}, ${D(n+1)}. What comes next?`;why=`${D(n)}, ${D(n+1)}, ${a}!`}
   else{const nx=ri(2);a=D(nx?n+1:n-1);t=`Today is ${D(n)}. ${nx?'Tomorrow?':'Yesterday?'}`;say=`Today is ${D(n)}. ${nx?'What is tomorrow?':'What was yesterday?'}`;why=nx?`After ${D(n)} comes ${a}!`:`Before ${D(n)} comes ${a}!`}
   const k=DY177.indexOf(a),o=L?[D(n),D(2*n-k),D(k+2)]:[D(n),D(k+1),D(k+3)];return{t,say,why,a,o:o.filter(v=>v!==a)}},
  money(L){const B=100;let t,a,why,o,say;
   if(!L){const h=(12+ri(28))*B,b=(3+ri(7))*B;if(ri(2)){a=h+b;t=`A helmet is ${$177(h)}. A bell is ${$177(b)}. How much for both?`;why=`${$177(h)} + ${$177(b)} = ${$177(a)}`;o=[h-b,a+10*B,a-B]}else{const m=(h/B<20?30:50)*B;a=m-h;t=`You have ${$177(m)}. A helmet is ${$177(h)}. How much is left?`;why=`${$177(m)} − ${$177(h)} = ${$177(a)}`;o=[m+h,a+10*B,a+B]}}
   else if(L===1){const n=3+ri(4),b=(3+ri(6))*B,h=(11+ri(20))*B;if(ri(2)){a=n*b+h;t=`${n} bells for ${$177(b)} each, and a helmet for ${$177(h)}. How much?`;why=`${n} × ${$177(b)} = ${$177(n*b)}, and ${$177(h)} more is ${$177(a)}`;o=[b+h,n*b,n*(b+h)]}else{const m=(n*b<40*B?50:100)*B;a=m-n*b;t=`${n} bells for ${$177(b)} each. You pay with ${$177(m)}. How much comes back?`;why=`${n} × ${$177(b)} = ${$177(n*b)}. ${$177(m)} − ${$177(n*b)} = ${$177(a)}`;o=[m-b,n*b,a+10*B]}}
   else{const b=100*(1+ri(3))+25*(1+ri(3)),h=100*(3+ri(5))+25*(1+ri(3));if(ri(2)){a=b+h;t=`A sticker is ${$177(b)}. A bell is ${$177(h)}. How much for both?`;why=`${$177(b)} + ${$177(h)} = ${$177(a)}`;o=[a+100,a-100,h-b]}else{a=2*b+h;t=`2 stickers for ${$177(b)} each, and a bell for ${$177(h)}. How much?`;why=`2 × ${$177(b)} = ${$177(2*b)}, and ${$177(h)} more is ${$177(a)}`;o=[b+h,a+100,2*b]}}
   say=t.replace(/\$(\d+(?:\.\d\d)?)/g,(m,v)=>sy177(Math.round(v*100)));return{t,say,why,a,o:o.filter(v=>v>0&&v!==a),m:1}},
  ask(again){const e=grade()<3,k=e?'dys':'mwp',q=(bk104(id4(soloR()?TM.me:0)).s||{})[k],L=q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0),Q=e?this.days(L):this.money(L),w=shuf([...new Set(Q.o)]).slice(0,2),l=shuf([Q.a,...w]);return{...Q,e,k,l,c:l.indexOf(Q.a),tr:again?1:0,T:0,tch:0,hd:0,at:0}},
  nm:(Q,v)=>Q.m?$177(v):v,
  init(g,R){g.rival=0;g.d1='I steer!';g.d2='I ring the bell!';g.gt=g.bk.map(f=>({z:g.z0-(g.z0-g.z1)*f,st:0,t:0}));g.q177=null;g.sb=null;g.n177=0;g.ln=1;g.bl=0;g.pr={};R.dr=soloR()?TM.me:g.dr||0},
  gate:g=>g.gt.find(o=>o.st!==1),
  // is the bike close enough to the gate for the bell?
  zone(g){const R=TM.R,G=this.gate(g);return R.b===1&&!!G&&!!g.q177&&!g.sb&&R.z-G.z<9},
  steer(g,R){let i=R.dr;if(!soloR()&&!this.hum(i)&&this.hum(1-i))i=R.dr=1-i;const x=inpR(i)?.x||0;if(g.q177&&Math.abs(x)>.25)g.q177.tch=1;return x},
  // somebody tapped. In front of a gate the back seat rings. Alone your tap tells your partner: now!
  tap(i,g){if(i!==TM.R.dr||!this.two())return this.ring(g);g.hp=2.2;note(440,.06,.03,'triangle')},
  ring(g){const S=TM,R=S.R,G=this.gate(g),Q=g.q177;if(!this.zone(g))return;const l=T168.lane(R.x),ok=l===Q.c;[1568,2093,1568,2093].forEach((n,i)=>setTimeout(()=>note(n,.12,.05,'sine'),i*75));g.bl=1;S.p[1-R.dr].bst=.3;if(!Q.tr)for(const i of[0,1])if(this.hum(i))mark104(Q.k,ok,id4(i));
   if(ok){G.st=1;G.l=l;G.t=0;R.v=Math.max(R.v,g.v*.7);R.j=Math.max(R.j,.01);tStar(3);for(const p of S.p)p.ch=.8;[523,659,784,1047].forEach((n,i)=>setTimeout(()=>note(n,.15,.055,'triangle'),300+i*60));GFX.yarnFx?.('conf',R.x,g.y+2.4,G.z,CL168[l],2);g.sb={s:Q.why,t:2.8,ok:1};g.q177=null;
    // both awake: the other one is in front now
    if(this.two())setTimeout(()=>{if(TM===S&&S.R===R&&R.b===1&&gR()===g){R.dr=1-R.dr;g.sw=2.6;S.p.forEach(p=>{p.jg=(p.jg||0)+1});tPuff(R.x,g.y+2,R.z,30,1);note(784,.14,.05,'triangle');say87('Switch!')}},1500)}
   else{G.st=2;G.l=l;G.t=0;for(const p of S.p)p.tb=.4;note(392,.14,.05,'triangle');note(440,.18,.05,'triangle');g.sb={s:Q.why,t:Q.e?3.4:5};g.q177=null;g.ag=1}
   setTimeout(()=>{if(TM===S)say87(Q.why.replace(/\$(\d+(?:\.\d\d)?)/g,(m,v)=>sy177(Math.round(v*100))).replace(/×/g,'times').replace(/−/g,'minus').replace(/=/g,'is'))},420)},
  tick(g,R,dt){const S=TM;if(R.b!==1)return;S.say=[];for(const k of['hp','sw','bl'])g[k]=Math.max(0,(g[k]||0)-dt*(k==='bl'?2.5:1));for(const o of g.gt)if(o.st)o.t+=dt;if(g.sb&&(g.sb.t-=dt)<=0){g.sb=null;for(const o of g.gt)if(o.st===2)o.st=0}
   g.T=(g.T||0)+dt;const G=this.gate(g);S.ob=S.ob.filter(e=>!g.gt.some(q=>e.z<q.z+20&&e.z>q.z-8));if(!G)return;const d=R.z-G.z;
   // roll out and wait. The bike never goes through a closed gate and never rolls back
   if(d<22)R.v=Math.min(R.v,Math.max(0,(d-5.5)*1.5));if(d<5.5){R.z=G.z+5.5;R.v=0}if(R.hs>0&&d<9)R.hs=0;
   if(!g.q177&&!g.sb&&d<64){g.q177=this.ask(g.ag);g.ag=0}const Q=g.q177;if(!Q)return;Q.T+=dt;if(!Q.sd&&Q.T>.5){Q.sd=1;say87(Q.say)}
   const l=T168.lane(R.x);if(l!==g.ln){g.ln=l;Q.hd=0;if(Q.T>3.2&&Q.sd)say87(Q.m?sy177(Q.l[l]):Q.l[l])}
   // the bell of a third or a fourth friend counts too
   (S.c4||[]).forEach((c,j)=>{if(!hum4(j+2))return;const o=own40(c.ci);if(!o)return;if(g.pr[j]!==undefined&&g.pr[j]!==o.a&&this.zone(g))this.ring(g);g.pr[j]=o.a});if(!g.q177)return;
   if(d>6.2)return;Q.at+=dt;const x=Math.abs(inpR(R.dr)?.x||0);Q.hd=x<.25&&Math.abs(R.x-(l-1)*LN168)<1.5?Q.hd+dt:x<.25?Q.hd+dt*.5:0;
   // nobody awake in the back: the partner rings once the bike stands still before a gate you chose. No hurry
   if(!this.two()&&Q.hd>(Q.tch?1.5:7)&&Q.T>(Q.e?4:7))this.ring(g)},
  hud(x,w,h,g,R){if(R.b!==1)return;const S=TM,u=Math.min(w/844,h/390)*1.05,Q=g.q177,tip=t=>Q76.mount.tip(x,w,h,u,t);
   // who does what: arrows for the front, a bell for the back
   S.p.forEach((p,i)=>{if(p.gh)return;const s=GFX.spot(p.x,p.y+2.9,p.z);if(!s)return;const f=i===R.dr,X=s[0]+(f?-24:24)*u,Y=s[1]+(f?2:-6)*u;RR('#0f243caa',X-17*u,Y-13*u,34*u,26*u,13*u);if(f){x.fillStyle='#ffd23d';for(const d of[-1,1]){x.beginPath();x.moveTo(X+d*13*u,Y);x.lineTo(X+d*4*u,Y-7*u);x.lineTo(X+d*4*u,Y+7*u);x.fill()}}else{const z=(24+(g.bl||0)*8)*u;dr7(x,src7('ibell'),X-z/2,Y-z/2,z)}});
   const wrap=(t,M)=>{const l=[''];for(const q of t.split(' ')){const n=l.at(-1)?l.at(-1)+' '+q:q;if(x.measureText(n).width>M&&l.at(-1))l.push(q);else l[l.length-1]=n}return l},
    card=(t,c,b,z)=>{font87(x,z*u);const l=wrap(t,Math.min(400*u,w-330*u)),W=Math.max(...l.map(t=>x.measureText(t).width))+36*u,H=(l.length*z*1.16+16)*u;RR('#0f243c55',w/2-W/2,47*u,W,H,16*u);RR(b,w/2-W/2,44*u,W,H,16*u);sewn13(x,w/2-W/2,44*u,W,H,16*u,c);l.forEach((t,i)=>word87(x,t,w/2,(44+8+z*.58+i*z*1.16)*u,z*u,'#1b3b63',null));return 44*u+H};
   if(g.sb){card(g.sb.s,g.sb.ok?'#5f7238':'#b4532c',g.sb.ok?'#e6f2dc':'#eeddce',20);if(g.sw>0)tip('Switch seats!');return}
   if(!Q){if(g.sw>0)tip('Switch seats!');else if(g.T<5)tip(this.two()?'The front steers, the back rings!':'You steer! Your partner rings!');return}
   const b=card(Q.t,'#c9902f','#eeddce',Q.m?18:22),l=T168.lane(R.x),sp=(Q.e?128:112)*u,cw=(Q.e?118:98)*u;Q.l.forEach((v,i)=>{const X=w/2+(i-1)*sp,on=i===l,Y=b+(on?24:26)*u,H=(on?38:32)*u,W=on?cw*1.06:cw,t=this.nm(Q,v);RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,13*u);RR(CL168[i],X-W/2,Y-H/2,W,H,13*u);sewn13(x,X-W/2,Y-H/2,W,H,13*u,on?'#fff6e6':'#1b3b6380');word87(x,t,X,Y+1*u,(Q.e?19:22)*u,'#1b3b63',on?'#fff6e6':null)});
   const G=this.gate(g);if(G&&R.z-G.z<9)tip(g.hp>0?'Your friend rings the bell!':this.two()?'Front: pick a gate. Back: ring the bell!':'Steer to the right gate and hold still!')}};
{const i0=RT.ride.init,t0=RT.ride.tick,a0=RT.ride.act;RT.ride.init=(g,R)=>{i0(g,R);if(g.two177)T177.init(g,R)};RT.ride.tick=function(g,dt){t0.call(this,g,dt);if(g.two177&&gR()===g)T177.tick(g,TM.R,dt)};
 RT.ride.act=(i,g)=>{const a=a0(i,g);return a&&g.two177&&T177.zone(g)?{k:'ibell',hot:i!==TM.R.dr||!T177.two(),f:()=>T177.tap(i,g)}:a}}
// one thing at a time: the bag and the button counter step aside while a question is up
{const c=document.createElement('style');c.textContent='body.on177 #dash #bg143,body.on177 #ln22{opacity:0!important;pointer-events:none!important}';document.head.append(c);setInterval(()=>{const S=TM,g=S?.st===4&&S.ph==='play'&&!S.cn&&S.W?.steps?gR():null;document.body.classList.toggle('on177',!!(g?.two177&&S.R.b===1&&(g.q177||g.sb)))},150)}
Object.assign(window,{T177});
