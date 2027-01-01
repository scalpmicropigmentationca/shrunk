// ======== THE COSTUME WALL, on Dione (Joe, 1 Jan 2027: costumes). Every piece the crew has earned hangs here, and what you put on is what you wear in the Adventure
// Two jobs, and each one needs two: somebody holds the rope so the wall comes down while somebody else picks. And a new costume is sewn by two plushies, one on each side
// The skill is the sewing. Little: two patches of the shape that is missing (first the picture, then only how many corners). Big: two ribbons that add up to the length it needs
// Pieces from the story are won in the story: until then they hang here as dark shapes. Nothing is for sale
const CW156={rope:[[-10.1,-1.2],[10.1,-1.2]],pad:[[-2.35,1.5],[2.35,1.5]],rug:[0,4.3],fm:[0,-.3],x:10.9,z0:-6.5,z1:5.7},
 CN156={crown:'Paper crown',king:'King crown',wiz:'Wizard hat',pirate:'Pirate hat',dino:'Dino hood',helmet:'Bike helmet',cap:'Cool cap',chef:'Chef hat',crab:'Crab hat',oyster:'Cracker hat',pit:'Bread hat',drag:'Dragon hood',sund:'Sundae hat',zbee:'Bee feelers',zmsh:'Mushroom hat',hero:'Hero mask',phones:'Headphones',lei:'Flower chain',scarf:'Mermaid scarf',chain:'Star chain',zbow:'Big bow',cape:'Hero cape',vest:'Puffy vest',fry:'Fry sword',zwng:'Butterfly wings',zsnl:'Snail shell',zflr:'Flower crown',mitts:'Big mitts',kicks:'Star Kicks'},
 // the two rows on the wall: hats at the back, everything else in front
 WL156=[['crown','king','wiz','pirate','dino','helmet','cap','chef','crab','oyster','pit','drag','sund','zbee','zmsh'],['hero','phones','zflr','lei','scarf','chain','zbow','cape','vest','fry','zwng','zsnl','mitts','kicks']].flatMap((r,j)=>r.map((k,i)=>({k,j,x:(i-(r.length-1)/2)*1.38,z:j?-3.7:-6.1}))),
 // the six that are sewn here
 SW156=['zmsh','zwng','zbow','zbee','zsnl','zflr'],SH156={0:'circle',3:'triangle',4:'square',5:'pentagon',6:'hexagon'},
 FD156={4:'fourth',6:'sixth',8:'eighth',10:'tenth',12:'twelfth'},SL156=[[-7.5,-1.1],[-5.1,1.5],[-3.3,4.3],[3.3,4.3],[5.1,1.5],[7.5,-1.1]],
 own156=k=>!!PF.cos?.includes(k);
Object.assign(window,{CW156,WL156,own156});
Q76.cosw={...Q76.brawl,seed:29,ic:'x9cos',
 set(S){const V=S.vs,e=yR(),n=g104('cos156',0),s=bk104(me104()).s||{},k=e?'shp':'fad',q=s[k];Object.assign(V,{n5:n,e5:e,u:1,sk:k,L5:q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0),hp:[],bt:[],pops:[],nt5:null,rp:0,hr:[],rg:0,w5:0,ph:'in',md:0,mt:0,fx:[],c:{x:0,y:0,z:0,d:22}});
  V.nk=SW156.find(k=>!own156(k))||SW156[n%6];V.sw=null;V.st9=0},
 seat(S,p,i){const o=[[-1.4,3],[1.4,3],[-4,1],[4,1],[0,3.6]][i%5];Object.assign(p,{x:o[0],z:o[1],y:2.5+i*.3,vx:0,vy:0,vz:0,hp:HP105,yaw:0,pc:null,np:null,wn:null,cd:0,ai5:1,spin:0,wr:null})},
 hum:V=>V.f.filter(p=>!bt20(p.c)),
 // playing alone, one helper does the other half. With a friend there is nobody extra
 help(S,V){const H=V.f.map(p=>p.c),want=V.f.length<2?1:0;for(const h of V.hp)if(!want||H.includes(h.c)||H.some(c=>KK9[ch9(c)]===h.k)){h.off=1;this.drop(V,h);tPuff(h.x,h.y+1,h.z,22,1)}V.hp=V.hp.filter(h=>!h.off);
  if(want&&!V.hp.length&&V.f.length){const u=V.f.map(p=>p.k),c=[0,1,2,4,5,7].find(c=>!u.includes(KK9[c])&&!H.includes(c)),p=mkV(c,0);p.help=1;p.col=CC4[c];this.seat(S,p,1);V.hp.push(p);tPuff(p.x,p.y,p.z,18,1)}},
 // what each plushie has on. The first two are the two who walk through the Adventure
 slot:(V,p)=>p.help?1:V.f.indexOf(p),
 worn(V,p){if(p.wr)return p.wr;const i=this.slot(V,p);return p.wr={...(i<2&&PF.cw?.[i]||{})}},
 put(S,V,p,k){const w=this.worn(V,p),s=COS[k][0],off=w[s]===k;if(off)delete w[s];else w[s]=k;const i=this.slot(V,p);if(i<2&&i>=0){PF.cw??=[{},{}];PF.cw[i]={...w};keep()}p.ch=.7;p.sq=.7;tPuff(p.x,p.y+1.6,p.z,off?8:22,1);nt75(off?[523,392]:[523,659,988],.06,70);squeak9(p.c,.06);V.pops.push({x:p.x,y:p.y+3.1,z:p.z,t:0,s:CN156[k],c:off?'#c9c4d8':'#ffd23d'})},
 // ---- one seam: what is missing, and the pieces lying around
 seam(S,V){const e=V.e5,i=V.st9,solo=V.f.length<2,L=V.L5,q={solo,t:0,w:0,tr:0,on:[null,null],ps:[]};let vals,first;
  if(e){const all=L?[3,4,5,6]:[0,3,4],n=V.sh6||=shuf(all);q.n=n[i%n.length];const o=shuf(all.filter(v=>v!==q.n));first=q.n;vals=shuf([q.n,o[0],o[1],o[0],...(L?[o[2]]:[o[1]])]);if(!solo)vals=shuf([q.n,q.n,o[0],o[1],o[0],o[1]])}
  else{const d=q.d=pick([[4,6],[8],[10,12]][L]),T=q.T=L===2&&i===2?d:d===4?3+ri(2):4+ri(d-4);const a=1+ri(T-1),b=T-a,o=shuf(Array.from({length:d-1},(_,j)=>j+1).filter(v=>v!==b));first=a;
   if(solo){vals=[b,o[0],o[1],o[2%o.length],o[3%o.length]]}else{const a2=1+ri(T-1);vals=[a,b,a2,T-a2,o[0],o[1]]}vals=shuf(vals)}
  q.ps=vals.map((v,j)=>{const[x,z]=SL156[solo&&j>1?j+1:j];return{id:j,v,x,z,hx:x,hz:z,by:null,t:0,c:(j+i)%5}});
  // the helper has the first one in its arms already. Yours is the one to find
  if(solo&&V.hp[0]){const h=V.hp[0];q.ps.push({id:9,v:first,x:h.x,z:h.z,hx:-3.3,hz:4.3,by:h.c,t:0,c:4,hh:1});h.pc=9}
  V.sw=q;for(const p of this.crew(V))if(!(solo&&p.help)){p.pc=null;p.np=null}
  const m=e?L?q.n?`Find the shape with ${q.n} corners!`:'Find the shape with no corners!':`Find a ${SH156[q.n]}!`:`Find two ribbons that make ${this.fw(q.T,q.d)}!`;say87(m)},
 fw:(n,d)=>n===d?'1 whole':`${n} ${FD156[d]}${n>1?'s':''}`,
 pcs(V,p){return p.pc==null?null:V.sw?.ps.find(q=>q.id===p.pc&&q.by===p.c)||null},
 drop(V,p){const q=V.sw&&this.pcs(V,p);if(q){q.by=null;q.x=q.hx;q.z=q.hz;q.t=0;tPuff(q.x,1,q.z,7);p.np=q.id}p.pc=null},
 // both sides are held: does it fit? Only the first try goes in the notebook
 fit(S,V){const q=V.sw,[a,b]=q.on.map(o=>o.p),A=this.pcs(V,a),B=this.pcs(V,b),hu=this.hum(V),last=q.on[0].t>q.on[1].t?b:a,e=V.e5;let ok,m,back=[];
  if(e){ok=A.v===q.n&&B.v===q.n;const bad=[[a,A],[b,B]].filter(o=>o[1].v!==q.n);if(!q.tr)for(const[p,x]of[[a,A],[b,B]])if(hu.includes(p))mark104('shp',x.v===q.n,p.c);
   if(ok)m=`Two ${SH156[q.n]}s! ${q.n?q.n+' corners each!':'No corners!'}`;else{const v=bad[0][1].v;m=`That is a ${SH156[v]}. It has ${v||'no'} corners. We need ${V.L5?q.n||'no corners':'a '+SH156[q.n]}!`;back=bad.map(o=>o[0])}}
  else{const s=A.v+B.v,d=q.d;ok=s===q.T;if(!q.tr){const w=hu.includes(last)?last:hu.find(p=>p===a||p===b);if(w)mark104('fad',ok,w.c)}
   if(ok)m=`${A.v}/${d} and ${B.v}/${d} make ${s}/${d}!${s===d?' That is 1 whole!':''}`;else{m=`${A.v}/${d} and ${B.v}/${d} make ${s}/${d}. We need ${q.T===d?'1 whole, '+d+'/'+d:q.T+'/'+d}!`;const k=last===a?b:a,K=this.pcs(V,k);back=q.ps.some(o=>o.by==null&&o.v+K.v===q.T)||k.help?[k.help?last:last]:[a,b];if(last.help)back=[k]}}
  q.tr=1;V.nt5={t:ok?2.6:4.6,s:m};say87(e?m:m.replace(/(\d+)\/(\d+)/g,(_,n,d)=>`${n} ${FD156[d]}${n>1?'s':''}`));
  if(!ok){for(const p of back)this.drop(V,p);q.on=[null,null];q.w=0;nt75([392,440],.05,120);return}
  for(const p of[a,b]){p.ch=.8;p.pc=null}q.ok=1;q.t=0;S.stars++;V.st9++;nt75([523,659,784],.06,80);fx100('ready',.4);tPuff(0,2.2,-.3,40,1);
  if(V.st9>=3){V.md=1;V.mt=0;const nw=!own156(V.nk);V.nw=nw;PF.cos??=[];if(nw)PF.cos.push(V.nk);keep();p104('cos156',V.n5+1);S.stars+=4;setTimeout(()=>{if(TM!==S||S.vs!==V)return;for(const p of this.crew(V))p.ch=1.4;nt75([523,659,784,1047,1319],.06,80);GFX.yarnFx?.('conf',0,2.6,-.3,'',2.2);say87(`${CN156[V.nk]}! You sewed it together! Now hold the rope and dress up!`)},2300)}},
 tick(S,V,dt){V.t5=(V.t5||0)+dt;this.help(S,V);const A=this.crew(V),hu=this.hum(V);S.p=A;
  for(const p of V.hp)for(const k of['ch','cd'])p[k]=Math.max(0,p[k]-dt);for(const p of V.hp)p.sq=Math.max(0,p.sq-dt*2.6);
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<1.1);if(V.md)V.mt+=dt;
  if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0}
  // holding still is a job here: whoever holds the rope, a side or a piece is not asleep
  for(const p of V.f)if(V.hr.includes(p)||p.pc!=null)NZ.id[p.c]=0;
  for(const p of A){this.worn(V,p);this.walk(S,V,p,dt,A,hu)}
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.15&&Math.abs(a.y-b.y)<1.6){const q=(1.15-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  for(const p of A){const dx=p.x-CW156.fm[0],dz=p.z-CW156.fm[1],d=Math.hypot(dx,dz)||.01;if(d<1.25&&V.ph!=='end'){p.x+=dx/d*(1.25-d);p.z+=dz/d*(1.25-d)}p.x=clamp(p.x,-CW156.x,CW156.x);p.z=clamp(p.z,CW156.z0,CW156.z1)}
  if(V.ph!=='go'){V.rp=Math.max(0,V.rp-dt);return}
  // the rope: the wall stays down only while somebody stands there and holds it
  V.hr=A.filter(p=>p.on&&CW156.rope.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<1.25));const r0=V.rp;V.rp=clamp(V.rp+(V.hr.length?dt/.55:-dt/.9),0,1);if(V.hr.length&&r0===0)nt75([330,294,262],.05,80);if(r0<1&&V.rp===1){note(131,.14,.05,'sine');S.k44=.15}
  // sewing
  const q=V.sw;if(!V.md||q&&!q.ok){if(!q||q.ok&&(q.t+=dt)>2.4||!q.ok&&q.solo!==(V.f.length<2))this.seam(S,V);else if(!q.ok)this.sew(S,V,q,dt,A)}else if(q)q.t+=dt;
  // finished: everybody on the star together
  const on=hu.filter(p=>p.on&&Math.hypot(p.x-CW156.rug[0],p.z-CW156.rug[1])<1.75);V.at9=on.map(p=>p.c);V.rg=V.md&&V.mt>3&&hu.length&&on.length===hu.length?V.rg+dt/1.3:Math.max(0,V.rg-dt*2);
  if(V.rg>=1){V.ph='end';V.T=0;V.w5=3;V.sw=null;for(const p of A){p.ch=99;p.pc=null}win75(S,4);say87('What a team! You look wonderful!')}},
 sew(S,V,q,dt,A){q.t+=dt;for(const o of q.ps){o.t+=dt;const p=o.by!=null&&A.find(p=>p.c===o.by);if(o.by!=null&&!p){o.by=null;o.x=o.hx;o.z=o.hz}}
  for(const p of A){if(p.np!=null){const o=q.ps.find(o=>o.id===p.np);if(!o||Math.hypot(o.x-p.x,o.z-p.z)>1.9)p.np=null}
   // stop at a piece for a moment to pick it up. Running past takes nothing, stopping at another one swaps
   if(!p.help&&p.y<1.6&&!bt20(p.c)){const o=q.ps.find(o=>o.by==null&&!o.hh&&o.id!==p.np&&Math.hypot(o.x-p.x,o.z-p.z)<1.25);p.dw=o&&o===p.do?p.dw+dt*(p.run?.6:1.6):0;p.do=o;if(o&&p.dw>.34){if(p.pc!=null){this.drop(V,p);p.np=null}p.dw=0;o.by=p.c;p.pc=o.id;p.sq=.4;note(523,.1,.05,'triangle');tPuff(o.x,1,o.z,8,1);if(V.lc.includes(p.c))say87(V.e5?SH156[o.v]:this.fw(o.v,q.d))}}}
  // a side is held only while that plushie stands there. Two sides, two plushies
  CW156.pad.forEach(([x,z],j)=>{const c=q.on[j],p=A.find(p=>p.on&&this.pcs(V,p)&&Math.hypot(p.x-x,p.z-z)<1.05);if(!p){q.on[j]=null;return}if(c?.p===p)c.t+=dt;else{q.on[j]={p,t:0};note(j?440:392,.12,.05,'triangle')}});
  q.w=q.on[0]&&q.on[1]?q.w+dt:0;if(q.w>.55)this.fit(S,V)},
 near:(p,L,r=99)=>{let b=null,m=r;for(const o of L){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d<m){m=d;b=o}}return b},
 // the piece right above you, when somebody ELSE holds the rope
 above(V,p){if(V.rp<.9||!V.hr.some(o=>o!==p)||V.hr.includes(p))return null;let b=null,m=9;for(const w of WL156){const dx=Math.abs(w.x-p.x),dz=Math.abs(w.z-p.z);if(dx<.8&&dz<1.25&&dx+dz<m){m=dx+dz;b=w}}return b},
 use(S,V,p){const w=this.above(V,p);if(w){p.wn=w.k;p.wt=0;if(own156(w.k))this.put(S,V,p,w.k);else{p.ch=.2;nt75([330,294],.04,90);V.nt5={t:2.6,s:w.k[0]==='z'?'We sew this one here soon!':'Win this one in the Adventure!'};say87(V.nt5.s)}return}
  if(p.pc!=null){this.drop(V,p);note(294,.08,.04,'triangle');return}p.ch=.5;squeak9(p.c,.05)},
 walk(S,V,p,dt,A,hu){const ai=p.help||bt20(p.c);p.spin=Math.max(0,(p.spin||0)-dt);
  if(V.ph==='end'){p.ix=p.iz=p.ja=p.bo=0;p.ch=9;p.yaw=Math.sin(V.T*1.6+A.indexOf(p))*.5;const i=A.indexOf(p),n=A.length,k=1-Math.exp(-dt*2.6);p.x+=((i-(n-1)/2)*Math.min(3.4,14/n)-p.x)*k;p.z+=(3-p.z)*k;p.vx=p.vz=0;if(p.on&&R()<dt*1.5){p.vy=7.5;p.on=0}}
  else{if(ai)this.mind(S,V,p,dt,hu);if(V.ph==='go'&&p.bo&&!(p.cd>0)){p.cd=.35;this.use(S,V,p)}
   const m=Math.hypot(p.ix,p.iz),on=m>.15,L=Math.max(1,m),v=(V.e5?7.6:8.8)*(ai?.88:1),k=1-Math.exp(-dt*(p.on?(on?26:20):10));p.run=on?1:0;if(on)p.yaw=Math.atan2(p.ix,p.iz);p.vx+=((on?p.ix/L*v:0)-p.vx)*k;p.vz+=((on?p.iz/L*v:0)-p.vz)*k;
   if(p.ja){if(p.on){p.on=0;p.vy=10;p.dj=0;squeak9(p.c,.05)}else if(!p.dj){p.dj=1;p.vy=9;p.spin=.4}}p.ja=0}
  p.bo=0;p.vy-=26*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.y<=0){if(!p.on&&p.vy<-6)p.sq=Math.max(p.sq,.45);p.y=0;p.vy=0;p.on=1;p.dj=0}else if(p.y>.1)p.on=0;
  // standing still under a piece tries it on, no button needed
  const w=V.ph==='go'&&!p.run&&p.on?this.above(V,p):null;if(!w){p.wt=0;if(p.run||V.rp<.5)p.wn=null}else if(p.wn!==w.k&&!ai&&this.worn(V,p)[COS[w.k][0]]!==w.k){p.wt=(p.wt||0)+dt;if(p.wt>.75){p.wn=w.k;p.wt=0;this.use(S,V,p)}}},
 // the helper always does the other half: brings its piece, holds the rope for you, or dresses up while you hold it
 mind(S,V,p,dt,hu){p.ix=p.iz=0;const L=hu[0];if(V.ph!=='go'||!L)return;const go=(x,z,r=.35)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||1;let ax=dx/d,az=dz/d;const fx=CW156.fm[0]-p.x,fz=CW156.fm[1]-p.z,f=Math.hypot(fx,fz);if(f<2.1&&fx*ax+fz*az>0&&d>1){const s=fx*az-fz*ax>0?1:-1,t=ax;ax=ax*.35-az*s;az=az*.35+t*s}const s=d<r?0:Math.min(1,.4+d*.35);p.ix=ax*s;p.iz=az*s;return d<r};
  if(V.hr.includes(L)){p.ai5-=dt;if(!p.tg9){const w=this.worn(V,p),l=WL156.filter(o=>own156(o.k)&&w[COS[o.k][0]]!==o.k&&Math.abs(o.x-L.x)>2);p.tg9=l.length?pick(l):{k:'',x:0,z:-3.7}}if(go(p.tg9.x,p.tg9.z)&&V.rp>.95&&p.ai5<0){if(p.tg9.k&&this.above(V,p)?.k===p.tg9.k)this.put(S,V,p,p.tg9.k);p.ai5=5;p.tg9=null}return}p.tg9=null;p.ai5=Math.min(p.ai5,1);
  const q=V.sw,busy=q&&!q.ok&&this.pcs(V,p);
  if(L.z<-2.3||V.md&&V.mt>2.4&&!(Math.hypot(L.x-CW156.rug[0],L.z-CW156.rug[1])<2.2)){const r=CW156.rope[L.x<0?1:0];go(r[0],r[1]);return}
  if(busy){const j=q.on.findIndex(o=>o?.p===L),t=j>=0?1-j:p.pj??=0;p.pj=t;go(CW156.pad[t][0],CW156.pad[t][1],.3);return}
  if(Math.hypot(L.x-p.x,L.z-p.z)>3)go(L.x-1.8,L.z)},
 tip(x,w,h,u,s){return Q76.mount.tip(x,w,h,u,s)},
 // a patch, or a ribbon cut into equal parts
 pat(x,n,X,Y,r,c){x.beginPath();if(!n)x.arc(X,Y,r,0,7);else for(let i=0;i<n;i++){const a=-Math.PI/2+(n%2?0:Math.PI/n)+i/n*Math.PI*2;x[i?'lineTo':'moveTo'](X+Math.cos(a)*r*1.1,Y+Math.sin(a)*r*1.1)}x.closePath();x.lineJoin='round';if(c){x.fillStyle=c;x.fill()}},
 rib(x,X,Y,W,H,d,l){let i=0;const s=W/d;x.fillStyle='#0f243c22';x.fillRect(X,Y,W,H);for(const[n,c]of l)for(let j=0;j<n&&i<d;j++,i++){x.fillStyle=c;x.fillRect(X+i*s,Y,s,H)}x.strokeStyle='#1b3b63';x.lineWidth=1.6;for(let j=0;j<=d;j++){x.beginPath();x.moveTo(X+j*s,Y);x.lineTo(X+j*s,Y+H);x.stroke()}x.strokeRect(X,Y,W,H)},
 hud(x,w,h,S,V,u,A){const all=this.crew(V),e=V.e5,hu=this.hum(V),P=(o,y)=>GFX.spotR(o.x,(o.y||0)+y,o.z),ME=all.find(p=>p.c===V.lc?.[0])||all[0],q=V.sw,RC=['#d9764a','#3b9aa3'];
  if(V.ph==='end')return;
  // three seams: how far the new costume is
  {const W=112*u,X=w/2-W/2;pill75(x,X,7*u,W,30*u,'#0f243ce0');for(let i=0;i<3;i++){x.beginPath();x.arc(X+(28+i*28)*u,22*u,9*u,0,7);x.fillStyle=i<V.st9?'#ffd23d':'#ffffff2e';x.fill();x.lineWidth=2*u;x.strokeStyle='#fff6e6';x.stroke()}}
  for(const q of V.pops){const[a,b]=GFX.spotR(q.x,q.y+q.t*1.1,q.z);x.globalAlpha=Math.min(1,(1.1-q.t)*2);word87(x,q.s,clamp(a,80*u,w-80*u),Math.max(b,60*u),21*u,q.c,'#1b3b63');x.globalAlpha=1}
  // what is missing, on a card above the dress form
  if(q&&!q.ok&&V.ph==='go'){const[a,b]=P({x:0,z:-.3},4.5),z=32*u,ons=q.on.map(o=>o&&this.pcs(V,o.p)),W=(e?132:216)*u,H=(e?64:72)*u,X=a,Y=Math.max(44*u,b-H*.7);RR('#0f243c55',X-W/2,Y+3*u,W,H,16*u);RR('#fff6e6',X-W/2,Y,W,H,16*u);sewn13(x,X-W/2,Y,W,H,16*u,'#c9902f');
   if(e){if(!V.L5||!q.n&&0)[-1,1].forEach((s,j)=>{const o=ons[j];this.pat(x,q.n,X+s*31*u,Y+32*u,19*u,o&&o.v===q.n?'#e0a63f':'#0f243c18');x.setLineDash([5*u,4*u]);x.lineWidth=3*u;x.strokeStyle='#b4532c';x.stroke();x.setLineDash([])});else{word87(x,q.n?''+q.n:'0',X,Y+22*u,z,'#1b3b63',null);word87(x,'corners',X,Y+48*u,18*u,'#8e3a2a',null)}}
   else{const t=ons.map(o=>o?`${o.v}/${q.d}`:'?'),T=V.L5===2&&q.T===q.d?'1 whole':`${q.T}/${q.d}`;word87(x,t[0],X-76*u,Y+24*u,24*u,ons[0]?'#b4532c':'#8a7f8e',null);word87(x,'+',X-42*u,Y+24*u,22*u,'#1b3b63',null);word87(x,t[1],X-10*u,Y+24*u,24*u,ons[1]?'#2b6a74':'#8a7f8e',null);word87(x,'=',X+22*u,Y+24*u,22*u,'#1b3b63',null);word87(x,T,X+66*u,Y+24*u,(T.length>5?20:26)*u,'#1b3b63',null);
    const rw=184*u,rx=X-rw/2;this.rib(x,rx,Y+45*u,rw,15*u,q.d,ons.map((o,j)=>[o?.v||0,RC[j]]));x.fillStyle='#8e3a2a';const g=rx+rw*q.T/q.d;x.beginPath();x.moveTo(g,Y+44*u);x.lineTo(g-5*u,Y+37*u);x.lineTo(g+5*u,Y+37*u);x.fill()}
   if(q.w>0){const[c,d]=P({x:0,z:-.3},1.4);ring75(x,c,d,26*u,Math.min(1,q.w/.55),7*u)}
   // ribbons show their number and how long they are
   if(!e)for(const o of q.ps){const p=o.by!=null&&all.find(p=>p.c===o.by),[a,b]=p?P(p,3.5):P(o,1.75);if(p&&q.on.some(c=>c?.p===p))continue;const W=58*u,H=34*u;RR('#fff6e6f0',a-W/2,b-H/2,W,H,9*u);word87(x,`${o.v}/${q.d}`,a,b-6*u,19*u,'#1b3b63',null);this.rib(x,a-25*u,b+6*u,50*u,7*u,q.d,[[o.v,p?'#e0a63f':'#d9764a']])}}
  // the rope rings, and the star to finish on
  if(V.rg>0){const[a,b]=P({x:CW156.rug[0],z:CW156.rug[1]},.3);ring75(x,a,b,34*u,Math.min(1,V.rg),8*u)}
  for(const p of hu){const o=this.above(V,p);if(o){const[a,b]=P({x:o.x,z:o.z},3.9),on=own156(o.k),t=on?CN156[o.k]:'?';font87(x,17*u);const W=x.measureText(t).width+20*u;RR(on?'#8e3a2aee':'#0f243cd0',a-W/2,b-13*u,W,26*u,13*u);word87(x,t,a,b,17*u,'#fff6e6',null)}
   if((hu.length>1||V.T<5)&&p.pc==null){const[X,Y]=P(p,3),k=4+Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y-k);x.lineTo(X-9*u,Y-k-13*u);x.lineTo(X+9*u,Y-k-13*u);x.closePath();x.stroke();x.fill()}}
  if(V.ph!=='go'||!ME)return;const pad=q?.on.some(o=>o?.p===ME),nw=ME.z<-2.3,hold=V.hr.includes(ME),pal=all.find(p=>p!==ME);let t='';
  if(V.nt5)t=V.nt5.s;else if(hold)t=`You hold it! ${pal?nm9(pal.c)+' can pick!':''}`;else if(nw)t=V.hr.length?'Stand under one to try it on!':'Somebody holds the rope, then you pick!';
  else if(q&&!q.ok)t=q.w>0?'':pad?'Hold it there! One more, on the other side!':ME.pc!=null?'Bring it to a round mat!':e?V.L5?q.n?`Find a shape with ${q.n} corners!`:'Find the shape with no corners!':`Find a ${SH156[q.n]}!`:V.hp.length?`${nm9(V.hp[0].c)} has ${q.ps.find(o=>o.hh)?.v}/${q.d}. What makes ${q.T===q.d&&V.L5===2?'1 whole':q.T+'/'+q.d}?`:`Two ribbons that make ${q.T===q.d&&V.L5===2?'1 whole':q.T+'/'+q.d}!`;
  else if(V.md&&V.mt>3)t=V.at9?.includes(ME.c)&&hu.length>V.at9.length?'Wait for your friend!':V.mt<12?'Dress up at the wall!':'All dressed? Meet on the star!';
  if(t)this.tip(x,w,h,u,t)}};
