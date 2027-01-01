// ======== NOBODY WALKS ALONE (Joe, 1 Jan 2027: "the other players suppose to be near by and auto assisting us", "I can choose to swap anytime by tapping on the character but after I switch the other character is also on auto assist", "I wanted the characters we find to auto assist and help out for every level") ========
// The plushie you are not playing walks in your footsteps, so he makes every hop you make, and fights by himself. So do the last three zodiac friends you found, in every level.
const ft145=()=>{const S=TM,o=S.p[S.me];let T=S.tr145;if(!T||S.trw145!==S.W||S.trm145!==S.me){T=S.tr145=[];S.trw145=S.W;S.trm145=S.me}const q=T[0];if(q&&Math.hypot(q[0]-o.x,q[1]-o.y,q[2]-o.z)>7)T.length=0;if(!q||Math.hypot(q[0]-o.x,(q[1]-o.y)*.8,q[2]-o.z)>.22){T.unshift([o.x,o.y,o.z]);if(T.length>90)T.pop()}return T},
 // the place on your trail that lies so far behind you
 at145=(T,o,d)=>{let a=[o.x,o.y,o.z],s=0;for(const b of T){const l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(s+l>=d){const u=l?(d-s)/l:0;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}s+=l;a=b}return a},
 flr145=(x,y,z)=>TM.W?.hall?TM.R.s!==0||in144(x,z):TM.box.some(b=>b.sty!=='rx'&&Math.abs((b.cy??b.y)-y)<.3&&Math.abs(x-b.cx)<b.w/2-.5&&Math.abs(z-b.cz)<b.d/2-.5),
 // a step to the side, where there is ground
 sd145=(a,o,s)=>{const[x,y,z]=a;for(const k of[s,s*.5,-s,0])if(!k||flr145(x+k,y,z))return[x+k,y,z];return a},
 go145=(p,a,dt,o)=>{const d=Math.hypot(a[0]-p.x,a[2]-p.z),D=Math.hypot(o.x-p.x,o.z-p.z);if(D>13||Math.abs(p.y-o.y)>9||p.x<-800){if(p.x>-800)tPuff(p.x,p.y+.8,p.z,10,1);[p.x,p.y,p.z]=a;tPuff(p.x,p.y+.8,p.z,18,1);p.mv145=0;return}const k=Math.min(1,dt*(d>4?11:7.5)),x0=p.x,z0=p.z;if(d>.18){p.x+=(a[0]-p.x)*k;p.z+=(a[2]-p.z)*k}p.y+=(a[1]-p.y)*Math.min(1,dt*13);const v=Math.hypot(p.x-x0,p.z-z0)/Math.max(.001,dt);p.mv145=v;if(v>.7){const w=Math.atan2(p.x-x0,p.z-z0),e=Math.atan2(Math.sin(w-p.yaw),Math.cos(w-p.yaw));p.yaw+=e*Math.min(1,dt*10)}},
 boss145=()=>{const F=TM.bf;return F&&F.ld&&!F.hide&&!['fin','in'].includes(F.st)?F:null};
// the other plushie. Comes instead of hiding him
function pal145(p,i,o,g,dt){const S=TM;if(o.ride||p.ride||g?.ty==='ride'||S.ngt){p.gh=1;p.x=o.x;p.y=o.y;p.z=o.z+.01;p.vy=o.vy;p.on=o.on;p.sf=o.sf;p.fly=null;p.k53=null;p.g72=0;return}
 const x0=p.px145??p.x,y0=p.py145??p.y,z0=p.pz145??p.z;if(p.gh){p.x=-900;p.gh=0}else if(S.w145===S.W&&S.m145===S.me){p.x=x0;p.y=y0;p.z=z0}S.w145=S.W;S.m145=S.me;
 const T=ft145(),F=boss145(),s=i?1.5:-1.5;let a=at145(T,o,2.1);const q=['go','say','fin'].includes(g?.ty)&&RT[g.ty].pos(i,g);
 if(q&&Math.abs(o.z-q[1])<3.4&&(g.ty!=='go'||o.z<g.z+.7))a=[q[0],o.on?o.y:p.y,q[1]];else if(F)a=sd145([o.x,F.g.y,o.z+.5],o,o.x>2?-3.4:o.x<-2?3.4:s*2.2);else a=sd145(a,o,s);
 go145(p,a,dt,o);p.vy=0;p.on=o.on||p.on;p.sf=o.sf;p.fly=null;p.lk=null;p.k53=null;p.g72=p.g53=0;p.hit=0;p.iv53=S.t+1;p.iv72=S.t+1;p.run=p.mv145>.9?1:0;
 // his own weapon, his own aim. A little slower than you, so you are the hero
 if(!WP72){p.nd72=S.t+1;p.np72??=S.t;p.ns135=!shd135();if((p.as145=(p.as145??1.2)-dt)<0&&!S.cn&&!S.nx&&!S.brk144){const t=foe135(p)&&aim135(p);if(t){p.as145=F?2.3:1.1;shoot135(p,i)}else p.as145=.3}}
 p.px145=p.x;p.py145=p.y;p.pz145=p.z}
// the friends you found
function pals145(dt){const S=TM,o=S.p?.[S.me];if(S.st!==4||S.ph!=='play'||!o||!S.W||S.ngt||S.ch===3||S.ch===14){S.pl145=null;return}const f=S.fr138,A=Object.keys(PF.zf138||{}).filter(a=>!(f&&f.a===a&&(!f.on||!f.gone&&!f.bf||f.bf&&!f.gone))&&a!==S.tr138).slice(-3),P=S.pl145||=[];
 if(P.map(q=>q.a).join()!==A.join())S.pl145=A.map(a=>P.find(q=>q.a===a)||{a,x:-900,y:0,z:0,yaw:o.yaw||Math.PI,cd:2+Math.random()*2,p:-1});const hide=o.ride||gR()?.ty==='ride'||S.cn;if(S.ph!=='play')return;const T=S.tr145||ft145(),F=boss145();
 S.pl145.forEach((q,j)=>{q.hide=hide?1:0;if(hide){q.x=-900;return}const s=(j%2?1:-1)*(1.2+j*.35);let a=at145(T,o,3.5+j*1.35);if(F)a=sd145([(j-1)*4.6,F.g.y,Math.min(F.g.z0-2.2,o.z+2.4)],o,0);else a=sd145(a,o,s);go145(q,a,dt,o);
  if(F&&q.mv145<1)q.yaw=Math.atan2(F.x-q.x,F.z-q.z);
  if(q.p>=0){q.p+=dt*1.5;if(q.p>=1){q.p=-1;if(F&&!['hurt','again'].includes(F.st)){F.sq=.7;str52(F.x,F.g.y+2.4,F.z+1,F.c.c[1],6,1);note(520,.12,.05,'triangle');dmg85(F,yR()?3:2)}}}
  if((q.cd-=dt)<0&&!S.cn&&!S.nx&&!S.brk144){if(F){q.cd=4.4+j*.7;q.p=0;q.jm=.5;nz52(.06,.06,900)}else{const t=(S.bd72||[]).some(e=>bot72(e,q))&&aim135(q);if(t){q.cd=2.2+j*.4;q.jm=.5;const dx=t[0]-q.x,dy=t[1]-q.y-.9,dz=t[2]-q.z,l=Math.hypot(dx,dy,dz)||1;q.yaw=Math.atan2(dx,dz);(S.ar135??=[]).push({x:q.x,y:q.y+.9,z:q.z,vx:dx/l*19,vy:dy/l*19,vz:dz/l*19,l:.7,l0:.7,i:S.me,w:'coo',r:1,c:'#ff9fc4'})}else q.cd=.4}}
  q.jm=Math.max(0,(q.jm||0)-dt);q.bx=F?.x;q.bz=F?.z;q.by=F?.g.y})}
// ======== YOUR OWN CAMERA (Joe, 1 Jan 2027: "swipe up and down for camera angle and pinch to zoom in and out") ========
// Story levels, the cave and the big lands. One finger up or down tilts, two fingers zoom, a mouse wheel zooms too. Two quick taps put it back. The stick and the buttons are not part of it
const CM145=window.CM145={p:0,z:1},cmOn=()=>{const S=TM;return!!(D?.team&&S&&S.ph==='play'&&!S.hub&&!S.cn&&(S.st===4||S.st===7&&S.vs?.W?.big&&!S.vs.mv&&!S.vs.x9?.ps))},
 loc145=e=>{const q=dc.getBoundingClientRect();return Math.abs(q.width-DV.w)>2&&Math.abs(q.width-DV.h)<3?[e.clientY-q.top,q.right-e.clientX]:[(e.clientX-q.left)*DV.w/(q.width||1),(e.clientY-q.top)*DV.h/(q.height||1)]};
{const F=new Map;let pz=0,z0=1,up=0;const two=()=>{const[a,b]=[...F.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 dc.addEventListener('pointerdown',e=>{if(!cmOn())return;const q=loc145(e);F.set(e.pointerId,[...q,...q,0]);if(F.size===2){pz=two();z0=CM145.z}});
 addEventListener('pointermove',e=>{const f=F.get(e.pointerId);if(!f)return;const q=loc145(e),dy=q[1]-f[1];if(F.size===1){if(!f[4]&&Math.abs(q[1]-f[3])>12&&Math.abs(q[1]-f[3])>Math.abs(q[0]-f[2])*1.2)f[4]=1;if(f[4])CM145.p=clamp(CM145.p+dy*.0046,-.5,.85)}f[0]=q[0];f[1]=q[1];if(F.size>=2&&pz>20)CM145.z=clamp(z0*pz/Math.max(20,two()),.45,1.9)});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{const f=F.get(e.pointerId);if(!f)return;F.delete(e.pointerId);pz=0;if(n==='pointerup'&&Math.hypot(f[0]-f[2],f[1]-f[3])<12&&!f[4]){if(e.timeStamp-up<320&&(CM145.p||CM145.z!==1)){CM145.p=0;CM145.z=1;note(660,.07,.03,'triangle')}up=e.timeStamp}});
 dc.addEventListener('wheel',e=>{if(!cmOn())return;e.preventDefault();CM145.z=clamp(CM145.z*Math.exp(e.deltaY*.0011),.45,1.9)},{passive:false})}
// Tapping him to become him is old (see "tap the other kid to become them"); it works again because he is really there now
// the switch button is his face, beside the bag, so it never covers the two of you
{const c=document.createElement('style');c.textContent='#dash #sw43:not(.s5){left:auto!important;right:calc(max(20px,var(--sr)) + 86px)!important;bottom:calc(max(20px,var(--sb)) + 128px)!important;margin:0!important;width:62px!important;height:62px!important;max-width:none!important;padding:0!important;border-radius:20px!important;justify-content:center;outline-offset:-5px;gap:0}#dash #sw43:not(.s5) span{display:none}#dash #sw43:not(.s5) i{margin:0}';document.head.append(c)}
