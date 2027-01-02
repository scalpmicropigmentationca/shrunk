// ======== THE BAY BRIDGES TAKE TWO (1 Jan 2027). Same story, same order: the bridges in the fog, Gus the Fog, the cable car, the fortune cookie, the Parade Dragon, chowder, lobster, the sundae, the paper boat
// "I have the light!" "I say when to go!" One of you stands at the lamp, the other one on the blue mat behind: then it lights up and the fog rolls back one row. Then you trade. Nobody walks into the fog, nobody can fall
// Little: taking turns (the lamp says whose turn it is; then you remember: two turns each). Big: California, in order (big moments with their years; without the years; then places from north to south on a map). The second row of lamps goes backwards. A miss says why, the same row comes again. No timer
const HI181=[['long ago','Ohlone people live by the Bay','The Ohlone people lived here first, for thousands of years. Their families still live here.'],['1769','the first Spanish mission','The first mission in California was in San Diego.'],['1821','part of Mexico','Mexico became free from Spain, and California was part of Mexico.'],['1848','gold is found','Gold was found in a river, and people came from all over the world.'],['1850','it becomes a state','California became the 31st state.'],['1869','trains cross America','Many thousands of workers from China helped to build the railroad.'],['1906','the big earthquake','After it, people built San Francisco again.'],['1937','the Golden Gate Bridge opens','On the first day people could only walk across.']],
 // north to south, and where they are on the little map
 PL181=[['Redding',-122.4,40.6],['Sacramento',-121.5,38.6],['San Francisco',-122.4,37.8],['San Jose',-121.9,37.3],['Fresno',-119.8,36.7],['Bakersfield',-119,35.4],['Los Angeles',-118.2,34.1],['San Diego',-117.2,32.7]],
 CA181=[[-124.2,42],[-120,42],[-120,39],[-114.6,35],[-114.1,34.3],[-114.7,32.7],[-117.1,32.5],[-118.4,33.8],[-120.6,34.6],[-121.9,36.6],[-122.5,37.8],[-123.8,39.3],[-124.4,40.4]],
 N181=6,
 T181={
  // whose turn is it? One each, later two each
  tn:(Q,r)=>Q.L&&Q.e?((r>>1)+Q.st)%2:(r+Q.st)%2,
  nm(i){const c=id4(i);return c>=0?nm9(c):'Your friend'},
  X:(Q,j,r=Q.r)=>Q.e?(r&1?2.6:-2.6):[-4.9,0,4.9][j],
  // three signs, all of them still to come. The right one is the next on the way
  deal(g){const Q=g.q181;Q.T=Q.r?-.35:-1.3;Q.sd=0;Q.w=0;Q.pk=-1;Q.dw=0;if(Q.e){Q.o=null;Q.c=0;return}const i=g.bk?7-Q.r:Q.r,later=(g.bk?[0,1,2,3,4,5,6,7].filter(v=>v<i):[0,1,2,3,4,5,6,7].filter(v=>v>i)),l=shuf([i,...shuf(later).slice(0,2)]);Q.o=l;Q.c=l.indexOf(i);Q.i=i},
  ask(g){const e=grade()<3,k=e?'trn':'cal',L=P176.lv(k);g.q181={e,k,L,r:0,st:soloR()?TM.me:0,lit:[],tr:{},w:0,pk:-1,fo:0,T:-1.3,lk:0};this.deal(g)},
  q(g){const Q=g.q181;return Q.L===2?(g.bk?'You drive north. Where are you first?':'You drive south. Where are you first?'):g.bk?'Which one came last?':'Which one came first?'}};
RT.lamp={
 init(g,R){g.ok=0;g.say=null;T181.ask(g)},
 pos(i,g){const Q=g.q181;if(!Q||g.ok)return null;const z=g.zs[Q.r],me=T181.tn(Q,Q.r);if(i!==me)return[i?.4:-.4,z+4];if(P176.hum(i))return Q.e&&!Q.L?[T181.X(Q,0),z+.5]:null;return Q.T<1.3?[i?2.6:-2.6,z+3.4]:[T181.X(Q,Q.c),z+.5]},
 tick(g,dt){const S=TM,R=S.R,Q=g.q181;if(!Q)return;Q.T+=dt;Q.fo=Math.max(0,Q.fo-dt*1.1);if(g.say&&(g.say.t-=dt)<=0)g.say=null;if(Q.T>0&&!g.ok)S.tip72=null;const A4=all4(),up=P176.up();
  // the fog is soft: you just do not get past it
  const zf=g.ok?-1e9:g.zs[Q.r]-1;for(const p of up)if(p.z<zf){p.z=zf;p.run=0}
  if(g.ok){g.ok+=dt;if(g.ok>1.5)nxt();return}
  const z=g.zs[Q.r],me=T181.tn(Q,Q.r);if(!Q.sd&&Q.T>.15){Q.sd=1;if(Q.e){if(!Q.r)say87(Q.L?`Two turns each! ${T181.nm(me)} starts. Remember whose turn it is!`:`Take turns! ${T181.nm(me)} has the light!`);else if(!Q.L)say87(`${T181.nm(me)}'s turn!`)}else say87(T181.q(g))}
  if(Q.T<0)return;const at=p=>{if(!p.on||Math.abs(p.z-z-.4)>1.7)return-1;for(const j of Q.e?[0]:[0,1,2])if(Math.abs(p.x-T181.X(Q,j))<1.75)return j;return-1},F=up.filter(p=>A4.indexOf(p)%2===me),O=up.filter(p=>A4.indexOf(p)%2!==me),mat=p=>p.on&&Math.hypot(p.x,p.z-z-4)<2;
  // somebody at the lamp when it is not their turn
  const wr=O.find(p=>aw180(p)&&at(p)>=0&&!p.run),any=F.some(p=>at(p)>=0);if(wr&&!any){if((Q.dw+=dt)>.55){Q.dw=-3;const i=A4.indexOf(wr);if(Q.e&&i<2)this.mark(g,i,0);g.say={s:Q.L&&Q.e?`Two turns each: it is ${T181.nm(me)}'s turn. Wait on the blue mat!`:`${T181.nm(me)}'s turn! Wait on the blue mat!`,t:3.4};P176.aww(`It is ${T181.nm(me)}'s turn. You say when to go!`)}}else if(Q.dw>0||!wr)Q.dw=Math.min(0,Q.dw+dt);
  const f=F.find(p=>at(p)>=0&&!p.run),j=f?at(f):-1,go=j>=0&&O.some(mat);if(Q.lk&&(j!==Q.pk||j<0))Q.lk=0;if(j!==Q.pk)Q.w=0;Q.pk=j;g.al=j>=0&&!go&&!Q.lk;const ow=Q.w;Q.w=go&&!Q.lk?Math.min(1,Q.w+dt/.85):Math.max(0,Q.w-dt*2);if(go&&Math.floor(ow*5)<Math.floor(Q.w*5))note(440+Q.w*440,.08,.035,'triangle');
  // the one who says go got lost: hop, there he is
  if(g.al&&!O.some(aw180)){if((Q.id=(Q.id||0)+dt)>5){Q.id=0;const p=O.find(p=>A4.indexOf(p)<2);if(p)Object.assign(p,{x:0,z:z+4,y:g.y+1.5,vy:0,on:0,fly:null,sf:[0,g.y,z+4]})}}else Q.id=0;
  if(Q.w>=1)this.light(g,j)},
 mark(g,i,ok){const Q=g.q181,a=Q.r*2+i;if(Q.tr[a])return;Q.tr[a]=1;if(i>=0&&i<2&&P176.hum(i))mark104(Q.k,ok,id4(i))},
 light(g,j){const S=TM,Q=g.q181,me=T181.tn(Q,Q.r),ok=j===Q.c;Q.w=0;if(Q.e){for(const i of[0,1])this.mark(g,i,1)}else this.mark(g,me,ok);
  if(!ok){Q.lk=1;const b=Q.o[j],c=Q.i,t=Q.L===2?`${PL181[c][0]} is farther ${g.bk?'south':'north'} than ${PL181[b][0]}. Look at the map!`:Q.L?`${HI181[c][0]==='long ago'?'Long ago':HI181[c][0]} comes ${g.bk?'after':'before'} ${HI181[b][0]}!`:`Look at the years! Which one is ${g.bk?'the newest':'the oldest'}?`;Q.hy=1;g.say={s:t,t:6.5};P176.aww(t);return}
  Q.lit[Q.r]=j;Q.r++;Q.fo=1;Q.hy=0;S.R.h++;tStar(2);[523,659,784,1047].forEach((n,k)=>setTimeout(()=>note(n*(1+Q.r*.04),.16,.05,'triangle'),k*70));GFX.yarnFx?.('conf',T181.X(Q,j,Q.r-1),g.y+3.4,g.zs[Q.r-1]-.8,CL168[j],1.8);for(const p of P176.up())p.ch=.7;
  if(!Q.e){const h=Q.L===2?`${PL181[Q.i][0]}!`:`${HI181[Q.i][0]==='long ago'?'Long ago':HI181[Q.i][0]}: ${HI181[Q.i][1]}!`;g.say={s:h,t:4};say87(Q.L===2?h:`${HI181[Q.i][0]}. ${HI181[Q.i][2]}`)}
  if(Q.r>=N181){g.ok=.01;S.R.j=1;S.tip72={s:Q.e?'You took turns! The bridge shines!':Q.L===2?(g.bk?'All the way north!':'All the way south!'):'The bridge shines!',t:3};setTimeout(()=>{if(TM===S&&Q.e)P176.yay('You took turns! The bridge shines!')},200);return}T181.deal(g)},
 hud(x,w,h,g){const Q=g.q181,u=Math.min(w/844,h/390)*1.05;if(!Q||g.ok||Q.r>=N181)return;TM.say=[];const z=g.zs[Q.r],me=T181.tn(Q,Q.r),card=(X,Y,W,H,c,b='#eeddce')=>{RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,13*u);RR(b,X-W/2,Y-H/2,W,H,13*u);sewn13(x,X-W/2,Y-H/2,W,H,13*u,c)},wrap=(t,M)=>{const l=[''];for(const q of t.split(' ')){const n=l.at(-1)?l.at(-1)+' '+q:q;if(x.measureText(n).width>M&&l.at(-1))l.push(q);else l[l.length-1]=n}return l};
  // six little lamps: how far we are
  for(let r=0;r<N181;r++){const X=w/2+(r-2.5)*17*u,Y=46*u;x.fillStyle=r<Q.r?'#ffd23d':'#0f243c66';x.beginPath();x.arc(X,Y,(r===Q.r?6:5)*u,0,7);x.fill()}
  if(Q.T<-.2)return;
  if(Q.e){const t=Q.L?(Q.r?'Whose turn is it?':`Two turns each! ${T181.nm(me)} starts!`):`${T181.nm(me)}'s turn!`;font87(x,25*u);card(w/2,82*u,x.measureText(t).width+44*u,44*u,Q.L?'#c9902f':me?'#4f8fe0':'#d58a97');word87(x,t,w/2,83*u,25*u,'#1b3b63',null)}
  else{const t=T181.q(g);font87(x,22*u);card(w/2,80*u,x.measureText(t).width+40*u,38*u,'#c9902f');word87(x,t,w/2,81*u,22*u,'#1b3b63',null);
   Q.o.forEach((v,j)=>{const s=GFX.spot(T181.X(Q,j),g.y+(g.lan?1.5:1.7),z-.4);if(!s)return;const on=Q.pk===j,a=Q.L===2?PL181[v][0]:HI181[v][1],yr=Q.L===0||Q.L===1&&Q.hy?HI181[v][0]:'',fz=15.5*u*(on?1.08:1);font87(x,fz);const l=wrap(a,98*u),W=Math.max(...l.map(t=>x.measureText(t).width),yr?64*u:0)+22*u,H=l.length*17*u+(yr?20:0)*u+12*u;card(s[0],s[1],W,H,CL168[j],on?'#fff6e6':'#eeddce');let Y=s[1]-H/2+14*u;if(yr){word87(x,yr,s[0],Y+1*u,18*u,'#b4532c',null);Y+=19*u}l.forEach((t,n)=>word87(x,t,s[0],Y+n*17*u,fz,'#1b3b63',null))});
   // the little map: lit places stay, after a miss the three places show
   if(Q.L===2){const W=92*u,H=108*u,X0=w-128*u,Y0=84*u,px=a=>X0+(a+124.5)/10.5*W*.9+4*u,py=b=>Y0+(42-b)/9.6*H;x.save();x.globalAlpha=.95;x.fillStyle='#f2dcaa';x.strokeStyle='#8a5a34';x.lineWidth=2.5*u;x.beginPath();CA181.forEach(([a,b],n)=>n?x.lineTo(px(a),py(b)):x.moveTo(px(a),py(b)));x.closePath();x.fill();x.stroke();PL181.forEach((p,v)=>{const lit=g.bk?v>7-Q.r:v<Q.r,n=Q.hy?Q.o.indexOf(v):-1;if(!lit&&n<0)return;x.fillStyle=n>=0?CL168[n]:'#e8952c';x.strokeStyle='#1b3b63';x.lineWidth=1.5*u;x.beginPath();x.arc(px(p[1]),py(p[2]),(n>=0?7:5)*u,0,7);x.fill();x.stroke()});word87(x,'N',X0+W*.86,Y0+10*u,14*u,'#1b3b63','#fff6e6');x.fillStyle='#1b3b63';x.beginPath();x.moveTo(X0+W*.86,Y0-9*u);x.lineTo(X0+W*.86-5*u,Y0+1*u);x.lineTo(X0+W*.86+5*u,Y0+1*u);x.fill();x.restore()}}
  if(Q.w>0){const s=GFX.spot(T181.X(Q,Q.pk),g.y+.1,z+1.4);if(s)ring75(x,s[0],s[1],20*u,Q.w,7*u)}
  const A=T181.nm(me),B=T181.nm(1-me);P176.say(x,w,h,g.say?g.say.s:g.al?`${B}: stand on the blue mat!`:Q.e&&Q.L?'One at the lamp, one on the blue mat!':`${A}: the light! ${B}: the blue mat!`)}};
{const c=document.createElement('style');c.textContent='body.on181 #dash #bg143,body.on181 #ln22{opacity:0!important;pointer-events:none!important}';document.head.append(c);setInterval(()=>{const S=TM,g=S?.st===4&&S.ph==='play'&&!S.cn&&S.W?.steps?gR():null;document.body.classList.toggle('on181',g?.ty==='lamp'&&!S.R?.mk)},150)}
Object.assign(window,{T181,HI181,PL181});
