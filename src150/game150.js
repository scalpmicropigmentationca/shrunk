// ======== FLOWER FRUIT MOUNTAIN, on Sedna (GUARDIANS.md, phase 5, first piece). The home of the Monkey King from the old story Journey to the West (1592, it belongs to everybody).
// His Golden Staff grows as long as you ask. Six places on the way up need a long one: cross a river, ride up a cliff, knock down a peach for the hungry little monkeys.
// The skill is where you stand: two staffs, two numbers, and only the longer one reaches. Little: which is more. Big: which fraction is more.
// A short one stops short, you see it, hear why, and the same two come again. Nobody falls in, nobody is out, no clock
W1.mount=1;
const GP150={br:14,up:8,pe:6.4},LN150=5,
 // the places where you need the staff: kind, where you stop, how high the ground is there
 WY150=[['br',-17,1],['up',-52,1],['pe',-74,9],['br',-92,9],['up',-127,9],['pe',-149,17]],TOP150=[0,-163],
 sm150=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)},
 // the land: a green valley that climbs in two big steps, with two rivers across it
 gy150=z=>1+8*sm150(-51.3,-52,z)+8*sm150(-126.3,-127,z),
 H0150=(x,z)=>{const a=Math.abs(x),g=gy150(z);let h=g;if(a>15)h+=Math.min(15,(a-15)*.62)*(1+.25*Math.sin(x*.21+z*.13))+Math.sin(z*.19)*Math.min(1,(a-15)/6);
  if(z<-172)h+=Math.min(17,(-172-z)*3.2);for(const q of WY150)if(q[0]==='br'){const d=sm150(q[1],q[1]-1,z)*(1-sm150(q[1]-13,q[1]-14,z));h+=(q[2]-7-h)*d}
  if(z>12)h+=(-4-h)*sm150(12,20,z);return h},
 // one peach tree, flower or blade of grass after the other, the same on every visit
 LD150=(()=>{const r=rn101(5151),T=[],F=[],G=[],so=[],riv=z=>WY150.some(q=>q[0]==='br'&&z<q[1]+1.6&&z>q[1]-15.6),busy=(x,z)=>WY150.some(q=>Math.abs(x)<10.5&&z<q[1]+9.5&&z>q[1]-(q[0]==='br'?17:5))||Math.hypot(x,z-TOP150[1])<8||Math.abs(x)<4.2;
  for(let i=0;i<5000&&T.length<150;i++){const x=(r()-.5)*72,z=12-r()*184;if(Math.abs(x)<8.6||riv(z)||busy(x,z)||WY150.some(q=>q[0]==='up'&&Math.abs(z-q[1])<2.6)||WY150.some(q=>q[0]==='pe'&&Math.abs(x)<14&&Math.abs(z-q[1])<5)||T.some(t=>Math.hypot(t.x-x,t.z-z)<4))continue;const y=H0150(x,z);T.push({x,z,y:y-.15,k:0,s:.9+r()*.5,c:['#ff9fc4','#ffc4dc','#7bd36c','#ffb3cf','#5fc46a'][Math.floor(r()*5)],r:r()*6,wb:0,cd:0});if(Math.abs(x)<17)so.push([x,z,.75,y+6])}
  for(let i=0;i<950;i++){const x=(r()-.5)*50,z=12-r()*186;if(riv(z)||Math.abs(x)<3.6||WY150.some(q=>q[0]==='up'&&Math.abs(z-q[1])<1.5))continue;(i%3?G:F).push({x,z,y:H0150(x,z),k:0,c:['#ff7fa8','#ffd23d','#fff6e6','#b48aff','#ff8a5c'][i%5],s:.75+r()*.5,r:r()*6})}
  return{T,F,G,so}})(),
 W150=V=>({wy:-1.3,R:400,...LD150,bg:[],cl:[],pl:[],cd:15.5,pt0:.36,
  H(x,z){let h=H0150(x,z);for(const q of V.qs||[])if(q.k==='br'&&q.st==='done'&&Math.abs(x-q.lx)<2.1&&z<q.z+1.3&&z>q.z-q.len)h=Math.max(h,q.y+.42);return h},
  col(x,z,j){const g=gy150(z),h=H0150(x,z);if(h<g-.6||z>13)return z>13?'#f5dfae':j>0?'#c9a184':'#b98d74';if(Math.abs(z+51.6)<1.1||Math.abs(z+126.6)<1.1||z<-172.5)return j>.1?'#c9a184':'#b58a72';if(Math.abs(x-Math.sin(z*.11)*1.3)<2.9+j*.4)return j>.2?'#f0d8ae':'#ead0a2';const t=z>-52?0:z>-127?1:2;return[['#93dd7e','#82d275','#74c96c'],['#8fe0b0','#7bd3a2','#6ac794'],['#f0dc86','#e3cf74','#d3c268']][t][j>.3?0:j<-.35?2:1]}});
// ---- which two numbers. Every pair is checked by multiplying across, never by rounding
const DN150={2:['half','halves'],3:['third','thirds'],4:['fourth','fourths'],5:['fifth','fifths'],6:['sixth','sixths'],8:['eighth','eighths'],10:['tenth','tenths']},NW150=['','one','two','three','four','five','six','seven','eight','nine'],
 wd150=f=>f.d===1?''+f.n:`${NW150[f.n]} ${DN150[f.d][f.n>1?1:0]}`,more150=(a,b)=>a.n*b.d>b.n*a.d,
 key150=()=>yR()?'mor':'cmp',
 gen150=(k,L,last)=>{for(let g=0;;g++){let a,b;if(k==='mor'){const m=L?10:5;a={n:1+ri(m),d:1};b={n:1+ri(m),d:1};if(Math.abs(a.n-b.n)<(L||g>60?1:2)&&g<200)continue}
   else if(L===0){const d=pick([3,4,5,6,8]);a={n:1+ri(d-1),d};b={n:1+ri(d-1),d}}
   else if(L===1){const n=1+ri(3),D=shuf([2,3,4,5,6,8].filter(d=>d>n));a={n,d:D[0]};b={n,d:D[1]}}
   else{const all=[3,4,5,6,8,10].flatMap(d=>Array.from({length:d-1},(_,i)=>({n:i+1,d}))),lo=pick(all.filter(f=>2*f.n<f.d&&5*f.n>=f.d)),hi=pick(all.filter(f=>2*f.n>f.d&&5*f.n<=4*f.d));if(lo.n===hi.n||lo.d===hi.d)continue;a=lo;b=hi}
   if(a.n*b.d===b.n*a.d)continue;const s=[a,b].map(f=>f.n+'/'+f.d).sort().join();if(s===last&&g<50)continue;const[lo,hi]=more150(a,b)?[b,a]:[a,b],half=k==='cmp'&&L===2,vl=lo.n/lo.d,vh=hi.n/hi.d;return{lo,hi,key:s,L,m:half?.5:vl+(vh-vl)*.72,f:R()<.5?[lo,hi]:[hi,lo]}}},
 why150=q=>{const{lo,hi}=q.g,c=t=>t[0].toUpperCase()+t.slice(1);return q.sk==='mor'?`${lo.n} is less than ${hi.n}.`:q.g.L===0?`Same size pieces, and ${hi.n} ${hi.n>1?'are':'is'} more than ${lo.n}.`:q.g.L===1?`${c(DN150[lo.d][1])} are smaller pieces than ${DN150[hi.d][1]}.`:`${lo.n}/${lo.d} is less than a half. ${hi.n}/${hi.d} is more.`},
 // on paper 2/6, out loud two sixths
 vo150=t=>say87(t.replace(/(\d+)\/(\d+)/g,(_,n,d)=>wd150({n:+n,d:+d})));
Object.assign(window,{H0150,WY150,GP150});window.gs150=V=>V?.kd==='mount'||!!PF.gs150;
Q76.mount={seed:35,ic:'xAgst',
 set(S){const V=S.vs;V.c={x:0,y:2,z:4,yw:0,pt:.34,d:15,mn:0};V.L1=null;V.pet=null;V.W=W150(V);this.lay(S,V)},
 seat(S,p,i){const L=S.vs.L1;Object.assign(p,{x:(L?.x||0)+(i?(i%2?-1:1)*(1.7+(i>>1)*.6):0),z:(L?.z??5)+(i?1.2:0),y:(L?.y||1)+1,vx:0,vz:0,vy:0,on:0,yaw:Math.PI,rl:-.3,dn:0,dj:0,tr84:[],b150:-1,rd150:null,fl150:null})},
 // a new climb: six new pairs. Now and then an easier one from before comes back
 lay(S,V){const k=key150(),s=bk104(me104()).s[k],L=Math.min(ST104[k]-1,s?.L||0);let last='';V.cl150=g104('mt150',0);V.won=0;V.wt=0;V.nt1=null;V.end={x:TOP150[0],z:TOP150[1],r:2.1,T:1.1,any:1};
  V.qs=WY150.map(([t,z,y],i)=>{const g=gen150(k,i%3===2&&L?ri(L):L,last);last=g.key;return{i,k:t,z,y,sk:k,g,st:'ask',t:0,len:0,ms:0,sd:0,lx:0,said:0,pads:[-1,1].map((s,j)=>({s,j,f:0,x:s*LN150,z:z+(t==='br'?4.4:t==='up'?3:5),y,r:1.7,T:.9,any:1}))}});
  V.ci=0;V.W.cl.length=0;V.W.pl.length=0;V.mk={x:0,y:6,z:-14,ch:0};
  // peaches in neat rows along the path, and the little monkeys
  V.pc=[];for(const[z,y]of[[-2,1],[-36,1],[-57,9],[-80,9],[-111,9],[-131,17]])for(let i=0;i<5;i++)V.pc.push({x:Math.sin((z-i*1.9)*.11)*1.3,z:z-i*1.9,y:y+.75,t:0});
  V.ms=[];for(const q of V.qs)if(q.k==='pe')for(let i=0;i<7;i++)V.ms.push({q:q.i,x:(i-3)*3.9,z:q.z-(i%2)*.7,y:q.y,hx:(i-3)*3.9,tx:(i<3?-1:i>3?1:i%2?1:-1)*(9.4+(i%3)*1.9),tz:q.z-3-(i%4)*2.2,yaw:0});for(const[x,z]of[[-7.5,-5],[8,-38],[-8,-58],[8.2,-84],[-7.8,-110],[7.4,-134],[-6,-168],[6,-168],[-9.5,-164],[9.5,-164]])V.ms.push({q:-1,x,z,y:H0150(x,z),yaw:x<0?.9:-.9})},
 // how long a staff is, in steps of the ground: the far side is always between the two
 ln:(q,f)=>f.n/f.d/q.g.m*GP150[q.k],
 pic(q){const s=PF.l104?.[me104()]?.s?.[q.sk],h=s?.h||[];return q.ms>0||h.length<3||h.slice(-3).some(v=>!v)},
 ask(q){q.said=1;const[a,b]=q.g.f;vo150(q.sk==='mor'?`Which is more? ${a.n}, or ${b.n}?`:`Which is longer? ${wd150(a)}, or ${wd150(b)}?`)},
 pickS(S,V,q,pd){const f=q.g.f[pd.j],ok=f===q.g.hi;if(!q.ms){const by=V.f.find(p=>hum101(p)&&Math.hypot(p.x-pd.x,p.z-pd.z)<2);mark104(q.sk,ok,by?.c)}Object.assign(q,{st:'grow',t:0,len:.9,sd:pd.s,lx:pd.x,f,ok,n0:0});for(const p of V.f)p.rd150=q.k==='up'&&Math.hypot(p.x-pd.x,p.z-pd.z)<2.1?q:null;fx100('upgrade',.45);V.mk.ch=1.2},
 // the longer one reached
 done(S,V,q){q.st='done';q.t=0;V.ci=q.i+1;S.stars+=q.ms?1:3;nt75([659,784,988,1319],.055,70);V.mk.ch=2;for(const p of V.f)p.ch=1;const{lo,hi}=q.g;V.nt1=q.sk==='cmp'?{s:`${hi.n}/${hi.d} is more than ${lo.n}/${lo.d}!`,t:3}:{s:`${hi.n} is more than ${lo.n}!`,t:3};vo150(V.nt1.s);
  if(q.k==='up'){V.W.cl.push({x:q.lx,z:q.z+.4,r:.35,y:q.y+8});for(const p of V.f)if(p.rd150===q){p.rd150=null;p.fl150={t:0,x:p.x,y:p.y,z:p.z,tx:q.lx*.5,ty:q.y+8,tz:q.z-4.5};fx100('boing',.5)}}
  if(q.k==='pe')q.fall=.001},
 // nobody falls in a river or walks through a cliff: the edges are soft walls
 wall(V,p){p.x=clamp(p.x,-14.4,14.4);p.z=clamp(p.z,-171,10.5);const pz=p.pz41??p.z;for(const q of V.qs){if(q.st!=='done'){const l=q.z+(q.k==='pe'?1.7:1.1);if(p.z<l){p.z=l;p.vz=Math.max(0,p.vz)}break}
   if(q.k==='br'){const A=q.z+.3,B=q.z-14.3;if(p.z<A&&p.z>B){if(p.b150===q.i||Math.abs(p.x-q.lx)<2){p.b150=q.i;p.x=clamp(p.x,q.lx-1.35,q.lx+1.35)}else p.z=pz>=A-.01?A:pz<=B+.01?B:pz-A>B-pz?A:B}else if(p.b150===q.i)p.b150=-1}
   else if(q.k==='up'&&p.z<q.z+1.1&&p.z>q.z-3&&p.y<q.y+6.6&&!p.cb){p.z=q.z+1.1;p.vz=Math.max(0,p.vz)}}p.pz41=p.z},
 tick(S,V,dt){const A=V.f,L=A.find(p=>V.lc?.[0]===p.c)||A[0],W=V.W,M=V.mk;if(!L)return;V.L1=L;if(V.ph==='in'&&V.T>.3){V.ph='go';V.T=0}if(V.nt1&&(V.nt1.t-=dt)<=0)V.nt1=null;const q=V.qs[V.ci];
  for(const p of A){if(p.fl150){const f=p.fl150;f.t=Math.min(1,f.t+dt/.95);p.x=f.x+(f.tx-f.x)*f.t;p.z=f.z+(f.tz-f.z)*f.t;p.y=f.y+(f.ty-f.y)*f.t+Math.sin(f.t*Math.PI)*3.2;p.tw1=(1-f.t)*.4;p.on=0;p.run=0;p.pz41=p.z;if(f.t>=1){p.fl150=null;p.on=1;p.vx=p.vz=p.vy=0;p.sq=.6;fx100('land',.4);tPuff(p.x,p.y+.2,p.z,16,1)}p.ja=p.bo=0;continue}
   if(p.rd150){const r=p.rd150;if(r.st==='ask'||r.st==='done')p.rd150=null;else{p.x+=(r.lx-p.x)*Math.min(1,dt*8);p.z+=(r.z+3-p.z)*Math.min(1,dt*8);p.y=r.y+r.len+.1;p.on=1;p.run=0;p.vx=p.vz=p.vy=0;p.yaw=Math.PI;p.ja=p.bo=0;p.pz41=p.z;continue}}
   if(p.bo&&!(p.at>0)){p.at=.34;p.ch=hum101(p)?0:.4;fx100('swish',.3);if(hum101(p))for(const t of W.T)if(Math.hypot(t.x-p.x,t.z-p.z)<2.9){t.wb=.5;fx100('whack',.35);if(!(t.cd>0)){t.cd=14;const a=Math.atan2(p.x-t.x,p.z-t.z)+(R()-.5);V.pc.push({x:t.x+Math.sin(a)*1.9,z:t.z+Math.cos(a)*1.9,y:t.y+3.4,gy:1,t:0,once:1})}break}}p.bo=0;p.at=Math.max(0,(p.at||0)-dt);p.dn=0;mv101(S,V,p,dt,W);this.wall(V,p);
   if(p!==L&&!L.rd150&&!L.fl150&&Math.hypot(p.x-L.x,p.z-L.z)>(hum101(p)?40:20)){back101(V,p,L);p.b150=-1;p.pz41=L.z;this.wall(V,p)}
   if(hum101(p))for(const c of V.pc)if(!c.t&&Math.hypot(c.x-p.x,c.z-p.z)<1.4&&Math.abs(c.y-p.y-.75)<2){c.t=1;S.stars++;fx100('coin',.4);tPuff(c.x,c.y,c.z,7,1)}}
  for(const t of W.T){if(t.wb>0)t.wb=Math.max(0,t.wb-dt);if(t.cd>0)t.cd-=dt}for(const c of V.pc)if(c.gy){const g=W.H(c.x,c.z)+.75;c.vy=(c.vy||0)-16*dt;c.y+=c.vy*dt;if(c.y<g){c.y=g;c.vy=c.vy<-3?-c.vy*.4:0}}V.pc=V.pc.filter(c=>!(c.t&&c.once));
  if(q){q.t+=dt;if(q.st==='ask'){if(!q.said&&A.some(p=>hum101(p)&&p.z<q.z+15))this.ask(q);if(V.ph==='go')pad101(V,q.pads,dt,(pd,go)=>{if(q.st!=='ask')return 0;if(go)this.pickS(S,V,q,pd);return 1})}
   else if(q.st==='grow'){const full=this.ln(q,q.f),k=Math.min(1,q.t/(q.k==='up'?1.9:1.6));q.len=Math.max(.9,full*(k*k*(3-2*k)));const n=Math.floor(q.len/full*q.f.n+.001);if(n>q.n0){q.n0=n;note(392*Math.pow(2,n/8),.12,.06,'triangle')}if(k>=1){q.t=0;if(q.ok)this.done(S,V,q);else{q.st='short';q.ms++;nt75([392,330],.05,120);V.nt1={s:why150(q),t:4.2};vo150(why150(q)+' Try the other one!')}}}
   else if(q.st==='short'&&q.t>2.6){q.st='back';q.t=0}else if(q.st==='back'){const k=Math.min(1,q.t/.8);q.len=Math.max(.9,this.ln(q,q.f)*(1-k));if(k>=1){q.st='ask';q.t=0;q.len=0}}}
  for(const o of V.qs)if(o.fall&&o.fall<1){o.fall=Math.min(1,o.fall+dt/1.15);if(o.fall>=1){fx100('bounce',.5);fx100('cheer',.35);tPuff(0,o.y+1.4,o.z,44,1);for(const m of V.ms)if(m.q===o.i)m.go=1}}
  for(const m of V.ms)if(m.go){const k=1-Math.exp(-dt*2.2);m.x+=(m.tx-m.x)*k;m.z+=(m.tz-m.z)*k}
  // the Monkey King floats ahead on his cloud
  {const o=q||{k:'end',z:TOP150[1]-3,y:17},T=o.k==='br'?[0,o.y+2.3,o.z-3.5]:o.k==='up'?[0,o.y+2.6,o.z+1.9]:o.k==='pe'?[0,o.y+3.1,o.z-2.5]:[4.6,o.y+1.5,o.z],k=1-Math.exp(-dt*1.5);M.x+=(T[0]-M.x)*k;M.y+=(T[1]-M.y)*k;M.z+=(T[2]-M.z)*k;M.ch=Math.max(0,M.ch-dt)}
  // the top: the cave behind the waterfall, and the staff is yours
  if(!q&&V.ph==='go'){V.wt+=V.won?dt:0;if(!V.won||V.wt>3.6)pad101(V,[V.end],dt,(o,go)=>{if(!go)return 1;if(!V.won){V.won=1;V.wt=0;V.cl150++;p104('mt150',V.cl150);S.stars+=8;cnt101('win');party91(S);V.mk.ch=4;const first=!PF.gs150;PF.gs150=1;keep();V.nt1={s:first?'The Golden Staff is yours!':'You reached the top!',t:4.5};vo150(V.nt1.s+(first?' It comes with you to every adventure.':''));if(first)tell101('xAgst','New: the Golden Staff')}else this.again(S,V);return 1})}
  pet101(V,L,dt);
  // look up at the tall ones, look along the long ones
  {const c=V.c,nz=q&&L.z<q.z+13,tl=nz&&q.k!=='br',k=1-Math.exp(-dt*2.4);W.cd+=((tl?22.5:nz?18.5:15.5)-W.cd)*k;if(nz&&!LK1.dx&&!LK1.dy){c.mn=Math.max(c.mn||0,.1);c.yw+=Math.atan2(Math.sin(-c.yw),Math.cos(-c.yw))*k;c.pt+=((tl?.07:q.st==='ask'?.42:.6)-c.pt)*k}}cam101(S,V,dt,W,L)},
 again(S,V){if(sn9)return;soft9('zoom',()=>{if(TM!==S||S.vs!==V)return;this.lay(S,V);V.L1=null;V.f.forEach((p,i)=>this.seat(S,p,i));Object.assign(V.c,{x:0,y:2,z:4,yw:0,pt:.34,go:0});nt75([262,392,523,659],.05,110)})},
 job:()=>null,
 // a number on a wool tag: a fraction the way it is written, and while it is new a picture of it
 tag(x,X,Y,u,f,pic,hl,S){const fr=f.d>1,W=(fr?64:58)*u,H=(fr?80:60)*u,ph=pic?(fr?25:f.n>5?38:24)*u:0,w=pic?Math.max(W,104*u):W,t=Y-H-ph;if(hl){x.strokeStyle='#ffd23d';x.lineWidth=(6+Math.sin(S.t*6)*2)*u;x.beginPath();x.roundRect(X-w/2-4*u,t-4*u,w+8*u,H+ph+8*u,20*u);x.stroke()}RR('#2a104a55',X-w/2,t+4*u,w,H+ph,17*u);RR('#fff6e6',X-w/2,t,w,H+ph,17*u);sewn13(x,X-w/2,t,w,H+ph,17*u,'#e8b46a');
  if(fr){word87(x,''+f.n,X,t+22*u,34*u,'#5a2f58',null);RR('#5a2f58',X-19*u,t+39*u,38*u,5*u,2.5*u);word87(x,''+f.d,X,t+63*u,34*u,'#5a2f58',null);if(pic){const b=90*u,c=b/f.d;for(let i=0;i<f.d;i++){RR(i<f.n?(i%2?'#ffb24d':'#e0503f'):'#ecd9c6',X-b/2+i*c+1*u,t+H-3*u,c-2*u,17*u,3*u)}}}
  else{word87(x,''+f.n,X,t+32*u,46*u,'#5a2f58',null);if(pic)for(let i=0;i<f.n;i++){const r=Math.floor(i/5),m=Math.min(5,f.n-r*5);x.fillStyle=i%2?'#ffb24d':'#e0503f';x.beginPath();x.arc(X+(i%5-(m-1)/2)*18*u,t+H+(3+r*16)*u,6.6*u,0,7);x.fill()}}},
 // long words go on two lines, so they never slide under the buttons
 tip(x,w,h,u,s){font87(x,19*u,700);if(x.measureText(s).width<250*u)return tip91(x,w,h-24*u,u,s);const m=s.length/2;let c=-1;for(let i=0;i<s.length;i++)if(s[i]===' '&&(c<0||Math.abs(i-m)<Math.abs(c-m)))c=i;const l=[s.slice(0,c),s.slice(c+1)],W=Math.max(...l.map(t=>x.measureText(t).width))+36*u,y=h-62*u;RR('#5a2f58e8',w/2-W/2,y,W,54*u,22*u);sewn13(x,w/2-W/2,y,W,54*u,22*u,'#fff6e6b0');l.forEach((t,i)=>word87(x,t,w/2,y+(16+i*23)*u,19*u,'#fff6e6',null))},
 hud(x,w,h,S,V,u,A){const f=24*u,n=V.qs.length,W=n*f*1.12+18*u,X0=w/2-W/2,q=V.qs[V.ci];pill75(x,X0,6*u,W,f+10*u);V.qs.forEach((o,i)=>{x.globalAlpha=o.st==='done'?1:.3;dr7(x,src7('x9pch'),X0+9*u+i*f*1.12,11*u,f)});x.globalAlpha=1;
  if(q&&V.L1&&V.L1.z<q.z+17){const pic=this.pic(q);for(const pd of q.pads){const f=q.g.f[pd.j],hide=q.st!=='ask'&&pd.s!==q.sd;if(hide)continue;const up=q.k==='up'&&q.st!=='ask',[a,b]=GFX.spot(pd.x,pd.y+(up?Math.max(0,q.len-1):0)+(q.st==='ask'||up?3:3.2),pd.z);this.tag(x,clamp(a+(q.st==='ask'?0:pd.s*112*u),194,w-136),clamp(b,140*u,h-40*u),u*.94,f,pic,q.ms>1&&f===q.g.hi,S);if(pd.f>0){const[c,d]=GFX.spot(pd.x,pd.y+.2,pd.z);ring75(x,c,d,26*u,pd.f,7*u)}}}
  if(!q&&V.ph==='go'){const o=V.end,[a,b]=GFX.spot(o.x,17+3.4,o.z);if(V.won&&V.wt>3.6){font87(x,18*u,700);const s='Climb again',m=x.measureText(s).width;pill75(x,a-m/2-14*u,b-15*u,m+28*u,30*u,'#5a2f58e8');word87(x,s,a,b+1.5*u,18*u,'#fff6e6',null)}if(o.f>0){const[c,d]=GFX.spot(o.x,17.2,o.z);ring75(x,c,d,28*u,o.f,7*u)}}
  if(V.nt1)this.tip(x,w,h,u,V.nt1.s);else if(q&&q.st==='ask'&&V.L1&&V.L1.z<q.z+15&&(!V.cl150&&V.ci<2||q.ms))tip91(x,w,h-24*u,u,q.sk==='mor'?'Stand on more!':'Stand on the longer one!');
  x.textAlign='start';x.textBaseline='alphabetic';if(V.hm.length>1)tag75(x,V,S,2.9)}};
