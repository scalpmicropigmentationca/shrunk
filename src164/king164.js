// ======== THE MONKEY KING TEACHES (Joe, 1 Jan 2027: "the monkey just comes and beats everyone up, it doesn't really have a purpose or teach anything")
// He does not fight anybody any more. He comes because somebody needs help, says why, and YOU do it. Two lessons, turn by turn:
// Share: three friends look grumpy. They are only hungry. Step to a friend to give a peach, until it is fair. Little: share them all. Big: as many each as you can, and some are left over
// Look twice: a shy friend hides in one of four baskets. He sees clues, you put them together. Little: two clues. Big: three, with "not" and "next to"
// The eight episodes (KG151, MK151) are archived: still here, not used. Every third ring is the place's own scene, as before
const CO164=[['red','#e0453f'],['blue','#4a86e8'],['yellow','#ffd23d'],['green','#4fb06a']],SE164=[-6,-2,2,6],SH164=[-4.6,0,4.6],FO164=-4.7,
LS164={
 go(S,V,W,L,k,cb){const n=PF.ls164=(PF.ls164||0)+1,e=yR();keep();const R0=L(0,-8),l=V.ls={k:n%2?'share':'seek',W,L,cb,t:0,st:'in',e5:e,R0,h:W.ball?W.H(R0):W.H(...R0),bad:0,say:0,nt:null,ins:{},w:0};
  const who=i=>window.Z151?.(n*3+i)||['rat','ox','snake'][i];l.fr=[0,1,2].map(i=>({a:who(i),n:0,e:SH164[i],o:FO164,hop:0}));l.sk=l.k==='share'?(e?'shr':'rem'):(e?'clu':'clu2');const q=(bk104(me104()).s||{})[l.sk];l.L5=q?.dn?ST104[l.sk]-1:Math.min(ST104[l.sk]-1,q?.L||0);
  if(l.k==='share'){const q=e?2+(l.L5>0?ri(2):0):2+l.L5+ri(2),r=e?0:1+ri(2);l.q=q;l.r=r;l.N=l.left=q*3+r}else this.hide(l);
  this.clear(l,1);fx100('whistle',.4);this.line(l,l.k==='share'?'They are not mean. They are just hungry!':`${cap138(l.fr[0].a)} is shy, and hiding in a basket!`,3.4);V.m137.fg=null},
 // the trees step aside while there is a lesson, and come back after it
 clear(l,on){if(on){l.gone=[];for(const k of['T','K'])for(const t of l.W.objs(l.R0,k,16))if(!t.g&&l.W.dist(t.P,l.R0)<13.5){t.g=1;if(t.so)t.so[4]=1;l.gone.push(t)}}else for(const t of l.gone||[]){t.g=0;if(t.so)t.so[4]=0;t.hp=3}},
 line(l,s,t=3){l.nt={s,t};if(!mute)say87(s)},
 // four baskets and the fewest clues that leave only one
 hide(l){const e=l.e5;for(let z=0;z<300;z++){const c=shuf([0,1,2,3]),B=e?shuf([[0,1],[0,0],[1,1],[1,0]]).map(([a,b])=>({c:a,b,f:0})):c.map(a=>({c:a,b:ri(2),f:ri(2)})),a=ri(4),A=B[a],P=[];
   P.push({s:`It is ${A.b?'big':'small'}`,f:o=>o.b===A.b,w:o=>`That one is ${o.b?'big':'small'}.`});
   if(e)P.push({s:`It is ${CO164[A.c][0]}`,c:A.c,f:o=>o.c===A.c,w:o=>`That one is ${CO164[o.c][0]}.`});
   else{for(const q of[0,1,2,3])if(q!==A.c)P.push({s:`It is not ${CO164[q][0]}`,c:q,no:1,f:o=>o.c!==q,w:()=>`That one is ${CO164[q][0]}.`});P.push({s:A.f?'It has a flag':'It has no flag',f:o=>o.f===A.f,w:o=>o.f?'That one has a flag.':'That one has no flag.'});
    for(const q of[0,1,2,3]){const i=B.findIndex(o=>o.c===q);if(Math.abs(i-a)===1)P.push({s:`It is next to ${CO164[q][0]}`,c:q,f:o=>Math.abs(B.indexOf(o)-i)===1,w:()=>`That one is not next to ${CO164[q][0]}.`})}}
   const n=e?2:l.L5>0?3:2,C=shuf(P).slice(0,n),ok=C=>B.filter(o=>C.every(p=>p.f(o))).length===1;if(C.length===n&&ok(C)&&C.every((_,i)=>!ok(C.filter((_,j)=>j!==i)))){Object.assign(l,{B,a,C,no:[]});return}}
  const B=[[0,1],[0,0],[1,1],[1,0]].map(([c,b])=>({c,b,f:0}));Object.assign(l,{B,a:1,no:[],C:[{s:'It is small',f:o=>!o.b,w:()=>'That one is big.'},{s:'It is red',c:0,f:o=>o.c===0,w:()=>'That one is blue.'}]})},
 xy:(l,p)=>{const P=A137.P(l.W,p),[a,b]=l.W.rel(l.R0,P);return[a,b-8]},
 tick(S,V,dt){const l=V.ls;if(!l)return;l.t+=dt;if(l.nt&&(l.nt.t-=dt)<=0)l.nt=null;for(const f of l.fr)f.hop=Math.max(0,f.hop-dt);const hu=V.f.filter(p=>!bt20(p.c)&&!NZ.on[p.c]),me=me137(V);if(V.ri||V.mv||!me||l.W.dist(A137.P(l.W,me),l.R0)>38){this.clear(l,0);V.ls=null;return}
  if(l.st==='in'){for(const p of hu){p.b164=0;l.fr.forEach((f,i)=>this.step(l,p,i,f.e,f.o-1.9,1.4))}if(l.t>3.3){l.st='go';l.t=0;this.line(l,l.k==='share'?(l.e5?`${l.N} peaches for 3 friends. Make it fair!`:`${l.N} peaches, 3 friends. The same for each!`):l.C.map(c=>c.s).join('. ')+'.',4.5)}return}
  if(l.st==='end'){if(l.t>1&&!l.d1){l.d1=1;for(const p of V.f)p.ch=1.6;if(V.pal)V.pal.ch=1.6}for(const f of l.fr)if(f.hop<=0&&l.t<5)f.hop=.55;if(l.t>6){this.clear(l,0);V.ls=null;l.cb?.();if(typeof G163!=='undefined')V.gt163=Math.min(V.gt163??99,3)}return}
  l.say+=dt;this[l.k](S,V,l,hu,dt)},
 // who just stepped up to this spot, or pressed the button there
 step(l,p,i,x,y,r){const[a,b]=this.xy(l,p),on=Math.hypot(a-x,b-y)<r,k=p.c+'_'+i,was=l.ins[k];if(on&&!was){l.ins[k]=.01;return 1}if(!on){if(was&&Math.hypot(a-x,b-y)>r+.35)l.ins[k]=0;return 0}l.ins[k]=was;if(p.b164){p.b164=0;return 1}return 0},
 share(S,V,l,hu){const fx=l.fx5;for(const p of hu)l.fr.forEach((f,i)=>{if(!this.step(l,p,i,f.e,f.o-1.9,1.4))return;p.ch=.25;
    if(fx){if(f.n>l.q){f.n--;l.left++;l.say=0;nt75([440,392],.05,70);f.hop=.3;if(l.fr.every(f=>f.n<=l.q)){l.fx5=0;this.line(l,'Good! Now give those to the others.',3)}}else this.line(l,`${cap138(l.fr.find(f=>f.n>l.q).a)} has too many. Ask for one back!`,3);return}
    if(l.left>0){l.left--;f.n++;l.say=0;f.hop=.45;S.stars++;note([523,587,659,698,784,880,988][Math.min(6,f.n-1)],.16,.06,'triangle');if(!mute)say87(''+f.n)}});
  for(const p of hu)p.b164=0;const mn=Math.min(...l.fr.map(f=>f.n)),mx=Math.max(...l.fr.map(f=>f.n));
  if(!fx&&mn===mx&&l.left<3&&mn>0){this.win(S,V,l,l.r?`${mn} each, and ${l.left} left over for you! ${l.N} shared by 3 is ${mn}, remainder ${l.left}.`:`${mn} for each! Now it is fair.`,hu);return}
  if(!fx&&mx>l.q&&l.left<=(l.r||0)){l.bad=1;l.fx5=1;const a=l.fr.find(f=>f.n===mx),b=l.fr.find(f=>f.n===mn);this.line(l,`${cap138(a.a)} has ${a.n}, ${cap138(b.a)} has ${b.n}. Is that fair? Ask for one back!`,5)}
  if(l.say>14){l.say=0;this.line(l,'Step to a friend to give a peach!',3)}},
 seek(S,V,l,hu,dt){const near=hu.filter(p=>l.W.dist(A137.P(l.W,p),l.R0)<20),need=near.length>1?2:1;let b=-1;for(let i=0;i<4;i++){if(l.no.includes(i))continue;const n=hu.filter(p=>{const[a,o]=this.xy(l,p);return Math.hypot(a-SE164[i],o-FO164+1.9)<1.55}).length;if(n){b=i;l.n=n;break}}
  for(const p of hu)p.b164=0;l.at=b;if(b<0){l.w=0;if(l.say>13){l.say=0;this.line(l,l.C.map(c=>c.s).join('. ')+'.',4)}return}l.say=0;if(l.n<need){l.w=0;if(!l.nt)this.line(l,'Heavy lid! Lift it together!',2.5);return}
  l.w+=dt/.9;if(l.w<1)return;l.w=0;const q=l.B[b];if(b===l.a){l.fr[0].e=SE164[b];this.win(S,V,l,`There you are! You looked twice, and put the clues together!`,hu);return}
  const c=l.C.find(c=>!c.f(q));l.bad=1;l.no.push(b);l.ins={};nt75([392,440],.05,120);this.line(l,`Empty! ${c.w(q)} The clue: ${c.s[0].toLowerCase()+c.s.slice(1)}.`,5)},
 win(S,V,l,s,hu){l.st='end';l.t=0;const ok=!l.bad,c=(hu.find(p=>p===me137(V))||hu[0])?.c;if(c!=null)mark104(l.sk,ok,c);S.stars+=8;fanfare();for(const f of l.fr)f.hop=.6;this.line(l,s,5.6);A137.puff(V,l.W,l.L(l.fr[l.k==='seek'?0:1].e,FO164),2,40)},
 hud(x,w,h,S,V,u){const l=V.ls;if(!l)return;const W=l.W,P=(e,o,y)=>{const Q=l.L(e,o);return C159.px(V,W,Q,(W.ball?W.H(Q):W.H(...Q))+y)};
  if(l.st!=='in'&&l.k==='share')for(const f of l.fr){const[a,b]=P(f.e,f.o,3.5),hot=l.fx5&&f.n>l.q;if(a<20||a>w-20)continue;RR(hot?'#b4532c':'#fff6e6',a-29*u,b-16*u,58*u,32*u,16*u);dr7(x,src7('x9pch'),a-27*u,b-14*u,28*u);word87(x,''+f.n,a+13*u,b+1*u,23*u,hot?'#fff6e6':'#1b3b63',null)}
  if(l.st!=='in'&&l.k==='share'&&l.left>0){const[a,b]=P(-6.8,-8.4,-.5);RR('#0f243ce0',a-29*u,b-15*u,58*u,30*u,15*u);dr7(x,src7('x9pch'),a-27*u,b-14*u,28*u);word87(x,''+l.left,a+13*u,b+1*u,21*u,'#ffd98a',null)}
  if(l.k==='seek'&&l.st==='go'){const z=19*u,H=30*u;font87(x,z);const ws=l.C.map(c=>x.measureText(c.s).width+(c.c!=null?24*u:0)+22*u),T=ws.reduce((a,b)=>a+b,0)+(ws.length-1)*8*u,two=T>w*.62;let X=w/2-(two?Math.max(...ws):T)/2,Y=46*u;l.C.forEach((c,i)=>{if(two)X=w/2-ws[i]/2;RR('#fff6e6',X,Y,ws[i],H,15*u);let tx=X+11*u;if(c.c!=null){x.fillStyle=CO164[c.c][1];x.beginPath();x.arc(X+19*u,Y+H/2,8.5*u,0,7);x.fill();x.lineWidth=1.5*u;x.strokeStyle='#1b3b63';x.stroke();if(c.no){x.strokeStyle='#1b3b63';x.lineWidth=3*u;x.beginPath();x.moveTo(X+12*u,Y+H/2+7*u);x.lineTo(X+26*u,Y+H/2-7*u);x.stroke()}tx+=24*u}font87(x,z);x.textAlign='start';x.textBaseline='middle';x.fillStyle='#1b3b63';x.fillText(c.s,tx,Y+H/2+1*u);x.textBaseline='alphabetic';if(two)Y+=H+5*u;else X+=ws[i]+8*u});
   if(l.at>=0&&l.w>0){const[a,b]=P(SE164[l.at],FO164-1.9,.4);ring75(x,a,b,30*u,Math.min(1,l.w),7*u)}}
  const by=V.kd==='woods'?h-62*u:h;if(l.nt)Q76.mount.tip(x,w,by,u,l.nt.s);else if(l.st==='go')Q76.mount.tip(x,w,by,u,l.k==='share'?(l.fx5?'Ask for one back!':'Step to a friend: one peach!'):'Which basket? Stand by it!')}};
Object.assign(window,{LS164,SE164,FO164});
{const g0=MV137.go;MV137.go=function(S,V,W,L,k,cb,boss){if(!boss&&next151())return LS164.go(S,V,W,L,k,cb);return g0.call(this,S,V,W,L,k,cb,boss)};
 const t0=A137.tick;A137.tick=function(S,V,dt){if(V.ls)for(const p of V.f)if(p.bo)p.b164=1;t0.call(this,S,V,dt);if(V.ls)LS164.tick(S,V,dt)};
 const r0=RG137.tick;RG137.tick=function(S,V,W,q,...a){if(V.ls){q.rg=null;q.rv=null;return}return r0.call(this,S,V,W,q,...a)};const w0=RI137.wait;RI137.wait=function(S,V,...a){if(V.ls)return;return w0.call(this,S,V,...a)};const p0=G163.tick;G163.tick=function(S,V,...a){if(V.ls)return;return p0.call(this,S,V,...a)};
 for(const k of['globe','roam','ville','woods']){const h=Q76[k].hud;Q76[k].hud=function(x,w,z,S,V,u,A){const r=h.call(this,x,w,z,S,V,u,A);if(V.ls&&!V.mv&&!V.ri)try{LS164.hud(x,w,z,S,V,u)}catch(e){console.error(e)}return r}}}
