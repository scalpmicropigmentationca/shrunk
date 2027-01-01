// ======== THE RC RACETRACK TAKES TWO (1 Jan 2027). Same story, same cars, same order
// A wheel for each of you: the car turns only when two lean the same way. One alone barely moves it. Alone, your partner sits beside you and leans with you. A third and a fourth friend lean too
// Gates across the track, three lanes, three numbers: drive through the right one and the car zooms. The lane you pick is the answer, there is no timer and the race is never lost
// Little: which number comes next (to 20, then to 100). Big: adding and taking away big numbers (within 1,000, 10,000, 1,000,000). A miss is a soft yarn curtain, says why, and the same one comes again at the next gate
const LN168=3.9,CL168=['#d58a97','#e0a63f','#3b9aa3'],nf168=n=>n.toLocaleString('en-US'),
 T168={
  hum:i=>soloR()?i===TM.me:!!hum4(i),
  // everybody who is awake and holding something
  leans(){const S=TM,l=[];for(const i of[0,1])if(this.hum(i))l.push(inpR(i)?.x||0);(S.c4||[]).forEach((c,j)=>{if(!hum4(j+2))return;const o=own40(c.ci);if(o)l.push(o.x||0)});return l},
  steer(g,R,dt){const l=this.leans(),sum=l.reduce((a,b)=>a+b,0),d=Math.sign(sum),on=l.filter(x=>Math.abs(x)>.25&&Math.sign(x)===d),Q=g.q168;
   // one awake: the partner leans along, a blink later
   const n=on.length+(l.length<2&&on.length?1:0);if(Q){Q.ln=l.length<2?[l[0]||0,(Q.ln?.[1]||0)+((l[0]||0)-(Q.ln?.[1]||0))*Math.min(1,dt*7)]:l;if(on.length)Q.tch=1;Q.al=on.length&&n<2?Q.al+dt:0;if(Q.al>.7&&!(Q.sy>TM.t)){Q.sy=TM.t+5;g.lw=2.6;say87('Lean with me!')}}
   if(!on.length)return 0;if(n<2)return(clamp(d*1.5,-1.5,1.5)-R.x)*.35;return on.reduce((a,b)=>a+b,0)/on.length},
  ask(g,again){const e=grade()<3,k=e?'c20':'bgn',q=(bk104(id4(soloR()?TM.me:0)).s||{})[k],L=q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0);let t,a,o,say,why;
   if(again){({t,a,o,say,why}=again)}
   else if(e){const n=L?(ri(2)?10*(2+ri(8))+ri(2):21+ri(78)):4+ri(16);a=n;t=`${n-2}  ${n-1}  ?`;say=`${n-2}, ${n-1}. What comes next?`;why=`${n-2}, ${n-1}, then ${n}!`;o=[n+1,n-3>0?n-3:n+2,n+2,n+10].filter(v=>v!==n)}
   else{const pl=ri(2),[x,y]=L===0?[(pl?11+ri(60):40+ri(50))*10,(2+ri(7))*10]:L===1?[(pl?12+ri(60):40+ri(50))*100,(2+ri(7))*100]:[(pl?12+ri(60):40+ri(50))*10000,(2+ri(7))*10000];a=pl?x+y:x-y;t=`${nf168(x)} ${pl?'+':'−'} ${nf168(y)}`;say=`${x} ${pl?'plus':'take away'} ${y}?`;why=`${nf168(x)} ${pl?'+':'−'} ${nf168(y)} = ${nf168(a)}`;o=[pl?x+y/10:x-y/10,pl?x-y:x+y,pl?a+y/y*(L===0?100:L===1?1000:100000):a-(L===0?100:L===1?1000:100000),a+(L===0?10:L===1?100:10000)]}
   o=[...new Set(o)].filter(v=>v>0&&v!==a);const w=shuf(o.slice(0,3)).slice(0,2),c=R()<.3?1:R()<.5?0:2,l=[...w];l.splice(c,0,a);return{e,k,t,a,o,say,why,l,c,tr:again?1:0,tch:0,ln:[0,0],al:0,T:0}},
  init(g,R){g.rival=g.race168?1:0;g.d1='Lean together!';g.d2='To the right number!';g.gt=g.gf.map(f=>({z:g.z0-(g.z0-g.z1)*f,st:0,t:0}));g.q168=null;g.ag=null;g.sb=null;g.rt=0;g.lw=0;if(soloR())R.dr=TM.me},
  lane:x=>x<-LN168/2?0:x>LN168/2?2:1,
  tick(g,R,dt){const S=TM;if(R.b!==1)return;S.say=[];for(const o of g.gt)if(o.st)o.t+=dt;if(g.sb&&(g.sb.t-=dt)<=0)g.sb=null;g.lw=Math.max(0,(g.lw||0)-dt);g.rt=(g.rt||0)+dt;
   const G=g.gt.find(o=>!o.st);if(!G){g.q168=null;return}
   if(!g.q168){g.q168=this.ask(g,g.ag);g.ag=null}const Q=g.q168;Q.T+=dt;if(!Q.sd&&Q.T>1.1){Q.sd=1;say87(Q.say)}
   // no walls right in front of a gate or behind it
   S.ob=S.ob.filter(e=>!(e.z<G.z+24&&e.z>G.z-10));
   if(R.z-2>G.z)return;
   const l=this.lane(R.x),ok=l===Q.c;G.st=ok?1:2;G.l=l;if(!Q.tr&&Q.tch)for(const i of[0,1])if(this.hum(i))mark104(Q.k,ok,id4(i));
   if(ok){R.v+=7;R.o+=6;tStar(3);R.j=Math.max(R.j,.9);for(const p of S.p)p.ch=.8;[523,659,784,1047].forEach((n,i)=>setTimeout(()=>note(n,.15,.055,'triangle'),i*60));fx100('swish',.5);GFX.yarnFx?.('conf',R.x,g.y+2.4,R.z-3,CL168[l],2);g.sb={s:Q.why,t:2.6,ok:1}}
   else{R.v*=.45;tPuff(R.x,g.y+1.6,R.z-3,30,1);note(392,.14,.05,'triangle');note(440,.18,.05,'triangle');g.sb={s:Q.why,t:3.6};g.ag=Q}
   say87(Q.why);g.q168=null},
  hud(x,w,h,g,R){if(R.b!==1)return;if(g.lw>0||g.rt<4)Q76.mount.tip(x,w,h,Math.min(w/844,h/390)*1.05,g.lw>0?'Lean with your friend!':'Lean together to the right number!');const S=TM,u=Math.min(w/844,h/390)*1.05,Q=g.q168;
   if(g.sb){font87(x,23*u);const W=x.measureText(g.sb.s).width+38*u;RR('#0f243c55',w/2-W/2,57*u,W,40*u,18*u);RR(g.sb.ok?'#e6f2dc':'#eeddce',w/2-W/2,54*u,W,40*u,18*u);sewn13(x,w/2-W/2,54*u,W,40*u,18*u,g.sb.ok?'#5f7238':'#b4532c');word87(x,g.sb.s,w/2,75*u,23*u,'#1b3b63',null);return}
   if(!Q)return;
   {font87(x,24*u);const W=Math.max(120*u,x.measureText(Q.t).width+38*u);RR('#0f243c55',w/2-W/2,55*u,W,40*u,18*u);RR('#eeddce',w/2-W/2,52*u,W,40*u,18*u);sewn13(x,w/2-W/2,52*u,W,40*u,18*u,'#c9902f');word87(x,Q.t,w/2,73*u,24*u,'#1b3b63',null)}
   // three lanes, left to right, in the color of their gate. The one you are in stands up
   const l=this.lane(R.x),sp=(Q.e?96:116)*u,cw=(Q.e?78:104)*u;Q.l.forEach((n,i)=>{const X=w/2+(i-1)*sp,on=i===l,Y=(on?121:123)*u,H=(on?40:34)*u,W=on?cw*1.08:cw;RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,13*u);RR(CL168[i],X-W/2,Y-H/2,W,H,13*u);sewn13(x,X-W/2,Y-H/2,W,H,13*u,on?'#fff6e6':'#1b3b6380');word87(x,nf168(n),X,Y+1*u,(Q.e?27:String(n).length>5?20:24)*u,'#1b3b63',on?'#fff6e6':null)});
   // who is leaning where
   const s=GFX.spot(R.x,ry8(g,R)+4.1,R.z);if(s)Q.ln.slice(0,4).forEach((v,i,A)=>{const X=s[0]+(i-(A.length-1)/2)*26*u,Y=s[1],a=Math.abs(v)>.25?Math.sign(v):0;x.fillStyle=['#ff9fc4','#8fd0ff','#ffd23d','#9fe0a8'][i];x.strokeStyle='#1b3b63';x.lineWidth=3*u;x.beginPath();if(a){x.moveTo(X+a*11*u,Y);x.lineTo(X-a*7*u,Y-9*u);x.lineTo(X-a*7*u,Y+9*u);x.closePath()}else x.arc(X,Y,4.5*u,0,7);x.lineJoin='round';x.stroke();x.fill()})}};
{const i0=RT.ride.init,t0=RT.ride.tick;RT.ride.init=(g,R)=>{i0(g,R);if(g.two168)T168.init(g,R)};RT.ride.tick=function(g,dt){const n=g;t0.call(this,g,dt);if(g.two168&&gR()===n)T168.tick(g,TM.R,dt)}}
Object.assign(window,{T168,LN168,CL168});
