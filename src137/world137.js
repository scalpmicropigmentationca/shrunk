// ======== THE BIG LAND (Joe, 1 Jan 2027: "the area seems too small", "100 times bigger", "she gets a map to see where she's at"). One maker of land for every walk-around world:
// the round planet of Team Work, Wander, Adventure Village and Forest Nights. The old middle of each world stays just as it was. All around it: twelve lands, places to find, roads, lakes and mountains.
// Nothing is built ahead of time. The land grows in squares around your feet and is let go behind you, so a phone holds no more of it than before. It is the same land every time
function hs137(a,b,c){let h=Math.imul(a,374761393)^Math.imul(b,668265263)^Math.imul(c,1274126177);h=Math.imul(h^h>>>13,1103515245);h=Math.imul(h^h>>>15,668265263);return((h^h>>>16)>>>0)/4294967296}
function vn137(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;const a=x*x*(3-2*x),b=y*y*(3-2*y),c=z*z*(3-2*z),l=(Y,Z)=>{const q=hs137(X,Y,Z);return q+(hs137(X+1,Y,Z)-q)*a};const f=Z=>{const q=l(Y,Z);return b?q+(l(Y+1,Z)-q)*b:q},q=f(Z);return q+(f(Z+1)-q)*c}
function sm137(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
// name, three ground colors, kind of tree, tree colors, flowers, how many trees
function ld137(i){return[
 ['Sunny',['#62bd5a','#74cc62','#52ae52'],0,['#5fc46a','#7bd36c','#4db36a'],['#ffd23d','#fff6e6','#ff8fb8'],5],
 ['Maple',['#d9a45e','#c9b45e','#d09048'],0,['#ff8a3d','#ffb02e','#f0603f'],['#ffd23d','#ff8a5c','#fff6e6'],9],
 ['Snowy',['#e6effa','#f4f9ff','#cfdff0'],1,['#ffffff'],['#d8f0ff','#ffffff','#b9d8ff'],7],
 ['Pumpkin',['#c9c25a','#d9b45e','#a5c062'],0,['#8fcf6a','#b9cf62','#ffb02e'],['#ff9a2e','#ff7a1e','#ffd23d'],4],
 ['Blossom',['#9fdc8a','#b4e59a','#ffd0e0'],0,['#ff9fc4','#ffc4dc','#ff8fb8'],['#ff8fb8','#fff6e6','#ffc4dc'],8],
 ['Beachy',['#f5dfae','#fbeac4','#ecd198'],2,['#ffffff'],['#ff8a5c','#fff6e6','#5fd0e0'],4],
 ['Redwood',['#5a9a58','#6aa85e','#8a7a50'],4,['#ffffff'],['#ffffff','#d98aff','#ffd23d'],9],
 ['Mushroom',['#8fc8b0','#7fb8a8','#a898d0'],5,['#ffffff','#ffd0f0','#d0e0ff'],['#b48aff','#8fe0ff','#fff6e6'],5],
 ['Lavender',['#a5c88a','#b9a5e0','#98bc80'],0,['#b48aff','#c9a8ff','#8fd0a0'],['#b48aff','#9a7aef','#d8c4ff'],4],
 ['Candy',['#ffc9de','#ffe0ec','#ffb3cf'],6,['#ffffff','#a8e8ff','#fff0a0'],['#ff6fa8','#6fd0ff','#ffd23d'],6],
 ['Foggy Bay',['#8fb8a0','#a3c6ae','#7fa890'],1,['#c8e0d0'],['#ff9a2e','#ffb84d','#fff6e6'],5],
 ['Cactus',['#eec07f','#e5ae68','#f6d398'],3,['#ffffff','#e8ffd8'],['#ff6f9f','#ffd23d','#ff8a5c'],4]][i]}
const KN137=['Windmill','Mushroom House','Lighthouse','Pumpkin Farm','Balloon Field','Teapot House','Snow Peak','Tree House','Red Bridge','Painted Houses','Sea Lion Rock','Trolley Stop','Clock Tower','Camp','Castle','Pizza Truck','Boba Stand','Star Dome'];
// k: which world, R0: where the old middle ends, RN: where the new land ends. A ball instead of a flat land: ball = how far from its middle to the ground
function mk137(o){
 const B=o.ball,F=B?null:1,RN=o.RN||0,cells=new Map,sd=o.sd||0,
  Q=B?P=>[P[0]*B,P[1]*B,P[2]*B]:P=>[P[0],0,P[1]],
  dist=B?(a,b)=>v108.d(a,b):(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),
  at=B?(P,e,n)=>off108(P,e,n):(P,e,n)=>[P[0]+e,P[1]-n],
  rel=B?(P,T)=>{const d=v108.d(P,T);if(d<.01)return[0,0];const N=v108.N(P),E=v108.x(N,P),D=v108.to(P,T);return[v108.dot(D,E)*d,v108.dot(D,N)*d]}:(P,T)=>[T[0]-P[0],P[1]-T[1]],
  C=40,ck=(a,b,c)=>(a+64)+(b+64)*128+(c+64)*16384,put=(q,r,it)=>{const a=q.map(v=>Math.floor((v-r)/C)),b=q.map(v=>Math.floor((v+r)/C));for(let x=a[0];x<=b[0];x++)for(let y=a[1];y<=b[1];y++)for(let z=a[2];z<=b[2];z++){const k=ck(x,y,z);let l=cells.get(k);if(!l)cells.set(k,l=[]);l.push(it)}},
  NO=[],items=q=>cells.get(ck(Math.floor(q[0]/C),Math.floor(q[1]/C),Math.floor(q[2]/C)))||NO,
  home=B?[0,1,0]:[0,0],rn=(s=>()=>(s=s*16807%2147483647)/2147483647)(7001+sd*131),GA=2.399963;
 // the twelve lands, each around its own middle. Number 0 is home
 const mid=[Q(home)];for(let i=1;i<12;i++){if(B){const y=1-2*(i-.5)/11,r=Math.sqrt(1-y*y);mid.push([Math.cos(i*GA)*r*B,-y*B*.94-B*.06,Math.sin(i*GA)*r*B])}else{const r=RN*Math.sqrt((i+.35)/12),a=i*GA+sd;mid.push([Math.cos(a)*r,0,Math.sin(a)*r])}}
 const land=q=>{const w=(vn137(q[0]/55+3,q[1]/55+7,q[2]/55)-.5)*70,x=q[0]+w,y=q[1]+(B?w*.6:0),z=q[2]-w;let b=0,m=1e18;for(let i=0;i<12;i++){const a=mid[i],d=(a[0]-x)**2+(a[1]-y)**2+(a[2]-z)**2;if(d<m){m=d;b=i}}return b};
 // places to find, and the roads between them
 const PL=(o.home||[]).map((h,i)=>({P:h.P,k:h.k,n:h.n,id:'h'+i,r:h.r||7,old:1,l:0})),cnt=Array(12).fill(0);
 for(let i=0;i<o.N;i++){let P;if(B){const y=1-2*(i+.5)/o.N,r=Math.sqrt(1-y*y);P=v108.n([Math.cos(i*GA)*r,y,Math.sin(i*GA)*r])}else{const r=RN*.95*Math.sqrt((i+.5)/o.N),a=i*GA+sd*2;P=[Math.cos(a)*r,Math.sin(a)*r]}P=at(P,(rn()-.5)*26,(rn()-.5)*26);if(dist(P,home)<o.R0+(B?52:24))continue;const l=land(Q(P)),k=(l*5+cnt[l]++*7)%18;PL.push({P,k,n:ld137(l)[0]+' '+KN137[k],id:'p'+i,r:7.5,l})}
 const LK=[],has=new Set,link=(a,b)=>{const k=Math.min(a,b)+'-'+Math.max(a,b);if(!has.has(k)){has.add(k);LK.push([PL[a].P,PL[b].P])}},n0=(o.home||[]).length;
 PL.forEach((p,i)=>{if(i<n0)return;const s=PL.map((q,j)=>[dist(p.P,q.P),j]).filter(q=>q[1]!==i).sort((a,b)=>a[0]-b[0]);link(i,s[0][1]);link(i,s[1][1])});
 {const s=PL.map((q,j)=>[dist(home,q.P),j]).filter(q=>q[1]>=n0).sort((a,b)=>a[0]-b[0]).slice(0,5);for(const[,j]of s){if(n0){const t=PL.slice(0,n0).map((q,i)=>[dist(q.P,PL[j].P),i]).sort((a,b)=>a[0]-b[0])[0][1];link(t,j)}else{const[e,n]=rel(home,PL[j].P),l=Math.hypot(e,n);LK.push([at(home,e/l*(o.R0-6),n/l*(o.R0-6)),PL[j].P])}}}
 for(const[a,b]of[...LK,...(o.roads||[])]){const[e,n]=rel(a,b),l=Math.hypot(e,n),m=Math.max(2,Math.ceil(l/11)),w=Math.min(6,l*.05)*((l*7|0)%2?1:-1);let p=null;for(let i=0;i<=m;i++){const t=i/m,s=Math.sin(t*Math.PI*2)*w,q=Q(at(a,e*t-n/l*s,n*t+e/l*s));if(p)put(q.map((v,j)=>(v+p[j])/2),16,{t:1,a:p,d:q.map((v,j)=>v-p[j])});p=q}}
 for(const p of PL){p.q=Q(p.P);put(p.q,p.r+11,{t:0,q:p.q,r:p.r,p})}for(const h of o.hills||[])put(Q(h[0]),h[2]*3.2,{t:2,q:Q(h[0]),h:h[1],w:h[2]});for(const h of o.keep||[])put(Q(h[0]),h[1]+11,{t:h[2]?4:3,q:Q(h[0]),r:h[1]});
 // what is near this spot: [height of the land, how far to a road, how far to a place, land is kept clear]
 const S={h:0,rd:99,pl:99,kp:0},out=q=>{let h=.9+(vn137(q[0]/34+sd,q[1]/34,q[2]/34+4)-.5)*3.6+(vn137(q[0]/12,q[1]/12+50,q[2]/12)-.5)*.7;const m=vn137(q[0]/150+sd*3+9,q[1]/150,q[2]/150),l=vn137(q[0]/70+31,q[1]/70+sd,q[2]/70);if(m>.57)h+=Math.pow((m-.57)/.43,1.35)*25*(o.calm?sm137((Math.hypot(q[0]-mid[0][0],q[1]-mid[0][1],q[2]-mid[0][2])-o.calm)/90):1);if(l<.3)h-=(.3-l)*30;if(h<-3.4)h=-3.4;S.rd=S.pl=99;S.kp=0;
   const L=items(q);for(const i of L)if(i.t===2){const d=(q[0]-i.q[0])**2+(q[1]-i.q[1])**2+(q[2]-i.q[2])**2;h+=i.h*Math.exp(-d/(2*i.w*i.w))}
   for(const i of L){if(i.t===1){const a=i.a,d=i.d,x=q[0]-a[0],y=q[1]-a[1],z=q[2]-a[2],t=Math.max(0,Math.min(1,(x*d[0]+y*d[1]+z*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]))),s=Math.hypot(x-d[0]*t,y-d[1]*t,z-d[2]*t);if(s<S.rd)S.rd=s}}
   if(S.rd<7.8&&h<.55)h=.55+(h-.55)*sm137((S.rd-1.8)/6);
   for(const i of L)if(i.t===0||i.t>2){const d=Math.hypot(q[0]-i.q[0],q[1]-i.q[1],q[2]-i.q[2]);if(i.t===0&&d<S.pl)S.pl=d;if(d<i.r)S.kp=1;if(i.t!==3)h=.55+(h-.55)*sm137((d-i.r)/9)}return S.h=h},
  // the real height: old middle, new land, and the sea at the far end
  H=B?P=>out(Q(P)):(x,z)=>o.H(x,z),
  mix=(x,z,r,h)=>{if(r<o.R0)return h;const n=out([x,0,z]),t=sm137((r-o.R0)/12);h+=(n-h)*t;if(r>RN)h+=(-3.6-h)*sm137((r-RN)/14);return h};
 const pal=[],pi=new Map,ci=c=>{let i=pi.get(c);if(i==null){pi.set(c,i=pal.length);pal.push(c)}return i},
  // one color for a spot (call right after its height, so S is about the same spot)
  col=(P,q,h)=>{if(!B){const r=Math.hypot(P[0],P[1]);if(r<o.R0+(vn137(P[0]/5,0,P[1]/5)-.5)*5)return o.col(P[0],P[1]);if(r>RN+2)return h<-1?'#d8c69a':'#f5dfae'}else{const c=o.col?.(P,q);if(c)return c}
   if(S.rd<1.35)return'#ecd2a0';if(h<-.3)return h<-1.7?'#d8c69a':'#f5dfae';const j=vn137(q[0]/6,q[1]/6+5,q[2]/6),l=land(q),g=ld137(l)[1];if(S.pl<5.8+j)return j>.5?'#efe0c4':'#e4d0ae';if(h>9.5+j*3)return j>.5?'#f6faff':'#dce8f6';if(h>7+j*2)return j>.5?'#b8b0c0':'#a8a0b4';return g[j>.62?1:j<.34?2:0]};
 // ---- squares of land
 const TS=30,NF=32,N=20,M=N+3,hp=new Float64Array(M*M),ps=new Float64Array(M*M*3),tiles=new Map,
  fp=(f,u,v)=>{const a=Math.tan(u*Math.PI/4),b=Math.tan(v*Math.PI/4),s=f&1?-1:1,x=f>>1;return v108.n(x===0?[s,a,b]:x===1?[a,s,b]:[a,b,s])},
  pt=B?(f,i,j)=>fp(f,i/NF*2-1,j/NF*2-1):(f,i,j)=>[i*TS,j*TS],
  idAt=B?P=>{const a=Math.abs(P[0]),b=Math.abs(P[1]),c=Math.abs(P[2]),x=a>=b&&a>=c?0:b>=c?1:2,m=[a,b,c][x],f=x*2+(P[x]<0?1:0),u=x===0?P[1]:P[0],v=x===2?P[1]:P[2],g=w=>Math.max(0,Math.min(NF-1,Math.floor((Math.atan(w/m)/(Math.PI/4)+1)/2*NF)));return f*10000+g(u)*100+g(v)}:P=>(Math.floor(P[0]/TS)+500)*1000+Math.floor(P[1]/TS)+500,
  un=B?id=>[Math.floor(id/10000),Math.floor(id/100)%100,id%100]:id=>[0,Math.floor(id/1000)-500,id%1000-500];
 function build(id){const[f,I,J]=un(id),T={id,f,o:{T:[],F:[],G:[],K:[],C:[]},c:pt(f,I+.5,J+.5),so:[]};let mn=99;const pos=new Float32Array((N+1)*(N+1)*3),nor=new Float32Array((N+1)*(N+1)*3),kt=new Float32Array((N+1)*(N+1)*2),cl=new Uint16Array((N+1)*(N+1));
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const P=pt(f,I+(i-1)/N,J+(j-1)/N),h=B?out(Q(P)):o.H(P[0],P[1]),k=j*M+i;hp[k]=h;if(B){const r=B+h;ps[k*3]=P[0]*r;ps[k*3+1]=P[1]*r;ps[k*3+2]=P[2]*r}else{ps[k*3]=P[0];ps[k*3+1]=h;ps[k*3+2]=P[1]}
   if(i>0&&j>0&&i<M-1&&j<M-1){const q=(j-1)*(N+1)+i-1;if(h<mn)mn=h;pos[q*3]=ps[k*3];pos[q*3+1]=ps[k*3+1];pos[q*3+2]=ps[k*3+2];if(!B){const r=Math.hypot(P[0],P[1]);if(r<o.R0&&r>=o.R0-4)out([P[0],0,P[1]])}cl[q]=ci(col(P,Q(P),h));kt[q*2]=10+(i-1)/N*(B?30:18);kt[q*2+1]=10+(j-1)/N*(B?30:18)}}
  let sg=0;for(let j=1;j<M-1;j++)for(let i=1;i<M-1;i++){const k=j*M+i,a=(k-1)*3,b=(k+1)*3,c=(k-M)*3,d=(k+M)*3,ux=ps[b]-ps[a],uy=ps[b+1]-ps[a+1],uz=ps[b+2]-ps[a+2],vx=ps[d]-ps[c],vy=ps[d+1]-ps[c+1],vz=ps[d+2]-ps[c+2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;if(!sg)sg=(B?x*ps[k*3]+y*ps[k*3+1]+z*ps[k*3+2]:y)<0?-1:1;const l=sg/(Math.hypot(x,y,z)||1),q=((j-1)*(N+1)+i-1)*3;nor[q]=x*l;nor[q+1]=y*l;nor[q+2]=z*l}
  T.pos=pos;T.nor=nor;T.kt=kt;T.cl=cl;T.sg=sg;
  if(mn<o.wy+.25){const n=5,w=T.w={pos:new Float32Array((n+1)**2*3),nor:new Float32Array((n+1)**2*3),kt:new Float32Array((n+1)**2*2)};for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const P=pt(f,I+i/n,J+j/n),q=j*(n+1)+i,r=B?B+o.wy:1;w.pos.set(B?[P[0]*r,P[1]*r,P[2]*r]:[P[0],o.wy,P[1]],q*3);w.nor.set(B?P:[0,1,0],q*3);w.kt.set([10+i/n*12,10+j/n*12],q*2)}}
  // trees, flowers, grass, stones and coins, where there is room
  const s=Math.floor(hs137(id,sd,77)*2147483000)+1;let z=s;const r=()=>(z=z*16807%2147483647)/2147483647,O=T.o,spot=()=>{const P=pt(f,I+r(),J+r());if(!B&&Math.hypot(P[0],P[1])<o.R0+3||!B&&Math.hypot(P[0],P[1])>RN-3)return null;const q=Q(P),h=B?out(q):o.H(P[0],P[1]);if(h<.05||S.kp||VK.some(v=>dist(v,P)<5.6))return null;const e=B?{n:P,h}:{x:P[0],z:P[1],y:h};e.P=P;e.r=r()*6.28;e.b=1;e.rd=S.rd;e.pl=S.pl;e.q=q;e.H=h;return e},VK=(W.vk||[]).filter(v=>dist(v,T.c)<30),L0=ld137(land(Q(T.c)));
  for(let i=0;i<L0[5]*1.5;i++){const e=spot(),a=r(),b=r();if(!e||e.rd<2.7||e.pl<10.5||e.H>10||O.T.some(t=>dist(t.P,e.P)<3.3))continue;const L=ld137(land(e.q));e.k=e.H>7?1:L[2];e.c=e.k===1&&L[2]!==1?'#ffffff':L[3][Math.floor(a*L[3].length)];e.s=.85+b*.6;if(B)e.h-=.1;else e.y-=.1;e.hp=3;e.g=0;T.so.push(e.so=B?[e.P,e.k===5?.9:.75]:[e.x,e.z,e.k===5?.9:.75,e.y+6,0]);O.T.push(e)}
  for(let i=0;i<15;i++){const e=spot(),b=r(),a=r();if(!e||e.rd<1.7||e.pl<7||e.H>8)continue;const L=ld137(land(e.q));e.s=.85+b*.6;if(i%3===0||e.rd<4){e.c=L[4][Math.floor(a*3)];O.F.push(e)}else if(L[2]!==2&&L[0]!=='Snowy')O.G.push(e)}
  if(r()<.55){const e=spot();if(e&&e.rd>2.5&&e.pl>9){e.s=.8+r()*.9;e.hp=3;e.g=0;O.K.push(e);T.so.push(e.so=B?[e.P,.9*e.s]:[e.x,e.z,.9*e.s,e.y+1.5,0])}}
  for(let i=0;i<2;i++){const e=spot();if(e&&e.pl>8&&!O.T.some(t=>dist(t.P,e.P)<1.8)){e.off=0;O.C.push(e)}}
  return T}
 const W={o,ball:B,PL,LK,pal,tiles,home,dist,at,rel,land,mix,H,Q,act:[],need:[],far:118,
  // colors for the map
  tint(P){if(!B&&P[0]>1500)return'#5a4a7a';const r=B?0:Math.hypot(P[0],P[1]),h=B?out(Q(P)):o.H(P[0],P[1]);if(!B&&r<o.R0){if(r>=o.R0-4)out([P[0],0,P[1]]);else S.rd=S.pl=99}if(h<o.wy)return h<o.wy-1.2||r>RN?'#5fb8ea':'#8ad2f4';return col(P,Q(P),h)},
  // grow what is near, let go of what is far. ms: how long it may take right now
  grow(P,ms=3){if(!B&&P[0]>1500){W.act=[];return}if(!W.lp||dist(W.lp,P)>6){W.lp=P;const m=new Map;m.set(idAt(P),0);for(let r=10;r<=W.far;r+=12){const n=Math.ceil(r*6.3/12);for(let i=0;i<n;i++){const a=i/n*6.2832,k=idAt(at(P,Math.cos(a)*r,Math.sin(a)*r));if(!m.has(k))m.set(k,r)}}W.need=[...m];W.act=[];for(const[k]of W.need){const t=tiles.get(k);if(t)W.act.push(t)}if(tiles.size>W.need.length+60)for(const[k,t]of tiles)if(!m.has(k)&&dist(t.c,P)>W.far+60)tiles.delete(k);W.todo=W.need.filter(q=>!tiles.has(q[0]))}
   if(W.todo?.length){const t0=performance.now();do{const[k]=W.todo.shift(),t=build(k);tiles.set(k,t);W.act.push(t)}while(W.todo.length&&(W.todo[0][1]<38||performance.now()-t0<ms))}},
  // what you could bump into here
  near(P,r=3){const l=[];for(const t of W.act)if(dist(t.c,P)<24+r)for(const q of t.so)if(!q[4])l.push(q);for(const p of PL)if(!p.old&&dist(p.P,P)<14)l.push(B?[p.P,3.1]:[p.P[0],p.P[1],3.1,9]);return l},
  objs(P,k,r=6){const l=[];for(const t of W.act)if(dist(t.c,P)<23+r)l.push(...t.o[k]);return l}};
 return W}
// ---- the four worlds
const WB137={};
function big137(k){return WB137[k]||=({
 globe:()=>W108.big,
 roam:()=>mk137({k,sd:1,calm:75,R0:53,RN:530,N:62,wy:WY84,H:H84,col:(x,z)=>window.col84?window.col84(H84,bio84,x,z):'#82d275'}),
 ville:()=>mk137({k,sd:2,calm:70,R0:45,RN:450,N:50,wy:WV1.wy,H:WV1.H,col:(x,z)=>WV1.col(x,z,Math.sin(x*1.7+z*2.3)*Math.cos(x*.9-z*1.1))}),
 woods:()=>mk137({k,sd:3,calm:110,R0:92,RN:920,N:112,wy:WW1.wy,H:WW1.H,col:(x,z)=>WW1.col(x,z,Math.sin(x*1.7+z*2.3)*Math.cos(x*.9-z*1.1))})}[k])()}
// the old rim of the flat worlds: here the land used to sink into the sea
function rim137(k,x,z,r,h){return r<({roam:53,ville:45,woods:92})[k]?h:big137(k).mix(x,z,r,h)}
