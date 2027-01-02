// ======== DIG & DISCOVER (Joe, 1 Jan 2027: "I want to explore and dig for things")
// A digging spot is hidden near every place of the four big lands, and one near home. Two dig together: one has the yarn shovel, the other the basket and the lantern. Alone, Pom is the other one. A friend with a code has their own job and buttons; when a friend puts the phone down, Pom takes over
// Three layers: soft sand, packed yarn, and a last one that only three squeezes together can crack. No clock, nothing to lose, nothing for sale. What comes out goes into the collection book of everybody who dug
// Afterwards, if you like: little ones sort the basket by color and follow the paw prints, big ones read a map, steps north and steps east. Walking away is always fine
const CO183=[['red','#ff5f6a'],['blue','#4d9fff'],['yellow','#ffd23d'],['green','#5fc46a']],ND183=[6,8,3],ST183=5,
 T183=[['btn','Heart Button',1,'From a very old coat of love.'],['bfl','Flower Button',1,'Five petals, two holes.'],['brb','Rainbow Button',2,'Sewn on with seven threads.'],['ssc','Fan Shell',1,'It opens like a fan.'],['ssp','Spiral Shell',1,'Round and round, like yarn.'],['spl','Pearl Shell',3,'A pearl grows layer by layer.'],['mol','Dibble Mole',1,'Moles dig with their big front paws.'],['wrm','Wiggle Worm',1,'Worms make soil soft and good.'],['bdg','Burrow Badger',2,'Badgers dig their homes, called setts.'],['sgo','Golden Star',2,'Warm from the ground.'],['ssu','Sunny Star',3,'It hums when the sun is up.'],['srb','Star of Deep Yarn',4,'The deepest treasure of all.']];
SET163.dig={n:'Dug Up Treasures',ic:'xcdig',l:T183,y:1};ALL163.push(...T183);
Object.assign(ST104,{scl:1,stp:1});
PT104.push({k:'scl',t:0,n:'Sorting by color',g:'globe',w:'Digging spots in Team Work, Wander, Adventure Village and Forest Nights',h:'Mix up some buttons or blocks. Sort them together into bowls: all the red ones here, all the blue ones there. Then count each bowl.'},{k:'stp',t:1,n:'Maps with steps: north and east',g:'globe',w:'Digging spots in Team Work, Wander, Adventure Village and Forest Nights',h:'Hide something in the yard or a big room. Decide where north is, then give directions: 3 steps north, 2 steps east.'});
Object.assign(CT133,{scl0:['Sorting by Color','can sort things by their color'],stp1:['Map Steps','can follow steps north, south, east and west to find a place']});
const D183=window.D183={
 P:(W,p)=>A137.P(W,p),hu:V=>V.f.filter(p=>!bt20(p.c)&&!NZ.on[p.c]),
 say(V,t){A137.say(V,t)},
 ok(V,W,P,m=1.5){const h=RI137.H(W,P);if(h<W.o.wy+.4||h>8||W.dist(P,W.home)<(V.kd==='woods'?19:12)||W.PL.some(p=>W.dist(p.P,P)<(p.r||7)+m)||![[2,0],[-2,0],[0,2],[0,-2]].every(q=>Math.abs(RI137.H(W,W.at(P,...q))-h)<1.1))return 0;if(W.probe&&W.probe(P).rd<4.5)return 0;if(W.bch){const[s,u]=B194.su(W,W.bch,P);if(s>-62&&s<20&&Math.abs(u)<40)return 0}if(!W.ball&&((V.pt||[]).some(p=>Math.hypot(p.x-P[0],p.z-P[1])<7)||Math.hypot(...P)>W.o.RN-10))return 0;
  if((W.vk||[]).some(q=>W.dist(q,P)<7)||(V.vh||[]).some(v=>W.dist(v.P,P)<9))return 0;if(W.near(P,7).some(q=>W.ball?W.dist(q[0],P)<q[1]+4.2:Math.hypot(q[0]-P[0],q[1]-P[1])<q[2]+4.2))return 0;const so=W.ball?W108.so.map(q=>[q[0],q[1]]):(V.W.so||[]).map(q=>[[q[0],q[1]],q[2]]);return so.every(q=>W.dist(q[0],P)>q[1]+3.6)},
 // one thing at a time: the compass clue, the treasure map and the tall light wait until the digging is over
 busy:V=>{const G=V.d183;return!!(G&&(G.ph||G.cur?.go))},
 mk:(W,id,P)=>({id,P,h:RI137.H(W,P),ly:0,k:0,o:0,b:[],a:0,hit:0}),
 // where they are: always the same spots, one beside every place, one not far from home
 find(V,W,P){const G=V.d183;if(!G.hm){const T=this.ring(V,W,W.home,V.kd==='woods'?24:17,2.2)||this.ring(V,W,W.home,35,2.2)||this.ring(V,W,W.home,53,2.2)||this.ring(V,W,P,16,1);if(T)G.hm=1,G.st.push(this.mk(W,'home',T))}
  W.PL.forEach((p,i)=>{if(p.old||G.seen[i]||W.ball&&Math.abs(p.P[0]-P[0])>.16||W.dist(p.P,P)>85)return;G.seen[i]=1;const T=this.ring(V,W,p.P,(p.r||7)+7+i%4*2,i*2.4);if(T)G.st.push(this.mk(W,'p'+i,T))})},
 ring(V,W,C,d,a){for(let j=0;j<3;j++)for(let i=0;i<14;i++){const t=a+i*.449,T=W.at(C,Math.cos(t)*(d+j*6),Math.sin(t)*(d+j*6));if(this.ok(V,W,T))return T}return null},
 free:V=>!V.ri&&!V.mv&&!V.cm159&&!V.x9?.ps&&!V.x9?.pn&&!(V.kd==='globe'&&V.fl)&&V.ph!=='in'&&!PZ9&&!(V.kd==='woods'&&V.md==='night'),
 // thumbs first: while somebody is digging, both round buttons dig
 pre(S,V){const G=V.d183;for(const p of V.f){if(Math.hypot(p.ix||0,p.iz||0)>.05||p.ja||p.bo)p.i183=S.t;p.q183=0;if(G&&p.s183!=null&&this.free(V)){if(p.ja||p.bo){p.q183=1;p.sq=.5}p.ja=p.bo=0}}},
 kind:i=>i%2?'lan':'shv',
 tick(S,V,W,me,dt){const G=V.d183||={st:[],seen:{},hm:0,t:0,cur:null,lamp:0,pm:null,ph:null,hi:0};G.T=S.t;const P=this.P(W,me),fr=this.free(V);if(this.busy(V)){const q=V.m137;if(q){q.fw7=Math.max(3,q.fw7??6);if(!q.hu)q.nh=Math.max(6,q.nh)}if(W.ball){V.tt=Math.min(V.tt,6);V.ar147=null}}if(!fr){for(const p of V.f)p.s183=null;G.pm=null;G.me=null;return}
  if((G.t-=dt)<0){G.t=.5;this.find(V,W,P)}
  const H=this.hu(V),all=H.length?H:[me];for(const p of all)p.i183??=S.t;
  // who counts: awake, close by, and a thumb on the screen lately. You on this screen always do
  const A=all.filter(p=>p===me||W.dist(this.P(W,p),P)<30&&S.t-p.i183<8);G.n=clamp(A.length,2,4);G.A=A;G.al=A.length<2;
  let c=null,m=15;for(const s of G.st){if(s.dn||s.hid)continue;const d=W.dist(s.P,P);if(d<m){m=d;c=s}if(d<24&&!s.hi){s.hi=1;this.say(V,G.hi++?'Something is buried here!':'Something is buried here! Dig it up together!');nt75([523,659],.05,120)}}
  if(c!==G.cur){G.cur=c;G.lamp=4;for(const p of V.f)p.s183=null}
  if(G.ph)this.after(S,V,W,me,G,A,dt);
  if(c&&!G.ph)this.dig(S,V,W,me,G,c,A,dt);else for(const p of V.f)p.s183=null;
  for(const s of G.st){s.hit=Math.max(0,s.hit-dt);if(!s.hid)s.a=Math.min(1,s.a+dt*2);if(s.o){s.o+=dt;if(s.o>4&&!s.dn){s.dn=1;this.next(S,V,W,me,G,s)}}}
  this.pom(S,V,W,me,G,A,dt);for(const b of G.fly||[])b.t+=dt*1.7;if(G.fly)G.fly=G.fly.filter(b=>b.t<1)},
 seat:(W,c,i)=>W.at(c.P,...[[-2.5,0],[2.5,0],[0,-2.7],[0,2.7]][i]),
 dig(S,V,W,me,G,c,A,dt){const n=G.n,sq=Array.from({length:n},(_,i)=>{const T=this.seat(W,c,i),p=A.find(p=>W.dist(this.P(W,p),T)<1.55);return{i,T,p,pm:0}});
  for(const p of V.f){const s=sq.find(s=>s.p===p);p.s183=s?s.i:null;if(s){if(W.ball){if(!p.run)p.fw=v108.to(p.n,c.P)}else if(Math.hypot(p.ix||0,p.iz||0)<.05)p.yaw=Math.atan2(c.P[0]-p.x,c.P[1]-p.z)}}
  // alone: Pom does the other job. You may pick either one, and trade whenever you like
  if(G.al){const s=sq.find(s=>!s.p&&sq.some(o=>o!==s&&o.p))||null;G.go=s;if(s&&G.pm&&W.dist(G.pm.P,s.T)<1.3)s.pm=1}else G.go=null;
  const full=sq.every(s=>s.p||s.pm);G.full=full;G.sq=sq;if(c.o)return;G.lamp=Math.max(0,G.lamp-dt);if(!full){const w=sq.some(s=>s.p);G.wt=w&&!G.al?(G.wt||0)+dt:0;if(G.wt>4){G.wt=-9;this.say(V,'This needs two! Wait for your friend.')}return}
  if(!c.go){c.go=1;this.say(V,sq[0].p===me?'You have the shovel! Tap to dig!':'You hold the basket and the lantern! Tap to shine!')}
  // the lantern shows the way. It fades slowly and never goes dark
  for(const s of sq)if(s.i%2){if(s.pm)G.lamp=5;else if(s.p.q183){if(G.lamp<3.6)note(880,.1,.04,'sine');G.lamp=5;s.p.ch=.15}}
  if(c.ly<2){for(const s of sq)if(!(s.i%2)){const e=s.p||G.pm;e.w183=(e.w183||0)+dt;e.g183=(e.g183||0)+dt;if(G.lamp<=0){if(!c.dk){c.dk=1;this.say(V,'Too dim! Tap to shine the lantern!')}continue}
    // a tap is a scoop. Somebody who just stands there digs slowly, so a very little one gets there too
    if(s.p?s.p.q183&&e.g183>.16||e.w183>1.7:e.w183>.75){e.w183=0;e.g183=0;this.scoop(S,V,W,G,c,s,e)}}}
  else{for(const s of sq){if(s.p?.q183&&!(s.p.z183>0)){s.p.z183=1.6;note(s.i%2?440:330,.14,.06,'triangle')}}const on=sq.filter(s=>s.p?.z183>0).length;if(G.al){if(on&&!(G.pm.z183>0)){G.pz=(G.pz||0)+dt;if(G.pz>.28){G.pm.z183=1.6;G.pz=0;note(440,.14,.06,'triangle')}}}
   c.hearts=sq.map(s=>(s.p||G.pm)?.z183>0);if(c.hearts.every(v=>v)){for(const s of sq)(s.p||G.pm).z183=0;c.k++;c.hit=.5;fx100('clack',.6);V.sh98=Math.max(V.sh98||0,.07);A137.puff(V,W,c.P,.9,16);if(!mute)say87(['One!','Two!','Three!'][c.k-1]);if(c.k>=3)this.open(S,V,W,me,G,c,A)}
   else if(on&&!G.al&&(c.al=(c.al||0)+dt)>1.5){c.al=-8;this.say(V,'Squeeze at the same time!')}else if(!on)c.al=Math.min(0,c.al||0)}
  for(const p of[...V.f,G.pm])if(p&&p.z183>0)p.z183-=dt},
 scoop(S,V,W,G,c,s,e){c.k++;c.hit=.3;e.s8183=.3;s.p&&(s.p.ch=.12);nz52(.08,.08,c.ly?700:1400);note(c.ly?210:280+c.k*12,.07,.04,'triangle');A137.puff(V,W,c.P,.5,c.ly?7:9);
  if(c.k%2===0){const L=G.cl||=shuf(CO183.map((_,i)=>i)).slice(0,yR()?2:3),b=L[c.b.length<L.length*2?c.b.length%L.length:ri(L.length)];c.b.push(b);(G.fly||=[]).push({b,t:0,P:c.P,Q:this.seat(W,c,1)});setTimeout(()=>{if(TM===S&&V.d183===G){note(523+c.b.length*40,.1,.05);if(!mute&&!c.o)say87(String(c.b.length))}},420)}
  if(c.k>=ND183[c.ly]){c.ly++;c.k=0;fx100('pop',.5);A137.puff(V,W,c.P,.8,26);this.say(V,c.ly===1?'Now packed yarn! Keep digging!':'The last layer! Squeeze together, three times!')}},
 // what is inside: one that the diggers do not have yet
 open(S,V,W,me,G,c,A){c.o=.01;const nd=T183.filter(q=>A.some(p=>!own163(p.c)[q[0]]));let q=null;if(nd.length){let r=R()*nd.reduce((a,x)=>a+WT163[x[2]],0);q=nd[0];for(const x of nd)if((r-=WT163[x[2]])<=0){q=x;break}}c.f=q?q[0]:T183[ri(12)][0];
  // a minus sign in the book: dug up, so it does not use up the presents of the day
  for(const p of A){if(q)own163(p.c)[q[0]]||=-dk163();const g=bk104(p.c).g;g.bt183=(g.bt183||0)+c.b.length;p.ch=1.6}keep();S.stars+=q?q[2]*3:8;A137.puff(V,W,c.P,1.4,44);(q&&q[2]>2?fanfare:()=>nt75([523,659,784,1047],.055,80))();
  if(q){card158(q[1]+'!','★'.repeat(q[2])+'  '+RN163[q[2]],'xc'+q[0]);say87(q[1]+'! '+q[3])}else{tell101('xAsta','8 stars!');say87('You have every treasure! Here are eight stars.')}},
 // ---- afterwards
 next(S,V,W,me,G,c){G.cur=null;const b=c.b;G.P0=c.P;G.bk=b.slice();G.cl=null;G.n0=b.length;if(yR()&&this.bowls(V,W,G,c)){G.ph='sort';G.w=0;G.cc=G.bk[0];this.say(V,`${b.length} buttons! Put the ${CO183[G.cc][0]} ones in the ${CO183[G.cc][0]} bowl!`)}else this.way(S,V,W,me,G)},
 bowls(V,W,G,c){const cs=[...new Set(c.b)],l=[];for(let i=0;i<40&&l.length<cs.length;i++){const a=i*.785+(i>>3)*.25,d=[6.2,7.4,8.6,6.2,7.4][i>>3],T=W.at(c.P,Math.sin(a)*d,Math.cos(a)*d);if(RI137.H(W,T)>W.o.wy+.3&&Math.abs(RI137.H(W,T)-c.h)<1.6&&l.every(q=>W.dist(q.P,T)>5.6)&&!W.near(T,5).some(q=>W.ball?W.dist(q[0],T)<q[1]+(i>23?1.2:2.6):Math.hypot(q[0]-T[0],q[1]-T[1])<q[2]+(i>23?1.2:2.6)))l.push({P:T,c:cs[l.length],n:0})}G.bw=l;return l.length===cs.length},
 end(V,W,G,t){if(G.nx&&!G.nx.hi)G.st=G.st.filter(s=>s!==G.nx);G.ph=null;G.nx=null;G.bw=null;G.bk=null;G.pt=null;if(t)this.say(V,t)},
 near(W,A,T,r,G){return A.filter(p=>W.dist(this.P(W,p),T)<r).length+(G.al&&G.pm&&W.dist(G.pm.P,T)<r?1:0)},
 after(S,V,W,me,G,A,dt){const P=this.P(W,me);if(W.dist(P,G.P0)>62||V.ri){this.end(V,W,G);return}
  if(G.ph==='sort'){for(const b of G.bw){const at=A.some(p=>W.dist(this.P(W,p),b.P)<2.1);if(!at){b.in=0;b.tk=0;continue}
    if(b.c!==G.cc){if(!b.in&&!b.n){b.in=1;G.w++;b.sh=.5;fx100('tap',.4);this.say(V,`This bowl is ${CO183[b.c][0]}. The ${CO183[G.cc][0]} buttons go in the ${CO183[G.cc][0]} bowl.`)}continue}
    // both bring the basket
    if(this.near(W,A,b.P,4.2,G)<Math.min(2,G.n)){b.w=(b.w||0)+dt;if(b.w>3&&!G.al){b.w=-9;this.say(V,'Bring the basket together!')}continue}
    b.tk=(b.tk||0)+dt;if(b.tk<.5)continue;b.tk=0;const i=G.bk.indexOf(b.c);if(i<0)continue;G.bk.splice(i,1);b.n++;note(440+b.n*55,.12,.06);b.hp=.3;if(!mute)say87(String(b.n));
    if(!G.bk.includes(b.c)){if(G.bk.length){G.cc=G.bk[0];setTimeout(()=>TM===S&&G.ph==='sort'&&this.say(V,`Now the ${CO183[G.cc][0]} ones!`),700)}else{mark104('scl',G.w===0);S.stars+=5;fanfare();for(const p of A)p.ch=1.4;const l=G.bw.map(q=>q.n+' '+CO183[q.c][0]);this.say(V,l.join(' and ')+`. That makes ${G.n0}!`);G.ph='wait';G.wt2=3.4}}}
   for(const b of G.bw||[]){b.sh=Math.max(0,(b.sh||0)-dt);b.hp=Math.max(0,(b.hp||0)-dt)}return}
  if(G.ph==='wait'){if((G.wt2-=dt)<0)this.way(S,V,W,me,G);return}
  const nx=G.nx;if(!nx)return;
  if(G.ph==='paw'){const q=G.pt[G.pi];if(q&&W.dist(P,q.P)<2.3){q.on=1;G.pi++;note(440+G.pi*40,.1,.05);if(!mute)say87(String(G.pi))}for(const q of G.pt.slice(G.pi))if(W.dist(P,q.P)<1.6){G.pt.slice(0,G.pt.indexOf(q)+1).forEach(z=>z.on=1);G.pi=G.pt.indexOf(q)+1;break}}
  else{const[e,o]=W.rel(G.P0,P),x=e/ST183,y=o/ST183,i=Math.round(x),j=Math.round(y),k=i+','+j;G.at=[i,j];G.xy=[x,y];
   const[a,b]=G.m;if(k!==G.nd&&Math.hypot(x-i,y-j)<.34){G.nt=(G.nt||0)+dt;if(G.nt>.3){G.nt=0;const o0=(G.nd||'0,0').split(',').map(Number),bad=(v,t)=>t>0?v<0||v>t:t<0?v>0||v<t:v!==0,dx=i-o0[0],dy=j-o0[1];G.nd=k;G.tn=0;
     if(bad(i,a)||bad(j,b)){if(Math.abs(i-a)+Math.abs(j-b)>Math.abs(o0[0]-a)+Math.abs(o0[1]-b)){G.w++;fx100('tap',.4);this.say(V,this.why(i,j,a,b))}}
     else{note(440+Math.hypot(i,j)*60,.11,.05);const t=dy?(j>0?'North ':'South ')+Math.abs(j):dx?(i>0?'East ':'West ')+Math.abs(i):'';if(t&&!mute)say87(t+(dy&&j===b&&i!==a?`! Now ${a>0?'east':'west'}.`:''))}}}else G.nt=0;
   G.tn=(G.tn||0)+dt;G.hl=G.w>1||G.tn>14}
  // the last steps together: then it shows itself
  const d=W.dist(P,nx.P);if(d<(G.ph==='paw'?4.5:2.6)){if(this.near(W,A,nx.P,8,G)>=Math.min(2,G.n)){nx.hid=0;nx.hi=1;nx.a=0;if(G.ph==='map')mark104('stp',G.w===0);S.stars+=5;for(const p of A)p.ch=1.2;A137.puff(V,W,nx.P,1,40);nt75([523,659,784,1047],.05,80);this.say(V,G.ph==='map'?'You read the map! Dig here!':`${G.pt.length} paw prints! Dig here!`);G.nx=null;this.end(V,W,G)}else if((G.w2=(G.w2||0)+dt)>2){G.w2=-8;this.say(V,'Here it is! Wait for your friend.')}}},
 why(i,j,a,b){const N=(v,p,n)=>v>0?p:n;if(b&&j&&Math.sign(j)!==Math.sign(b)||!b&&j)return`That way is ${N(j,'north','south')}. ${b?`The map says ${N(b,'north','south')}: the other way.`:`Look at the map again.`}`;if(a&&i&&Math.sign(i)!==Math.sign(a)||!a&&i)return`That way is ${N(i,'east','west')}. ${a?`The map says ${N(a,'east','west')}: the other way.`:`Look at the map again.`}`;
  if(Math.abs(j)>Math.abs(b))return`That is ${Math.abs(j)} steps ${N(b,'north','south')}. The map says ${Math.abs(b)}. Go back one.`;return`That is ${Math.abs(i)} steps ${N(a,'east','west')}. The map says ${Math.abs(a)}. Go back one.`},
 // the way to the next spot: paw prints to follow and count, or a map with steps. Only over dry, gentle ground
 way(S,V,W,me,G){const P0=G.P0,dry=Q=>{const h=RI137.H(W,Q);return h>W.o.wy+.35&&h<9&&!W.near(Q,2).some(q=>W.ball?W.dist(q[0],Q)<q[1]+.6:Math.hypot(q[0]-Q[0],q[1]-Q[1])<q[2]+.6)},clr=T=>G.st.every(s=>s.dn?W.dist(s.P,T)>6:W.dist(s.P,T)>12),mk=T=>{const s=this.mk(W,'n'+(G.q=(G.q||0)+1),T);s.hid=1;G.st.push(s);G.nx=s};G.bw=null;G.w=0;G.nd=null;G.tn=0;G.hl=0;
  if(yR()){for(let t=0;t<40;t++){const a=R()*6.283,n=6+ri(4),l=[];for(let i=1;i<=n;i++){const b=a+Math.sin(i*.9)*.16;l.push(W.at(P0,Math.cos(b)*i*3,Math.sin(b)*i*3))}const T=l[n-1];if(l.every((q,i)=>i<1||dry(q))&&this.ok(V,W,T)&&clr(T)){mk(T);G.pt=l.map((P,i)=>({P,on:0,f:EE191.to(W,i?l[i-1]:P0,P)}));G.pi=0;G.ph='paw';this.say(V,'Paw prints! Follow them and count!');return}}}
  else{const c=[];for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const n=Math.abs(a)+Math.abs(b);if(a&&b&&n>2&&n<7)c.push([a,b,(a>0?0:1)+(b>0?0:1)+R()*1.5])}c.sort((x,y)=>x[2]-y[2]);for(const[a,b]of c){const L=(x,y)=>W.at(P0,x*ST183,y*ST183),T=L(a,b);let g=1;for(let j=1;j<=Math.abs(b)&&g;j++)g=dry(L(0,Math.sign(b)*j));for(let i=1;i<Math.abs(a)&&g;i++)g=dry(L(Math.sign(a)*i,b));if(g&&this.ok(V,W,T)&&clr(T)){mk(T);G.m=[a,b];G.at=[0,0];G.xy=[0,0];G.ph='map';this.say(V,`A map! ${Math.abs(b)} step${Math.abs(b)>1?'s':''} ${b>0?'north':'south'}, then ${Math.abs(a)} step${Math.abs(a)>1?'s':''} ${a>0?'east':'west'}.`);return}}}
  this.end(V,W,G,'More treasures are buried near every town. Go and look!')},
 // Pom: comes when somebody has to dig alone, holds the other tool, carries the basket along, and hops away again
 pom(S,V,W,me,G,A,dt){const c=G.cur,want=G.al&&(G.ph||c&&W.dist(this.P(W,me),c.P)<12),P=this.P(W,me);if(!want){if(G.pm&&!W.ball)A137.puff(V,W,G.pm.P,1,12);G.pm=null;return}
  const q=G.pm||={P:W.ball&&V.pal?V.pal.n:W.at(P,-1.8,-1.4),f:EE191.f0(W,P,0),a:0,w:0};q.a=Math.min(1,q.a+dt*3);q.w+=dt;let T=G.go&&!G.ph?G.go.T:null,r=.12;if(!T){const o=c&&!G.ph?c.P:null;if(o){T=this.seat(W,c,1);r=.5}else{T=P;r=2.1}}
  const d=W.dist(q.P,T);q.run=0;if(d>26){q.P=W.at(P,-1.8,-1.4);A137.puff(V,W,q.P,1,14)}else if(d>r){const f=EE191.to(W,q.P,T),v=Math.min(d-r+.02,dt*clamp(3+d*1.9,5,13));[q.P,q.f]=RI137.go(W,q.P,f,v);q.run=d>r+.4}else if(c&&!G.ph&&W.dist(q.P,c.P)>.4)q.f=EE191.to(W,q.P,c.P);q.h=Math.max(RI137.H(W,q.P),W.o.wy-.2);if(q.s8183>0)q.s8183-=dt;
  if(W.ball&&V.pal){const k=V.pal;k.n=q.P;k.h=q.h;k.fw=q.f;k.on=1;k.vt=[0,0,0];k.run=q.run}},
 tip(V){const G=V.d183;if(!G||!this.free(V))return null;const c=G.cur;if(c&&!G.ph&&!c.o){if(!G.sq?.some(s=>s.p===G.me))return null;if(!G.full)return G.al?null:'This needs two!';return c.ly>1?'Squeeze together!':G.me.s183%2?G.lamp<2.5?'Tap: shine!':null:c.k<3&&!c.ly?'Tap to dig!':null}return null},
 hud(x,w,h,S,V,u){const G=V.d183,W=V.W.big;if(!G||!W||!this.free(V))return;G.me=me137(V);const top=(V.kd==='globe'?74:V.kd==='roam'?46:98)*u,c=G.cur,at=(P,y)=>GFX.spot(...B193.pt(V,W,P,RI137.H(W,P)+y));
  if(c&&!G.ph&&!c.o&&G.sq?.some(s=>s.p)){const[a0,b0]=at(c.P,2.7),a=clamp(a0,w*.3,w*.7),b=clamp(b0,(top+40*u),h*.62),n=ND183[c.ly];for(let i=0;i<3;i++){const X=a+(i-1)*26*u,f=i<c.ly?1:i===c.ly?c.k/n:0;x.fillStyle=f>=1?'#ffd23d':'#5a2f58d0';x.beginPath();x.arc(X,b,9*u,0,7);x.fill();ring75(x,X,b,9*u,f,3.6*u)}
   if(c.ly>1)(c.hearts||[]).forEach((v,i)=>word87(x,'♥',a+(i-(G.n-1)/2)*34*u,b-27*u,v?30*u:25*u,v?'#ff6f8f':'#fff6e690'))}
  const pill=(W0,H0)=>{RR('#5a2f58f2',w/2-W0/2,top,W0,H0,H0/2);sewn13(x,w/2-W0/2,top,W0,H0,H0/2,'#fff6e6b0')};
  if(G.ph==='sort'){const W0=(G.bk.length*25+62)*u;pill(W0,42*u);dr7(x,src7('dg183b'),w/2-G.bk.length*12.5*u-25*u,top+3*u,36*u);[...G.bk].sort((a,b)=>(a===G.cc?0:1+a)-(b===G.cc?0:1+b)).forEach((b,i)=>{const X=w/2+(i-G.bk.length/2+.5)*25*u+16*u,Y=top+21*u,f=b===G.cc;x.globalAlpha=f?1:.55;x.fillStyle=CO183[b][1];x.beginPath();x.arc(X,Y,(f?11:8.5)*u,0,7);x.fill();x.fillStyle='#2a104a90';for(const s of[-3,3]){x.beginPath();x.arc(X+s*u,Y,1.8*u,0,7);x.fill()}x.globalAlpha=1})}
  if(G.ph==='map'){const[a,b]=G.m,q=[[b>0?'N':'S',Math.abs(b),b>0?G.at[1]:-G.at[1]],[a>0?'E':'W',Math.abs(a),a>0?G.at[0]:-G.at[0]]],L=q.map(v=>34+v[1]*21),T=L[0]+L[1]+26,W0=(T+34)*u;pill(W0,42*u);let X=w/2-T*u/2;q.forEach(([l,n,k],i)=>{x.fillStyle=l==='N'?'#ff8fa0':'#ffd98a';x.beginPath();x.arc(X+14*u,top+21*u,14*u,0,7);x.fill();word87(x,l,X+14*u,top+22*u,20*u,'#3a1f48',null);for(let j=0;j<n;j++){const Z=X+(41+j*21)*u;x.fillStyle=j<k?'#8fe08a':'#fff6e640';x.beginPath();x.arc(Z,top+21*u,7.5*u,0,7);x.fill();x.lineWidth=2*u;x.strokeStyle='#fff6e6';x.stroke()}X+=(L[i]+26)*u})}
  const t=this.tip(V);if(t)Q76.mount.tip(x,w,V.kd==='woods'||V.kd==='ville'?h-62*u:h,u,t)},
 ic(V){const G=V?.d183,m=V&&me137(V);return G&&m&&m.s183!=null&&this.free(V)?m.s183%2?'dg183l':'dg183s':null}};
{const t0=A137.tick;A137.tick=function(S,V,dt){t0.call(this,S,V,dt);const W=V.W?.big,me=me137(V);if(W&&V.vh&&me&&!(!W.ball&&me.x>1500))try{D183.tick(S,V,W,me,dt)}catch(e){console.error('dig',e)}};
 for(const k of['globe','roam','ville','woods']){const o=Q76[k],t1=o.tick,h1=o.hud,d=Object.getOwnPropertyDescriptor(o,'ic');o.tick=function(S,V,dt){D183.pre(S,V);return t1.call(this,S,V,dt)};o.hud=function(x,w,h,S,V,u,A){const r=h1.call(this,x,w,h,S,V,u,A);if(!V.mv)try{D183.hud(x,w,h,S,V,u)}catch(e){console.error('dig',e)}x.textAlign='start';x.textBaseline='alphabetic';return r};Object.defineProperty(o,'ic',{configurable:true,enumerable:true,get(){return D183.ic(TM?.vs)||(d.get?d.get.call(o):d.value)}})}
 // spots you have seen are on both maps
 const m0=D190.map;D190.map=function(x,V,L,proj,see,S0,all){for(const s of V.d183?.st||[])if(s.hi&&!s.dn&&!s.hid){const a=proj(s.P),z=S0*(all?.9:1.3);if(see(a))dr7(x,src7('dg183s'),a[0]-z/2,a[1]-z/2,z)}return m0.call(this,x,V,L,proj,see,S0,all)}}
