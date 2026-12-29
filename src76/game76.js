
// ======== THREE MORE PLANETS (Joe, 29 Dec 2026). Ceres is Munch Maze, Europa is Wiggle Worms, Titan is Noodle Birds.
// All original: our own mazes, puzzles, critters and rules. Same seat, code and button wiring as the other new planets ========
// the bird puzzle's rules: one step, then gravity. '#' ground, 'o' berry, '*' prickle, 'E' nest, '0123' the bird, head first. Used by the game and by the level checker
const lv76=s=>{const r=s.split('/'),h=r.length,w=r[0].length,L={w,h,g:new Set(),k:new Set(),f:[],e:null,b:[]};r.forEach((q,j)=>[...q].forEach((c,x)=>{const y=h-1-j;if(c==='#')L.g.add(x+y*64);else if(c==='*')L.k.add(x+y*64);else if(c==='o')L.f.push(x+y*64);else if(c==='E')L.e=x+y*64;else if(c>='0'&&c<='9')L.b[+c]=[x,y]}));return L},
 go76=(L,b,m,dx,dy)=>{const X=b[0][0]+dx,Y=b[0][1]+dy,c=X+Y*64,all=(1<<L.f.length)-1;if(X<0||X>=L.w||Y>L.h||Y<0||L.g.has(c)||L.k.has(c))return null;const i=L.f.indexOf(c),eat=i>=0&&!(m>>i&1),n=eat?b.length:b.length-1;for(let j=0;j<n;j++)if(b[j][0]===X&&b[j][1]===Y)return null;
  const B=[[X,Y],...b.slice(0,n)];if(eat)m|=1<<i;if(m===all&&c===L.e)return{b:B,m,fall:0,home:1,eat};let d=0;for(;;){let sup=0;for(const[x,y]of B){const u=x+(y-d-1)*64,q=L.f.indexOf(u);if(y-d-1>=0&&(L.g.has(u)||q>=0&&!(m>>q&1))){sup=1;break}}if(sup)break;d++;if(m===all&&B[0][0]+(B[0][1]-d)*64===L.e)return{b:B.map(q=>[q[0],q[1]-d]),m,fall:d,home:1,eat};if(B.some(q=>q[1]-d>=0&&L.k.has(q[0]+(q[1]-d)*64))||B.every(q=>q[1]-d<-1))return{b:B.map(q=>[q[0],q[1]-d]),m,fall:d,dead:1,eat}}
  return{b:B.map(q=>[q[0],q[1]-d]),m,fall:d,eat}},
 D76=[[1,0],[-1,0],[0,1],[0,-1]],key76=(b,m)=>m+'|'+b.map(q=>q[0]+64*q[1]).join(),
 // the shortest way home from here, or null when a step has to be taken back
 way76=(L,b,m,cap=40000)=>{const Q=[[b,m,-1,-1]],S=new Set([key76(b,m)]);for(let i=0;i<Q.length&&i<cap;i++)for(let d=0;d<4;d++){const n=go76(L,Q[i][0],Q[i][1],...D76[d]);if(!n||n.dead)continue;if(n.home){const w=[d];for(let j=i;Q[j][2]>=0;j=Q[j][2])w.unshift(Q[j][3]);w.n=Q.length;return w}const k=key76(n.b,n.m);if(!S.has(k)){S.add(k);Q.push([n.b,n.m,i,d])}}const r=null;way76.n=Q.length;return r};
const LV76=['.........../......oE.../.........../.......#.../...###.#.##/210##....##/#####......', '............./.....o......./.........#E../...#...######/210#...##..../####...#.....', '.........o.../............./.......###.Eo/...####....../210####....../#####........', '............./............./............./...o*E*....../......o....../210###....###/######....###', '....o.*....../............./.....#*....../....o##....../...##......*./210##.#####../###.........E', '........../......*.../....o.###./..#######./o..###..../210*.E.*../####...###', 'o.......*./..*.E...o./o....*o.##/...#...###/210#..##../####..##..', '.........../.....*..**o/o....o..E../210###...../######....o/#####..####', 'o.....o.Eo./...*..*..../o.#......../*.......#../210#.####../######.....', '.....o.*...../........o..E./..#........../.o....*...*../210........o./###...######./###...##.....', 'oo..*E..../.....o*.../.*#.###..#/........../210#....../#####o..../#####.....', '.........../...*o....../..#######oE/.....####.#/.o.*......#/210....o..*/#####......'];
const Q76={},cl76=['#ff5f7a','#ffb02e','#ffe04d','#5fd08a','#5fb4ff','#b48aff'],hum76=p=>vHum(p),dir76=(x,z)=>Math.hypot(x,z)<.38?null:Math.abs(x)>Math.abs(z)?[Math.sign(x),0]:[0,Math.sign(z)];

// ---------------- TITAN: NOODLE BIRDS. Your plushie flies at the front of a long wool bird. One step at a time, and no floor means you fall ----------------
// Everybody has a bird of their own in the same picture. The birds pass through each other, so nobody can ever block a friend
const U76=1.6;
Q76.bird={seed:9,ic:'x8und',
 set(S){const V=S.vs;V.li=clamp(PF.bd76??(yR()?0:3),0,LV76.length-1);V.L=lv76(LV76[V.li]);V.c={x:0,y:V.L.h*U76/2,z:0,d:30}},
 seat(S,p){const L=S.vs.L;Object.assign(p,{li:S.vs.li,b:L.b.map(q=>[...q]),pr:L.b.map(q=>[...q]),m:0,H:[],k:1,fl:0,fk:0,dd:0,hm76:0,idl:0,hn:null,face:1,rp:0,cj:0});this.pos(S,p)},
 // where every ball of wool is right now: first the step, then the fall
 pos(S,p){const L=S.vs.L,k=p.k*p.k*(3-2*p.k),n=p.b.length;p.sg=p.b.map((q,i)=>{const a=p.pr[Math.min(i,p.pr.length-1)],y=q[1]+p.fl;return[((a[0]+(q[0]-a[0])*k)-(L.w-1)/2)*U76,(a[1]+(y-a[1])*k-p.fk)*U76]});p.x=p.sg[0][0];p.y=p.sg[0][1]},
 step(S,p,dx,dy){const V=S.vs,n=go76(V.L,p.b,p.m,dx,dy);if(!n){if(!(p.no>S.t)){p.no=S.t+.35;p.sq=.4;note(150,.06,.03,'triangle')}return}p.H.push([p.b,p.m]);if(p.H.length>400)p.H.shift();p.pr=p.b;p.b=n.b;p.m=n.m;p.k=0;p.fl=n.fall;p.fk=0;p.fv=0;p.nx=n;p.idl=0;p.hn=null;if(dx)p.face=dx;if(n.eat){p.ch=.4;squeak9(p.c,.05);nt75([523,784],.055,70);const[x,y]=p.sg[0];tPuff(x+dx*U76,y+dy*U76+.8,.6,16,1);S.stars++}else note(300+p.b[0][1]*30,.05,.02,'triangle')},
 undo(S,p){const h=p.H.pop();if(!h){note(180,.08,.03,'triangle');return}p.pr=p.b;[p.b,p.m]=h;p.k=0;p.fl=p.fk=0;p.nx=null;p.idl=0;p.hn=null;nt75([440,330],.04,60,'sine')},
 tick(S,V,dt){const A=V.f,L=V.L;if(V.ph==='in'&&V.T>.7){V.ph='go';V.T=0}
  for(const p of A){if(p.li!==V.li)this.seat(S,p);const bo=p.bo,ja=p.ja;p.bo=p.ja=0;p.rp=Math.max(0,p.rp-dt);
   if(p.k<1){p.k=Math.min(1,p.k+dt/.11)}else if(p.fk<p.fl){p.fv+=34*dt;p.fk=Math.min(p.fl,p.fk+p.fv*dt);if(p.fk>=p.fl&&!p.nx?.dead){p.sq=.6;note(120,.08,.045,'triangle');tPuff(p.x,p.y+.1,.5,7)}}
   const still=p.k>=1&&p.fk>=p.fl;
   if(still&&p.fl){p.pr=p.b;p.fl=p.fk=0}
   if(still&&p.nx){const n=p.nx;p.nx=null;if(n.dead){p.dd=.75;tPuff(p.x,Math.max(0,p.y)+.5,.6,30,1);giggle(p.c&1);nt75([660,520,390,300],.05,70)}else if(n.home){p.hm76=1;p.ch=99;tPuff(p.x,p.y+1,.6,40,1);nt75([523,659,784,1047],.06,80);S.stars+=2}}
   if(p.dd>0){if((p.dd-=dt)<=0){p.dd=0;const h=p.H.pop();if(h)[p.b,p.m]=h;p.pr=p.b;p.k=1;p.fl=p.fk=0;p.idl=0;tPuff(((p.b[0][0])-(L.w-1)/2)*U76,p.b[0][1]*U76+.8,.6,18,1)}}
   else if(p.hm76){if(ja||bo){p.sq=.5;squeak9(p.c,.05);tPuff(p.x,p.y+1.4,.6,10,1)}}
   else if(still&&V.ph==='go'){const d=dir76(p.ix,p.iz);if(!d)p.hd76=0;if(bo)this.undo(S,p);else if(ja)this.step(S,p,0,1);else if(d&&p.rp<=0){p.rp=p.hd76?.07:.2;p.hd76=1;this.step(S,p,d[0],-d[1])}else if(!d){p.idl+=dt;
     // stuck? a little arrow shows the next step, or the way back
     if(p.idl>(yR()?7:16)&&!p.hn){const w=way76(L,p.b,p.m,20000);p.hn=w?w[0]:'back'}}}
   else if(bo)p.bo=1;else if(ja)p.ja=1;
   this.pos(S,p)}
  if(V.ph==='go'&&A.length&&A.every(p=>p.hm76)){V.ph='pic';V.T=0;setTimeout(()=>TM===S&&fanfare(),350)}
  if(V.ph==='pic'&&V.T>2.3){if(V.li<LV76.length-1){V.li++;PF.bd76=V.li;keep();V.L=lv76(LV76[V.li]);S.seed++;V.ph='in';V.T=0;for(const p of A)p.ch=0,this.seat(S,p)}else{V.ph='end';V.T=0;PF.bd76=0;keep();win75(S,12)}}},
 hud(x,w,h,S,V,u,A){const L=V.L,n=L.f.length,f=20*u,W=f*(1.7+n*1.05)+12*u,X=w/2-W/2;pill75(x,X,6*u,W,f+10*u);const s=nm76(x,V.li+1,X+f*.85,11*u+f/2,f*1.1);
  const me=A.find(p=>V.lc?.[0]===p.c)||A[0];for(let i=0;i<n;i++){x.globalAlpha=me&&me.m>>i&1?1:.3;dr7(x,src7('x8ber'),X+f*(1.55+i*1.05),11*u,f)}x.globalAlpha=1;
  for(const p of A)if(hum76(p)&&!p.dd&&p.hn!=null&&!p.hm76){const[a,b]=GFX.spot(p.x,p.y+.8,.6),t=Math.sin(S.t*6)*5*u;if(p.hn==='back'){const z=34*u+t;pill75(x,a-z*.65,b-58*u-z*.65,z*1.3,z*1.3,'#2f8f7ae0');dr7(x,src7('x8und'),a-z/2,b-58*u-z/2,z)}else{const D=D76[p.hn];x.save();x.translate(a+D[0]*(42*u+t),b-D[1]*(42*u+t));x.rotate(Math.atan2(-D[1],D[0]));x.fillStyle='#ffd23d';x.strokeStyle='#5a2f58';x.lineWidth=3.5*u;x.lineJoin='round';x.beginPath();x.moveTo(17*u,0);x.lineTo(-9*u,-14*u);x.lineTo(-3*u,0);x.lineTo(-9*u,14*u);x.closePath();x.stroke();x.fill();x.restore()}}
  tag75(x,V,S,2.1)}};
// counting numbers in wool, one or two digits
const nm76=(x,n,a,b,z)=>{const s=''+Math.max(0,Math.floor(n));[...s].forEach((c,i)=>nm75(x,+c,a+(i-(s.length-1)/2)*z*.58,b,z));return s.length};

// ---------------- EUROPA: WIGGLE WORMS. You ride a wool worm on the ice. Eat beads and grow. Own moves: zoom, and hop right over everybody ----------------
// Bump your nose on somebody's side and you spill some beads. You never stop playing. When the ring runs out, the longest worm wears the crown
const RX76=21,RZ76=12.5,SG76=.6,in76=(x,z,m=0)=>(x/(RX76-m))**2+(z/(RZ76-m))**2;
Q76.worm={seed:8,ic:'x7bst',TT:90,
 set(S){Object.assign(S.vs,{bd:[],cr:[],cl:this.TT,cc:0,ct:12,id:0,best:PF.wm76||0,c:{x:0,y:0,z:0,d:30}});const V=S.vs;for(let i=0;i<46;i++)this.bead(V);for(let i=0;i<4;i++)V.cr.push(this.crit(i))},
 crit:i=>{const a=i*1.57+.8;return{wm:1,c:-1-i,x:Math.cos(a)*14,z:Math.sin(a)*8,y:0,yaw:a+3,sp:0,vy:0,len:6+i*2,tr:[],sg:[],st:0,iv:1,ch:0,sq:0,col:['#8fdcb4','#ffc27a','#d6c2ff','#ff9fb8'][i],w:R()*6,hp76:0,tg:null}},
 bead(V,x,z,big,c){if(V.bd.length>150)return;if(x==null){const a=R()*6.283,r=Math.sqrt(R())*.93;x=Math.cos(a)*r*RX76;z=Math.sin(a)*r*RZ76}const q=in76(x,z,1);if(q>1){const k=1/Math.sqrt(q);x*=k;z*=k}V.bd.push({x,z,c:c??ri(6),b:big?1:0,p:R()*6,id:V.id++,t:0})},
 seat(S,p,i){const a=i*2.4+1.57,r=5+(i%3)*2;Object.assign(p,{x:Math.cos(a)*r,z:Math.sin(a)*r*.8,y:0,yaw:a+Math.PI/2,sp:0,vy:0,len:8,tr:[],sg:[],iv:2,hp76:0})},
 // everybody's body is the path they really took, so a hop travels all the way down the worm
 body(p){const T=p.tr,l=T[0];if(!l||Math.hypot(p.x-l[0],p.z-l[2])+Math.abs(p.y-l[1])*.5>.13)T.unshift([p.x,p.y,p.z]);const n=Math.floor(p.len);let i=0,d=0,need=.62,a=[p.x,p.y,p.z];p.sg=[];while(p.sg.length<n&&i<T.length){const b=T[i],e=Math.hypot(b[0]-a[0],b[2]-a[2]);if(d+e>=need){const k=(need-d)/(e||1);a=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];p.sg.push(a);d=0;need=SG76}else{d+=e;a=b;i++}}if(T.length>i+6)T.length=i+6},
 bump(S,p,o){const V=S.vs;const n=p.wm?.4:yR()?.08:.2,k=Math.max(4,Math.floor(p.len*(1-n))),d=Math.floor(p.len)-k;for(let i=0;i<d;i++){const s=p.sg[p.sg.length-1-i];if(s)this.bead(V,s[0]+(R()-.5),s[2]+(R()-.5))}p.len=k;p.st=.55;p.iv=2.6;p.sp=-10;p.sq=.9;if(!p.wm){giggle(p.c&1);nt75([392,294,220],.06,60)}tPuff(p.x,1,p.z,20,1);if(o&&!o.wm)o.ch=.5},
 tick(S,V,dt){const A=V.f,W=[...A,...V.cr],go=V.ph==='go';if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0;nt75([392,523,659],.05,90)}
  if(go){V.cl-=dt;if((V.ct-=dt)<=0){V.ct=12;V.cc=(V.cc+1+ri(5))%6;nt75([659,880],.045,80)}if(V.bd.length<44&&R()<dt*7)this.bead(V);
   if(V.cl<=0){V.cl=0;V.ph='end';V.T=0;V.wn=[...A].sort((a,b)=>b.len-a.len)[0];const n=Math.floor(V.wn?.len||0);V.rec=n>(PF.wm76||0);if(V.rec){PF.wm76=n;keep()}for(const p of A)p.ch=99;V.c.x=V.wn?.x||0;V.c.z=V.wn?.z||0;win75(S,6)}}
  for(const p of W){if(p.wm){for(const k of['st','iv','ch'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
   let ix=p.ix||0,iz=p.iz||0;
   if(p.wm&&V.ph!=='in'){p.w-=dt;if(!V.bd.includes(p.tg)||p.w<0){p.w=2+R()*2;let b=null,m=1e9;for(const q of V.bd){const d=Math.hypot(q.x-p.x,q.z-p.z)+R()*5;if(d<m){m=d;b=q}}p.tg=b}if(p.tg){const dx=p.tg.x-p.x,dz=p.tg.z-p.z,d=Math.hypot(dx,dz)||1;ix=dx/d*.62;iz=dz/d*.62}
    // the little worms look where they are going
    const lx=p.x+Math.sin(p.yaw)*2,lz=p.z+Math.cos(p.yaw)*2;for(const o of W)if(o!==p)for(let j=0;j<o.sg.length;j+=2){const s=o.sg[j],d=Math.hypot(s[0]-lx,s[2]-lz);if(d<1.7){ix+=(p.x-s[0])*.6;iz+=(p.z-s[2])*.6}}}
   const m=Math.min(1,Math.hypot(ix,iz)),mv=m>.15&&V.ph!=='in'&&V.ph!=='end'&&p.st<=0;
   if(mv){const w=Math.atan2(ix,iz),e=Math.atan2(Math.sin(w-p.yaw),Math.cos(w-p.yaw));p.yaw+=clamp(e,-1,1)*Math.min(1,dt*(p.wm?4:7))}
   p.zm=Math.max(0,(p.zm||0)-dt);if(p.bo&&go){if(p.zm<=.1&&p.len>5){p.zm=.9;p.len-=1;const s=p.sg[p.sg.length-1];if(s)this.bead(V,s[0],s[2]);p.sq=.5;nt75([262,392,523],.045,45)}else if(p.len<=5)note(190,.07,.03,'triangle')}p.bo=0;
   if(p.ja&&go&&p.y<=0){p.vy=9.5;p.sq=.4;squeak9(p.c,.05)}p.ja=0;
   p.sp+=((p.st>0?0:p.zm>0?11:mv?(p.wm?4.2:6.6)*Math.max(.45,m):0)-p.sp)*Math.min(1,dt*6);p.run=p.sp>1;
   p.x+=Math.sin(p.yaw)*p.sp*dt;p.z+=Math.cos(p.yaw)*p.sp*dt;p.vy-=24*dt;p.y+=p.vy*dt;if(p.y<=0){if(p.vy<-6)p.sq=.4;p.y=0;p.vy=0}
   const q=in76(p.x,p.z,1);if(q>1){const k=1/Math.sqrt(q);p.x*=k;p.z*=k}
   if(go)for(const b of V.bd)if(!b.off&&p.y<1.3&&Math.hypot(b.x-p.x,b.z-p.z)<1.25+b.b*.3){b.off=1;const hit=b.c===V.cc&&!p.wm,g=hit?3:1;p.len=Math.min(p.wm?14:80,p.len+g);if(!p.wm){note(NOTES[Math.floor(p.len)%8]*(hit?2:1),.09,.035);if(hit){p.ch=.35;tPuff(b.x,1,b.z,10,1);S.stars++}}}
   this.body(p)}
  V.bd=V.bd.filter(b=>!b.off);for(const b of V.bd)b.t+=dt;
  if(go)for(const p of W)if(p.iv<=0&&p.st<=0){let hit=null;for(const o of W)if(o!==p&&!hit)for(let j=0;j<o.sg.length;j++){const s=o.sg[j];if(Math.hypot(s[0]-p.x,s[2]-p.z)<.86&&Math.abs(s[1]-p.y)<.85){hit=o;break}}if(hit)this.bump(S,p,hit)}
  V.ld=A.length>1||V.ph==='end'?[...A].sort((a,b)=>b.len-a.len)[0]:null;
  fit75(V,(V.ph==='end'&&V.wn?[V.wn]:A).map(p=>[clamp(p.x,-13,13),clamp(p.z,-7,7)]),dt,{ax:'z',min:V.ph==='end'?20:25,py:6,px:8})},
 hud(x,w,h,S,V,u,A){const f=26*u,W=f*3.9,X=w/2-W/2;pill75(x,X,6*u,W,f+8*u);ring75(x,X+f*.75,10*u+f/2,f*.36,V.cl/this.TT,4.5*u,V.cl<15?'#ff7a5c':'#ffd23d');
  // eat this colour now: three at once
  const a=X+f*2,b=10*u+f/2,r=f*(.4+(V.ct>11.3?.18*Math.sin((12-V.ct)*4.5):0));x.fillStyle=cl76[V.cc];x.strokeStyle='#fff6e6';x.lineWidth=3*u;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke();nm75(x,3,X+f*3.15,b,f*.95);
  for(const p of A){const[a,b]=GFX.spot(p.x,p.y+3.5,p.z),z=26*u*(1+p.sq*.3);nm76(x,p.len,a,b,z)}if(A.length>1)tag75(x,V,S,4.6)}};

// ---------------- CERES: MUNCH MAZE. Munch every button. Fuzzy lint puffs roll after you. Own moves: hop over a puff, or tangle it in a ball of yarn ----------------
const MW76=17,MH76=9,CS76=2.2,mx76=x=>(x-(MW76-1)/2)*CS76,mz76=z=>(z-(MH76-1)/2)*CS76;
Q76.maze={seed:7,ic:'x7yrn',
 // a brand new maze every time: half of it is knitted at random, the other half is its mirror, and there are no dead ends
 make(){const G=Array.from({length:MH76},()=>Array(MW76).fill(1)),op=(x,z)=>x>0&&z>0&&x<MW76-1&&z<MH76-1&&!G[z][x],st=[[1,1]];G[1][1]=0;while(st.length){const[x,z]=st[st.length-1],o=[[2,0],[-2,0],[0,2],[0,-2]].filter(([a,b])=>x+a>0&&x+a<8&&z+b>0&&z+b<MH76-1&&G[z+b][x+a]);if(!o.length){st.pop();continue}const[a,b]=pick(o);G[z+b/2][x+a/2]=0;G[z+b][x+a]=0;st.push([x+a,z+b])}
  for(let z=1;z<MH76;z+=2)for(let x=1;x<8;x+=2){const c=[[1,0],[-1,0],[0,1],[0,-1]],n=c.filter(([a,b])=>!G[z+b][x+a]).length;if(n<2||R()<.12){const o=c.filter(([a,b])=>G[z+b][x+a]&&x+a>0&&x+a<8&&z+b>0&&z+b<MH76-1);if(o.length){const[a,b]=pick(o);G[z+b][x+a]=0}}}
  for(let z=0;z<MH76;z++)for(let x=0;x<8;x++)G[z][16-x]=G[z][x];
  for(const z of R()<.5?[1,5,7]:[1,3,7])G[z][8]=0;return G},
 fresh(S){const V=S.vs;V.G=this.make();V.bt=[];V.ck=[];for(let z=0;z<MH76;z++)for(let x=0;x<MW76;x++)if(!V.G[z][x])V.bt.push({x,z,c:(x+z)%6,on:1});V.nb=V.bt.length;for(const[x,z]of[[1,1],[15,1],[1,7],[15,7]]){const b=V.bt.find(q=>q.x===x&&q.z===z);if(b)b.ck=1}
  V.sl=0;V.tp=[];const n=Math.min(6,(yR()?2:3)+V.lv);V.pf76=Array.from({length:n},(_,i)=>{const x=i%2?9:7,z=[1,3,5][i%3];return{cx:x,cz:z,tx:x,tz:z,hx:x,hz:z,k:1,d:null,col:['#c9b6e8','#a9c8e8','#e8c0d0','#b9dcc0','#e8d4a8','#c0c0d8'][i],tg:0,hm:0,w:1.2+i*.7,x:mx76(x),z:mz76(z),g:.2+R()*.5}})},
 set(S){const V=S.vs;V.lv=0;V.fz=null;this.fresh(S);V.c={x:0,y:0,z:0,d:32}},
 seat(S,p,i){Object.assign(p,{lvm:S.vs.lv,cx:i%2?9:7,cz:7,tx:i%2?9:7,tz:7,k:1,d:null,want:null,hy:0,vy:0,hc:0,yc:0,iv:2.5,home:0,yaw:0,y:0});p.x=mx76(p.cx);p.z=mz76(p.cz)},
 far(G,A){const D={},Q=[];for(const p of A){const k=p.tx+p.tz*32;if(D[k]==null){D[k]=0;Q.push([p.tx,p.tz])}}for(let i=0;i<Q.length;i++){const[x,z]=Q[i];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=x+a+(z+b)*32;if(!G[z+b]?.[x+a]&&G[z+b]&&D[k]==null){D[k]=D[x+z*32]+1;Q.push([x+a,z+b])}}}return D},
 tick(S,V,dt){const A=V.f,G=V.G,ok=(x,z)=>G[z]&&G[z][x]===0,go=V.ph==='go';if(V.ph==='in'&&V.T>1.1){V.ph='go';V.T=0;nt75([523,659,784],.05,80)}
  V.sl=Math.max(0,V.sl-dt);for(const t of V.tp)t.t+=dt;V.tp=V.tp.filter(t=>t.t<9);
  for(const p of A){if(p.lvm!==V.lv||p.cx==null)this.seat(S,p,A.indexOf(p));p.yc=Math.max(0,p.yc-dt);p.hc=Math.max(0,p.hc-dt);
   if(p.home>0){p.home=Math.max(0,p.home-dt);const k=1-p.home/.8;p.x=p.x0+(mx76(p.cx)-p.x0)*k;p.z=p.z0+(mz76(p.cz)-p.z0)*k;p.y=Math.sin(k*Math.PI)*6;p.ja=p.bo=0;if(!p.home){p.y=0;p.sq=.6;p.iv=2.2}continue}
   const l=Math.hypot(p.ix,p.iz);p.run=0;
   if(go){const ax=Math.abs(p.ix),az=Math.abs(p.iz),a=[Math.sign(p.ix),0],b=[0,Math.sign(p.iz)],W=l<.3?[]:ax>az?[a,...az>.3?[b]:[]]:[b,...ax>.3?[a]:[]];
    // turn round at any moment
    if(p.k<1&&W[0]&&p.d&&W[0][0]===-p.d[0]&&W[0][1]===-p.d[1]){[p.cx,p.tx]=[p.tx,p.cx];[p.cz,p.tz]=[p.tz,p.cz];p.k=1-p.k;p.d=W[0]}
    let mv=dt*(yR()?6.2:7)/CS76;while(mv>0){if(p.k>=1){p.cx=p.tx;p.cz=p.tz;const n=W.find(q=>ok(p.cx+q[0],p.cz+q[1]));if(!n)break;p.d=n;p.tx=p.cx+n[0];p.tz=p.cz+n[1];p.k=0}const s=Math.min(mv,1-p.k);p.k+=s;mv-=s;p.run=1;if(p.k>.999)p.k=1}}
   p.x=mx76(p.cx+(p.tx-p.cx)*p.k);p.z=mz76(p.cz+(p.tz-p.cz)*p.k);if(p.run&&p.d)p.yaw=Math.atan2(p.d[0],p.d[1]);else if(!go)p.yaw=0;
   if(p.ja&&go&&p.y<=0){p.vy=10.5;p.sq=.4;squeak9(p.c,.05)}p.ja=0;p.vy-=27*dt;p.y+=p.vy*dt;if(p.y<=0){p.y=0;p.vy=0}
   if(p.bo&&go){if(p.yc<=0){p.yc=3.5;V.tp.push({x:p.cx,z:p.cz,t:0,col:p.col,by:p.c});nt75([330,247],.05,60);p.sq=.35}else note(190,.06,.025,'triangle')}p.bo=0;
   if(go&&p.y<1.5)for(const b of V.bt)if(b.on&&Math.hypot(mx76(b.x)-p.x,mz76(b.z)-p.z)<.95){b.on=0;V.nb--;S.mu76=((S.mu76||0)+1)%8;note(NOTES[S.mu76],.07,.03);if(b.ck){V.sl=yR()?9:7;p.ch=.6;nt75([523,659,784,1047],.055,60);tPuff(p.x,1,p.z,24,1);S.stars++}}}
  const D=go&&this.far(G,A.filter(p=>!(p.home>0)));
  for(const f of V.pf76){f.tg=Math.max(0,f.tg-dt);f.hm=Math.max(0,f.hm-dt);if(f.hm>0){const k=1-f.hm/1.1;f.x=f.x0+(mx76(f.hx)-f.x0)*k;f.z=f.z0+(mz76(f.hz)-f.z0)*k;f.y=Math.sin(k*3.14)*5;if(!f.hm){f.cx=f.tx=f.hx;f.cz=f.tz=f.hz;f.k=1;f.d=null;f.w=1.5}continue}f.y=0;
   if(go&&(f.w-=dt)<0&&f.tg<=0){let mv=dt*(V.sl>0?2.2:(yR()?3:4.2)+V.lv*.35)/CS76;while(mv>0){if(f.k>=1){f.cx=f.tx;f.cz=f.tz;let o=[[1,0],[-1,0],[0,1],[0,-1]].filter(q=>ok(f.cx+q[0],f.cz+q[1]));const b=o.filter(q=>!f.d||q[0]!==-f.d[0]||q[1]!==-f.d[1]);if(b.length)o=b;const v=q=>D[f.cx+q[0]+(f.cz+q[1])*32]??50;let n;if(V.sl>0)n=o.sort((a,b)=>v(b)-v(a))[0];else if(R()<f.g*(yR()?.6:1)+.25)n=o.sort((a,b)=>v(a)-v(b))[0];else n=pick(o);if(!n)break;f.d=n;f.tx=f.cx+n[0];f.tz=f.cz+n[1];f.k=0}const s=Math.min(mv,1-f.k);f.k+=s;mv-=s;if(f.k>.999)f.k=1}}
   f.x=mx76(f.cx+(f.tx-f.cx)*f.k);f.z=mz76(f.cz+(f.tz-f.cz)*f.k);if(!go)continue;
   for(const t of V.tp)if(!t.off&&t.t>.04&&f.tg<=0&&f.hm<=0&&Math.hypot(mx76(t.x)-f.x,mz76(t.z)-f.z)<1.75){t.off=1;t.t=99;f.tg=yR()?5:3.5;nt75([440,370,311],.05,60);tPuff(f.x,1,f.z,16,1);S.stars++}
   // jumped over one? you land safely
   for(const p of A)if(p.y>=1&&Math.hypot(p.x-f.x,p.z-f.z)<1.5&&V.sl<=0&&f.tg<=0){if(p.iv<.3){p.ch=.4;S.stars++;note(784,.09,.04)}p.iv=Math.max(p.iv,1.1)}
   for(const p of A)if(!(p.home>0)&&Math.hypot(p.x-f.x,p.z-f.z)<1.25&&p.y<1.15){if(V.sl>0||f.tg>0){Object.assign(f,{hm:1.1,x0:f.x,z0:f.z,tg:0});p.ch=.5;S.stars+=2;tPuff(f.x,1,f.z,30,1);nt75([659,880,1175],.055,60);break}else if(p.iv<=0){
     // caught: up you go, back to the start, and a few buttons fall out of your pocket
     Object.assign(p,{home:.8,x0:p.x,z0:p.z,cx:p===A[0]||A.indexOf(p)%2===0?7:9,cz:7,k:1,d:null});p.tx=p.cx;p.tz=p.cz;giggle(p.c&1);nt75([440,330,247],.06,70);tPuff(p.x,1,p.z,22,1);const e=V.bt.filter(b=>!b.on&&!b.ck&&Math.hypot(mx76(b.x)-p.x,mz76(b.z)-p.z)<9);for(let i=0;i<(yR()?0:4)&&e.length;i++){const b=e.splice(ri(e.length),1)[0];b.on=1;V.nb++}break}}}
  if(go&&V.nb<=0){V.ph='pic';V.T=0;for(const p of A)p.ch=3;setTimeout(()=>TM===S&&fanfare(),250)}
  if(V.ph==='pic'&&V.T>2.4){if(V.lv<2){V.lv++;this.fresh(S);S.seed++;V.ph='in';V.T=0;for(const p of A)p.ch=0}else{V.ph='end';V.T=0;for(const p of A)p.ch=99;win75(S,9)}}},
 hud(x,w,h,S,V,u,A){const f=24*u,W=f*5,X=w/2-W/2;pill75(x,X,5*u,W,f+7*u);dr7(x,src7('x8but'),X+6*u,8*u,f);nm76(x,V.nb,X+f*2.05,8*u+f/2,f*1.05);for(let i=0;i<3;i++){x.globalAlpha=i<V.lv||V.ph==='pic'&&i===V.lv||V.ph==='end'?1:.3;dr7(x,src7('x7str'),X+f*(3+i*.6),8*u+f*.16,f*.68)}x.globalAlpha=1;
  if(V.sl>0)ring75(x,w/2+W/2+f*.8,8*u+f/2,f*.4,V.sl/(yR()?9:7),5*u,'#7fb8ff');tag75(x,V,S,3)}};
