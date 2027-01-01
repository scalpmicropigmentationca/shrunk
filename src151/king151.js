// ======== EPISODES (Joe, 1 Jan 2027: "I want different versions", "don't use the same explosion for everything", "play out like the monkey king") ========
// The ring scenes are little episodes now. Two out of three times the Monkey King flies in and wins with a trick, and the bosses end up as friends. The third time it is the scene of the place itself, with its own effect.
// Ideas come from the old novel Journey to the West (1592, it belongs to everybody): the cloud, the staff that grows, the hairs that turn into monkeys, the 72 changes, the eyes that see through a disguise, the palm-leaf fan, the gourd, and being kind. Our own words, pictures and sounds: nothing from any film or series
const KG151=[
 {k:'cloud',l:['Look! The Monkey King on his cloud!','Round and round! So dizzy!'],fx:'swirl'},
 {k:'staff',l:['Grow, staff, grow!','Boing! Over it they go!'],fx:'star'},
 {k:'copy',l:['One hair, twelve little monkeys!','Tickle, tickle! They give up!'],fx:'pop'},
 {k:'bell',l:['72 changes! He is a giant bell!','Bong! Good hiding place!'],fx:'ring'},
 {k:'trick',a:'Free peaches! How nice!',l:['Golden eyes see the trick!','Oops! You found us!'],fx:'light'},
 {k:'fan',l:['The giant palm-leaf fan!','Whoosh! What a wind!'],fx:'leaf'},
 {k:'gourd',l:['Do not say your name!','Into the gourd! And out again!'],fx:'smoke'},
 {k:'kind',l:['Wait! They are only hungry!','Peaches for everybody!'],fx:'heart'}],
// the effect of every place, in the order of SC137
FX151=['leaf','thread','light','pumpkin','splash','smoke','snow','dirt','star','paint','fountain','ring','clock','goo','boom','swirl','pop','night'],
SD151={swirl:['swish',.8],star:['twinkle',1],pop:['pop',1.1],ring:['clack',.6],light:['zap',1.3],leaf:['swish',.6],smoke:['flame',.8],heart:['cheer',1],thread:['bounce',.7],pumpkin:['boom',1.1],splash:['munch',.6],snow:['land',.7],dirt:['stomp',.8],paint:['bonk',1.2],fountain:['swish',1.3],clock:['clack',1.3],goo:['boing',.6],boom:['boom',.9],night:['twinkle',.7]};
// every trick comes once before any comes back, and the next visit goes on where this one stopped
const next151=()=>{const n=PF.ep151=(PF.ep151||0)+1;keep();return n%3===0?null:KG151[(n-Math.floor(n/3)-1)%8]};
const MK151={
 tick(S,V,all,dt){const m=V.mv,K=m.kg,k=K.k,s=m.s;m.t+=dt;const t=m.t,c01=x=>Math.max(0,Math.min(1,x)),sm=(a,b)=>sm137(c01((t-a)/(b-a))),end=8.2;
  for(const p of all){p.ch=Math.max(0,(p.ch||0)-dt);p.sq=Math.max(0,(p.sq||0)-dt*2.6);p.mj=0}
  const ln=t<2?0:t<5.2?1:2;if(ln!==m.ln){m.ln=ln;const l=ln?K.l[ln-1]:K.a||m.q[3];MB137.querySelector('span').textContent=l;if(!mute)say87(l);if(ln===1)fx100('whistle',.4);if(ln===2){fx100('win',.4);for(const p of all)p.ch=2.6}}
  const once=(n,a,f)=>{if(t>=a&&!(m.o1||={})[n]){m.o1[n]=1;f()}},fx=(e,o,y,z)=>MV137.boom(S,V,m,e,o,y,z);
  // the bosses come in. In the disguise they are three baskets of peaches
  for(const b of m.b){b.w+=dt;const i=b.c,d=Math.abs(b.e-b.x);if(t<3.3||k==='bell'||k==='copy'||k==='trick'||k==='kind'){b.e+=(b.x-b.e)*(1-Math.exp(-dt*2.6));b.y=Math.abs(Math.sin(b.w*9))*(d>.4?.5:.06)}b.yw=0;b.rx=0;b.sc=1;b.dg=k==='trick'&&t<4.1;b.out=0;
   const a=c01((t-3.3)/1.7),h=sm(5.2,6.1);
   if(k==='cloud'&&t>3.3){const q=a*Math.PI*6+i*2.1,r=3.4*Math.sin(a*Math.PI)**.5;b.e=s*9.2+Math.cos(q)*r*(a<1?1:0)+(a<1?0:(i-1)*2.4);b.o=-8.6+Math.sin(q)*r*(a<1?1:0);b.y=Math.sin(a*Math.PI)*4.2;b.yw=q+(1-h)*Math.sin(t*7)*.4;b.r0=(1-h)*Math.sin(t*6+i)*.25}
   if(k==='staff'&&t>3.3){const j=c01((t-3.45-i*.12)/.6),j2=c01((t-4.3-i*.12)/.65);b.y=Math.sin(j*Math.PI)*2.6+Math.sin(j2*Math.PI)*4;b.rx=-j2*Math.PI*2;b.e=b.x+s*j2*1.2}
   if(k==='copy'&&t>3.5&&t<5.4){b.y=Math.abs(Math.sin(t*16+i))*.35;b.r0=Math.sin(t*22+i)*.16}else if(k!=='cloud')b.r0=0;
   if(k==='bell'){const u=c01((t-3.5)/.35);if(u>0){b.e+=(s*9.2+(i-1)*.9-b.e)*(1-Math.exp(-dt*9));b.sc=.8}if(t>3.9&&t<5.4)b.out=1;if(t>=5.4)b.r0=Math.sin(t*5+i)*.2*(1-h)}
   if(k==='fan'&&t>3.4){const u=c01((t-3.5-i*.15)/1.5),e=u*u;b.e=b.x+s*13*Math.sin(u*Math.PI)*(u<1?1:0);b.y=Math.sin(u*Math.PI)*3.4;b.yw=e*Math.PI*6;b.r0=-s*Math.sin(u*Math.PI)*1.1}
   if(k==='gourd'&&t>3.4){const u=c01((t-3.5-i*.2)/.5),v=c01((t-5-i*.16)/.55);if(v<=0){b.e=b.x+(s*3.4-b.x)*u;b.y=u*2.6+Math.sin(u*Math.PI);b.sc=1-u*.9;b.out=u>=1;b.yw=u*12}else{b.e=s*3.4+(b.x-s*3.4)*v;b.y=2.6*(1-v)+Math.sin(v*Math.PI)*3;b.sc=.15+.85*v;b.yw=(1-v)*9}}
   // friends now: a bow, and then a happy hop
   if(t>5.9){const q=c01((t-5.9)/.9);b.rx=Math.sin(q*Math.PI)*.55;if(t>6.8)b.y=Math.abs(Math.sin(t*7+i))*.7}}
  // the Monkey King: down from the sky on his cloud, and away again at the end
  {const u=sm(1.9,3.1),g=m.k1||={};g.v=t>1.9?1:0;g.e=-s*15+(s*(k==='cloud'?4.6:2.7)+s*15)*u;g.o=-8.3+(1-u)*3;g.y=13*(1-u)+.95+Math.sin(t*3)*.12;g.r=0;g.sp=0;if(k==='cloud'&&t>3.3&&t<5){const q=(t-3.3)/1.7*Math.PI*6;g.e=s*9.2+Math.cos(q)*5.4;g.o=-8.6+Math.sin(q)*5.4;g.y=1.3;g.r=-q}else if(k==='cloud'&&t>=5){g.e=s*3.6;g.o=-8.3}
   if(k==='bell'&&t>3.4&&t<5.4)g.v=0;if(k==='staff'&&t>3.4&&t<5)g.sp=(t-3.4)*6;const w=c01((t-7.1)/1.1);if(w>0){g.y+=w*w*14;g.e-=s*w*w*8}}
  m.a1=c01((t-3.3)/1.7);
  // one effect, in the right place and only once
  once('in',3.05,()=>{fx100('land',.5);this.small(m,m.k1.e,m.k1.o,.6)});
  if(k==='bell'){once('a',3.4,()=>this.small(m,m.k1.e,m.k1.o,1.4));once('b',3.85,()=>{fx(s*9.2,-8.6,1.4,1.15);m.sk=.45});once('c',5.4,()=>this.small(m,s*9.2,-8.6,2))}
  else if(k==='trick')once('a',4.1,()=>{for(const b of m.b)fx(b.x,b.o,1.2,.85)});
  else if(k==='copy'){once('a',3.35,()=>this.small(m,s*4.5,-8.4,1));once('b',5.2,()=>fx(s*9.4,-8.6,1.6,1))}
  else if(k==='gourd'){once('a',4.45,()=>this.small(m,s*3.4,-8.3,2.8));once('b',5,()=>fx(s*3.4,-8.3,3.2,1))}
  else once('a',{cloud:4.95,staff:4.35,fan:3.6,kind:5.2}[k],()=>fx(s*(k==='fan'?6:9.3),-8.6,k==='kind'?2.4:1.3,1));
  // the crew watches, gets ready and dances with everybody
  MV137.crew(V,m,all,(i,x)=>[x*.72-s*2.4,-8+(i%2)*.7,s*12,-8.5],0);if(t>6)all.forEach((p,i)=>{p.ch=.5;p.mj=Math.abs(Math.sin(t*6+i))*.5});if(t>6)MV137.crew(V,m,all,(i,x)=>[x*.72-s*2.4,-8+(i%2)*.7,s*12,-8.5],0);
  for(const b of m.bm)b.t+=dt;m.bm=m.bm.filter(b=>b.t<(b.d||1.3));m.sk=Math.max(0,(m.sk||0)-dt*.9);
  const sh=(m.sk||0)*Math.sin(t*70)*.5,A=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);let c;
  if(t<1.9)c=A([s*1,-21,2.2,s*6,-8,2.4],[s*2.5,-18,3,s*5,-8,2],sm(0,1.9));else if(t<3.2)c=A([s*3.5,-19,2.2,-s*1,-8,6],[s*3,-16.5,2.4,s*2.2,-8,2.4],sm(1.9,3.1));else if(t<5.4)c=A([s*2.4,-23,4,s*6.2,-8,2.6],[s*4,-21,3.6,s*6.4,-8,2.5],sm(3.2,5.2));else c=A([s*2.2,-18.5,2.5,s*4.4,-8,1.9],[s*1.2,-22,3.4,s*3.6,-8,3],sm(5.4,end));
  m.cm={P:m.L(c[0]+sh*.4,c[1]),h:m.h+c[2]+sh*.5,Q:m.L(c[3],c[4]),lh:m.h+c[5]+sh*.3};{const W=m.W,g=(W.ball?W.H(m.cm.P):W.H(m.cm.P[0],m.cm.P[1]))+.9;if(m.cm.h<g)m.cm.h=g}
  const q=V.c,W=m.W;if(W.ball){q.n=m.R0;q.f=v108.to(m.R0,m.L(0,0));q.h=m.h;q.d=26;q.up=0;q.by=0;q.go=0}else{q.x=m.R0[0];q.z=m.R0[1];q.y=m.h+1.7;q.yw=0;q.pt=.2;q.d=V.kd==='roam'?22:24;q.l=0;q.go=0}
  if(t>end||m.skp){const cb=m.cb;MV137.stop(V);if(W.ball)q.d=8.3;for(const p of all)p.ch=1.2;S.stars+=8;fanfare();cb?.()}},
 // a little puff of cloud: somebody lands, or turns into something
 small(m,e,o,y){m.bm.push({P:m.L(e,o),h:m.h+y,t:0,z:.55,s:m.n++,k:'smoke',d:.9});fx100('pop',.35,.7)}};
