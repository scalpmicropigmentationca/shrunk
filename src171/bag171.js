// ======== NO MORE MALLET: PICK YOUR WEAPON EVERYWHERE YOU SWING ONE (Joe, 1 Jan 2027: "Instead of a mallet I want to choose the weapons, remember I said that")
// Adventure Village and Forest Nights now use the eight toy weapons and the bag of the Adventure (src143): the same choice, kept with your plushie. The first time it asks, after that the bag button is always there
// Each one works its own way: the bow, the spear, the boomerang and the flames fly, the axe and the hammer are wide, the pan is quick. Chopping and mining work with all of them
// The Golden Staff, once you earned it, is one more thing in the bag. Whoever never picked keeps what they had. The mallet is archived: ML171=1
const ML171=window.ML171=0,KD171=['ville','woods'],
 in171=()=>!ML171&&TM?.st===7&&KD171.includes(TM.vs?.kd),
 me171=()=>{const V=TM?.vs;return V?.f?.find(p=>p.c===V.lc?.[0])||V?.f?.[0]},
 on171=()=>{const V=TM?.vs;return in171()&&TM.ph==='play'&&V.ph==='go'&&V.T>.6&&!V.cm159&&!V.ri&&!V.mv&&!V.men&&!V.x9?.ps&&!PZ9&&V.cd159!==undefined&&!document.querySelector('#dash .cb163')},
 w171=p=>{const w=PF.wq143?.[String(p?.c)];return W143[w]?w:K143[Math.floor(Number(p?.c)||0)*3%8]},
 // the staff is only in a paw that earned it, and only as long as that is the choice
 st171=p=>!!PF.gs150&&(PF.st171?.[p?.c]??(PF.wq143?.[String(p?.c)]===undefined?1:0)),
 R171={cam:13,sco:15,ani:10,fir:8,cho:5.5,bld:6,coo:5,gua:6},D171={cam:.8,sco:1.1,ani:.9,fir:.5,cho:.8,bld:1,coo:.6,gua:.8};
window.W171=p=>in171()?w171(p):0;
window.gs150=(V,p)=>V?.kd==='mount'||!!PF.gs150&&(ML171||!in171()||st171(p||me171()));
window.ic171=()=>{const p=me171();return ML171?'xAmal':st171(p)?'xAgst':'w9'+w171(p)};
const A171={
 // what flies out. e: who it goes to, if somebody is there
 shoot(S,V,p,w,e){const q=W143[w],x=p.x+Math.sin(p.yaw)*.6,z=p.z+Math.cos(p.yaw)*.6,y=p.y+1.05;let dx=Math.sin(p.yaw),dy=0,dz=Math.cos(p.yaw);if(e){const ex=e.x-x,ey=(e.y||0)+1-y,ez=e.z-z,u=Math.hypot(ex,ey,ez)||1;dx=ex/u;dy=ey/u;dz=ez/u}
  const n=q.n||1;for(let k=0;k<n;k++){const t=(k-(n-1)/2)*.24,c=Math.cos(t),s=Math.sin(t);(V.ar171??=[]).push({x,y,z,vx:(dx*c+dz*s)*q.v,vy:dy*q.v,vz:(dz*c-dx*s)*q.v,l:q.l,l0:q.l,w,r:q.r,p,c:p.col||'#ffd23d',hit:new Set})}while(V.ar171.length>24)V.ar171.shift();if(p===me171()||hum101(p))snd143(w)},
 tick(S,V,dt){if(!V.ar171?.length)return;for(const q of V.ar171){q.l-=dt;if(q.w==='ani'&&q.l<q.l0*.52){const dx=q.p.x-q.x,dy=q.p.y+1-q.y,dz=q.p.z-q.z,d=Math.hypot(dx,dy,dz)||1;if(d<1){q.l=0;continue}q.vx=dx/d*25;q.vy=dy/d*25;q.vz=dz/d*25;if(!q.b){q.b=1;q.hit.clear()}}
   q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(V.kd!=='woods'||q.dm===0)continue;for(const e of[...V.en||[]])if(!q.hit.has(e)&&!(e.hp<=0)&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+(e.k==='king'?1.8:.9)&&Math.abs((e.y||0)+1-q.y)<3){q.hit.add(e);Q76.woods.hurt(S,V,e,Q76.woods.dmg(V,q.p)*D171[q.w]*(e.k==='king'&&e.st==='rest'?2:1),q.p);if(q.w==='cam'||q.w==='sco'){q.l=0;break}}}
  V.ar171=V.ar171.filter(q=>q.l>0)}};
// Forest Nights: somebody out of arm's reach? Then it flies. A camper's own tools still come first, trees and stones as before
{const o=Q76.woods,a0=o.act,t0=o.tick;o.act=function(S,V,p){if(ML171||st171(p))return a0.call(this,S,V,p);const w=w171(p),D=V.D,own=['lon','pop','spr'].some(k=>{try{return it110(D,k)}catch{return 0}});let e=null,m=R171[w]+1;for(const q of V.en||[]){if(q.hp<=0)continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<m&&(q.y||0)-p.y<7){m=d;e=q}}
  if(e&&m>3&&!own){p.yaw=Math.atan2(e.x-p.x,e.z-p.z);p.at=.34;p.a171=S.t;A171.shoot(S,V,p,w,e);return}
  const n=V.ar171?.length||0;a0.call(this,S,V,p);p.a171=S.t;if(!(p.wt>0)){A171.shoot(S,V,p,w);for(const q of V.ar171.slice(-(W143[w].n||1)))q.dm=0}};
 o.tick=function(S,V,dt){const r=t0.call(this,S,V,dt);A171.tick(S,V,dt);return r}}
// the village: nothing to fight, but a real swing, and it flies. A coin in the way is yours
{const o=Q76.ville,t0=o.tick;o.tick=function(S,V,dt){const b=ML171?[]:V.f.filter(p=>p.bo&&!(p.at>0)&&!st171(p));const r=t0.call(this,S,V,dt);for(const p of b)if(p.at>0){p.a171=S.t;A171.shoot(S,V,p,w171(p))}A171.tick(S,V,dt);return r}}
// ---- the bag, the same one as in the Adventure
{const g0=k143;}
window.B171={in:in171,on:on171,me:me171,w:w171,st:st171};
// ---- a friend who joined with a code has a bag too: one tap is the next weapon, on their own plushie, here and in the Adventure
const sw171=document.createElement('button');sw171.className='o171';sw171.hidden=true;sw171.setAttribute('aria-label','Swap weapon');pb21.append(sw171);
{const c=document.createElement('style');c.textContent='#dash #pad21 .o171{right:max(22px,calc(var(--sr) + 10px));bottom:calc(36px + var(--sb) + clamp(120px,36vmin,180px));width:62px;height:62px;border-radius:20px;border:3px dashed #ffe08a;background:#5a2f58d0;padding:3px}#dash #pad21 .o171[hidden],#dash #pad21:not([data-m=xab]) .o171{display:none}';document.head.append(c)}
sw171.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const g=LK.g;if(!g)return;g.o=(g.o||0)+1;g.send?.();note(620,.1,.04)});
window.swap171=c=>{const S=TM,i=S?.st===4?ix4(c):-1,p=S?.st===7?S.vs?.f?.find(p=>p.c===c):i>=0?all4()[i]:null;if(!p||!wep171(c))return;const w=K143[(K143.indexOf(wp143(p))+1)%8];(PF.wq143??={})[k143(p)]=w;if(S.st===7)(PF.st171??={})[c]=0;keep();p.ch=.6;tPuff(p.x,p.y+1,p.z,14,1)};
// what a friend's phone shows on that button
window.wep171=c=>{try{const S=TM;if(in171()){const p=S.vs.f.find(p=>p.c===c);return S.vs.ph==='go'&&!S.vs.ri&&p?w171(p):''}if(!on143())return'';const i=ix4(c);return i>=0&&all4()[i]?wp143(all4()[i]):''}catch{return''}};
window.face171=w=>{w=W143[w]?w:'';sw171.hidden=!w;if(w&&sw171.w!==w){sw171.w=w;sw171.replaceChildren(pic143(w,112))}};
