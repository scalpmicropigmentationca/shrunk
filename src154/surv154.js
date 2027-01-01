// ======== SURVIVAL, first level: PILLOW WOODS, on Tethys (Joe, 1 Jan 2027). A woolly wood at bedtime, sleepwalking plushies who want a hug, and a door the crew goes through together
// Nobody is hurt and nobody is scary: a hug makes you sleepy, out of hearts is a nap, and a friend beside you wakes you up. Sleepwalkers stay near their own bed and never follow you from behind
// Find gear on the way, or just run. The skill is the sewing basket: little, count out as many buttons as it asks for. Big: how many bags of 3 make 12. It never blocks the way
// Everybody walks at their own pace: a joined friend has their own picture, so being left behind is still playing
const SVZ={s:8,door:-228,st:[-36,-106,-178],hw:10.6},SVK=['mitt','cape','boot'],SVI={mitt:'x9szm',cape:'x9szc',boot:'x9szb'},SVN={mitt:'Pillow mitts',cape:'Blanket cape',boot:'Spring boots'},SVC=['#cfe6bd','#dccdf2','#c3e0f0','#f6d6b4'],
 pcsv=z=>Math.sin((z+30)*.032)*6.5*Math.min(1,Math.max(0,(SVZ.s-z)/20))*Math.min(1,Math.max(0,(z-SVZ.door)/24)),
 // the wood: trees, flowers and grass, the same on every visit
 SVW=(()=>{const r=rn101(7154),T=[],F=[],G=[],P=[];for(let i=0;i<4000&&T.length<190;i++){const z=14-r()*262,x=pcsv(z)+(r()<.5?-1:1)*(12.6+r()*21);if(T.some(t=>Math.hypot(t.x-x,t.z-z)<3.6))continue;T.push({x,z,s:.95+r()*.6,c:['#7c9450','#8fa85c','#c98a3e','#b4643c','#8a76a8'][Math.floor(r()*5)],r:r()*6})}
  for(let i=0;i<620;i++){const z=12-r()*252,d=(r()<.5?-1:1)*(3.4+r()*11);(i%3?G:F).push({x:pcsv(z)+d,z,c:['#e58fa2','#f0c060','#fff0dc','#b79ad8'][i%4],s:.75+r()*.5,r:r()*6})}
  for(let z=2;z>SVZ.door+6;z-=17)P.push({x:pcsv(z)+(P.length%2?-1:1)*8.9,z});return{T,F,G,P}})();
Object.assign(window,{SVZ,SVW,SVC,SVI,pcsv});
Q76.surv={...Q76.brawl,seed:29,ic:'x9szm',
 set(S){const V=S.vs,e=yR(),n=g104('srv154',0),s=bk104(me104()).s||{};Object.assign(V,{n5:n,e5:e,u:1,hp:[],bt:[],lg:[],gs:[],gear:{},pops:[],nt5:null,naps:0,wakes:0,w5:0,nz:0,ph:'in',go9:0,dr:0,c:{x:0,y:0,z:4,d:17}});
  const k=e?'cnt':'mul',q=s[k],L=e?(q?.dn?1:Math.min(1,q?.L||0)):(q?.dn?2:Math.min(2,q?.L||0));
  // three sewing baskets. The first has exactly enough lying about, so it shows how. Then there are extras. At the last one only the number is left
  V.gs=SVZ.st.map((z,i)=>{let need,b=1;if(e)need=(L?[5,7,9]:[2,3,5])[i]+(L?ri(2):i?ri(2):0);else{const l=STP105[L&&i===1?ri(L+1):L];b=l[(n+i)%l.length];need=[2,3,4][i]+ri(2)}const x=pcsv(z)+(i%2?-5:5),m=need+(i?1+ri(2):0),ps=Array.from({length:m},(_,j)=>{const a=j/m*6.283+i,r=3.6+(j%3)*1.25;return{x:clamp(x+Math.cos(a)*r*1.25,pcsv(z)-9.4,pcsv(z)+9.4),z:z+2+Math.sin(a)*r,t:0,by:null,r:R()*6}});return{i,k:SVK[i],z,x,sk:k,need,b,have:0,ps,f:0,tr:0,md:0,t:0}});
  // where the sleepwalkers have their beds
  const B=(z,n,w)=>{for(let i=0;i<n;i++){const x=pcsv(z)+(i-(n-1)/2)*Math.min(5.4,15/n),zz=z-(i%2)*3.2,k=e?1+(w>1&&i%2?1:0):2+(w>1?ri(2):0);V.bt.push({id:V.nz++,x,z:zz,hx:x,hz:zz,y:0,vx:0,vy:0,vz:0,on:1,yaw:(R()-.5)*.8,n:k,n0:k,cd:.8+R(),wu:0,st:0,sq:0,nap:0,t:R()*6,c:V.nz%4,sw:0,wk:0})}};
  [[-15,1,2],[-62,2,3],[-83,2,3],[-130,3,4],[-152,2,4],[-203,3,5]].forEach(([z,a,b],i)=>B(z,e?a:b,i>2?2:i?1:0));
  // soft logs to hop, with a way round
  V.lg=[[-50,-2.5],[-73,3],[-119,0],[-141,-3],[-192,2.5],[-214,-1.5]].map(([z,x],i)=>({z,x:pcsv(z)+x,w:8.4,c:i%4}))},
 seat(S,p,i){const V=S.vs,o=V.f?.find(q=>V.lc?.[0]===q.c)||V.f?.[0],z=o?Math.min(SVZ.s-2,o.z+1.6):SVZ.s-3+(i%2)*1.4;Object.assign(p,{x:(o?o.x:pcsv(z))+[0,-2.1,2.1,-4,4][i%5],z,y:2.5+i*.3,vx:0,vy:0,vz:0,hp:HP105,yaw:Math.PI,hl:0,pT:-9,pn:0,wk5:0,sl9:0,gn:0,gi:-1,cp9:V.gear.cape?2:0,tgt:null,dash:null,ai5:R(),spin:0,pt:0,cd:0})},
 hum:V=>V.f.filter(p=>!bt20(p.c)),
 floor(V,p){for(const l of V.lg)if(Math.abs(p.x-l.x)<l.w/2+.2&&Math.abs(p.z-l.z)<.62&&p.y>.62)return .92;return 0},
 // a soft bonk, and a sleepwalker who has had enough goes happily back to bed
 bonk(S,V,p,b,n,big){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1,m=V.gear.mitt?2:1;b.vx=dx/d*(big?10:5.5);b.vz=dz/d*(big?10:5.5);b.vy=big?7:3.4;b.on=0;b.st=big?.7:.36;b.sq=1;b.wu=0;b.wk=1;b.cd=Math.max(b.cd,V.e5?1.4:.7);b.n=Math.max(0,b.n-n*m);b.by=p.c;tPuff(b.x,b.y+1.3,b.z,big?18:9);GFX.yarnFx?.('puff',b.x,b.y+1.2,b.z,SVC[b.c],big?1.7:1.1);note(big?98:131,.12,.07,'sine');squeak9((b.c*3+5)%12,.05);if(b.n<=0)this.sleep(S,V,b)},
 land(S,V,p,b,q){p.iv=.7;p.vy=6;p.on=0;p.sq=.7;GFX.yarnFx?.('poof',p.x,p.y+.5,p.z,'',2);S.k44=.5;this.bonk(S,V,p,b,q.n+1,1)},
 oops(S,V,p,b){if(p.cp9>0){p.cp9--;p.iv=1.6;p.sq=.7;b.st=.9;const d=Math.hypot(b.x-p.x,b.z-p.z)||1;b.vx=(b.x-p.x)/d*8;b.vz=(b.z-p.z)/d*8;b.vy=5;b.on=0;tPuff(p.x,p.y+1.2,p.z,18,1);nt75([440,587],.06,80);V.pops.push({x:p.x,y:p.y+3,z:p.z,t:0,s:'Cape!',c:'#ffd98a'});return}Q76.brawl.oops.call(this,S,V,p,b);V.hg=(V.hg||0)+1},
 // ---- gear: pick up buttons, carry them to the basket, stand in the ring
 pick(S,V,p){for(const s of V.gs){if(s.md||Math.abs(p.z-s.z)>13)continue;for(const o of s.ps)if(!o.t&&o.by==null&&Math.hypot(o.x-p.x,o.z-p.z)<1.35&&p.y<2.4){if(p.gi!==s.i){this.drop(V,p);p.gi=s.i}o.by=p.c;p.gn++;p.sq=Math.max(p.sq,.3);note(330*Math.pow(1.122,p.gn),.13,.06,'triangle');tPuff(o.x,1,o.z,7,1);V.pops.push({x:p.x,y:p.y+3,z:p.z,t:0,s:V.e5?''+p.gn:p.gn+(p.gn>1?' bags':' bag'),c:'#ffd23d',z5:1.35});if(V.lc.includes(p.c))say87(V.e5?''+p.gn:`${p.gn} ${p.gn>1?'bags':'bag'}`);break}}
  const s=V.gs[p.gi];if(s&&(s.md||p.z<s.z-16||p.z>s.z+18))this.drop(V,p)},
 drop(V,p){for(const s of V.gs)for(const o of s.ps)if(o.by===p.c)o.by=null;p.gn=0;p.gi=-1},
 give(S,V,s,p){const c=p.gn,tot=s.have+c,ok=tot===s.need,e=V.e5,hu=this.hum(V).length,T=s.need*s.b,B=n=>n===1?'1 bag':n+' bags';
  // only the first try counts. With friends, somebody bringing a part is helping, not a miss
  if(!s.tr&&(ok||tot>s.need||hu<2)){s.tr=1;mark104(s.sk,ok,p.c);s.ok=ok}
  let use=Math.min(c,s.need-s.have);for(const o of s.ps)if(o.by===p.c){if(use>0){use--;o.t=1}o.by=null}s.have=Math.min(s.need,tot);p.gn=0;p.gi=-1;p.ch=.5;
  let m;if(tot<s.need){const k=s.need-tot;m=e?`${tot} so far. ${s.need} needs ${k} more!`:`${B(tot)} of ${s.b} is ${tot*s.b}. ${T} needs ${B(k)} more!`;nt75([392,440],.05,110)}
  else{m=tot>s.need?e?`${tot} is ${tot-s.need} too many. We need ${s.need}!`:`${B(tot)} of ${s.b} is ${tot*s.b}. ${B(s.need)} make ${T}!`:e?`${s.need}! ${SVN[s.k]} for everybody!`:`${s.need} × ${s.b} = ${T}! ${SVN[s.k]} for everybody!`;this.make(S,V,s)}
  V.nt5={t:4.4,s:m};say87(m.replace('×','times').replace('=','is'))},
 make(S,V,s){s.md=1;s.t=0;V.gear[s.k]=1;S.stars+=s.ok?4:2;for(const p of this.crew(V)){p.ch=1;if(s.k==='cape')p.cp9=2}nt75([523,659,784,1047,1319],.06,70);fx100('ready',.5);GFX.yarnFx?.('conf',s.x,2.4,s.z,'',2.2)},
 tick(S,V,dt){V.t5=(V.t5||0)+dt;this.help(S,V);const A=this.crew(V),B=this.awake(V),hu=this.hum(V);S.p=A;
  for(const p of V.hp){for(const k of['iv','ch','st','cd'])p[k]=Math.max(0,p[k]-dt);p.sq=Math.max(0,p.sq-dt*2.6)}
  if(V.nt5&&(V.nt5.t-=dt)<=0)V.nt5=null;for(const q of V.pops)q.t+=dt;V.pops=V.pops.filter(q=>q.t<.9);for(const s of V.gs)s.t+=dt;
  if(V.ph==='in'&&V.T>1){V.ph='go';V.T=0;say87('Bedtime in the Pillow Woods! Find gear, or just run to the door!')}
  const en=V.ph==='end'||V.ph==='open';
  // everybody asleep at once? A little group nap, then up again
  if(V.ph==='go'&&A.length&&A.every(p=>p.hp<1)){V.gn9=(V.gn9||0)+dt;if(V.gn9>2){V.gn9=0;for(const p of A)this.rise(S,V,p,3);for(const b of B){b.cd=3;b.vy=5;b.on=0}}}else V.gn9=0;
  for(const p of A)this.walk(S,V,p,dt,A,B,en);for(const b of V.bt)this.zzz(S,V,b,dt,A,en);
  if(V.ph==='go'){for(const p of hu)if(p.hp>0)this.pick(S,V,p);
   for(const s of V.gs){if(s.md)continue;const q=hu.find(p=>p.gi===s.i&&p.gn>0&&p.hp>0&&p.y<1.5&&Math.hypot(p.x-s.x,p.z-s.z)<2.1);s.f=q?s.f+dt/.8:Math.max(0,s.f-dt*2.5);if(s.f>=1){s.f=0;this.give(S,V,s,q)}}
   // the door waits for every player who is awake. Helpers hurry along by themselves
   const at=hu.filter(p=>p.hp>0&&p.z<SVZ.door+7.4);V.at9=at.map(p=>p.c);if(hu.length&&at.length===hu.length){V.dw9=(V.dw9||0)+dt;if(V.dw9>.7){V.ph='open';V.T=0;for(const p of A){if(p.hp<1)this.rise(S,V,p,HP105);p.ch=1.4;if(!hu.includes(p)){p.x=pcsv(SVZ.door)+(R()-.5)*7;p.z=SVZ.door+5;tPuff(p.x,1,p.z,14,1)}}nt75([392,523,659,784,1047],.06,100);say87('The door is open! Everybody through!')}}else V.dw9=0}
  if(V.ph==='open'){V.dr=Math.min(1,V.dr+dt/.9);if(V.T>2.6){V.ph='end';V.T=0;V.w5=3;for(const p of A)p.ch=99;p104('srv154',V.n5+1);win75(S,6);say87('You made it together!')}}
  const M=[...A.filter(p=>p.hp>0&&!p.dash),...B];for(let i=0;i<M.length;i++)for(let j=0;j<i;j++){const a=M[i],b=M[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||.01;if(d<1.2&&Math.abs(a.y-b.y)<1.6){const q=(1.2-d)/2/d;a.x+=dx*q;a.z+=dz*q;b.x-=dx*q;b.z-=dz*q}}
  for(const o of[...A,...V.bt])this.keep(V,o);for(const p of hu)p.lk9=p.lgb&&p.run?(p.lk9||0)+dt:Math.max(0,Math.min(1.4,p.lk9||0)-dt);
  // two on one phone share one picture, so the one in front waits at its edge
  const lo=hu.filter(p=>V.lc.includes(p.c));if(lo.length>1){const[a,b]=lo[0].z<lo[1].z?lo:[lo[1],lo[0]];if(a.z<b.z-17){a.z=b.z-17;a.vz=Math.max(0,a.vz)}}
  this.cam(V.c,lo.length?lo:hu.slice(0,1),dt,V)},
 keep(V,o){const c=pcsv(o.z);if(Math.abs(o.x-c)>SVZ.hw){o.x=c+Math.sign(o.x-c)*SVZ.hw;o.vx*=-.3}const far=V.ph==='end'||V.ph==='open'?SVZ.door-3:SVZ.door+2.4;if(o.z>SVZ.s)o.z=SVZ.s;if(o.z<far){o.z=far;o.vz=0}
  if(o.y<.62)for(const l of V.lg){const dx=Math.abs(o.x-l.x)-l.w/2-.35,dz=Math.abs(o.z-l.z)-.95;if(dx<0&&dz<0){if(dx>dz)o.x=l.x+Math.sign(o.x-l.x)*(l.w/2+.35);else{o.z=l.z+(Math.sign(o.z-l.z)||1)*.95;o.lgb=1}}}},
 cam(c,L,dt,V){if(!L.length)return c;const x=L.reduce((a,p)=>a+p.x,0)/L.length,z=L.reduce((a,p)=>a+p.z,0)/L.length,sp=Math.max(0,...L.map(p=>Math.max(Math.abs(p.z-z)*1.15,Math.abs(p.x-x)*.7))),en=V.ph==='end'||V.ph==='open',k=c.go?1-Math.exp(-dt*5):1,X=en?pcsv(SVZ.door):x*.82+pcsv(z)*.18,Z=en?SVZ.door+3:z;c.go=1;c.x+=(X-c.x)*k;c.z+=(Z-c.z)*(en?1-Math.exp(-dt*2.4):k);c.d+=((en?18:16.5+sp*1.5)-c.d)*(k===1?1:1-Math.exp(-dt*2.2));return c},
 // one plushie: the moves from the Brawl. Run, jump and double jump, left, right and spin, hold to wind up and let go
 walk(S,V,p,dt,A,B,en){const ai=p.help||bt20(p.c),e=V.e5;p.spin=Math.max(0,(p.spin||0)-dt);p.pt=Math.max(0,(p.pt||0)-dt);p.lgb=0;
  if(V.ph==='end'){p.ix=p.iz=p.ja=p.bo=0;p.ch=9;p.yaw=0;const i=A.indexOf(p),n=A.length,k=1-Math.exp(-dt*2.6);p.x+=(pcsv(SVZ.door)+(i-(n-1)/2)*Math.min(3.2,13/n)-p.x)*k;p.z+=(SVZ.door+4.4-p.z)*k;p.vx=p.vz=0;if(p.on&&R()<dt*1.6){p.vy=7.5;p.on=0}}
  else if(ai)this.mind(S,V,p,dt,A,B);if(p.help&&!(p.cd>0))p.cd=0;
  if(p.hp<1&&!en){p.run=0;p.lv5=0;p.hl=0;if(p.gn)this.drop(V,p);p.vx*=1-Math.min(1,dt*6);p.vz*=1-Math.min(1,dt*6);if((p.ja||p.bo)&&p.cd<=0){p.cd=.6;bub15(p.x,p.y+1.2,p.z,8);note(420,.2,.04,'sine')}p.ja=p.bo=0;
   const h=A.find(o=>o!==p&&o.hp>0&&Math.hypot(o.x-p.x,o.z-p.z)<1.9);p.wk5=h?p.wk5+dt:Math.max(0,p.wk5-dt);if(p.wk5>.7){V.wakes++;h.ch=.5;V.by5=h.c;p.sl9=0;this.rise(S,V,p,3)}
   // the crew is far ahead? Then the nap ends by itself
   else if(!A.some(o=>o!==p&&o.hp>0&&Math.hypot(o.x-p.x,o.z-p.z)<26)){p.sl9=(p.sl9||0)+dt;if(p.sl9>5){p.sl9=0;this.rise(S,V,p,3)}}}
  else if(p.dash){const q=p.dash,b=q.b;q.t-=dt;p.iv=Math.max(p.iv,.3);if(b&&!b.nap){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;p.vx=dx/d*22;p.vz=dz/d*22;p.yaw=Math.atan2(dx,dz)}if((q.f=(q.f||0)-dt)<0){q.f=.03;GFX.yarnFx?.('tail',p.x,p.y+.8,p.z,p.col)}
   for(const o of B)if(o!==b&&!o.st&&Math.hypot(o.x-p.x,o.z-p.z)<1.6)this.bonk(S,V,p,o,1,0);if(b&&!b.nap&&Math.hypot(b.x-p.x,b.z-p.z)<1.7){this.land(S,V,p,b,q);p.dash=null}else if(q.t<=0||b?.nap)p.dash=null;if(!p.dash){p.vx*=.15;p.vz*=.15;p.spin=.3}}
  else if(V.ph!=='end'){const H=V.ph==='go'&&this.hold(V,p),ok=p.st<=0;
   if(p.bo&&ok&&S.t-p.pT>=.17){p.pn=S.t-p.pT<.62?(p.pn+1)%3:0;p.pT=S.t;const big=p.pn===2,o=this.near(p,B,3.6);if(o)p.yaw=Math.atan2(o.x-p.x,o.z-p.z);const x=Math.sin(p.yaw),z=Math.cos(p.yaw);p.vx+=x*(big?9:5);p.vz+=z*(big?9:5);if(big)p.spin=.4;p.pt=.24;p.hl=0;note([262,330,196][p.pn],.09,.05,'triangle');
    setTimeout(()=>{if(TM!==S||S.vs!==V)return;let hit=0;for(const b of this.awake(V)){const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;if(d<(big?2.9:2.7)&&Math.abs(b.y-p.y)<2.4&&(big||(dx*x+dz*z)/d>.1)&&(!hit||big)){hit++;this.bonk(S,V,p,b,1,big);if(!ai)p.tgt=b}}if(!hit)note(131,.08,.03,'sine')},85)}
   if(H&&ok&&p.on){p.hl+=dt;if(p.hl>.36){const n=Math.min(3,1+Math.floor((p.hl-.36)/.45));p.iv=Math.max(p.iv,.2);if(!p.lv5||p.tgt?.nap||!B.includes(p.tgt))p.tgt=this.near(p,B,11)||null;if(n!==p.lv5){p.lv5=n;p.pu5=.25;note(262*Math.pow(1.26,n),.12,.05,'triangle')}if((p.cn5=(p.cn5||0)-dt)<0){p.cn5=.1;GFX.yarnFx?.('wind',p.x,p.y,p.z,p.col,1+n/4)}if(p.tgt)p.yaw=Math.atan2(p.tgt.x-p.x,p.tgt.z-p.z)}}
   else{if(p.lv5&&!H){const b=p.tgt&&!p.tgt.nap?p.tgt:this.near(p,B,11);if(b){p.dash={b,n:p.lv5,t:.9};nt75([392,587,880],.045,45)}else{const a=p.yaw;p.vx+=Math.sin(a)*13;p.vz+=Math.cos(a)*13;p.spin=.4}}p.lv5=0;if(!H)p.hl=0}p.pu5=Math.max(0,(p.pu5||0)-dt);
   const m=Math.hypot(p.ix,p.iz),on=m>.15,L=Math.max(1,m),bo=V.gear.boot?1.15:1,v=(e?8.3:9.6)*bo*(p.lv5?.4:1)*(ai?p.hu9||.9:1),k=1-Math.exp(-dt*(p.st>0?3:p.on?(on?30:22):12));p.run=on?1:0;if(on&&p.pt<=0&&!p.lv5&&ok)p.yaw=Math.atan2(p.ix,p.iz);p.vx+=((on&&ok?p.ix/L*v:0)-p.vx)*k;p.vz+=((on&&ok?p.iz/L*v:0)-p.vz)*k;
   if(p.ja)p.jb=.16;p.jb=(p.jb||0)-dt;if(p.jb>0&&ok&&!p.lv5){if(p.on){p.jb=0;p.on=0;p.vy=11.3*(V.gear.boot?1.12:1);p.dj=0;squeak9(p.c,.05);tPuff(p.x,p.y+.1,p.z,4)}else if(!p.dj){p.dj=1;p.jb=0;p.vy=9.8;p.spin=.4;note(700,.14,.045);tPuff(p.x,p.y+.2,p.z,6)}}p.ja=0}
  p.bo=0;p.vy-=26*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;const g=this.floor(V,p);if(p.y<=g){if(!p.on&&p.vy<-6){p.sq=Math.max(p.sq,.45);note(110,.08,.03,'triangle')}p.y=g;p.vy=0;p.on=1;p.dj=0}else if(p.on&&p.y>g+.1)p.on=0;
  if(!p.on&&p.vy<-2&&p.hp>0)for(const b of B)if(Math.hypot(b.x-p.x,b.z-p.z)<1.2&&p.y<b.y+2.3&&p.y>b.y+1){p.vy=10;p.dj=0;p.sq=.5;this.bonk(S,V,p,b,1,0);break}},
 // helpers stay with a player each, wake nappers first, and bonk a sleepwalker nobody else is busy with
 mind(S,V,p,dt,A,B){p.ix=p.iz=0;p.hd5=0;p.hu9=.9;if(V.ph!=='go'||p.hp<1)return;const H=this.hum(V);if(!H.length)return;const P=A.filter(q=>!H.includes(q)),j=P.indexOf(p),L=H[j%H.length],go=(x,z,s)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)||1;p.ix=dx/d*s;p.iz=dz/d*s;const l=V.lg.find(l=>Math.abs(p.x-l.x)<l.w/2+.5&&Math.abs(p.z-l.z)<2&&(z-l.z)*(p.z-l.z)<0);if(l&&p.on)p.ja=1;return d};
  if(Math.hypot(L.x-p.x,L.z-p.z)>24){p.x=clamp(L.x+(j%2?-1:1)*2.2,pcsv(L.z)-9,pcsv(L.z)+9);p.z=Math.min(SVZ.s,L.z+1.8);p.y=1.5;p.vx=p.vz=p.vy=0;p.on=0;tPuff(p.x,p.y,p.z,18,1);return}
  const nap=this.near(p,A.filter(o=>o!==p&&o.hp<1&&!P.some(q=>q!==p&&q.hp>0&&q.wb===o.c)),30);p.wb=null;if(nap){p.wb=nap.c;if(Math.hypot(nap.x-p.x,nap.z-p.z)>1.4)go(nap.x,nap.z,1);return}
  p.ai5-=dt;const b=this.near(L,B.filter(b=>b.wk>=1&&!H.some(q=>q.tgt===b)&&!P.some(q=>q!==p&&q.tb9===b.id)),8);p.tb9=b?.id;if(b){const d=Math.hypot(b.x-p.x,b.z-p.z);if(d>2.1)go(b.x,b.z,.9);else if(p.ai5<0){p.ai5=(V.e5?1.9:1.3)+R()*.7;p.bo=1}else if(d<1.9)go(2*p.x-b.x,2*p.z-b.z,.4);return}
  const s=j%2?-1:1,tx=L.x+s*(2.1+(j>>1)),tz=L.z+1.3,d=Math.hypot(tx-p.x,tz-p.z);if(d>6)p.hu9=1.08;if(d>.9)go(tx,tz,Math.min(1,.35+d*.2));else if(L.run)p.yaw=Math.PI},
 // a sleepwalking plushie: wakes up a little when you come close, shuffles over with its arms out, and opens them wide well before a hug
 // it stays near its bed, and once you have passed it just yawns and waves
 zzz(S,V,b,dt,A,en){const e=V.e5;b.t+=dt;for(const k of['cd','st','sw'])b[k]=Math.max(0,b[k]-dt);b.sq=Math.max(0,b.sq-dt*2.4);b.run=0;
  if(b.nap||b.st>0||en||V.ph!=='go'){const k=1-Math.exp(-dt*(b.st>0?2:7));b.vx-=b.vx*k;b.vz-=b.vz*k;if(!b.nap&&en)b.wv=1}
  else{const up=A.filter(p=>p.hp>0&&!p.dash&&p.z>b.z-1.6&&Math.hypot(p.x-b.hx,p.z-b.hz)<(b.wk?14.5:12.5)),o=up.includes(b.o)&&R()>dt*.4?b.o:b.o=this.near(b,up),sp=e?2.3:4.7;
   b.wk=clamp(b.wk+(o?dt/(e?1:.6):-dt*.5),0,1);b.wv=!o&&b.wk>0?1:0;
   if(b.wu>0){b.vx*=1-Math.min(1,dt*9);b.vz*=1-Math.min(1,dt*9);if((b.wu-=dt)<=0){b.wu=0;b.sw=.4;note(196,.1,.05,'triangle');for(const p of A)if(p.hp>0&&p.iv<=0&&!p.dash&&Math.hypot(p.x-b.x,p.z-b.z)<2.2&&p.y<1.5){this.oops(S,V,p,b);break}}}
   else if(o&&b.wk>=1){const dx=o.x-b.x,dz=o.z-b.z,d=Math.hypot(dx,dz)||1,busy=V.bt.filter(q=>q.wu>0&&q.o===o).length,want=b.cd>0?3.7:1.6,s=d>want+.25?1:d<want-.7?-.7:0,k=1-Math.exp(-dt*8);b.vx+=(dx/d*s*sp+Math.sin(b.t*1.7+b.id)*.7-b.vx)*k;b.vz+=(dz/d*s*sp-b.vz)*k;b.run=Math.hypot(b.vx,b.vz)>.6?1:0;b.yaw=Math.atan2(dx,dz);if(b.cd<=0&&d<2.1&&busy<(e?1:2)){b.wu=b.w0=e?1.15:.52;b.cd=(e?3.6:1.7)+R()*(e?1.6:.9);note(240,.18,.03,'triangle')}}
   else{const dx=b.hx-b.x,dz=b.hz-b.z,d=Math.hypot(dx,dz),k=1-Math.exp(-dt*6),s=d>.6?1.5:0;b.vx+=((d?dx/d:0)*s-b.vx)*k;b.vz+=((d?dz/d:0)*s-b.vz)*k;b.run=s?1:0;if(s)b.yaw=Math.atan2(dx,dz);else if(!o)b.yaw+=Math.sin(b.t*.6)*dt*.2}}
  b.vy-=24*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;const g=this.floor(V,b);if(b.y<=g){if(!b.on&&b.vy<-7){b.sq=.8;note(120,.09,.04,'triangle');tPuff(b.x,.2,b.z,7)}b.y=g;b.vy=0;b.on=1}},
 tip(x,w,h,u,s){return Q76.mount.tip(x,w,h,u,s)},
 hud(x,w,h,S,V,u,A){const all=this.crew(V),e=V.e5,hu=this.hum(V),P=(o,y)=>GFX.spotR(o.x,(o.y||0)+y,o.z),me=V.me9??V.lc?.[0],ME=all.find(p=>p.c===me)||all[0];
  // along the top: hearts for everybody, and the three pieces of gear
  {const n=all.length,hs=Math.min(13*u,(w*.5)/n/6.4),fs=hs*1.75,W=fs+hs*HP105+14*u,g=7*u,G=SVK.length*(fs+5*u)+8*u,T=n*W+(n-1)*g+g+G,X0=Math.max(w*.5-T/2,Math.min(134,w*.2)),Y=8;let X=X0;for(const p of all){pill75(x,X,Y,W,fs+6*u,p.help?'#0f243cb0':'#0f243ce0');x.globalAlpha=p.hp>0?1:.5;dr7(x,fc7(p.k),X+4*u,Y+3*u,fs);for(let i=0;i<HP105;i++){x.globalAlpha=i<p.hp?1:.32;dr7(x,src7(i<p.hp?'vhrt':'vhr0'),X+fs+6*u+i*hs,Y+3*u+(fs-hs)/2,hs)}x.globalAlpha=1;x.fillStyle=p.col||'#ffd23d';x.fillRect(X+fs+7*u,Y+fs+1*u,hs*HP105-3*u,2.4*u);X+=W+g}
   pill75(x,X,Y,G,fs+6*u,'#0f243ce0');SVK.forEach((k,i)=>{x.globalAlpha=V.gear[k]?1:.25;dr7(x,src7(SVI[k]),X+6*u+i*(fs+5*u),Y+3*u,fs)});x.globalAlpha=1}
  if(V.ph==='end')return;
  // what the basket asks for
  for(const s of V.gs){if(s.md&&s.t>2||!ME||Math.abs(s.z-ME.z)>21)continue;const[a,b]=P(s,3.5);if(s.md)continue;const pic=s.i<2,t=e?''+s.need:''+s.need*s.b,z=34*u,sub=e?'':`bags of ${s.b}`;font87(x,z);const W=Math.max(x.measureText(t).width+34*u,e?pic?Math.min(5,s.need)*15*u+22*u:0:104*u),rows=e&&pic?Math.ceil(s.need/5):0,H=(e?42+rows*15:62)*u,X=clamp(a,W/2+142,w-W/2-8),Y=clamp(b-H,54*u,h-H-60*u);RR('#0f243c55',X-W/2,Y+3*u,W,H,16*u);RR('#fff6e6',X-W/2,Y,W,H,16*u);sewn13(x,X-W/2,Y,W,H,16*u,'#c9902f');word87(x,t,X,Y+22*u,z,'#1b3b63',null);if(!e)word87(x,sub,X,Y+48*u,16*u,'#8e3a2a',null);
   for(let i=0;i<s.need&&pic&&e;i++){const r=Math.floor(i/5),m=Math.min(5,s.need-r*5);x.beginPath();x.arc(X+(i%5-(m-1)/2)*15*u,Y+(45+r*15)*u,5.2*u,0,7);x.fillStyle=i<s.have?'#e0a63f':'#0f243c26';x.strokeStyle='#b4532c';x.lineWidth=2*u;x.fill();x.stroke()}
   if(s.f>0){const[c,d]=P(s,.2);ring75(x,c,d,26*u,Math.min(1,s.f),7*u)}}
  // bags show what is in them
  if(!e)for(const s of V.gs)if(!s.md)for(const o of s.ps)if(!o.t&&o.by==null&&ME&&Math.abs(o.z-ME.z)<15){const[a,b]=P(o,.75);word87(x,''+s.b,a,b,17*u,'#1b3b63','#fff6e6',.28)}
  for(const p of all){const[X,Y]=P(p,3);if(X<-60||X>w+60)continue;if(p.hp<1){for(let i=0;i<2;i++){const k=(S.t*.45+i*.5)%1;x.globalAlpha=1-k;word87(x,'z',X+(10+k*16)*u,Y+(30-k*30)*u,(13+k*9)*u,'#ffd98a','#1b3b63')}x.globalAlpha=1;const k=Math.min(1,p.wk5/.7),r=17*u;x.lineWidth=5*u;x.strokeStyle='#fff6e670';x.beginPath();x.arc(X,Y+26*u,r,0,7);x.stroke();if(k>0){x.strokeStyle='#ffd23d';x.beginPath();x.arc(X,Y+26*u,r,-Math.PI/2,-Math.PI/2+k*Math.PI*2);x.stroke()}continue}
   if(p.gn>0){const t=e?''+p.gn:p.gn+(p.gn>1?' bags':' bag'),z=(e?26:20)*u;font87(x,z);const W=x.measureText(t).width+24*u;RR('#8e3a2aee',X-W/2,Y-z*.7,W,z*1.32,z*.6);sewn13(x,X-W/2,Y-z*.7,W,z*1.32,z*.6,'#ffd98a');word87(x,t,X,Y,z,'#fff6e6',null)}
   else if(p.lv5){for(let i=0;i<3;i++){x.beginPath();x.arc(X+(i-1)*15*u,Y,5.6*u,0,7);x.fillStyle=i<p.lv5?'#ffd23d':'#0f243c90';x.strokeStyle='#fff6e6';x.lineWidth=2*u;x.fill();x.stroke()}}
   else if(hu.includes(p)&&(hu.length>1||V.ph==='in'||V.T<5)){const q=4+Math.sin(S.t*5)*3;x.fillStyle=p.col;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y-q);x.lineTo(X-9*u,Y-q-13*u);x.lineTo(X+9*u,Y-q-13*u);x.closePath();x.stroke();x.fill()}}
  for(const b of V.bt){if(!ME||Math.abs(b.z-ME.z)>24)continue;const[X,Y]=P(b,2.95);if(X<-20||X>w+20)continue;if(b.nap||b.wk<1&&!b.wv){const k=(b.t*.4)%1;x.globalAlpha=(1-k)*.9;word87(x,'z',X+(8+k*16)*u,Y-k*26*u,(12+k*9)*u,'#d8e6ff','#1b3b63');x.globalAlpha=1}else if(b.wk>=1)for(let i=0;i<b.n0;i++){x.beginPath();x.arc(X+(i-(b.n0-1)/2)*13*u,Y,4.8*u,0,7);x.fillStyle=i<b.n?'#ffd23d':'#0f243c80';x.strokeStyle='#1b3b63';x.lineWidth=2*u;x.fill();x.stroke()}}
  for(const q of V.pops){const[a,b]=GFX.spotR(q.x,q.y+Math.max(0,q.t)*1.3,q.z);x.globalAlpha=1-Math.max(0,q.t)/.9;if(q.ht)dr7(x,src7('vhrt'),a-13*u,b-13*u,26*u);else word87(x,q.s,clamp(a,40*u,w-40*u),Math.max(b,70*u),20*u*(q.z5||1),q.c,'#1b3b63');x.globalAlpha=1}
  if(V.ph!=='go'||!ME)return;const s=V.gs.find(s=>!s.md&&Math.abs(s.z-ME.z)<11),wa=V.at9?.includes(ME.c)&&hu.find(p=>!V.at9.includes(p.c));
  if(ME.lk9>.5)this.tip(x,w,h,u,'Hop over, or walk round!');else if(wa)this.tip(x,w,h,u,`${nm9(wa.c)} is on the way!`);else if(V.nt5)this.tip(x,w,h,u,V.nt5.s);else if(ME.hp<1)this.tip(x,w,h,u,'A friend beside you wakes you up');else if(s&&ME.gn>0)this.tip(x,w,h,u,e?`Bring ${s.need} to the basket!`:`How many bags of ${s.b} make ${s.need*s.b}?`);else if(s&&s.i===0)this.tip(x,w,h,u,e?`Pick up ${s.need} buttons!`:`How many bags of ${s.b} make ${s.need*s.b}?`);else if(V.T<6)this.tip(x,w,h,u,'Find gear, or just run to the door!')}};
// a joined friend looks through their own eyes: own picture, own pace, whoever is ahead or behind
function vsurv(q,e,dt,t){const S=TM,V=S.vs,p=vF(q.c);q.ap=0;if(!p)return;q.sc154=Q76.surv.cam(q.sv154===V&&q.sc154||{x:p.x,y:0,z:p.z,d:17},[p],dt,V);q.sv154=V;e.own=1;if(e.odd^=1)return;const W=Object.create(S);W.v2=1;W.vs=Object.create(V);W.vs.c=q.sc154;W.vs.me9=q.c;show40(e,()=>GFX.team3(W,DV,t,{}));if(!e.own)return;const x=e.x;x.save();try{x.scale(e.c.width/DV.w,e.c.height/DV.h);Q76.surv.hud(x,DV.w,DV.h,S,W.vs,clamp(DV.h/340,.9,1.35),V.f)}catch{}x.restore()}
