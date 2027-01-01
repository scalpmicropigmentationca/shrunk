// ======== DRESS-UP, on Iapetus (Joe, 1 Jan 2027: dresses and hair bows, hats and overalls). Twenty soft clothes: four kinds, five patterns, all free, all open to everybody from the first minute
// Girl or boy is a mat you stand on. It only says which clothes come down FIRST. Nothing is ever hidden or locked: the other ones are one step away, on the arrow mat
// Two plushies, always: somebody holds the rope so the rack comes down, somebody else picks. Alone, your helper holds it
// The skill is the card: find the clothes that fit it. Little: sorting by pattern, then by pattern and kind. Big: three clues, one of them a "not"
// What you put on belongs to your plushie (`bk104(c).g.dr`) and is worn in the other planet games and in the Adventure
const KD165=['dress','bow','hat','ovr'],PT165=['dots','stripes','stars','flowers','hearts'],NK165={dress:'dress',bow:'bow',hat:'hat',ovr:'overalls'},
 // every piece: key, kind, pattern
 CL165=KD165.flatMap(k=>PT165.map((p,i)=>({k:'q'+k[0]+i,kd:k,pt:p}))),B165=Object.fromEntries(CL165.map(q=>[q.k,q])),
 NM165=q=>({dots:'Dotted',stripes:'Striped',stars:'Star',flowers:'Flower',hearts:'Heart'})[q.pt]+' '+(q.kd==='dress'&&(q.pt==='hearts'||q.pt==='flowers')?'tutu':NK165[q.kd]),
 RM165={rope:[[-10.1,-1],[10.1,-1]],more:[0,-.9],rug:[0,3],gb:[[-4.9,.9],[4.9,.9]],x:10.9,z0:-4.6,z1:5.7,rz:-3.7},
 dr165=c=>PF.l104?.[c]?.g?.dr||null,
 // the Adventure: its own costumes, with this plushie's clothes on top
 mix165=()=>[0,1].map(i=>({...(PF.cw?.[i]||{}),...(dr165(i)||{})})),
 // a story costume or one from the Costume Wall takes the place of the clothes on that spot
 off165=(c,s)=>{const d=dr165(c);if(d)delete d[s]},
 keep165=(p,w,i)=>{const d={},o={};for(const s in w)(B165[w[s]]?d:o)[s]=w[s];if(!p.help)bk104(p.c).g.dr=d;if(i<2&&i>=0){PF.cw??=[{},{}];PF.cw[i]=o}keep()},
 // who sees what first. Nobody chose yet: a bit of everything
 list165=g=>{const a=k=>CL165.filter(q=>q.kd===k),G=[...a('dress'),...a('bow')],B=[...a('hat'),...a('ovr')];if(g==='g')return[G,B];if(g==='b')return[B,G];const m=[[],[]];for(const k of KD165)a(k).forEach((q,i)=>m[i<(k==='dress'||k==='hat'?3:2)?0:1].push(q));return m};
for(const q of CL165){COS[q.k]=[q.kd==='bow'||q.kd==='hat'?'h':'v'];CN156[q.k]=NM165(q)}
Object.assign(window,{dr165,RM165,CL165});
Q76.dress={...Q76.cosw,seed:39,ic:'x9drs',
 set(S){const V=S.vs,e=yR(),k=e?'srt':'clu2',q=(bk104(me104()).s||{})[k];Object.assign(V,{e5:e,sk:k,L5:q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0),hp:[],pops:[],nt5:null,rp:0,hr:[],rg:0,ph:'in',md:0,mt:0,st9:0,q:null,pg:0,wl:[],mw:0,sw165:0,lv:0,c:{x:0,y:0,z:0,d:22}});this.rack(V,this.gb(V.f?.[0]));
  setTimeout(()=>{if(TM===S&&S.vs===V&&!this.gb(V.f[0]))say87('Girl or boy? Stand on a mat! You can wear everything!')},900)},
 seat(S,p,i){const o=[[-2.7,1.7],[2.7,1.7],[-2.7,4.2],[2.7,4.2],[0,5.4]][i%5];Object.assign(p,{x:o[0],z:o[1],y:2.5+i*.3,vx:0,vy:0,vz:0,hp:HP105,yaw:0,cd:0,spin:0,wr:null,pc:null})},
 gb:p=>p&&!p.help?PF.l104?.[p.c]?.g?.gb:null,
 worn(V,p){if(p.wr)return p.wr;const i=this.slot(V,p);return p.wr={...(i<2&&i>=0&&!p.help&&PF.cw?.[i]||{}),...(p.help?{}:dr165(p.c)||{})}},
 put(S,V,p,k,q=0){const w=this.worn(V,p),s=COS[k][0],off=w[s]===k;if(off)delete w[s];else w[s]=k;if(!p.help){keep165(p,w,this.slot(V,p));p.tk=V.st9+1}p.ch=.7;p.sq=.7;p.spin=.4;tPuff(p.x,p.y+1.6,p.z,off?8:22,1);if(!q){nt75(off?[523,392]:[523,659,988],.06,70);squeak9(p.c,.06)}if(q||off)V.pops.push({x:p.x,y:p.y+3.1,z:p.z,t:0,s:CN156[k],c:off?'#c9c4d8':'#ffd23d'})},
 // the ten pieces on the rack now, for the plushie that is picking
 rack(V,g,pg=0){V.pg=pg;V.g5=g;V.wl=list165(g)[pg].map((q,i)=>({...q,x:(i-4.5)*1.66,z:RM165.rz}))},
 above(V,p){if(V.rp<.9||V.sw165>0||!V.hr.some(o=>o!==p)||V.hr.includes(p))return null;let b=null,m=.83;for(const w of V.wl){const d=Math.abs(w.x-p.x);if(d<m&&Math.abs(w.z-p.z)<1.3){m=d;b=w}}return b},
 use(S,V,p){const w=this.above(V,p);if(w){p.wn=w.k;p.wt=0;this.put(S,V,p,w.k);return}p.ch=.5;p.spin=.4;squeak9(p.c,.05)},
 // ---- the card. A fit is checked piece by piece, so any outfit with the right piece in it is right
 // little: [pattern] then [pattern, kind]. Big: where it goes, and nots
 fits(q,o){if(!o)return 0;if(q.pt&&o.pt!==q.pt||q.kd&&o.kd!==q.kd)return 0;if(q.hd!=null&&(o.kd==='bow'||o.kd==='hat')!==!!q.hd)return 0;return!q.nk?.includes(o.kd)&&!q.np?.includes(o.pt)},
 got(V,p){return Object.values(this.worn(V,p)).map(k=>B165[k]).filter(Boolean)},
 good(V,p){return this.got(V,p).some(o=>this.fits(V.q,o))},
 ask(S,V){const hu=this.hum(V);let q,n=0;do{const P=shuf(PT165),K=shuf(KD165),hd=ri(2),on=hd?['bow','hat']:['dress','ovr'];
    if(V.e5)q=V.L5&&V.st9?{pt:P[0],kd:K[0]}:{pt:P[0]};
    else if(!V.L5||!V.st9){const nk=pick(on);q={hd,nk:[nk],np:[P[0],P[1]],cl:[hd?'It goes on your head.':'It does not go on your head.',`It is not ${nk==='ovr'?'overalls':'a '+NK165[nk]}.`,`No ${P[0]} and no ${P[1]}.`]}}
    else{const nk=pick(on);q={hd,nk:[nk],pt:P[0],cl:[`It has ${P[0]}.`,`It is not ${nk==='ovr'?'overalls':'a '+NK165[nk]}.`,hd?'It goes on your head.':'It does not go on your head.']}}
    V.q=q}while(hu.length&&hu.some(p=>this.good(V,p))&&++n<30);q.tr={};q.t=0;V.lv=hu.some(p=>this.star(p));say87(this.read(V))},
 read(V){const q=V.q;return V.e5?q.kd?`Wear ${q.kd==='ovr'?'overalls':'a '+NK165[q.kd]} with ${q.pt}!`:`Wear something with ${q.pt}!`:q.cl.join(' ')},
 star:p=>p.on&&Math.hypot(p.x-RM165.rug[0],p.z-RM165.rug[1])<1.8,
 // everybody is on the star: does each outfit have a piece that fits? Only the first try counts, and only for somebody who tried something on
 check(S,V,hu){const q=V.q,bad=hu.filter(p=>!this.good(V,p));for(const p of hu){const ok=!bad.includes(p);if(!q.tr[p.c]&&(ok||p.tk===V.st9+1)){q.tr[p.c]=1;mark104(V.sk,ok,p.c)}}
  if(!bad.length){const o=this.got(V,hu[0]).find(o=>this.fits(q,o));q.ok=1;q.t=0;S.stars++;V.st9++;for(const p of this.crew(V))p.ch=2.6;nt75([523,659,784,1047],.06,80);fx100('ready',.4);tPuff(0,2.4,3.4,36,1);GFX.yarnFx?.('conf',0,3,3,'',1.8);const m=`${NM165(o)}! ${V.e5?`It has ${o.pt}!`:'It fits every clue!'}`;V.nt5={t:2.8,s:m};say87(m);
   if(V.st9>=3){V.md=1;V.mt=0;S.stars+=3;setTimeout(()=>{if(TM===S&&S.vs===V)say87('Three cards! Now dress up any way you like, then meet on the star!')},3000)}return}
  const p=bad[0],l=this.got(V,p);let m;if(!l.length)m=this.read(V);else{const o=l.find(o=>V.q.kd===o.kd)||l[0];if(V.e5)m=q.pt!==o.pt?`That has ${o.pt}. We need ${q.pt}!`:`That is ${o.kd==='ovr'?'overalls':'a '+NK165[o.kd]}. We need ${q.kd==='ovr'?'overalls':'a '+NK165[q.kd]}!`;
    else{const h=o.kd==='bow'||o.kd==='hat';m=h!==!!q.hd?q.cl.find(c=>c.includes('head')):q.nk.includes(o.kd)?q.cl[1]:q.pt?q.cl[0]:q.cl[2];m=`${NM165(o)}? Look at this clue: ${m}`}}
  V.nt5={t:5,s:m};say87(m);nt75([392,440],.05,120);V.lv=1},
 tick(S,V,dt){V.t5=(V.t5||0)+dt;this.help(S,V);const A=this.crew(V),hu=this.hum(V);S.p=A;
  for(const p of V.hp){for(const k of['ch','cd'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<1.1);if(V.md)V.mt+=dt;
  if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0}
  for(const p of V.f)if(V.hr.includes(p))NZ.id[p.c]=0;
  for(const p of A){this.worn(V,p);this.walk(S,V,p,dt,A,hu)}
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.05&&Math.abs(a.y-b.y)<1.6){const q=(1.05-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  for(const p of A){p.x=clamp(p.x,-RM165.x,RM165.x);p.z=clamp(p.z,RM165.z0,RM165.z1)}
  if(V.ph!=='go'){V.rp=Math.max(0,V.rp-dt);return}
  // girl or boy: a mat each, any time, as often as you like
  for(const p of hu)if(p.on&&!p.run)RM165.gb.forEach(([x,z],j)=>{const g=j?'b':'g';if(Math.hypot(p.x-x,p.z-z)<1.25&&this.gb(p)!==g){bk104(p.c).g.gb=g;keep();p.ch=.8;tPuff(p.x,1.5,p.z,18,1);nt75([523,784],.06,80);const m=j?'Hats and overalls first! You can wear everything!':'Dresses and bows first! You can wear everything!';V.nt5={t:3.4,s:m};say87(m)}});
  // the rope. The rack always comes down with the picker's own first page
  V.hr=A.filter(p=>p.on&&RM165.rope.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<1.25));const r0=V.rp,pk=hu.filter(p=>!V.hr.includes(p)).sort((a,b)=>a.z-b.z)[0]||A.find(p=>!V.hr.includes(p));
  V.rp=clamp(V.rp+(V.hr.length?dt/.55:-dt/.9),0,1);if(V.hr.length&&r0===0){this.rack(V,this.gb(pk));nt75([330,294,262],.05,80)}if(r0<1&&V.rp===1){note(131,.14,.05,'sine');S.k44=.15}
  // the arrow mat: the other ten. Nothing is more than one step away
  if(V.sw165>0){const a=V.sw165;V.sw165=Math.max(0,a-dt/.7);if(a>.5&&V.sw165<=.5)this.rack(V,V.g5,1-V.pg)}
  const mo=V.rp>.9&&A.some(p=>p.on&&!p.run&&!V.hr.includes(p)&&Math.hypot(p.x-RM165.more[0],p.z-RM165.more[1])<1);V.mw=mo?V.mw>=0?V.mw+dt/.55:V.mw:0;if(V.mw>=1){V.mw=-1;V.sw165=1;nt75([392,523,659],.05,60)}
  // the card, then the star
  const q=V.q;if(!V.md){if(!q||q.ok&&(q.t+=dt)>3.2)this.ask(S,V);else if(!q.ok)q.t+=dt}
  const on=hu.filter(p=>this.star(p));V.at9=on.map(p=>p.c);if(!on.length)V.lv=0;const all=hu.length&&on.length===hu.length&&!V.lv&&(V.md?V.mt>3.4:V.q&&!V.q.ok&&V.q.t>1);V.rg=all?V.rg+dt/1.1:Math.max(0,V.rg-dt*2);
  if(V.rg>=1){V.rg=0;if(V.md){V.ph='end';V.T=0;V.w5=3;for(const p of A)p.ch=99;win75(S,4);say87('You look wonderful! What a team!')}else{this.check(S,V,hu);V.lv=1}}
  // alone: your helper wears one that fits too, once you have yours
  if(!V.md&&q&&!q.ok)for(const h of V.hp)if(hu[0]&&this.good(V,hu[0])&&!this.good(V,h)&&V.hr.every(o=>o!==h)){const o=pick(CL165.filter(o=>this.fits(q,o)));this.put(S,V,h,o.k,1)}},
 mind(S,V,p,dt,hu){p.ix=p.iz=0;const L=hu[0];if(V.ph!=='go'||!L)return;const go=(x,z,r=.35)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||1,s=d<r?0:Math.min(1,.4+d*.35);p.ix=dx/d*s;p.iz=dz/d*s;return d<r};
  // you hold the rope: the helper dresses up
  if(V.hr.includes(L)){p.ai5-=dt;if(!p.tg9||!V.wl.some(o=>o.k===p.tg9.k)){const w=this.worn(V,p),l=V.wl.filter(o=>w[COS[o.k][0]]!==o.k);p.tg9=pick(l.length?l:V.wl)}if(go(p.tg9.x,p.tg9.z+.5)&&V.rp>.95&&p.ai5<0){if(this.above(V,p)?.k===p.tg9.k)this.put(S,V,p,p.tg9.k);p.ai5=3.5;p.tg9=null}return}p.tg9=null;p.ai5=Math.min(p.ai5??1,1);
  if(L.z<.7){const j=p.rj=V.hr.includes(p)?p.rj:L.x<0?1:0,r=RM165.rope[j];go(r[0],r[1]);return}
  if(this.star(L)){go(RM165.rug[0]+(L.x>0?-1.2:1.2),RM165.rug[1]+.2);return}
  if(Math.hypot(L.x-p.x,L.z-p.z)>3)go(L.x+(L.x>0?-1.8:1.8),L.z)},
 // a square of cloth with its pattern, and the kind of thing it is
 sw(x,pt,X,Y,r){RR('#fff6e6',X-r,Y-r,r*2,r*2,r*.35);x.save();x.beginPath();x.roundRect(X-r,Y-r,r*2,r*2,r*.35);x.clip();const C='#b4532c';x.fillStyle=C;if(pt==='stripes')for(let i=-2;i<3;i++)x.fillRect(X-r,Y+i*r*.5-r*.13,r*2,r*.26);else for(const[a,b]of[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]]){const u=X+a*r,v=Y+b*r,z=r*.27;x.beginPath();
    if(pt==='dots')x.arc(u,v,z*.85,0,7);else if(pt==='stars')for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5,k=i%2?z*.5:z*1.15;x[i?'lineTo':'moveTo'](u+Math.cos(q)*k,v+Math.sin(q)*k)}else if(pt==='hearts'){x.moveTo(u,v+z);x.bezierCurveTo(u-z*1.7,v-z*.1,u-z*.8,v-z*1.3,u,v-z*.4);x.bezierCurveTo(u+z*.8,v-z*1.3,u+z*1.7,v-z*.1,u,v+z)}else{for(let i=0;i<5;i++){const q=i*1.257-1.57;x.moveTo(u+Math.cos(q)*z*.65+z*.45,v+Math.sin(q)*z*.65);x.arc(u+Math.cos(q)*z*.65,v+Math.sin(q)*z*.65,z*.45,0,7)}x.fill();x.fillStyle='#e0a63f';x.beginPath();x.arc(u,v,z*.38,0,7)}x.fill();x.fillStyle=C}x.restore();sewn13(x,X-r,Y-r,r*2,r*2,r*.35,'#1b3b63')},
 hud(x,w,h,S,V,u,A){const all=this.crew(V),hu=this.hum(V),P=(o,y)=>GFX.spotR(o.x,(o.y||0)+y,o.z),ME=all.find(p=>p.c===V.lc?.[0])||all[0],q=V.q;if(V.ph==='end')return;
  {const W=112*u,X=w/2-W/2;pill75(x,X,7*u,W,26*u,'#0f243ce0');for(let i=0;i<3;i++){x.beginPath();x.arc(X+(28+i*28)*u,20*u,8*u,0,7);x.fillStyle=i<V.st9?'#ffd23d':'#ffffff2e';x.fill();x.lineWidth=2*u;x.strokeStyle='#fff6e6';x.stroke()}}
  for(const q of V.pops){const[a,b]=GFX.spotR(q.x,q.y+q.t*1.1,q.z);x.globalAlpha=Math.min(1,(1.1-q.t)*2);word87(x,q.s,clamp(a,90*u,w-90*u),Math.max(b,60*u),21*u,q.c,'#1b3b63');x.globalAlpha=1}
  // the card: pictures for little ones, three short clues for big ones
  if(q&&!q.ok&&!V.md&&V.ph==='go'){const n=V.e5?(q.kd?2:1):0,W=(V.e5?n*58+14:212)*u,H=(V.e5?64:70)*u,X=w-W/2-12*u,Y=w>h?8*u:40*u;RR('#0f243c55',X-W/2,Y+3*u,W,H,15*u);RR('#eeddce',X-W/2,Y,W,H,15*u);sewn13(x,X-W/2,Y,W,H,15*u,'#c9902f');
   if(V.e5){this.sw(x,q.pt,X-(n-1)*29*u,Y+H/2,24*u);if(q.kd)dr7(x,src7('x9k'+q.kd),X+3*u,Y+5*u,54*u)}
   else q.cl.forEach((t,i)=>{let z=15*u;font87(x,z);const m=x.measureText(t).width;if(m>W-24*u)z*=(W-24*u)/m;word87(x,t,X,Y+(15+i*20)*u,z,'#1b3b63',null)})}
  if(V.rg>0){const[a,b]=P({x:RM165.rug[0],z:RM165.rug[1]},.3);ring75(x,a,b,34*u,Math.min(1,V.rg),8*u)}
  if(V.mw>0){const[a,b]=P({x:RM165.more[0],z:RM165.more[1]},.3);ring75(x,a,b,26*u,Math.min(1,V.mw),7*u)}
  // whose things come first: a word on each mat
  RM165.gb.forEach(([X,Z],j)=>{const[a,b]=P({x:X,z:Z},.1);word87(x,j?'Boy':'Girl',a,b+4*u,19*u,'#fff6e6','#1b3b63')});
  for(const p of hu){const o=this.above(V,p);if(o){const[a,b]=P({x:o.x,z:o.z},4.5),t=CN156[o.k];font87(x,17*u);const W=x.measureText(t).width+20*u,X=clamp(a,W/2+(w<h*2?126:6)*u,w-W/2-6*u);RR('#8e3a2aee',X-W/2,b-13*u,W,26*u,13*u);word87(x,t,X,b,17*u,'#fff6e6',null)}
   if(hu.length>1||V.T<5){const[X,Y]=P(p,3.2),k=4+Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y-k);x.lineTo(X-9*u,Y-k-13*u);x.lineTo(X+9*u,Y-k-13*u);x.closePath();x.stroke();x.fill()}}
  if(V.ph!=='go'||!ME)return;const nw=ME.z<-.2,hold=V.hr.includes(ME),pal=all.find(p=>p!==ME);let t='';
  if(V.nt5)t=V.nt5.s;else if(hold)t=`You hold it! ${pal?nm9(pal.c)+' can pick!':''}`;else if(nw)t=V.hr.length?this.above(V,ME)||V.rp<1?'':'Stand under one to try it on! Arrow: more clothes':'Somebody holds the rope, then you pick!';
  else if(V.at9?.includes(ME.c)&&hu.length>V.at9.length)t='Wait for your friend!';else if(!this.gb(ME)&&V.T<14)t='Girl or boy? Stand on a mat!';
  else if(V.md)t=V.mt>3?V.mt<14?'Dress up any way you like!':'All dressed? Meet on the star!':'';
  else if(q&&!q.ok)t=this.good(V,ME)?'You have it! Meet on the star!':V.e5?this.read(V):'Find clothes that fit all three clues!';
  if(t)this.tip(x,w,h,u,t)}};
window.Q76D=Q76.dress;
// a hat won in the story, or picked on the Costume Wall, goes on top of what was there
{const c=Q76.cosw,w9=c.worn,p9=c.put;c.worn=function(V,p){if(p.wr)return p.wr;const w=w9.call(this,V,p);return p.help?w:Object.assign(w,dr165(p.c)||{})};
 c.put=function(S,V,p,k){const s=COS[k][0],i=this.slot(V,p);p9.call(this,S,V,p,k);if(!p.help)keep165(p,this.worn(V,p),i);else if(PF.cw?.[i])for(const s in PF.cw[i])if(B165[PF.cw[i][s]])delete PF.cw[i][s]}}
