// ======== THE MOVIE (Joe, 1 Jan 2027: "you just stand there at the circle ring and it completes the task for you ... like they're playing a character in the movie ... explosions and defeats ... all they have to do is make it to the next ring").
// Every place has a gold ring. Stand in it, it fills up, and a scene plays by itself: trouble stomps in, the crew does something brave, it goes up in a cloud of yarn, and they walk away from it without looking back.
// Robots only come undone and tumble off. Finding the way to the next ring is still the game: in Team Work the clue and the compass say where. The old jobs for two are kept in the code (archived), not used
// what flies, where it comes from (crew, sky, house, roll, up), how many, and the three lines
const SC137=[
 ['pin','house',5,'Robots! They want the windmill!','Spin it faster!','Blown away!'],
 ['bl108','roll',1,'Robots! Protect the mushroom house!','Roll the giant yarn ball!','Strike!'],
 ['beam','house',3,'Robots on the beach!','Light it up!','Too bright for them!'],
 ['pum','crew',4,'Robots in the pumpkins!','Pumpkin cannon, ready!','Boom! Pumpkin pie!'],
 ['bal','sky',6,'Robots at the balloons!','Drop the water balloons!','Splash!'],
 ['tea','up',3,'Robots want our tea!','Careful, it is hot!','Whoosh!'],
 ['sno','roll',1,'Snow robots!','Here comes the big one!','Brrr! Bye bye!'],
 ['rd108','sky',1,'Robots at the tree house!','Pull up the giant radish!','Squish!'],
 ['str','crew',7,'Robots on the bridge!','Arrows up! Aim!','What a shot!'],
 ['pai','crew',6,'Robots on our street!','Paint them pretty!','Much better!'],
 ['fis','sky',7,'Robots on the rock!','Sea lions, now!','Fish for everybody!'],
 ['tro','roll',1,'Robots on the tracks!','Ding ding! Full speed!','Next stop: the sky!'],
 ['clo','sky',3,'Robots stopped the clock!','Ring the big bell!','Right on time!'],
 ['mar','crew',7,'Robots at the camp!','Marshmallows, fire!','Sticky!'],
 ['can','house',4,'Robots at the castle!','Load the cannons!','The castle is safe!'],
 ['piz','crew',5,'Robots want our pizza!','Extra large, coming up!','Delivered!'],
 ['bob','house',9,'Robots at the boba stand!','Shake it! Pop it!','Bo-ba-boom!'],
 ['str','sky',9,'Robots from the sky!','Call the falling stars!','Good night, robots!']],
 BO137=['str','sky',12,'Captain Snag! He took all the light!','Everybody together! Now!','Captain Snag is all unraveled!'];
const MV137={
 // k: what kind of place, L: a little map of the spot (right, away) with the house in the middle and the ring at [0,-8]
 go(S,V,W,L,k,cb,boss){const q=boss?BO137:SC137[k],R0=L(0,-8);V.mv={t:0,W,L,k,q,cb,boss,R0,h:W.ball?W.H(R0):W.H(R0[0],R0[1]),bm:[],sh:[],b:[],n:0,ln:-1,slo:1};const m=V.mv,n=boss?1:3,s=R()<.5?-1:1;m.s=s;
  for(let i=0;i<n;i++)m.b.push({e:s*(22+i*2.6),o:-8.6+(i-(n-1)/2)*2.3,x:s*(boss?8.5:7.2+i*2.5),y:0,z:boss?2.6:1.15+(i===1?.35:0),c:i,r:0,rx:0,st:0,w:i*1.7});
  document.body.classList.add('mv137');MB137.hidden=false;BM137.close();fx100('roar',.5,1.2);if(W.ball){V.dn8=null}},
 P(m,e,o){return m.L(e,o)},
 boom(S,V,m,e,o,y,z=1){m.bm.push({P:m.L(e,o),h:m.h+y,t:0,z,s:m.n++});V.sh98=.35;m.sk=.4*z;fx100('boom',Math.min(.75,.45+z*.2),1.15-z*.15);const W=m.W;A137.puff(V,W,m.L(e,o),y+1,Math.round(18+z*14))},
 // where the crew stands: shoulder to shoulder, looking at e,o
 crew(V,m,all,f,run){const n=all.length;all.forEach((p,i)=>{const[e,o,te,to]=f(i,(i-(n-1)/2)*Math.min(1.9,11/n),n),P=m.L(e,o),T=m.L(te,to),W=m.W;if(W.ball){p.n=P;p.h=W.H(P)+(p.mj||0);p.fw=v108.to(P,T);p.vt=[0,0,0]}else{p.x=P[0];p.z=P[1];p.y=W.H(P[0],P[1])+(p.mj||0);p.yaw=Math.atan2(T[0]-P[0],T[1]-P[1]);p.vx=p.vz=0;p.v84=run?6:0}p.vy=0;p.on=p.mj>0.05?0:1;p.run=run?1:0;p.sp8=run?6:0;p.wet=p.swm=p.cb=0;p.dn=0;p.ja=p.bo=p.ro=0;p.jb=0})},
 tick(S,V,all,dt0){const m=V.mv,q=m.q,sm=(a,b)=>sm137((m.t-a)/(b-a));let dt=dt0*(m.t>4.15&&m.t<4.75?.38:1);m.t+=dt;const t=m.t,big=m.boss?1.5:1,end=m.boss?8.6:7.2;for(const p of all){p.ch=Math.max(0,(p.ch||0)-dt);p.sq=Math.max(0,(p.sq||0)-dt*2.6);p.mj=0}
  const ln=t<1.9?0:t<4.3?1:2;if(ln!==m.ln){m.ln=ln;MB137.querySelector('span').textContent=q[3+ln];if(!mute)say87(q[3+ln]);if(ln===1){fx100('ready',.5);for(const p of all)p.ch=1.1}}
  // 1. here comes trouble
  for(const b of m.b){b.w+=dt;if(!b.hit){const o=Math.abs(b.e);b.e+=(b.x-b.e)*(1-Math.exp(-dt*(t<1.9?2.6:6)));b.y=Math.abs(Math.sin(b.w*(m.boss?5:9)))*(Math.abs(b.e-b.x)>.4?.5:.1);if(m.boss&&t<1.7&&(b.sp=(b.sp||0)-dt)<0){b.sp=.45;fx100('stomp',.6);m.sk=.25}}else{b.ht+=dt;b.e+=b.ve*dt;b.y+=b.vy*dt;b.vy-=(m.boss?15:19)*dt;b.rx+=b.vr*dt;b.r+=b.vr*.7*dt;if(b.y<-3)b.out=1}}
  // 2. the crew gets ready, 3. and lets go
  const T0=3,G=q[2],gap=Math.min(.22,1.15/G),mid=m.b[Math.min(1,m.b.length-1)],fl=q[1]==='roll'?1.25:q[1]==='sky'?.75:q[1]==='up'?.5:.6;
  if(t>=T0)while(m.fi===undefined||m.fi<G&&t>=T0+m.fi*gap){m.fi=(m.fi||0);const i=m.fi++,b=m.b[i%m.b.length],te=b.x+(R()-.5)*(G>3?2:.2),to=b.o+(R()-.5)*(G>3?1.2:0),n=all.length,c=(i%n-(n-1)/2)*Math.min(1.9,11/n),f=q[1]==='crew'?[c*.5,-8,1.6]:q[1]==='house'?[0,-.5,5.5]:q[1]==='sky'?[te-m.s*7,to+3,21]:q[1]==='up'?[te,to,-1.2]:[-m.s*16,-8.7,1.4];m.sh.push({f,to:[te,to,q[1]==='up'?6:1.3*b.z],t:0,d:fl,b,i});fx100(q[1]==='sky'?'swish':q[1]==='roll'?'rocket':'cannon',.45,.85+i%4*.1);const p=all[i%n];p.sq=.5;if(q[1]==='crew')p.ch=.35}
  for(const s of m.sh){s.t+=dt;const u=Math.min(1,s.t/s.d);s.u=u;if(u>=1&&!s.x){s.x=1;const b=s.b,l=m.sh.filter(z=>z.x).length>=G||!m.boss&&m.sh.filter(z=>z.b===b&&!z.x).length===0&&m.fi>=Math.min(G,m.b.length);this.boom(S,V,m,s.to[0],s.to[1],s.to[2]*.5,.7);if(l)for(const z of m.boss||G<3||m.sh.filter(z=>z.x).length>=G?m.b:[b])if(!z.hit){z.hit=1;z.ht=0;z.ve=m.s*(4+R()*5);z.vy=m.boss?15:11+R()*4;z.vr=(R()<.5?-1:1)*(5+R()*5);this.boom(S,V,m,z.e,z.o,1.2*z.z,big);fx100('whack',.6)}}}
  // 4. do not look back
  const walk=t>4.9;if(walk&&!m.w1){m.w1=1;fx100('win',.4)}if(walk&&t>5.5+(m.bg||0)*.42&&(m.bg||0)<(m.boss?6:3)){m.bg=(m.bg||0)+1;this.boom(S,V,m,(R()-.5)*15+m.s*3,-3.5-R()*3,2+R()*2,1.5)}
  const gun=q[1]==='crew'||q[1]==='roll';
  if(walk)this.crew(V,m,all,(i,x)=>[x,-9-(t-4.9)*2.1-(i%2)*.5,x*1.1,-40],1);else if(t<1.9)this.crew(V,m,all,(i,x)=>[x*.8,-8+(i%2)*.7,m.s*12,-8.5],0);else{all.forEach((p,i)=>{p.mj=t>T0&&t<T0+.75?Math.sin((t-T0)/.75*Math.PI)*1.3:0});this.crew(V,m,all,(i,x)=>t<T0-.15?[x,-8-(i%2)*.5,x*1.2+m.s*1.5,-30]:[x*.8,-8+(i%2)*.7,m.s*12,-8.5],0)}
  for(const b of m.bm)b.t+=dt;m.bm=m.bm.filter(b=>b.t<1.3);m.sk=Math.max(0,(m.sk||0)-dt*.9);
  // the camera: five shots, always looking toward the house
  const sh=(m.sk||0)*Math.sin(t*70)*.5,A=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),z=m.boss?1.55:1;let c;
  if(t<1.9)c=A([m.s*1,-21*z,2.2,m.s*6,-8,2.4*z],[m.s*2.5,-18*z,3,m.s*5,-8,2*z],sm(0,1.9));else if(t<2.95)c=A([m.s*2.2,-15,1.2,0,-8,1.9],[m.s*1,-13.6,1.5,0,-8,1.8],sm(1.9,2.95));else if(t<4.9)c=A([m.s*1.5,-23*z,4.2,m.s*3,-7,3],[m.s*4.5,-20.5*z,3.4,m.s*5.5,-7,2.6*z],sm(2.95,4.7));else c=A([m.s*1.6,-18.5,1.1,0,-6,2.6],[0,-22.5,1.5,0,-6,3.4],sm(4.9,end));
  m.cm={P:m.L(c[0]+sh*.4,c[1]),h:m.h+c[2]+sh*.5,Q:m.L(c[3],c[4]),lh:m.h+c[5]+sh*.3};{const W=m.W,g=(W.ball?W.H(m.cm.P):W.H(m.cm.P[0],m.cm.P[1]))+.9;if(m.cm.h<g)m.cm.h=g}
  // the game's own camera waits behind the crew
  const k=V.c,W=m.W;if(W.ball){k.n=m.R0;k.f=v108.to(m.R0,m.L(0,0));k.h=m.h;k.d=26;k.up=0;k.by=0;k.go=0}else{k.x=m.R0[0];k.z=m.R0[1];k.y=m.h+1.7;k.yw=0;k.pt=.2;k.d=V.kd==='roam'?22:24;k.l=0;k.go=0}
  if(t>end||m.skp){const cb=m.cb;this.stop(V);if(W.ball){k.d=8.3}for(const p of all)p.ch=1.2;S.stars+=m.boss?25:8;fanfare();cb?.()}},
 stop(V){if(!V?.mv)return;V.mv=null;document.body.classList.remove('mv137');MB137.hidden=true}};
const MB137=(()=>{const o=document.createElement('div');o.id='mv137';o.hidden=true;o.innerHTML='<i></i><i class="b"><span></span></i><button aria-label="Skip">▸▸</button>';$('dash').append(o);o.querySelector('button').onclick=e=>{e.stopPropagation();const m=TM?.vs?.mv;if(m&&m.t>.6)m.skp=1};const c=document.createElement('style');c.textContent=`#mv137{position:absolute;inset:0;z-index:30;pointer-events:none}#mv137[hidden]{display:none}#mv137 i{position:absolute;left:0;right:0;top:0;height:11%;background:#180c1e;animation:mv137a .35s both;font-style:normal}#mv137 i.b{top:auto;bottom:0;height:15%;animation-name:mv137b;display:flex;align-items:center;justify-content:center}#mv137 span{color:#ffe9b0;font:800 clamp(18px,5.6vmin,30px)/1.1 'Baloo 2',ui-rounded,sans-serif;text-align:center;padding:0 74px}@keyframes mv137a{from{transform:translateY(-100%)}}@keyframes mv137b{from{transform:translateY(100%)}}#dash #mv137 button{position:absolute;right:max(12px,var(--sr));bottom:2.2%;left:auto;top:auto;width:58px;height:44px;border:0;border-radius:16px;background:#fff6e630;color:#ffe9b0;font:800 20px 'Baloo 2',sans-serif;pointer-events:auto;margin:0;padding:0;box-shadow:none}body.mv137 #dash :is(#w4,#mm137,#iv68,#sw79,#fb77){visibility:hidden!important}`;document.head.append(c);return o})();
// ---- rings at every place of the big land
const RG137={
 L:(W,p)=>(e,o)=>W.at(p.P,e,o),
 tick(S,V,W,q,me,all,dt,busy){if(q.hu?.o)return;let b=null,m=40;if(!busy)for(const p of W.PL){if(p.old||q.dn7?.has(p.id))continue;if(Math.abs(p.P[0]-A137.P(W,me)[0])>(W.ball?.07:45))continue;const d=W.dist(p.P,A137.P(W,me));if(d<m){m=d;b=p}}
  q.rg=b?{p:b,P:W.at(b.P,0,-8),f:b===q.rg?.p?q.rg.f:0}:null;if(!q.rg)return;const n=all.filter(p=>!(p.dn>0)&&W.dist(A137.P(W,p),q.rg.P)<2.9).length,on=W.dist(A137.P(W,me),q.rg.P)<2.9;
  if(on){const o=q.rg.f;q.rg.f+=dt*(.75+.25*Math.min(4,n));if((o*5|0)<(q.rg.f*5|0))note(440+q.rg.f*330,.08,.04,'triangle');if(q.rg.f>=1){(q.dn7||=new Set).add(b.id);q.fg=null;q.fw7=3;MV137.go(S,V,W,this.L(W,b),b.k,()=>{cnt101('ring')});q.rg=null}}else q.rg.f=Math.max(0,q.rg.f-dt*2);
  },
 // in the flat worlds a tall light always stands over the next ring. In Team Work the compass does that job
 next(V,W,q,P,dt){if(W.ball||q.fg||V.kd==='woods'&&V.md!=='day')return;if((q.fw7=(q.fw7??6)-dt)>0)return;let b=null,m=1e9;for(const p of W.PL)if(!q.dn7?.has(p.id)){const d=W.dist(p.P,P)*(fd137(V.kd)[p.id]?1.8:1);if(d<m){m=d;b=p}}if(b){q.fg=b;if(!q.sd7){q.sd7=1;const t=V.kd==='woods'?'Hop in a ride and go to the tall light!':'Go to the tall light!';tell101('xAflg',t);if(!mute)say87(t)}}}};
