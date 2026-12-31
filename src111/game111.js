// ======== THE SOUND ZIPPER (31 Dec 2026), a corner of ABC Garden. Three letters sit far apart along a big zipper. Pull the slider: every letter says its sound as you pass and joins the one before it. Zipped together the sounds are a word. Then run to the thing you zipped
// Step 1: words that start with a sound you can hold (sss, mmm), two things, and the word is said slowly. Step 2: every word, three things. Step 3: things that sound nearly the same (cat, cap), and you put the sounds together by yourself
// Shown first, then together, then alone. A miss names what that one is, the zipper opens, and the same word comes again
const W111=['sun','map','net','fan','van','log','mug','hat','web','nut','cat','bat','dog','bug','pig','bus','bed','cup','cap','hen','pen','pot','pin','bag','bib','wig'],R111=['cat','bat','dog','log','bug','mug'],
 // never side by side: they look alike, or many people say them alike
 NO111=[['mug','cup','pot'],['hat','cap','wig'],['pen','pin'],['bus','van'],['net','web'],['bag','bib']],im111=w=>src7((R111.includes(w)?'r_':'z_')+w),same111=(a,b)=>[0,1,2].filter(i=>a[i]===b[i]).length,HX111=[-5.4,0,5.4],X0111=-8.4,X1111=8.4,JN111=2.95,Y111=1.5,
 // the sounds: [seconds, sound]. Made for this game, one voice for all of them
 CL111=/*CLIPS*/,BF111={};
let cu111=null,tk111=0;
function snd111(k,play=1){const q=CL111[k];if(!q||!ac||mute||!SND.on)return;const go=b=>{if(!ac||mute||!SND.on||ac.state!=='running')return;try{cu111?.stop()}catch{}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.95;s.connect(g).connect(mainBus());s.start();cu111=s;tk111=performance.now()+q[0]*1000+150};if(play)try{speechSynthesis.cancel()}catch{}
 if(BF111[k])return play&&go(BF111[k]);const b=Uint8Array.from(atob(q[1]),c=>c.charCodeAt(0)).buffer,t=performance.now();ac.decodeAudioData(b).then(d=>{BF111[k]=d;if(play&&performance.now()-t<400)go(d)}).catch(()=>{})}
const SZ111={
 want(){const s=PF.l104?.[me104()]?.s?.bln;return!s?.dn||due104('bln')},
 L:()=>{const s=bk104(me104()).s.bln;return s?s.dn?2:s.L:0},
 open(S,V){V.B=[];V.go=null;V.rh=null;V.ph87='zp';V.zp={i:0,n:4,got:0,t:0,st:'',o:[],l:[],x:X0111,z:.6,lz:-2.5,a:0,cm:0,sn:g104('z111',{}),last:'',ms:0};this.next(S,V)},
 next(S,V){const H=V.zp,L=this.L(),all=L<1?W111.slice(0,10):W111,nw=all.filter(w=>!H.sn[w]),l=(nw.length?nw:all).filter(w=>w!==H.last&&w!==H.la2),first=L<1&&H.i===0,w=nw.length&&L<1?nw[0]:pick(l.length?l:all);
  H.la2=H.last;H.last=w;H.sn[w]=1;keep();const c=shuf(CB87);Object.assign(H,{w,ms:0,o:[],t:0,a:0,x:X0111,dg:0,tx:null,shown:first?1:0,st:first?'meet':'zip',ti:0,by:null,l:[...w].map((k,j)=>({k,x:HX111[j],y:Y111,on:0,b:0,c:c[j]}))});
  for(const k of w)snd111('s_'+k,0);snd111('l_'+w,0);this.pickO(H,L);if(!first)this.hey(H);nt75([523,659],.05,90)},
 // the things to choose from. The right one, and others that get closer and closer in sound
 pickO(H,L){const n=L<1?2:3,w=H.w,ok=(a,l)=>!l.some(b=>NO111.some(q=>q.includes(a)&&q.includes(b))),bad=shuf(W111.filter(v=>v!==w)),o=[w],add=f=>{const v=bad.find(v=>!o.includes(v)&&ok(v,o)&&f(v));if(v&&o.length<n)o.push(v)};
  if(L<1)add(v=>!same111(v,w)&&v[0]!==w[0]);if(L===1)add(v=>v[0]===w[0]&&v[1]!==w[1]);if(L>1){add(v=>same111(v,w)>1);add(v=>same111(v,w)>1)}while(o.length<n){const k=o.length;add(v=>L>1?same111(v,w)>0:!same111(v,w));if(o.length===k)add(()=>1);if(o.length===k)break}
  H.o=shuf(o).map((v,i)=>({w:v,x:(i-(o.length-1)/2)*(o.length>2?5:7.4),z:2.7,t:0,b:0,p:0,cl:0}))},
 hey(H){if(H.i<2)say87('Pull the zipper!')},
 // the slider passes a letter: it says its sound and joins the others
 pass(V,j){const H=V.zp,l=H.l[j];l.on=1;l.b=1;l.vy=5;snd111('s_'+l.k);H.ti=0},
 blend(S,V){const H=V.zp;H.st='blend';H.t=0;H.sd=0;H.dg=0;H.tx=null;V.go=null;note(300,.12,.05,'triangle');note(700,.2,.04,'triangle')},
 again(H){snd111('l_'+H.w);H.sw=0;H.ti=0},
 choose(S,V,o,c){const H=V.zp;if(H.st!=='pick'||H.t<.4)return;V.go=null;H.ti=0;H.t=0;
  if(o.w!==H.w){H.ms++;o.b=1;H.bad=o;H.st='oops';nt75([392,330],.05,120);say87(`That is ${o.w}. Zip it again!`);return}
  if(!H.shown)mark104('bln',!H.ms,c);H.st='yay';o.p=1;H.won=o;H.got++;S.stars+=H.ms?1:2;for(const f of V.f)f.ch=1.6;nt75([523,659,784,1047],.06,80);tPuff(o.x,1.6,o.z,40,1);say87(cap87(H.w[0])+H.w.slice(1)+'!')},
 tick(S,V,dt){const H=V.zp,ez=(a,b,r)=>a+(b-a)*(1-Math.exp(-dt*r));H.t+=dt;H.a=Math.min(1,H.a+dt*1.3);
  const lead=V.f.find(p=>V.lc?.[0]===p.c)||V.f[0],back=['blend','pick','yay','show'].includes(H.st)&&!(H.st==='blend'&&H.t<.5)||H.st==='oops'&&H.t<1.9;H.cm=ez(H.cm,back?1:0,4);H.z=.6-H.cm*3.5;H.lz=-2.5-H.cm*3.1;if(H.sw!=null&&(H.sw+=dt)>(CL111['l_'+H.w]?.[0]||.9))H.sw=null;
  // where the letters are: apart, or joined behind the slider
  const on=H.l.filter(l=>l.on).length;H.l.forEach((l,j)=>{l.b=Math.max(0,l.b-dt*1.7);const x=on===3&&H.cm>.02?(j-1)*JN111:l.on?HX111[on-1]-(on-1-j)*JN111:HX111[j];l.x=ez(l.x,x,9);if(l.vy||l.y>Y111){l.vy=(l.vy||0)-26*dt;l.y+=l.vy*dt;if(l.y<=Y111){l.y=Y111;l.vy=0}}
   if(H.sw!=null){const k=H.sw/(CL111['l_'+H.w]?.[0]||.9)*3|0;if(k===j&&l.b<.3)l.b=.8}});
  let st=0;for(const p of V.f)if(!bt20(p.c)&&Math.abs(p.ix||0)>.2)st+=p.ix;
  const walk=(x,z)=>{if(!lead)return;const a=x-lead.x,b=z-lead.z;lead.ix=Math.abs(a)<.12?0:clamp(a*.55,-1.5,1.5);lead.iz=Math.abs(b)<.12?0:clamp(b*.55,-1.3,1.3)};
  if(H.st==='meet'){if(H.t>.9)H.x=Math.min(X1111,H.x+dt*5.2)}
  else if(H.st==='zip'){H.ti+=dt;if(H.dg&&H.fx!=null)H.tx=H.fx;if(st){H.tx=null;H.x+=clamp(st,-1,1)*7*dt;H.ti=0}else if(H.tx!=null){const d=H.tx-H.x;H.x+=clamp(d,-9*dt,9*dt);if(Math.abs(d)<.02&&!H.dg)H.tx=null;if(Math.abs(d)>.1)H.ti=0}H.x=clamp(H.x,X0111,X1111);if(H.ti>8){H.ti=0;say87('Pull the zipper!')}}
  if(H.st==='meet'||H.st==='zip'){H.l.forEach((l,j)=>{const at=HX111[j]-.3;if(!l.on&&H.x>at&&H.l.every((q,i)=>i>=j||q.on))this.pass(V,j);else if(l.on&&H.x<at-.5&&H.l.every((q,i)=>i<=j||!q.on)){l.on=0;note(260,.07,.04,'triangle')}});if((H.zk=(H.zk||0)+Math.abs(H.x-(H.ox??H.x)))>.55){H.zk=0;note(900+R()*120,.03,.018,'square')}H.ox=H.x;if(H.l.every(l=>l.on))this.blend(S,V);walk(H.x-2.6,3.9)}
  else if(H.st==='blend'){H.x=ez(H.x,8.1,5);walk(0,5.9);const L=this.L(),slow=L<2||H.ms>0||H.shown;if(!H.sd&&H.t>.62){H.sd=1;if(slow)this.again(H)}if(H.t>(slow?1.95:1.1)){H.t=0;H.ti=0;
    if(H.st==='blend'&&H.shown===1){H.st='show';H.t=0;for(const f of V.f)f.ch=1;say87(cap87(H.w[0])+H.w.slice(1)+'!');nt75([523,659,784],.05,90)}
    else{H.st='pick';const N=H.o.map(o=>o.w);for(const o of H.o){o.t=-H.o.indexOf(o)*.14;o.cl=0;o.b=0}say87(L<1?`Is it ${N[0]}, or ${N[1]}?`:'Which one is it?')}}}
  else if(H.st==='show'){walk(0,5.9);if(H.t>2.1){H.shown=2;this.re(H,'zip');say87('Now you! Pull the zipper!')}}
  else if(H.st==='pick'){H.ti+=dt;for(const o of H.o)o.t+=dt;if(H.ti>8)this.again(H);
   for(const p of V.f){if(bt20(p.c))continue;if(p.bo)this.again(H);for(const o of H.o){const d=Math.hypot(o.x-p.x,(o.z-p.z)*.9);if(d>2.4)o.cl=1;else if(d<1.9&&(o.cl||V.go?.o===o)&&(p!==lead||!V.go||V.go.o===o)){this.choose(S,V,o,p.c);break}}if(H.st!=='pick')break}}
  else if(H.st==='oops'){V.go=null;for(const o of H.o)o.b=Math.max(0,o.b-dt*.6);if(H.t>1.9)this.re(H,'zip')}
  else if(H.st==='yay'){V.go=null;H.won.p+=dt;if(H.t>2.6){H.i++;if(H.i<H.n)this.next(S,V);else{H.st='end';H.t=0;S.stars+=3;party91(S);say87('You zipped them all!')}}}
  else if(H.st==='end'&&H.t>3){V.zp=null;for(const p of V.f)p.ch=0;Q76.abc.show(S,V)}},
 // the zipper opens again: the same word once more
 re(H,st){H.st=st;H.t=0;H.ti=0;H.x=X0111;H.ox=X0111;H.tx=null;H.dg=0;H.sw=null;for(const l of H.l){l.on=0;l.b=0}nt75([700,520,390],.04,60)},
 key(S,V,c){const H=V.zp;if(H.st!=='zip')return;const j=H.l.findIndex(l=>!l.on);if(H.l[j]?.k===c)H.tx=HX111[j]+.2;else note(200,.08,.04,'triangle')},
 hud(x,w,h,S,V,u){const H=V.zp,quiet=!SND.on||mute,big=(o,X,Y,z)=>dr7(x,im111(o),X-z/2,Y-z/2,z);
  {const f=24*u,W=H.n*f*1.15+16*u,X=w/2-W/2;pill75(x,X,6*u,W,f+10*u);for(let i=0;i<H.n;i++){x.globalAlpha=i<H.got?1:.28;dr7(x,src7('x7str'),X+8*u+i*f*1.15,10*u,f*1.1)}x.globalAlpha=1}
  if(H.st==='end'){const k=Math.min(1,H.t*2.4),z=h*.26*(k+Math.sin(k*Math.PI)*.2);for(let i=0;i<4;i++)dr7(x,src7('x7str'),w/2+(i-1.5)*z*.85-z/2,h*.36-z/2+Math.sin(H.t*5+i)*8*u,z);return}
  const a=Math.min(1,H.a*2);H.lp=[];
  for(const l of H.l){const[X,Y]=GFX.spot(l.x,l.y+.05,H.lz+1.3),[X2]=GFX.spot(l.x+1.5,l.y+.05,H.lz+1.3),s=Math.abs(X2-X)*(1+(l.b>0?Math.sin(l.b*Math.PI)*.3:0));if(l.b>0){x.globalAlpha=Math.min(.6,l.b);x.fillStyle='#ffe27a';x.beginPath();x.arc(X,Y,s*1.35,0,7);x.fill();x.globalAlpha=1}x.globalAlpha=a;let87(x,l.k,X,Y-s*.04,s*1.75,l.c);x.globalAlpha=1;H.lp.push([X,Y,s])}
  const[PX,PY]=GFX.spot(H.x,.5,H.z+1);H.pp=[PX,PY,...[X0111,X1111].map(v=>GFX.spot(v,.5,H.z+1)[0])];
  if(H.st==='zip'&&!H.dg&&H.ti>(H.i?3:.6)&&a>=1){const k=S.t%1.5/1.5,X=PX+(k*150+30)*u;x.globalAlpha=Math.sin(k*Math.PI);word87(x,'➜',X,PY,34*u,'#ffd23d');x.globalAlpha=1}
  if(H.st==='show'){const k=ease87(Math.min(1,H.t*3)),z=h*.34*(k+Math.sin(k*Math.PI)*.2),[X,Y]=GFX.spot(0,1.6,2.7);big(H.w,X,Y,z)}
  if(H.st==='pick'||H.st==='yay'||H.st==='oops'){H.sz=[];for(const o of H.o){if(o.t<0||H.st==='yay'&&!o.p)continue;const[X,Y,q]=RH104.px(V,{x:o.x,y:0,z:o.z}),k=ease87(Math.min(1,o.t*3)),yy=H.st==='yay',m=yy?ease87(Math.min(1,H.t*2)):0,z=q*2.05*(k+Math.sin(k*Math.PI)*.2)*(1+m*.45),wb=H.st==='oops'&&o.b>0?Math.sin(o.b*26)*q*.12*o.b:0,X1=X+(w/2-X)*m,Y1=Y-(yy?Math.abs(Math.sin(H.t*6))*q*.25:Math.sin(S.t*2.2+o.x)*2*u);
    x.fillStyle='#2a5a3440';x.beginPath();x.ellipse(X1,Y+q*(.98+m*.4),q*.72,q*.2,0,0,7);x.fill();if(H.ms>1&&o.w===H.w&&!yy){x.strokeStyle='#ffd23d';x.lineWidth=5*u;x.beginPath();x.arc(X,Y,q*(1.14+Math.sin(S.t*6)*.06),0,7);x.stroke()}big(o.w,X1+wb,Y1,z);if(H.st==='oops'&&o===H.bad)word87(x,o.w,X,Y+q*1.2,q*.6);H.sz.push([o,X,Y,q])}}else H.sz=null;
  H.mt=null;if(quiet){tip91(x,w,h-24*u,u,'Tap here: hear the sounds');H.mt=[w/2-150*u,h-44*u,300*u,44*u]}else if(H.st==='zip'&&H.i<1&&!H.ms&&H.t<6)tip91(x,w,h-24*u,u,'Pull the zipper!');
  if(V.f.length>1)tag75(x,V,S,2.7)}};
{let id=null;const ok=()=>D?.team&&TM?.ph==='play'&&!PZ9&&KD75()==='abc'&&TM.vs.zp,fx=(H,x)=>{const[,,a,b]=H.pp;return clamp(X0111+(x-a)/(b-a)*(X1111-X0111),X0111,X1111)};
 addEventListener('pointerdown',e=>{if(e.target!==dc&&!e.target.closest?.('.fz')||!ok()||id!==null)return;const V=TM.vs,H=V.zp,[x,y]=pt46(e),hold=()=>{e.preventDefault();e.stopPropagation()};if(!ac)try{ac=new AudioContext()}catch{}
  if(H.mt&&x>H.mt[0]&&x<H.mt[0]+H.mt[2]&&y>H.mt[1]){hold();mute=false;SND.set(1);if(!ac)try{ac=new AudioContext()}catch{}H.ti=7;return}
  // anywhere along the zipper: it follows your finger, and stays where you let go
  if(H.st==='zip'&&H.pp&&H.lp){const s=H.lp[0][2];if(y>H.lp[0][1]-s*1.2&&y<H.pp[1]+s*1.1){hold();id=e.pointerId;H.dg=1;H.fx=fx(H,x);H.ti=0}return}
  if(H.st!=='pick')return;let m=1e9,o=null;for(const[q,a,b,s]of H.sz||[]){const d=Math.hypot(a-x,b-y);if(d<s*1.35&&d<m){m=d;o=q}}
  if(o){hold();V.go={x:o.x,z:o.z,o};note(660,.08,.04,'triangle');return}
  // the word itself: hear it slowly again
  if(H.lp.some(([a,b,s])=>Math.hypot(a-x,b-y)<s*1.2)){hold();SZ111.again(H)}},true);
 addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const H=TM?.vs?.zp;if(!ok()||!H.dg){id=null;if(H)H.dg=0;return}H.fx=fx(H,pt46(e)[0])});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==id)return;id=null;const H=TM?.vs?.zp;if(H)H.dg=0})}

