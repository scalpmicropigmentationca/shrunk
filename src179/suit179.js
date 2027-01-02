// ======== THE COSTUME AISLE TAKES TWO (1 Jan 2027). Same story, same order: the cap that wants to be worn, doors open, the hero costumes, Big Puff and his vests, his puff is a trampoline, the Queen of Fans, the flight
// The fitting room. A plush model on a stage, two big buttons. Every hop on the left button is the next hat, every hop on the right one the next coat: one of you each. Both right? To the yellow mat together: ta-da!
// Little: weather, what do we wear (the weather is shown; then only a clue). Big: reading details, a short order to read (two facts; then with something that is not it; then in a longer story). A miss says which half and why, and the same one goes on. No timer. Big kids read it themselves, after a miss it is read out loud
const LH179=[{k:'sun',n:'sun hat'},{k:'umb',n:'umbrella'},{k:'wool',n:'wool hat'}],LC179=[{k:'shirt',n:'T-shirt'},{k:'rain',n:'raincoat'},{k:'puff',n:'puffy coat'}],
 BH179=[{k:'crown',n:'crown'},{k:'tall',n:'tall hat'},{k:'party',n:'party hat'},{k:'flow',n:'flower hat'}],BC179=[{k:'star',n:'stars'},{k:'stri',n:'stripes'},{k:'dots',n:'dots'},{k:'hear',n:'hearts'}],
 WE179=[{w:'It is sunny and hot!',f:'hot sun',c:['So hot! The sand is warm.','I want ice cream. So hot!']},{w:'It is raining!',f:'rain',c:['Drip, drop! Look at the puddles!','The ducks are happy. Splash!']},{w:'It is snowing! Brrr!',f:'snow',c:['Let us make a snowman!','Brrr! The pond is ice.']}],
 // H, B: what Pip wears. h, b: something in the story that is not it. Then where it says so
 OR179=[[(H,B)=>[`Pip is in the parade today. He picked the ${H}.`,`His coat has ${B}.`],(H,B)=>[`It is party day! Pip wants the ${H} on his head.`,`He wants a coat with ${B}.`],(H,B)=>[`Pip sings on the stage. His hat is the ${H}.`,`There are ${B} on his coat.`]],
  [(H,B,h,b)=>[`Yesterday Pip wore the ${h}. Today he wants the ${H}.`,`His new coat has ${B}, not ${b}.`],(H,B,h,b)=>[`Pip likes the ${h}, but it is too big. He takes the ${H}.`,`The coat with ${b} is wet. He takes the one with ${B}.`],(H,B,h,b)=>[`Mo took the ${h}, so Pip took the ${H}.`,`Mo has ${b} on his coat. Pip has ${B}.`]],
  [(H,B,h,b)=>[`First Pip tried the ${H} with a coat with ${b}. He kept the hat.`,`Then he changed the coat. Now it has ${B}.`],(H,B,h,b)=>[`Pip gave the ${h} to his sister. Grandpa gave him the ${H}, and he put it on.`,`His sister loves ${b}. Pip's coat has ${B}.`],(H,B,h,b)=>[`Pip could not find the ${h}. Under the bed he found the ${H} and wore that.`,`He put away the coat with ${b} and took the one with ${B}.`]]];
window.ST179_=f=>({o:[BH179,BC179],s:[f.an%4,(f.an+1)%4],pp:[0,0],o8:[0,0],w:0,pv:1});
RT.suit={
 mat:g=>[0,g.z+1.7],pad:(j,g)=>j?g.B:g.A,
 ask(g){const e=grade()<3,k=e?'wea':'det',L=P176.lv(k),old=TM.o179||=[];let Q;if(e){let a;do a=ri(3);while(a===old.at(-1));old.push(a);const w=WE179[a];Q={o:[LH179,LC179],r:[a,a],t:[L?pick(w.c):w.w],wi:a,a:LH179[a].k};Q.say=Q.t[0]+' What does Pip wear?'}
  else{let H=ri(4),B=ri(4);if(H===old.at(-1))H=(H+1)%4;old.push(H);const h=(H+1+ri(3))%4,b=(B+1+ri(3))%4,t=pick(OR179[L])(BH179[H].n,BC179[B].n,BH179[h].n,BC179[b].n);Q={o:[BH179,BC179],r:[H,B],t,say:'Read it. What does Pip wear?'}}
  const n=Q.o[0].length,o=Q.o.map(l=>shuf(l.map((v,i)=>i))),r=Q.r.map((v,j)=>o[j].indexOf(v));return{...Q,e,k,L,o:Q.o.map((l,j)=>o[j].map(i=>l[i])),r,s:r.map(v=>(v+1+ri(n-1))%n),c:[0,0],by:[-1,-1],pp:[0,0],o8:[0,0],ph:[0,1],T:-1.7,w:0,lk:0,id:0,hj:0,tr:0}},
 init(g,R){g.q179=RT.suit.ask(g);g.ok=0;g.say=null;for(const p of P176.up())p.o179=0},
 good:(Q,j)=>Q.s[j]===Q.r[j],
 // the helper takes the other button, makes its half right after you started yours, and comes to the mat when you go
 pos(i,g){const Q=g.q179;if(!Q||g.ok)return null;const o=1-i,m=RT.suit.mat(g);if(P176.hum(i))return Q.c[i]?null:RT.suit.pad(Q.ph[i],g);const j=1-Q.ph[o];return Q.c[j]&&RT.suit.good(Q,j)&&nearR(TM.p[o],m,2.3)?[m[0]+(i?1:-1),m[1]]:RT.suit.pad(j,g)},
 hop(j,g,i){const Q=g.q179;Q.s[j]=(Q.s[j]+1)%Q.o[j].length;Q.c[j]++;Q.pp[j]=1;Q.o8[j]=1;if(i>=0)Q.by[j]=i;const n=Q.o[j][Q.s[j]].n;note(j?330:440,.12,.06,'triangle');note((j?495:660)+Q.s[j]*60,.12,.05,'triangle');tPuff(0,g.y+(j?2:4),g.mz+.6,12,1);if(i>=0&&i===(soloR()?TM.me:0))say87(n)},
 tick(g,dt){const S=TM,R=S.R,Q=g.q179,m=RT.suit.mat(g);if(!Q)return;Q.T+=dt;for(const j of[0,1]){Q.pp[j]=Math.max(0,Q.pp[j]-dt*4);Q.o8[j]=Math.max(0,Q.o8[j]-dt*4)}if(g.say&&(g.say.t-=dt)<=0)g.say=null;
  if(g.ok){g.ok+=dt;if(g.ok>2.1)nxt();return}if(Q.T>0)S.tip72=null;if(!Q.sd&&Q.T>.2){Q.sd=1;say87(Q.say)}
  const up=P176.up(),aw=P176.aw(),A4=all4();
  // nobody stands inside the model
  for(const p of up){const dx=p.x,dz=p.z-g.mz,d=Math.hypot(dx,dz);if(d<2.3&&p.y<g.y+2){const u=d||1;p.x=dx/u*2.3;p.z=g.mz+(d?dz/u:1)*2.3}}
  for(const p of up){const i=A4.indexOf(p);for(const j of[0,1]){if(Math.hypot(p.x-RT.suit.pad(j,g)[0],p.z-RT.suit.pad(j,g)[1])>1.9)continue;if(i<2&&P176.hum(i))Q.ph[i]=j;if(p.o179&&!p.on&&p.vy>2&&!p.fly&&aw.includes(p))RT.suit.hop(j,g,i<2?i:-1)}}
  for(const i of[0,1])if(!P176.hum(i)&&!S.p[i].gh){const p=S.p[i],o=1-i,j=1-Q.ph[o];if(p.on&&Q.c[1-j]&&(!Q.c[j]||!RT.suit.good(Q,j))&&nearR(p,RT.suit.pad(j,g),1.5)&&(Q.hj+=dt)>.75){Q.hj=0;p.vy=7.5;p.on=0;RT.suit.hop(j,g,-1)}}
  for(const p of up)p.o179=!!p.on;
  const A=up.filter(p=>S.p.includes(p)||hum4(A4.indexOf(p))),on=A.filter(p=>nearR(p,m,2.3)),go=Q.c[0]&&Q.c[1]&&A.length>1&&on.length===A.length,ck=Q.s[0]*9+Q.s[1];
  if(Q.lk&&(ck!==Q.ck||!on.length))Q.lk=0;Q.w=go&&!Q.lk?Math.min(1,Q.w+dt/.8):0;if(Q.w>=1){Q.w=0;Q.lk=1;Q.ck=ck;RT.suit.check(g);return}
  // somebody is asleep or lost: their half gets done and they hop over
  const wait=aw.length&&!go&&!Q.lk&&aw.every(p=>on.includes(p));if(wait&&(Q.id+=dt)>6){Q.id=0;for(const j of[0,1])if(!Q.c[j]){Q.s[j]=Q.r[j];Q.c[j]=1;Q.pp[j]=1}pull90(m[1],g.y,p=>nearR(p,m,2.3),1)}else if(!wait)Q.id=0},
 check(g){const S=TM,Q=g.q179,bad=[0,1].filter(j=>!RT.suit.good(Q,j));if(!Q.tr)for(const j of[0,1]){const i=Q.by[j];if(i>=0&&P176.hum(i))mark104(Q.k,!bad.includes(j),id4(i))}Q.tr=1;
  const nm=j=>Q.o[j][Q.r[j]].n;if(!bad.length){g.ok=.01;S.R.h++;S.R.j=1;const t=Q.e?`Ta-da! ${nm(0)[0].toUpperCase()+nm(0).slice(1)} and ${nm(1)}!`:`Ta-da! The ${nm(0)} and ${nm(1)}!`;S.tip72={s:t,t:3.2};P176.yay(t);for(let n=0;n<4;n++)setTimeout(()=>{if(TM===S)GFX.yarnFx?.('conf',(n-1.5)*1.6,g.y+4.4,g.mz+.5,CL168[n%3],1.9)},n*150);return}
  const j=bad[0],it=Q.o[j][Q.s[j]];let t;if(Q.e){const f=WE179[(j?LC179:LH179).findIndex(v=>v.k===it.k)].f;t=`${/shirt/.test(it.n)?'A T-shirt':/^u/.test(it.n)?'An umbrella':'A '+it.n} is for ${f}!`;g.say={s:t,t:6};P176.aww(t+' '+Q.say)}else{t=`Look at the ${j?'coat':'hat'} again!`;g.say={s:t,t:7,j};P176.aww(t+' '+Q.t[j])}},
 hud(x,w,h,g){const Q=g.q179,u=Math.min(w/844,h/390)*1.05;if(!Q||g.ok||Q.T<0)return;TM.say=[];const card=(X,Y,W,H,c,b='#eeddce')=>{RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,14*u);RR(b,X-W/2,Y-H/2,W,H,14*u);sewn13(x,X-W/2,Y-H/2,W,H,14*u,c)};
  if(Q.e){const z=24*u,pic=!Q.L;font87(x,z);const t=Q.t[0],W=x.measureText(t).width+(pic?88:44)*u,Y=66*u;card(w/2,Y,W,46*u,'#c9902f');word87(x,t,w/2+(pic?22:0)*u,Y+1*u,z,'#1b3b63',null);
   // the weather, as a little picture
   if(pic){const X=w/2-W/2+34*u;x.save();x.lineCap='round';x.lineWidth=3*u;if(Q.wi===0){x.strokeStyle=x.fillStyle='#e8952c';x.beginPath();x.arc(X,Y,8*u,0,7);x.fill();for(let i=0;i<8;i++){x.beginPath();x.moveTo(X+Math.cos(i*.785)*12*u,Y+Math.sin(i*.785)*12*u);x.lineTo(X+Math.cos(i*.785)*17*u,Y+Math.sin(i*.785)*17*u);x.stroke()}}else{x.fillStyle='#8aa4c4';for(const[a,b,r]of[[-9,-4,7],[0,-8,10],[10,-4,7]]){x.beginPath();x.arc(X+a*u,Y+b*u,r*u,0,7);x.fill()}x.strokeStyle=x.fillStyle=Q.wi===1?'#2f7fd0':'#ffffff';for(const a of[-9,0,9]){x.beginPath();if(Q.wi===1){x.moveTo(X+a*u,Y+8*u);x.lineTo(X+(a-3)*u,Y+15*u);x.stroke()}else{x.arc(X+a*u,Y+(a?9:14)*u,3.4*u,0,7);x.fill()}}}x.restore()}}
  else{const z=19*u;font87(x,z);const M=Math.min(395*u,w-390*u),l=[];Q.t.forEach((s,j)=>{const tw=x.measureText(s).width,mw=Math.min(M,tw/Math.ceil(tw/M)*1.18);let n='';for(const q of s.split(' ')){const a=n?n+' '+q:q;if(x.measureText(a).width>mw&&n){l.push([n,j]);n=q}else n=a}l.push([n,j])});const W=Math.max(...l.map(v=>x.measureText(v[0]).width))+36*u,H=l.length*22*u+14*u,y0=56*u;card(w/2,y0+H/2,W,H,'#c9902f');l.forEach(([s,j],i)=>word87(x,s,w/2,y0+(19+i*22)*u,z,g.say?.j===j?'#b4532c':'#1b3b63',null))}
  // what hangs there right now
  [0,1].forEach(j=>{const a=RT.suit.pad(j,g),s=GFX.spot(a[0],g.y+3.1,a[1]);if(!s)return;const t=Q.o[j][Q.s[j]].n,c=j?'#2b6a74':'#b4532c',z=20*u*(1+Q.pp[j]*.15);font87(x,z);const W=x.measureText(t).width+26*u;card(clamp(s[0],W/2+8*u,w-W/2-8*u),s[1],W,34*u,c);word87(x,t,clamp(s[0],W/2+8*u,w-W/2-8*u),s[1]+1*u,z,'#1b3b63',null)});
  if(Q.w>0){const m=RT.suit.mat(g),s=GFX.spot(m[0],g.y+.1,m[1]+1.9);if(s)ring75(x,s[0],s[1],20*u,Q.w,7*u)}
  P176.say(x,w,h,g.say?g.say.s:!(Q.c[0]&&Q.c[1])?'Hop on the buttons! One does hats, one does coats!':'All right? To the yellow mat together!')}};
{const c=document.createElement('style');c.textContent='body.on179 #dash #bg143,body.on179 #ln22{opacity:0!important;pointer-events:none!important}';document.head.append(c);setInterval(()=>{const S=TM,g=S?.st===4&&S.ph==='play'&&!S.cn&&S.W?.steps?gR():null;document.body.classList.toggle('on179',g?.ty==='suit'&&!S.R?.mk)},150)}
Object.assign(window,{OR179});
