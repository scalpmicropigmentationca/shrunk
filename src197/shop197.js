// ======== THE BOUTIQUE (Joe, 2 Jan 2027: "putting on clothes is really confusing ... drag and drop and a bunch of clothes you can choose from like an elegant mall purse shelf")
// Your plushies stand big on the left, all twenty clothes wait in lit gold cubbies on the right. Drag one over and let go: it is on. Drag it off again: it flies home. A tap is the shortcut
// The same picture is Dress-Up (with its cards, no clue was taken away) and the closet of the castle (free). A stick, keys or a friend's phone move a light from cubby to cubby, the action button puts it on, jump is done
// The rope, the mats and the rack are archived: ROPE165=1 brings them back
window.ROPE165??=0;
const SH197={
 H:9.6,Y:4.45,
 // how wide the picture is, where the shelf starts, and how big a cubby is. Everything fits, nothing has to be scrolled
 geo(){const a=(DV.w||16)/(DV.h||9),HW=Math.max(17.5,this.H*a)/2,XS=-HW*.2,W=HW*.958-XS-.34;return{a,HW,XS,cw:W/5,ch:1.98,x0:XS+.2,y0:1.02,D:2*HW/(.6115*a)}},
 px(G,x,y,z){const k=DV.h/((G.D-z)*.6115);return[DV.w/2+x*k,DV.h/2-(y-this.Y)*k,k]},
 wp(G,X,Y,z){const k=DV.h/((G.D-z)*.6115);return[(X-DV.w/2)/k,this.Y-(Y-DV.h/2)/k]},
 // a shelf for every kind. Girl or boy only says which shelves are on top
 rows:g=>g==='b'?['hat','ovr','bow','dress']:['dress','bow','hat','ovr'],
 list(V){const r=this.rows(V.g5);if(V.sl?.g!==V.g5)V.sl={g:V.g5,l:r.flatMap((k,j)=>CL165.filter(q=>q.kd===k).map((q,i,A)=>({...A[(i*2+j*3)%5],r:j,c:i})))};return V.sl.l},
 at:(G,q)=>[G.x0+(q.c+.5)*G.cw,G.y0+(3-q.r+.5)*G.ch,.62],
 open(S,V){V.g5=Q76.dress.gb(V.f[0])||'g';V.sh={dg:[],fly:[],use:0,t:0,btn:[],me:V.f[0]?.c};V.pops=[];V.nt5=null},
 me(V){return V.f.find(p=>p.c===V.sh.me)||V.f.find(p=>!rem21(p.c))||V.f[0]},
 // on goes the piece. In the game with the cards, trying one on is the answer
 wear(S,V,p,k,Q){const w=Q.worn(V,p),s=COS[k][0];if(w[s]===k)return;Q.put(S,V,p,k);if(p.help)bk104(p.c).g.dr={...(dr165(p.c)||{}),[s]:k},keep();V.sh.use=1;
  const q=V.q;if(V.kd!=='dress'||!q||q.ok||V.md||p.help){if(!mute)say87(CN156[k]+'!');return}
  const hu=Q.hum(V);if(!Q.good(V,p)){Q.check(S,V,[p]);return}
  for(const h of V.hp)if(!Q.good(V,h))Q.put(S,V,h,pick(CL165.filter(o=>Q.fits(q,o))).k,1);
  if(hu.every(o=>Q.good(V,o)))Q.check(S,V,hu);else{if(!q.tr[p.c]){q.tr[p.c]=1;mark104(V.sk,true,p.c)}V.nt5={t:3,s:'Yes! Now your friend!'};say87('Yes! Now your friend!')}},
 off(S,V,p,s,Q){const w=Q.worn(V,p),k=w[s];if(!k)return;Q.put(S,V,p,k);if(p.help){const d=dr165(p.c);if(d)delete d[s];keep()}V.sh.use=1},
 done(S,V){if(V.kd==='dress'){if(!V.md||V.ph!=='go')return;V.ph='end';V.T=0;V.w5=3;for(const p of Q76.dress.crew(V))p.ch=99;win75(S,4);say87('You look wonderful! What a team!')}else if(!sn9)soft9('zoom',()=>{if(TM===S&&S.vs===V&&V.sh)Q196.shut(S,V)})},
 gb(S,V,g){for(const p of V.f)if(!rem21(p.c))bk104(p.c).g.gb=g;keep();V.g5=g;nt75([523,784],.06,80)},
 // everybody on a little round stage, as big as there is room for
 put(V,A,dt){const G=this.geo(),n=A.length,two=n>4,F=1-1.5/G.D,L=(-G.HW+.35)*F,R0=(G.XS-.2)*F,W=R0-L,m=two?Math.ceil(n/2):n,st=Math.min(3.9,W/m),M=Math.min(two?2.3:3.9,st*1.04);V.M7=M;A.forEach((p,i)=>{const r=two?i/m|0:0,c=two?i%m:i,k=two&&r?n-m:m,x=(L+R0)/2+(c-(k-1)/2)*st,z=two?(r?2.2:1.2):1.5,y=two&&!r?3.7:1.28;if(p.x7==null||p.sx!==x){p.sx=x;p.x7=1}p.x=x;p.z=z;p.y=y+Math.max(0,p.hp7||0);p.on=1;p.run=0;p.yaw=.16;p.ix=p.ix||0})},
 tick(S,V,dt,Q){const H=V.sh,G=this.geo();H.t+=dt;Q.help(S,V);const A=Q.crew(V),hu=Q.hum(V);S.p=A;for(const p of V.hp){for(const k of['ch','cd'])p[k]=Math.max(0,(p[k]||0)-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  for(const p of A){Q.worn(V,p);p.spin=Math.max(0,(p.spin||0)-dt);p.h9=!!H.dg.some(d=>d.to===p)}this.put(V,A,dt);if(!V.f.some(p=>p.c===H.me))H.me=V.f[0]?.c;
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<1.1);for(const f of H.fly)f.t+=dt/.3;H.fly=H.fly.filter(f=>f.t<1);
  if(H.dg.length)for(const p of V.f)if(!rem21(p.c))NZ.id[p.c]=0;
  // stick, keys, a friend's phone: a light on a cubby
  const L=this.list(V);for(const p of hu){const x=p.ix||0,y=p.iz||0,m=Math.hypot(x,y)>.5;if(rem21(p.c)&&!p.cu)p.cu={r:0,c:V.f.indexOf(p)%5};if(!m)p.ct7=0;else if((p.ct7=(p.ct7||0)-dt)<=0){p.ct7=.27;if(!p.cu)p.cu={r:0,c:2};else if(Math.abs(x)>Math.abs(y))p.cu.c=clamp(p.cu.c+Math.sign(x),0,4);else p.cu.r=clamp(p.cu.r+Math.sign(y),0,3);note(520+p.cu.c*40,.05,.03,'triangle')}
   if(p.bo&&V.ph==='go'){if(p.cu){const q=L.find(q=>q.r===p.cu.r&&q.c===p.cu.c),s=COS[q.k][0];Q.worn(V,p)[s]===q.k?this.off(S,V,p,s,Q):this.wear(S,V,p,q.k,Q)}else{p.ch=.5;p.spin=.4;squeak9(p.c,.05)}}const j=p.ja;p.bo=p.ja=0;if(j&&p.cu&&H.t>1){this.done(S,V);if(!V.sh||V.ph!=='go')return}}},
 hold:(G,d)=>SH197.wp(G,d.x,(d.y??0)-(d.t==null?DV.h*.09:0),5),
 // who is under the finger
 over(V,G,x,y,all=1){let b=null,m=1e9;for(const p of Q76.dress.crew(V)){const[a,c,k]=this.px(G,p.x,p.y+V.M7*.6,p.z),dx=Math.abs(x-a)/(V.M7*.42*k),dy=Math.abs(y-c)/(V.M7*.72*k);if(dx<1&&dy<1&&dx+dy<m){m=dx+dy;b=p}}return b},
 down(S,V,Q,id,x,y){const H=V.sh,G=this.geo();for(const b of H.btn)if(x>b.x-6&&x<b.x+b.w+6&&y>b.y-6&&y<b.y+b.h+8){b.k==='done'?this.done(S,V):this.gb(S,V,b.k);return}if(V.ph!=='go')return;
  for(const q of this.list(V)){const[a,b]=this.at(G,q),[X,Y,k]=this.px(G,a,b,.6);if(Math.abs(x-X)<G.cw/2*k&&Math.abs(y-Y)<G.ch/2*k){H.dg.push({id,k:q.k,x,y,x0:x,y0:y,mv:0,to:null});note(660,.06,.04,'triangle');return}}
  const p=this.over(V,G,x,y);if(!p)return;H.me=p.help?H.me:p.c;const w=Q.worn(V,p),[,Y,k]=this.px(G,0,p.y+V.M7*.72,p.z),hd=y<Y,l=Object.keys(w).filter(s=>B165[w[s]]).sort((a,b)=>(('h'===b)===hd)-(('h'===a)===hd));H.dg.push({id,k:null,s:l[0],p,x,y,x0:x,y0:y,mv:0,to:null})},
 move(S,V,Q,id,x,y){const d=V.sh.dg.find(d=>d.id===id);if(!d)return;d.x=x;d.y=y;if(!d.mv&&Math.hypot(x-d.x0,y-d.y0)>9){d.mv=1;if(d.p&&d.s){d.k=Q.worn(V,d.p)[d.s];if(d.k)this.off(S,V,d.p,d.s,Q)}}if(d.mv&&d.k)d.to=this.over(V,this.geo(),x,y-DV.h*.05)},
 up(S,V,Q,id,cx){const H=V.sh,d=H.dg.find(d=>d.id===id);if(!d)return;H.dg=H.dg.filter(o=>o!==d);if(V.ph!=='go')return;const home=()=>{const G=this.geo(),q=this.list(V).find(q=>q.k===d.k);if(q&&d.k){H.fly.push({k:d.k,x:d.x,y:d.y-DV.h*.09,t:0});note(330,.07,.03,'triangle')}};
  if(!d.mv){if(cx)return;if(d.p){d.p.ch=.5;d.p.spin=.4;squeak9(d.p.c,.06);return}const p=this.me(V),s=COS[d.k][0];Q.worn(V,p)[s]===d.k?this.off(S,V,p,s,Q):this.wear(S,V,p,d.k,Q);return}
  if(!d.k)return;if(d.to&&!cx){if(!d.to.help)H.me=d.to.c;this.wear(S,V,d.to,d.k,Q)}else home()},
 hud(x,w,h,S,V,u,Q){const H=V.sh,G=this.geo(),ks=w/DV.w,X=v=>this.px(G,v,0,1)[0]*ks,xs=X(G.XS),all=Q.crew(V),q=V.q;if(V.ph==='end')return;H.btn=[];
  const gm=V.kd==='dress',c0=(84*u+xs)/2;
  if(gm&&q&&!q.ok&&!V.md&&V.ph==='go'){const n=V.e5?(q.kd?2:1):0,W=Math.min((V.e5?n*58+14:216)*u,xs-86*u),H1=(V.e5?64:70)*u,Y=8*u;RR('#4a205055',c0-W/2,Y+3*u,W,H1,15*u);RR('#fff6ea',c0-W/2,Y,W,H1,15*u);sewn13(x,c0-W/2,Y,W,H1,15*u,'#c9902f');
   if(V.e5){Q.sw(x,q.pt,c0-(n-1)*29*u,Y+H1/2,24*u);if(q.kd)dr7(x,src7('x9k'+q.kd),c0+3*u,Y+5*u,54*u)}else q.cl.forEach((t,i)=>{let z=15*u;font87(x,z);const m=x.measureText(t).width;if(m>W-20*u)z*=(W-20*u)/m;word87(x,t,c0,Y+(15+i*20)*u,z,'#4a2050',null)})}
  if(gm)for(let i=0;i<3;i++){x.beginPath();x.arc(c0+(i-1)*20*u,(V.md||!q||q.ok?20:V.e5?84:90)*u,6.5*u,0,7);x.fillStyle=i<V.st9?'#ffc93a':'#4a205030';x.fill();x.lineWidth=2*u;x.strokeStyle='#fff6e6';x.stroke()}
  // girl, boy, done: on the counter under the shelves
  const bt=(k,t,X0,W,on,big)=>{const Hh=(big?36:30)*u,Y=h-Hh-8*u;RR('#4a205040',X0,Y+3*u,W,Hh,Hh/2);RR(on?'#ffc93a':big?'#2fbf7a':'#fff6ea',X0,Y,W,Hh,Hh/2);sewn13(x,X0,Y,W,Hh,Hh/2,on||big?'#fff6e6':'#c9902f');word87(x,t,X0+W/2,Y+Hh/2+1*u,(big?20:17)*u,big?'#ffffff':'#4a2050',null);H.btn.push({k,x:X0/ks,y:Y/ks,w:W/ks,h:Hh/ks})};
  bt('g','Girl',xs+14*u,64*u,V.g5==='g');bt('b','Boy',xs+86*u,64*u,V.g5==='b');if(!gm||V.md)bt('done','Done',w-112*u,98*u,0,1);
  for(const p of Q.hum(V)){if(p.cu){const q=this.list(V).find(q=>q.r===p.cu.r&&q.c===p.cu.c),[a,b]=this.at(G,q),[X1,Y1,k]=this.px(G,a,b,.9),W=G.cw*k*ks*.47,Z=G.ch*k*ks*.47;x.lineWidth=6*u;x.strokeStyle='#fff';x.beginPath();x.roundRect(X1*ks-W,Y1*ks-Z,W*2,Z*2,12*u);x.stroke();x.lineWidth=3.5*u;x.strokeStyle=p.col;x.stroke()}
   if(V.f.length>1&&p.c===H.me){const[a,b]=GFX.spotR(p.x,p.y+V.M7*1.28,p.z),k=Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(a,b-k);x.lineTo(a-9*u,b-k-13*u);x.lineTo(a+9*u,b-k-13*u);x.closePath();x.stroke();x.fill()}}
  for(const q of V.pops){const[a,b]=GFX.spotR(q.x,2.2+q.t*1.1,q.z);x.globalAlpha=Math.min(1,(1.1-q.t)*2);word87(x,q.s,clamp(a,90*u,xs-20*u),b,20*u,q.c,'#4a2050');x.globalAlpha=1}
  // the first time: a fingertip shows how
  if(!H.use&&!H.dg.length&&H.t>1.2&&V.de){const[a,b]=GFX.spotR(...V.de);x.beginPath();x.arc(a,b+20*u,13*u,0,7);x.fillStyle='#ffffffd0';x.fill();x.lineWidth=3*u;x.strokeStyle='#4a2050';x.stroke()}
  let t=V.nt5?.s||'';if(!t&&gm&&q&&!q.ok&&!V.md)t=V.e5?Q.read(V):'Find clothes that fit every clue!';if(!t&&!H.use)t='Drag something on!';if(!t&&gm&&V.md)t='Dress up any way you like!';
  if(t){let z=17*u;const W=xs-30*u;font87(x,z);let l=[t];if(x.measureText(t).width>W-22*u){const a=t.split(' ');let i=1;while(i<a.length&&a.slice(0,i+1).join(' ').length<=t.length/2+3)i++;l=[a.slice(0,i).join(' '),a.slice(i).join(' ')]}const m=Math.max(...l.map(s=>x.measureText(s).width));if(m>W-22*u){z*=(W-22*u)/m;font87(x,z)}const bw=Math.min(W,m+24*u),H2=(l.length*z*1.2+10*u),Y=h-H2-7*u,c=xs/2+4*u;RR('#4a2050e8',c-bw/2,Y,bw,H2,14*u);sewn13(x,c-bw/2,Y,bw,H2,14*u,'#ffd98a');l.forEach((s,i)=>word87(x,s,c,Y+5*u+z*1.2*(i+.5),z,'#fff6e6',null))}}};
window.SH197=SH197;
// fingers and the mouse
{const ok=()=>D?.team&&TM?.st===7&&TM.ph==='play'&&!PZ9&&!!TM.vs?.sh&&!sn9,Q=()=>Q76[TM.vs.kd];
 dc.addEventListener('pointerdown',e=>{if(!ok()||e.button){const V=TM?.vs;if(D?.team&&TM?.ph==='play'&&V?.kd==='castl'&&V.rm==='ward'&&!V.sh&&!V.sw&&!PZ9&&!sn9&&!window.ROPE165&&!e.button){const[x,y]=pt46(e),[a,b]=GFX.spotR(-5,6.3,-4.9),[c,d]=GFX.spotR(5,.4,-4.9);if(x>a&&x<c&&y>b&&y<d)Q196.shop(TM,V)}return}e.preventDefault();if(!ac)try{ac=new AudioContext()}catch{}try{dc.setPointerCapture(e.pointerId)}catch{}SH197.down(TM,TM.vs,Q(),e.pointerId,...pt46(e))});
 addEventListener('pointermove',e=>{if(ok())SH197.move(TM,TM.vs,Q(),e.pointerId,...pt46(e))});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(TM?.vs?.sh)SH197.up(TM,TM.vs,Q(),e.pointerId,n==='pointercancel')});
 setInterval(()=>{const on=!!(D?.team&&TM?.st===7&&TM.ph==='play'&&TM.vs?.sh);if(document.body.classList.contains('sh197')!==on)document.body.classList.toggle('sh197',on)},120);
 const c=document.createElement('style');c.textContent='body.sh197 #w4,body.sh197 #sw79,body.sh197 #sw43,body.sh197 #ho138{display:none!important}';document.head.append(c)}
// ---- Dress-Up
{const d=Q76.dress,s0=d.set,t0=d.tick,h0=d.hud;
 d.set=function(S){s0.call(this,S);if(!window.ROPE165)SH197.open(S,S.vs)};
 d.tick=function(S,V,dt){if(!V.sh)return t0.call(this,S,V,dt);V.t5=(V.t5||0)+dt;if(V.md)V.mt+=dt;if(V.ph==='in'&&V.T>.8){V.ph='go';V.T=0}SH197.tick(S,V,dt,this);if(V.ph!=='go'||V.md)return;const q=V.q;if(!q||q.ok&&(q.t+=dt)>2.9)this.ask(S,V);else if(!q.ok)q.t+=dt};
 d.hud=function(x,w,h,S,V,u,A){if(!V.sh)return h0.call(this,x,w,h,S,V,u,A);SH197.hud(x,w,h,S,V,u,this)}}
// ---- the closet of the castle: walk up to the shelf, or just touch it
{const c=Q76.castl,t0=c.tick,h0=c.hud,y0=c.toys,g0=c.go;
 c.shop=function(S,V){if(sn9||V.sh)return;fx100('ready',.4);soft9('zoom',()=>{if(TM!==S||S.vs!==V||V.sh||V.rm!=='ward')return;SH197.open(S,V);S.seed=900050;say87('Pick something! Drag it on!')})};
 c.shut=function(S,V){V.sh=null;S.seed=this.sd(V);V.c.d=0;V.ns7=1;V.t5=0;this.crew(V).forEach((p,i)=>{this.seat(S,p,i);p.x=i?(i%2?1:-1)*(1.3+(i>>1)*.9):0;p.z=-1.6;p.yaw=0;p.cu=null})};
 c.tick=function(S,V,dt){if(V.sh){V.ir=1;SH197.tick(S,V,dt,this);return}t0.call(this,S,V,dt)};
 c.hud=function(x,w,h,S,V,u,A){if(V.sh){SH197.hud(x,w,h,S,V,u,this);return}h0.call(this,x,w,h,S,V,u,A)};
 c.toys=function(S,V,A,hu,dt){if(V.rm!=='ward'||window.ROPE165)return y0.call(this,S,V,A,hu,dt);const on=hu.some(p=>p.on&&Math.hypot(p.x,p.z+3)<1.5);if(!on)V.ns7=0;V.mw=on&&!V.ns7?(V.mw||0)+dt/.45:0;if(V.mw>=1){V.mw=0;V.ns7=1;this.shop(S,V)}};
 // the shelf stands against the wall, you can not walk through it
 RM196.ward.so.push([0,-5,5.1,.55])}
