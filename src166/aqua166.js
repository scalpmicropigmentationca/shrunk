// ======== THE GREAT AQUARIUM TAKES TWO (1 Jan 2027). Same story, same order, nothing renamed
// The stairs wait for two: pump the bubbles together, ring the ship's bell together. The locket is lifted by two
// Fishing and crabbing: Marina's bucket stands in the middle. Each plushie fills its own bucket to the SAME amount, then steps back to the yellow mat. Knowing when to stop is the skill
// Little: the same amount (first as pictures, then the number on the card and fish in the bucket). Big: every pull brings a few at once, so how many pulls? (times tables)
const aq166=()=>TM.ch===5,
 up166=()=>all4().filter(p=>p&&!p.gh&&!p.cz&&!p.fort&&p.x>-100),
 two166=a=>{const S=TM,n=up166().filter(p=>p.on&&Math.hypot(p.x-a[0],p.z-a[1])<3.4).length;if(n===1&&!(S.w166>S.t)){S.w166=S.t+5;talk(1,'It is heavy! Lift it with me!')}return n>1},
 F166={
  mat:g=>[0,g.z+2.3],hum:i=>soloR()?i===TM.me:!!hum4(i),
  // one puzzle, the same for both buckets
  init(g,R){const e=grade()<3,k=e?'sam':'mul',q=(bk104(id4(soloR()?TM.me:0)).s||{})[k],L=q?.dn?ST104[k]-1:Math.min(ST104[k]-1,q?.L||0);let n,b=1;if(e)n=g.crab?(L?6+ri(3):4+ri(2)):(L?5+ri(3):3+ri(2));else{b=pick([[2,5,10],[3,4],[6,7,8,9]][L]);n=3+ri(3)}
   g.q166={e,k,L,n,b,tr:{},w:0,id:0,say:null,T:0}},
  cnt:i=>TM.R[i?'n':'c'],set(i,v){TM.R[i?'n':'c']=v},
  // the helper fishes until its bucket matches, then waits on the mat. Your own stopping place is yours to find
  pos(i,g){const Q=g.q166,m=F166.mat(g);if(!Q)return RT.fish.pos0(i,g);if(F166.hum(i))return F166.cnt(i)?null:[i?3:-3,g.z];return F166.cnt(i)<Q.n?[i?3:-3,g.z]:[m[0]+(i?1:-1),m[1]]},
  who(i,g){return up166().some(p=>nearR(p,[i?3:-3,g.z],2))},
  tick(g,dt){const S=TM,R=S.R,Q=g.q166;if(!Q)return;Q.T+=dt;if(Q.say&&(Q.say.t-=dt)<=0)Q.say=null;
   for(const i of[0,1]){const P='p'+i,q='q'+i,nr=F166.who(i,g);R[q]+=dt;if(nr)for(const p of up166())if(!p.run&&nearR(p,[i?3:-3,g.z],2))p.yaw=Math.PI;
    if(R[P]===0){if(!nr)R[q]=0;else if(R[q]>.75){R[P]=1;R[q]=0;note(196,.1,.06,'triangle')}}
    else if(R[P]===1){if(!nr&&R[q]>.4){R[P]=0;R[q]=0}else if(R[q]>.4){R[P]=2;R[q]=0;R[i?'vz':'vx']=(F166.cnt(i)*2+i)%6;note(330,.12,.05,'triangle');tPuff(i?1.7:-1.7,g.y+.5,g.z-5,14,1)}}
    else if(R[q]>.95){R[P]=0;R[q]=0;const c=F166.cnt(i)+1;F166.set(i,c);R.a=Math.min(R.a+1,g.n-1);tPuff((i?1:-1)*5.4,g.y+1.6,g.z-1.2,20,1);note(440*Math.pow(1.06,Math.min(12,c)),.14,.055,'triangle');if(c>=Q.n+4)this.back(i,g);if(i===(soloR()?S.me:0))say87(''+(Q.e?c:Q.b))}}
   // everybody on the yellow mat: are the buckets the same as Marina's?
   const m=F166.mat(g),A=up166().filter(p=>S.p.includes(p)||hum4(all4().indexOf(p))),on=A.filter(p=>nearR(p,m,2.3)),done=F166.cnt(0)+F166.cnt(1)>0&&on.length===A.length;
   const ck=F166.cnt(0)*99+F166.cnt(1);if(on.length<A.length&&(!on.length||Q.ck!==ck))Q.lk=0;if(Q.lk)Q.ck??=ck;else Q.ck=ck;Q.w=done&&!Q.lk?Q.w+dt/.8:0;R.b=Math.min(1,Q.w);if(Q.w>=1){Q.w=0;Q.lk=1;F166.check(g)}
   // somebody fell asleep: their bucket is filled by the crew, and they hop over. Nobody has to wait
   if(on.length&&!done&&A.every(p=>on.includes(p)||!p.run&&![0,1].some(i=>nearR(p,[i?3:-3,g.z],2)))){if((Q.id+=dt)>7){const i=S.p.findIndex((p,i)=>!on.includes(p)&&F166.cnt(i)!==Q.n);if(i>=0){F166.set(i,Q.n);tPuff((i?1:-1)*5.4,g.y+1.6,g.z-1.2,30,1)}pull90(m[1],g.y,p=>nearR(p,m,2.3),1);Q.id=0}}else Q.id=0},
  back(i,g){const Q=g.q166;F166.set(i,Math.max(0,Q.n-2));tPuff((i?1:-1)*5.4,g.y+1.6,g.z-1.2,30,1)},
  check(g){const S=TM,Q=g.q166,N=Q.n*Q.b,th=g.crab?'crabs':'fish',bad=[0,1].filter(i=>F166.cnt(i)!==Q.n);for(const i of[0,1])if(F166.hum(i)&&!Q.tr[i]){Q.tr[i]=1;mark104(Q.k,!bad.includes(i),id4(i))}
   if(!bad.length){for(const p of S.p)p.ch=1.2;const m=Q.e?`The same! ${Q.n} and ${Q.n}!`:`The same! ${Q.n} times ${Q.b} is ${N}!`;Q.ok=1;S.tip72={s:m,t:2.6};say87(m);tStar(4);[523,659,784,1047].forEach((n,j)=>setTimeout(()=>note(n,.15,.055,'triangle'),j*70));nxt();return}
   const i=bad.find(i=>F166.hum(i))??bad[0],c=F166.cnt(i),m=Q.e?(c>Q.n?`${c} is too many. We need ${Q.n}!`:`${c} is not enough. We need ${Q.n}!`):`${c} times ${Q.b} is ${c*Q.b}. We need ${N}!`;Q.say={s:m,t:5};say87(m);note(392,.14,.05,'triangle');note(440,.16,.05,'triangle');for(const j of bad)if(F166.cnt(j)>Q.n)F166.back(j,g)},
  hud(x,w,h,g){const S=TM,Q=g.q166;if(!Q)return;const u=Math.min(w/844,h/390)*1.05,ic=src7(g.crab?'crab':'fish23'),m=F166.mat(g);
   const card=(X,Y,n,num,col,sm)=>{const s=GFX.spot(X,g.y+2.5,Y);if(!s)return;const z=(sm?21:24)*u,c=Math.min(5,Math.max(1,n)),r=Math.max(1,Math.ceil(n/5)),W=num!=null?64*u:Math.max(40*u,c*z+16*u),H=num!=null?46*u:r*z+14*u,a=clamp(s[0],W/2+4,w-W/2-4),b=Math.max(s[1],H/2+52*u);RR('#0f243c55',a-W/2,b-H/2+3*u,W,H,12*u);RR('#eeddce',a-W/2,b-H/2,W,H,12*u);sewn13(x,a-W/2,b-H/2,W,H,12*u,col);if(num!=null)word87(x,''+num,a,b+1*u,30*u,'#1b3b63',null);else for(let i=0;i<n;i++)dr7(x,ic,a-c*z/2+(i%5)*z-z*.28,b-r*z/2+(i/5|0)*z-z*.28,z*1.56);return[a,b,W,H]};
   // Marina's bucket: a picture first, a number later
   card(0,g.z-1.2,Q.n,Q.e&&!Q.L?null:Q.n*Q.b,'#c9902f');
   [0,1].forEach(i=>{const c=F166.cnt(i);if(Q.e)card((i?1:-1)*5.4,g.z-1.2,c,null,i?'#2b6a74':'#b4532c',1);else{const s=GFX.spot((i?1:-1)*5.4,g.y+2.5,g.z-1.2);if(!s)return;const n=Math.max(1,c),W=(n*25+12)*u,H=32*u,a=clamp(s[0],W/2+4,w-W/2-4),b=Math.max(s[1],H/2+52*u);RR('#eeddce',a-W/2,b-H/2,W,H,10*u);sewn13(x,a-W/2,b-H/2,W,H,10*u,i?'#2b6a74':'#b4532c');for(let j=0;j<c;j++)word87(x,'+'+Q.b,a-W/2+(18+j*25)*u,b,15*u,'#1b3b63',null)}});
   if(Q.w>0){const s=GFX.spot(m[0],g.y+.3,m[1]);if(s)ring75(x,s[0],s[1],30*u,Q.w,7*u)}
   const on=F166.cnt(0)+F166.cnt(1)>0,t=Q.say?Q.say.s:!on?(Q.e?'Catch the same as the middle bucket!':`${Q.b} at a time! Make ${Q.n*Q.b} in each bucket!`):'The same? Step back to the yellow mat!';if(!(S.tip72?.t>0)||S.tip72.a166)S.tip72={s:t,t:.25,a166:1}}};
{const F=RT.fish,i0=F.init,p0=F.pos,t0=F.tick,a0=F.act;F.pos0=p0;F.init=(g,R)=>{i0?.(g,R);if(g.even)F166.init(g,R)};F.pos=(i,g)=>g.even?F166.pos(i,g):p0(i,g);F.tick=function(g,dt){return g.even?F166.tick(g,dt):t0.call(this,g,dt)};F.act=(i,g)=>g.even?null:a0(i,g)}
Object.assign(window,{F166});
