// ======== CALLISTO: CHICK CROSSING (Joe, 29 Dec 2026: "the chicken road cross game"). Little chicks are lost all over San Francisco.
// Hop over streets, trolley tracks and the bay, and lead them home to the coop. All our own: name, city, traffic, chicks and rules.
// Own move: the STOP paddle. Hold it up and the traffic in front of you brakes and waits.
// Nothing chases you and nobody is ever out: a bump is a somersault back to the last safe sidewalk
const CZ92=2,CX92=5,W92=26,NM92=['Alamo Square','Chinatown','The Wharf','Golden Gate Park'],SAY92=['zero','one','two','three','four','five','six','seven','eight','nine','ten'],
 // a street is the same every time for the same level, so you can learn it
 lay92=lv=>{let s=9200+lv*37;const r=()=>(s=s*16807%2147483647)/2147483647,e=yR(),rows=[],hard=Math.min(1,lv/9),add=(k,o={})=>rows.push({k,i:rows.length,f:1,...o}),n=Math.min(44,17+lv*3);r();r();
  const grass=(b=0)=>{const t=[];for(let c=-8;c<=8;c++)if(Math.abs(c)>CX92||b&&t.filter(q=>Math.abs(q)<=CX92).length<3&&r()<.24)t.push(c);add('g',{t})};
  const road=()=>{const d=r()<.5?-1:1,big=r()<.25+hard*.15,v=(e?2.3:3.4)+r()*(e?1:1.7)+hard*(e?1:2.6),g=(e?9.5:7.6)-hard*1.6+r()*3,c=[];for(let x=-W92;x<W92-g*.6;x+=g+(big?2:0)+r()*3)c.push({x,l:big?4.4:2.7,c:Math.floor(r()*6),b:0});add('r',{d,v,c,big})};
  const track=()=>add('t',{d:r()<.5?-1:1,w:2+r()*4,x:99,on:0});
  const water=j=>{const d=j%2?1:-1,v=(e?1.1:1.6)+r()*.7+hard*.9,c=[];for(let x=-W92;x<W92-4;){const l=(e?5:4)+r()*1.6-hard*.8;c.push({x:x+l/2,l,c:r()<.3?1:0});x+=l+(e?2:2.5)+r()*1.6+hard*.5}add('w',{d,v,c})};
  grass();grass();grass();let last='';while(rows.length<n){const o=['r','r',lv>0||rows.length>9?'t':'r',lv>0||rows.length>11?'w':'r'].filter(q=>q!==last||q==='r'),k=o[Math.floor(r()*o.length)];last=k;
   if(k==='r'){const m=1+Math.floor(r()*Math.min(3.6,1.8+lv*.3));for(let i=0;i<m;i++)road()}else if(k==='t'){track();if(lv>3&&r()<.4)track()}else{const m=1+Math.floor(r()*Math.min(3,1.3+lv*.25));for(let i=0;i<m;i++)water(i)}grass(1);if(r()<.3)grass(1)}
  const home=rows.length;for(let i=0;i<4;i++)grass();
  // the lost chicks wait on the sidewalks, spread evenly along the way
  const G=rows.filter(q=>q.k==='g'&&q.i>2&&q.i<home),want=Math.min(10,3+lv),ch=[];for(let i=0;i<want;i++){const q=G[Math.min(G.length-1,Math.floor((i+.5)/want*G.length))],fr=[];for(let c=-CX92+1;c<CX92;c++)if(!q.t.includes(c)&&!ch.some(o=>o.r===q.i&&o.c===c))fr.push(c);const c=fr[Math.floor(r()*fr.length)]??0;ch.push({r:q.i,c,x:c*CZ92,z:-q.i*CZ92,y:0,st:0,w:r()*6,yaw:0,n:i})}
  return{rows,home,ch}};
Q76.chik={seed:19,ic:'x9stp',
 set(S){const V=S.vs,lv=V.lv=PF.ck92||0;Object.assign(V,lay92(lv),{nm:0,got:0,stp:[],hint:1,wt:0,c:{x:0,y:2,z:0,d:26}})},
 seat(S,p,i){const V=S.vs,L=V.f.find(q=>!bt20(q.c)),r=L?.sf92?.[0]??1,x=((i+1>>1)*(i%2?1:-1))%(CX92)*CZ92;Object.assign(p,{r,x,z:-r*CZ92,y:0,hp:0,q92:null,sf92:[r,x],bk92:0,pc92:0,pd92:0,hs92:0,hz:0,hl:0,yaw:Math.PI,on:1,tr92:[],iv:1})},
 row:(V,p)=>V.rows[Math.max(0,Math.min(V.rows.length-1,p.r))],
 raft:(q,x,m=.35)=>q.c.find(o=>Math.abs(o.x-x)<o.l/2+m),
 hop(V,p,dx,dz){if(p.bk92>0||p.hz)return;if(p.hp>0){if(p.hp<.13)p.q92=[dx,dz];return}const R1=p.r+dz;p.yaw=dx?dx*Math.PI/2:dz>0?Math.PI:0;const q=V.rows[R1];let X=p.x+dx*CZ92;if(!q||R1<0){p.sq=.3;return}
  if(q.k!=='w')X=Math.round(X/CZ92)*CZ92;else{const o=this.raft(q,X,.9);if(o)X=clamp(X,o.x-o.l/2+.5,o.x+o.l/2-.5)}if(Math.abs(X)>CX92*CZ92+(q.k==='w'?1:.1)||q.k==='g'&&q.t.includes(Math.round(X/CZ92))){p.sq=.4;note(196,.05,.03,'triangle');return}
  p.a92=[p.x,p.z,X,-R1*CZ92];p.r=R1;p.hp=.17;p.on=0;p.of92=null;p.tr92.unshift([p.x,p.z]);if(p.tr92.length>40)p.tr92.length=40;if(!bt20(p.c))note(420+(p.hl++%4)*50,.05,.028,'sine')},
 bonk(S,V,p,wet){p.bk92=1.05;p.hp=0;p.q92=null;p.a92=[p.x,p.z,p.sf92[1],-p.sf92[0]*CZ92];p.wet=wet;p.st=wet?0:.9;giggle(p.c&1);if(wet){nt75([392,294,220],.055,70,'sine');for(let i=0;i<3;i++)tPuff(p.x+(R()-.5),.3,p.z,14)}else{nt75([330,262,196],.06,60);tPuff(p.x,1,p.z,26,1)}
  // one chick gets a fright and runs to the safe sidewalk. Pick it up again on the way
  const mine=V.ch.filter(o=>o.st===1&&o.by===p.c),o=mine[mine.length-1],q=V.rows[p.sf92[0]];if(o&&!yR()){const fr=[];for(let c=-CX92+1;c<CX92;c++)if(!q.t?.includes(c)&&Math.abs(c*CZ92-p.sf92[1])>2.5)fr.push(c);const c=fr[Math.floor(R()*fr.length)];if(c!==undefined){o.st=0;o.r=p.sf92[0];o.c=c;o.fl=1;V.got--}}},
 tick(S,V,dt){const A=V.f,hu=A.filter(p=>!bt20(p.c)),lead=A.find(p=>V.lc?.[0]===p.c)||hu[0]||A[0];if(!lead)return;if(V.ph==='in'&&V.T>.3){V.ph='go';V.T=0}
  for(const o of V.stp)o.t-=dt;V.stp=V.stp.filter(o=>o.t>0);
  for(const q of V.rows){const st=V.stp.some(o=>q.i>=o.r-1&&q.i<=o.r+3);
   if(q.k==='r'||q.k==='w'){if(q.k==='r')q.f+=((st?0:1)-q.f)*Math.min(1,dt*(st?11:3));const v=q.d*q.v*(q.k==='r'?q.f:1);for(const o of q.c){o.x+=v*dt;if(o.x*q.d>W92)o.x-=q.d*W92*2}}
   else if(q.k==='t'){const near=hu.some(p=>Math.abs(p.r-q.i)<7);if(q.on){q.f+=((st?0:1)-q.f)*Math.min(1,dt*(st?9:3));q.x+=q.d*(yR()?11:16)*q.f*dt;if(q.x*q.d>34){q.on=0;q.w=(yR()?4.5:3)+R()*3}}else{q.w-=dt;q.al=q.w<1.7;if(q.al&&near&&(q.bl=(q.bl||0)-dt)<0){q.bl=.34;note(1319,.12,.03,'sine')}if(q.w<=0){q.on=1;q.x=-q.d*34;q.f=1;q.al=1;if(near)nt75([1047,1319],.045,90,'sine')}}}}
  for(const p of A){const bot=bt20(p.c);p.pc92=Math.max(0,p.pc92-dt);p.pd92=Math.max(0,p.pd92-dt);p.hs92=Math.max(0,p.hs92-dt);p.run=0;
   if(V.ph!=='go'){p.ja=p.bo=0;if(p.hp<=0){p.y=Math.max(0,p.y-dt*4);p.on=1}else p.hp=0;continue}
   if(p.bk92>0){p.bk92-=dt;const k=1-Math.max(0,p.bk92)/1.05,e=k*k*(3-2*k),a=p.a92;if(k<.28){p.y=p.wet?-k*4:0}else{const j=(k-.28)/.72,f=j*j*(3-2*j);p.x=a[0]+(a[2]-a[0])*f;p.z=a[1]+(a[3]-a[1])*f;p.y=Math.sin(j*Math.PI)*4.4}p.on=0;p.ja=p.bo=0;if(p.bk92<=0){p.x=a[2];p.z=a[3];p.y=0;p.r=p.sf92[0];p.on=1;p.sq=.8;p.iv=1.2;p.tr92=[];note(523,.1,.04,'triangle')}continue}
   // what the thumb says: a hop each time, and holding the stick keeps you hopping
   const m=Math.hypot(p.ix||0,p.iz||0);if(p.ja)this.hop(V,p,0,1);if(m>.5&&p.hs92<=0){Math.abs(p.ix)>Math.abs(p.iz)?this.hop(V,p,Math.sign(p.ix),0):this.hop(V,p,0,p.iz<0?1:-1);p.hs92=.25}else if(m<.3)p.hs92=0;
   if(p.bo&&!bot){if(p.pc92<=0){p.pc92=yR()?4.5:6.5;p.pd92=yR()?3.4:2.6;V.stp.push({r:p.r,t:p.pd92});p.ch=0;nt75([988,988],.055,130,'square');say87('Stop!');tPuff(p.x,3,p.z,12,1)}else note(220,.06,.03,'triangle')}p.ja=p.bo=0;
   if(p.hp>0){p.hp-=dt;const k=1-Math.max(0,p.hp)/.17,a=p.a92;p.x=a[0]+(a[2]-a[0])*k;p.z=a[1]+(a[3]-a[1])*k;p.y=Math.sin(k*Math.PI)*.95;if(p.hp<=0){p.y=0;p.on=1;p.sq=.42;const q=this.row(V,p);
     if(q.k==='w'&&!bot){const o=this.raft(q,p.x);if(!o){this.bonk(S,V,p,1);continue}p.of92=[o,p.x-o.x];tPuff(p.x,.2,p.z,3)}
     if(q.k==='g'){p.x=Math.round(p.x/CZ92)*CZ92;p.sf92=[p.r,p.x]}if(p.q92){const n=p.q92;p.q92=null;this.hop(V,p,...n)}}}
   else if(p.of92){p.x=p.of92[0].x+p.of92[1];if(Math.abs(p.x)>CX92*CZ92+3.2&&!bot){this.bonk(S,V,p,1);continue}}
   if(!bot&&p.iv<=0){const q=V.rows[clamp(Math.round(-p.z/CZ92),0,V.rows.length-1)];if(q.k==='r'&&p.y<.85&&q.c.some(o=>Math.abs(o.x-p.x)<o.l/2+.42)||q.k==='t'&&q.on&&Math.abs(q.x-p.x)<4.6+.4){this.bonk(S,V,p,0);continue}}
   if(!p.hz&&p.r>=V.home){p.hz=1;p.ch=2;nt75([659,784,1047],.05,70)}
   if(p!==lead&&!p.hz&&lead.r-p.r>12){p.sf92=[...lead.sf92];p.bk92=.9;p.a92=[p.x,p.z,p.sf92[1]+(p.sf92[1]>0?-2:2),-p.sf92[0]*CZ92];p.wet=0}}
  // the chicks: peep on the sidewalk, then hop along behind you in a line. They paddle over water like little ducks
  const nn={};for(const o of V.ch){o.w+=dt;if(o.st===0){const X=o.c*CZ92,Z=-o.r*CZ92,k=1-Math.exp(-dt*6);o.x+=(X-o.x)*k;o.z+=(Z-o.z)*k;o.y=Math.abs(Math.sin(o.w*4))*(Math.sin(o.w)>0?.35:.06);o.yaw=Math.sin(o.w*.8);if(Math.hypot(X-o.x,Z-o.z)<.4)o.fl=0;
     if(!o.fl)for(const p of hu)if(p.bk92<=0&&Math.abs(p.x-X)<1.5&&Math.abs(p.z-Z)<1.5||p.bk92<=0&&p.r===o.r&&Math.abs(p.x-X)<2.3){o.st=1;o.by=p.c;V.got++;S.stars++;p.ch=.45;nt75([1047,1319,1568],.045,55);tPuff(o.x,.8,o.z,18,1);V.wrd={n:V.got,t:0};say87(SAY92[V.got]);break}}
   else if(o.st===1){const p=A.find(q=>q.c===o.by)||lead,j=nn[p.c]=(nn[p.c]||0)+1,t=p.tr92[j-1]||[p.sf92[1]+(j%2?1:-1)*(.5+j*.15),-p.sf92[0]*CZ92+.7],dx=t[0]-o.x,dz=t[1]-o.z,d=Math.hypot(dx,dz),k=1-Math.exp(-dt*11);o.x+=dx*k;o.z+=dz*k;if(d>.15)o.yaw=Math.atan2(dx,dz);const q=V.rows[clamp(Math.round(-o.z/CZ92),0,V.rows.length-1)];o.wt=q.k==='w';o.y=o.wt?-.18+Math.sin(o.w*5)*.06:d>.2?.35:Math.abs(Math.sin(o.w*6))*.08;if(p.hz){o.st=2;o.y=0;S.stars++}}
   else{const a=o.n/V.ch.length*6.283+S.t*.5,X=Math.cos(a)*3.1,Z=-(V.home+1.4)*CZ92+Math.sin(a)*1.5,k=1-Math.exp(-dt*4),dx=X-o.x,dz=Z-o.z;o.x+=dx*k;o.z+=dz*k;o.yaw=Math.atan2(dx,dz);o.y=Math.abs(Math.sin(o.w*9))*.5}}
  if(V.wrd&&(V.wrd.t+=dt)>1.1)V.wrd=null;
  if(V.ph==='go'){const H=hu.filter(p=>!NZ.on[p.c]);if(H.some(p=>p.hz))V.wt+=dt;if(H.length&&H.every(p=>p.hz)&&V.wt>.4||V.wt>9){V.ph='end';V.T=0;V.sh=V.ch.filter(o=>o.st===2).length;V.all=V.sh===V.ch.length;for(const p of A)p.ch=99;PF.ck92=V.lv+1;keep();win75(S,V.all?8:4);setTimeout(()=>TM===S&&fw14(6),300);say87(V.all?'Everybody is home!':'You made it!')}}
  // the picture leads a little ahead, and opens up when friends spread out
  const L=hu.length?hu:A,c=V.c,k=c.go?1-Math.exp(-dt*5):1;c.go=1;const z0=Math.min(...L.map(p=>p.z)),z1=Math.max(...L.map(p=>p.z)),X=L.reduce((s,p)=>s+p.x,0)/L.length;c.x+=(X*.45-c.x)*k;c.z+=((z0+z1)/2-1.6-c.z)*k*.8;c.d+=(clamp(23+(z1-z0)*.95,23,44)-c.d)*k*.4},
 hud(x,w,h,S,V,u,A){const me=A.find(p=>V.lc?.[0]===p.c)||A[0];if(!me)return;const n=V.ch.length,f=22*u,W=f*n*1.04+14*u,X=w/2-W/2;pill75(x,X,6*u,W,f+9*u);V.ch.forEach((o,i)=>{x.globalAlpha=i<V.got?1:.25;dr7(x,src7('x9chk'),X+7*u+i*f*1.04,10*u,f)});x.globalAlpha=1;
  if(V.ph!=='end'){const q=clamp(me.r/V.home,0,1);RR('#5a2f5870',X+8*u,f+20*u,W-16*u,6*u,3*u);RR('#ffd23d',X+8*u,f+20*u,Math.max(6*u,(W-16*u)*q),6*u,3*u)}
  if(V.wrd){const p=me,[a,b]=GFX.spot(p.x,p.y+3.1,p.z),k=Math.min(1,V.wrd.t*6);nm76(x,V.wrd.n,a,b-V.wrd.t*16*u,44*u*(k+Math.sin(k*3.14)*.3))}
  // the paddle fills up again over your head
  if(V.ph==='go'&&me.pc92>0&&me.pd92<=0&&me.bk92<=0){const[a,b]=GFX.spot(me.x,me.y+2.7,me.z);ring75(x,a,b,8*u,1-me.pc92/(yR()?4.5:6.5),4*u,'#ff5f7a')}
  const tip=(s,Y)=>{const z=25*u;x.font=`700 ${z}px 'Baloo 2',ui-rounded,sans-serif`;x.textAlign='center';x.textBaseline='middle';const m=x.measureText(s).width;pill75(x,w/2-m/2-18*u,Y-z*.8,m+36*u,z*1.6,'#5a2f58e0');x.fillStyle='#fff6e6';x.fillText(s,w/2,Y+2*u);x.textAlign='start';x.textBaseline='alphabetic'};
  if(V.ph==='go'&&me.r<2)tip(S.loc===2?'Hop home with the chicks!':'Tap to hop! Slide to turn!',h*.86);else if(V.ph==='go'&&V.T<60&&!V.us92&&V.lv<2&&V.rows[me.r+1]?.k==='r'&&me.pc92<=0&&me.bk92<=0)tip('STOP makes cars wait!',h*.86);if(me.pc92>0)V.us92=1;
  if(V.ph==='end')word87(x,V.all?'Everybody is home!':V.sh+' of '+n+' chicks home!',w/2,h*.2,40*u*Math.min(1,V.T*4),'#ffd23d','#5a2f58',.24);else if(V.T<2.2&&V.lv>=0&&me.r<3)word87(x,NM92[V.lv%4],w/2,h*.27,36*u,'#fff6e6','#5a2f58',.22);
  if(V.hm.length>1&&V.ph!=='end')tag75(x,V,S,2.5)}};
// plushies you added on this phone hop along right behind you. Traffic lets them pass
function bX92(S,V,p,dt,L,i){if(V.ph!=='go'||p.hp>0||p.bk92>0||!L||L===p)return;p.w92=(p.w92||0)-dt;if(p.w92>0)return;const t=L.r-p.r,s=((i>>1)+1)*(i%2?1:-1)*CZ92,dx=L.x+s-p.x;if(t>0&&(L.r>p.r+(V.rows[L.r].k==='g'?0:1)||L.hz)){Q76.chik.hop(V,p,0,1);if(p.hp<=0)Q76.chik.hop(V,p,p.x>0?-1:1,0);p.w92=.2+R()*.12}else if(Math.abs(dx)>CZ92&&t<2){Q76.chik.hop(V,p,Math.sign(dx),0);p.w92=.35+R()*.3}}
// the whole screen is the button: tap to hop ahead, slide any way to hop that way. Only the STOP paddle keeps its own button
{const c=document.createElement('style');c.textContent='body.ck92 #dash #w4:not(.two) :is(.fz,.fs,.ja){display:none!important}';document.head.append(c);setInterval(()=>{const on=KD75()==='chik'&&TM.ph==='play';if(document.body.classList.contains('ck92')!==on)document.body.classList.toggle('ck92',on)},150);
 let q=null;const ok=()=>D?.team&&TM?.ph==='play'&&!PZ9&&KD75()==='chik'&&TM.loc!==2,me=()=>TM.vs.f.find(p=>p.c===TM.vs.lc?.[0]),go=(a,b)=>{const p=me();if(p&&TM.vs.ph==='go'){NZ.id[p.c]=0;Q76.chik.hop(TM.vs,p,a,b)}};
 dc.addEventListener('pointerdown',e=>{if(!ok()||q)return;e.preventDefault();if(!ac)try{ac=new AudioContext()}catch{}const[x,y]=pt46(e);q={id:e.pointerId,x,y,m:0}});
 addEventListener('pointermove',e=>{if(!q||e.pointerId!==q.id||!ok())return;const[x,y]=pt46(e),a=x-q.x,b=y-q.y;if(Math.hypot(a,b)>(q.m?44:24)){Math.abs(a)>Math.abs(b)?go(Math.sign(a),0):go(0,b<0?1:-1);q.x=x;q.y=y;q.m=1}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(!q||e.pointerId!==q.id)return;const m=q.m;q=null;if(!m&&n==='pointerup'&&ok())go(0,1)})}
