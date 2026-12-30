// ======== THE LEARNING NOTEBOOK (30 Dec 2026). One for every plushie on this device: which skills, how well, on which days, and when an old one should come back
// A step is done after about 8 out of 10 right on two different days. Then the skill comes back after a day, 3 days, a week, two weeks, a month. When it gets hard it steps back, quietly
const IV104=[1,3,7,14,30],day104=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),me104=()=>TM?.vs?.lc?.[0]??HM9?.[0]??0,bk104=c=>{const a=PF.l104||={},b=a[c]||={s:{},g:{}};b.s||={};b.g||={};return b},
 // how far a plushie got in a game. The first time it starts from what this device had saved before, so nobody loses anything
 g104=(k,d,c=me104())=>{const g=bk104(c).g;if(!(k in g)){const o=PF[k];if(o===undefined&&d===undefined)return;g[k]=o===undefined?d:JSON.parse(JSON.stringify(o))}return g[k]},p104=(k,v)=>{bk104(me104()).g[k]=v;keep()},
 // peek without writing, for the grown-ups page
 v104=(k,c)=>PF.l104?.[c]?.g?.[k]??PF[k],
 ST104={rhy:3,ang:1,cm:1,blk:1,let:0,snd:0,typ:0};
function mark104(k,ok,c=me104()){if(c==null||rem21(c))return;const s=bk104(c).s[k]||={L:0,n:0,h:[],p:[],d:0,q:[]},t=day104();ok=ok?1:0;s.n++;s.h.push(ok);if(s.h.length>20)s.h.shift();if(s.d!==t){s.d=t;s.q=[]}s.q.push(ok);if(s.q.length>10)s.q.shift();const sum=l=>l.reduce((a,b)=>a+b,0);
 if(ST104[k]){if(s.dn){if(t>=s.t&&s.q.length>=4){const l=s.q.slice(-4);if(sum(l)>=3){s.b=Math.min(IV104.length-1,s.b+1);s.t=t+IV104[s.b];s.f=0}else{s.b=0;s.t=t+1;s.q=[];if(++s.f>1){s.dn=0;s.f=0;s.p=[]}}}}
  else if(s.q.length>=8&&sum(s.q)/s.q.length>=.8&&!s.p.includes(t)){s.p.push(t);if(s.p.length>1){s.p=[];s.q=[];s.h=[];if(s.L<ST104[k]-1)s.L++;else{s.dn=t;s.b=0;s.t=t+1;s.f=0}}}
  else if(s.L>0&&s.q.length>=6&&sum(s.q.slice(-6))<3){s.L--;s.p=[];s.q=[]}}keep()}
const due104=(k,c=me104())=>{const s=PF.l104?.[c]?.s?.[k];return!!(s&&s.dn&&s.t<=day104())},
 // letters are remembered one by one: right the first time makes the pause longer, a miss brings the letter back today
 let104=(q,r,L,ok)=>{const B=q.bx||={},k=r+'_'+L,e=B[k],t=day104();if(!ok)B[k]=[0,t,t];else if(!e||e[2]!==t||!e[0]){const b=Math.min(5,(e?.[0]||0)+1);B[k]=[b,t+IV104[b-1],t]}},
 due4=(q,not)=>{const t=day104(),B=q.bx||{},o=[];for(let r=0;r<=q.r;r++)for(let L=0;L<Math.min(26,Math.max(0,q.i-26*r));L++){const e=B[r+'_'+L],d=e?e[1]:t-.5;if(d<=t&&L!==not)o.push([d,R(),r,L])}return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0]},
 sure104=(q,r)=>Object.entries(q?.bx||{}).filter(([k,e])=>k.startsWith(r+'_')&&e[0]>1).length;

// ======== THE RHYME PATCH, a corner of ABC Garden. A friend waits. Bring it the thing that rhymes: pull it over, or walk into it and carry it. Pull a cat to a hat and they dance
// Shown first (cat, hat: they rhyme), then together, then alone. A miss says both words and shows where they differ, then the same friend asks again
// [the sound they share, a vowel tag so a wrong one never sounds nearly right, words: picture name, spoken word, how many last letters make the rhyme]
const RF104=[['at','a',['cat','cat',2],['hat','hat',2],['bat','bat',2]],['ar','r',['star','star',2],['car','car',2],['jar','jar',2]],['oon','u',['moon','moon',3],['spoo','spoon',3]],['og','o',['dog','dog',2],['frog','frog',2],['log','log',2]],['ouse','w',['mous','mouse',4],['hous','house',4]],['ell','e',['bell','bell',3],['shel','shell',3]],['ake','y',['snak','snake',3],['cake','cake',3]],['ing','i',['ring','ring',3],['king','king',3]],['uck','v',['duck','duck',3],['truc','truck',3]],['ox','o',['fox','fox',2],['box','box',2]],['ug','v',['bug','bug',2],['mug','mug',2]],['oat','h',['goat','goat',3],['boat','boat',3]],['ock','o',['cloc','clock',3],['sock','sock',3],['rock','rock',3]],
 // these sound the same and are spelled in different ways: for later
 ['ee','E',['bee','bee',2],['tree','tree',2],['key','key',2]],['air','q',['bear','bear',3],['pear','pear',3],['chai','chair',3]],['ail','y',['snai','snail',3],['whal','whale',3]],['ain','y',['trai','train',3],['plan','plane',3]]],
 up104=s=>s[0].toUpperCase()+s.slice(1);
// where things stand: the friend and the empty place at the back, the things to bring in front. TR and OR are how big they are
const TX104=2.9,TZ104=-3.9,OZ104=3,TR104=2.15,OR104=1.75,RH104={
 want(){const s=PF.l104?.[me104()]?.s?.rhy;return!s?.dn||due104('rhy')},
 L:()=>{const s=bk104(me104()).s.rhy;return s?s.dn?2:s.L:0},
 open(S,V){V.B=[];V.go=null;V.ph87='rh';V.rh={i:0,n:4,t:0,st:'',o:[],got:0,sn:g104('rf104',{}),last:''};this.next(S,V)},
 next(S,V){const H=V.rh,L=this.L(),all=RF104.filter((f,i)=>i<13||L>1),old=all.filter(f=>H.sn[f[0]]),nw=all.find(f=>!H.sn[f[0]]),fresh=nw&&(H.i===0||old.length<2);let f=fresh?nw:pick(old.filter(q=>q[0]!==H.last).length?old.filter(q=>q[0]!==H.last):old);H.last=f[0];const w=shuf(f.slice(2));
  Object.assign(H,{f,a:w[0],m:w[1],nw:fresh?1:0,t:0,ms:0,o:[],by:null,w2:0,st:fresh?'meet':'ask'});for(const p of V.f)p.c104=null;
  if(fresh){H.sn[f[0]]=1;keep();say87(`${up104(H.a[1])}. ${up104(H.m[1])}. ${H.a[1]}, ${H.m[1]}. They rhyme!`);nt75([523,659],.05,160)}else this.ask(S,V)},
 ask(S,V){const H=V.rh,L=this.L(),f=H.f,n=L<1?2:3;
  // three in the family? Then the one you were just shown is not the one you bring: a new word, the same sound
  if(H.nw&&f.length>4)H.m=f.slice(2).find(w=>w!==H.a&&w!==H.m);const bad=RF104.filter((q,i)=>q!==f&&q[1]!==f[1]&&(i<13||L>1)).flatMap(q=>q.slice(2)),tr=L>1?bad.filter(w=>w[1][0]===H.a[1][0]):[],o=[H.m];if(tr.length)o.push(pick(tr));while(o.length<n){const w=pick(bad);if(!o.includes(w))o.push(w)}
  const l=shuf(o);H.o=l.map((w,i)=>{const x=(i-(n-1)/2)*(n>2?4.9:7.2);return{w,x,z:OZ104,hx:x,hz:OZ104,b:0,p:0,t:-i*.14,y:0}});H.st='ask';H.t=0;H.ti=0;say87(`What rhymes with ${H.a[1]}? ${l.map(w=>up104(w[1])).join('. ')}.`);nt75([523,659],.05,90)},
 say(o){say87(o.w[1]);o.b=.6;o.sd=1;note(560,.07,.035,'triangle')},
 // brought over: does it rhyme?
 give(S,V,o,c){const H=V.rh;if(H.st!=='ask'||o.p)return;for(const p of V.f)if(p.c104===o)p.c104=null;V.go=null;H.ti=0;const a=H.a[1],b=o.w[1];
  if(o.w!==H.m){H.ms++;H.w2=1;o.x=TX104;o.z=TZ104;o.bk=1.1;o.b=1;o.sd=1;nt75([392,330],.05,120);say87(`${up104(a)}. ${up104(b)}. They end differently. What sounds like ${a}?`);return}
  if(!H.nw||H.f.length>4)mark104('rhy',!H.ms,c);H.st='yay';H.t=0;o.p=1;H.won=o;H.got++;S.stars+=H.ms?1:2;for(const f of V.f)f.ch=1.6;nt75([523,659,784,1047],.06,80);tPuff(0,2.4,TZ104,40,1);say87(`${up104(a)}, ${b}! They rhyme!`)},
 tick(S,V,dt){const H=V.rh;H.t+=dt;H.cm=Math.min(1,(H.cm||0)+dt*1.4);H.w2=Math.max(0,H.w2-dt*.45);
  for(const o of H.o){o.t+=dt;o.b=Math.max(0,o.b-dt);if(o.bk>0){if((o.bk-=dt)<=0)o.hm=1}else if(o.hm&&H.dg!==o){const k=1-Math.exp(-dt*7);o.x+=(o.hx-o.x)*k;o.z+=(o.hz-o.z)*k;if(Math.hypot(o.x-o.hx,o.z-o.hz)<.1)o.hm=0}}
  const lead=V.f.find(p=>V.lc?.[0]===p.c)||V.f[0];
  if(H.st==='ask'){H.ti+=dt;if(H.ti>10){H.ti=0;say87(`What rhymes with ${H.a[1]}?`)}
   for(const p of V.f){if(p.c104&&(p.c104.p||H.dg===p.c104))p.c104=null;if(bt20(p.c))continue;if(p.bo)H.ti=10.1;const near=(x,z,r)=>Math.hypot(p.x-x,(p.z-z)*.9)<r;
    if(p.c104){const o=p.c104;o.x=p.x;o.z=p.z;o.y=3.1;if(p.z<-1.2&&Math.abs(p.x)<5)this.give(S,V,o,p.c);else if(V.go&&p===lead&&V.go.o===o)V.go={x:0,z:-2.6}}
    else for(const o of H.o)if((p!==lead||!V.go?.o||V.go.o===o)&&!o.bk&&!o.hm&&H.dg!==o&&!V.f.some(q=>q.c104===o)&&near(o.x,o.z,1.7)){p.c104=o;this.say(o);if(p===lead)V.go=V.go?{x:0,z:-2.6}:null;H.ti=0;break}}
   for(const o of H.o)if(!V.f.some(q=>q.c104===o)&&H.dg!==o)o.y=Math.max(0,o.y-dt*9)}
  else{V.go=null;if(H.st==='meet'&&H.t>4.2)this.ask(S,V);
   else if(H.st==='yay'&&H.t>2.7){H.i++;if(H.i<H.n)this.next(S,V);else{H.st='end';H.t=0;S.stars+=3;party91(S);say87('You made the garden sing!')}}
   else if(H.st==='end'&&H.t>3){V.rh=null;for(const p of V.f){p.c104=null;p.ch=0}Q76.abc.show(S,V)}}},
 // where a finger is on the grass
 gr(X,Y){let a=0,b=2;for(let i=0;i<9;i++){const[x,y]=GFX.spot(a,0,b),[x1,y1]=GFX.spot(a+.2,0,b),[x2,y2]=GFX.spot(a,0,b+.2),A=(x1-x)/.2,B=(x2-x)/.2,C=(y1-y)/.2,D=(y2-y)/.2,d=A*D-B*C;if(Math.abs(d)<1e-6)break;const ex=X-x,ey=Y-y;a=clamp(a+(ex*D-B*ey)/d,-10,10);b=clamp(b+(A*ey-C*ex)/d,-3,6)}return[a,b]},
 px(V,o,q=OR104){const[X,Y]=GFX.spot(o.x,o.y+q*.95,o.z),[X2]=GFX.spot(o.x+q,o.y+q*.95,o.z);return[X,Y,Math.abs(X2-X)]},
 hud(x,w,h,S,V,u){const H=V.rh,A=H.a,F='#ffd23d',im=k=>src7('r_'+k),
   // a word with its rhyming end in gold
   wd=(q,X,Y,z,gold)=>{font87(x,z);const a=q[1].slice(0,-q[2]),b=q[1].slice(-q[2]),W=x.measureText(q[1]).width,W1=x.measureText(a).width;x.textAlign='start';x.textBaseline='alphabetic';const put=(t,c,ax)=>{if(!t)return;x.font=`800 ${z}px 'Baloo 2',ui-rounded,'Trebuchet MS',sans-serif`;x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#5a2f58';x.lineWidth=z*.22;x.strokeText(t,ax,Y);x.fillStyle=c;x.fillText(t,ax,Y)};put(a,'#fff6e6',X-W/2);put(b,gold?F:'#fff6e6',X-W/2+W1);x.textAlign='start';x.textBaseline='alphabetic'},
   sh=(X,Y,s)=>{x.fillStyle='#2a5a3440';x.beginPath();x.ellipse(X,Y,s*.72,s*.2,0,0,7);x.fill()};
  // four flowers along the top: one for every rhyme
  {const f=24*u,W=H.n*f*1.15+16*u,X=w/2-W/2;pill75(x,X,6*u,W,f+10*u);for(let i=0;i<H.n;i++){x.globalAlpha=i<H.got?1:.28;dr7(x,src7('x7flo'),X+8*u+i*f*1.15,10*u,f*1.1)}x.globalAlpha=1}
  if(H.st==='end'){const k=Math.min(1,H.t*2.4),z=h*.26*(k+Math.sin(k*Math.PI)*.2);for(let i=0;i<5;i++)dr7(x,src7('x7flo'),w/2+(i-2)*z*.8-z/2,h*.36-z/2+Math.sin(H.t*5+i)*8*u,z);return}
  // the friend, on a round cushion, and the empty place next to it
  const two=H.st==='meet'||H.st==='yay',[X,Y,s]=this.px(V,{x:-TX104,y:0,z:TZ104},TR104),[X1,Y1]=this.px(V,{x:TX104,y:0,z:TZ104},TR104),hop=q=>two&&(H.st==='yay'||H.t>1.6)?Math.abs(Math.sin(H.t*6+q))*s*.28:0,za=s*2*(H.st==='ask'?1+Math.sin(S.t*2.6)*.02:1);
  for(const[a,b]of[[X,Y],[X1,Y1]]){x.fillStyle='#e87fa8';x.beginPath();x.ellipse(a,b+s*.98,s*1.12,s*.34,0,0,7);x.fill();x.fillStyle='#ff9fc4';x.beginPath();x.ellipse(a,b+s*.9,s*1.12,s*.32,0,0,7);x.fill();x.setLineDash([5*u,5*u]);x.strokeStyle='#fff6e6';x.lineWidth=2*u;x.beginPath();x.ellipse(a,b+s*.9,s*.95,s*.25,0,0,7);x.stroke();x.setLineDash([])}
  if(!two&&!H.o.some(o=>o.bk>0)){const hv=H.hv?1:0;x.setLineDash([9*u,8*u]);x.lineDashOffset=-S.t*18;x.strokeStyle=hv?F:'#fff6e6';x.lineWidth=(hv?6:4)*u;x.beginPath();x.arc(X1,Y1,s*(.86+hv*.12+Math.sin(S.t*4)*.03),0,7);x.stroke();x.setLineDash([]);word87(x,'?',X1,Y1+s*.05,s*1.1,'#fff6e6')}
  dr7(x,im(A[0]),X-za/2,Y-za/2-hop(0),za);wd(A,X,Y+s*1.18,s*.52,two||H.ms>0);
  if(two){const q=H.st==='yay'?H.won.w:H.m,k=H.st==='meet'?clamp((H.t-.7)*3,0,1):1,z=s*2*(k+Math.sin(k*Math.PI)*.2);dr7(x,im(q[0]),X1-z/2,Y1-z/2-hop(1.5),z);if(k>.6)wd(q,X1,Y1+s*1.18,s*.52,1);if(H.st==='yay'||H.t>1.6)for(let i=0;i<3;i++){const t=(H.t*.8+i/3)%1;x.globalAlpha=1-t;word87(x,'♪',(X+X1)/2+Math.sin(i*2.4+t*4)*s*.7,Y-s*.4-t*s*1.3,s*.6,['#ffd23d','#ff8fc0','#8fd4ff'][i]);x.globalAlpha=1}}
  // the things to bring. Tap one to hear it
  const quiet=!SND.on||mute;H.sz=[];for(const o of [...H.o].sort((a,b)=>(a===H.dg)-(b===H.dg)||a.z-b.z)){if(o.t<0||o.p||two)continue;const[a,b,q]=this.px(V,o),k=ease87(Math.min(1,o.t*3)),dg=o===H.dg,z=q*2*(k+Math.sin(k*Math.PI)*.2)*(dg?1.12:1),wb=o.b>0?Math.sin(o.b*26)*q*.12*o.b:0,hl=o.w===H.m&&(H.ms>1);if(!o.y&&!dg)sh(a,b+q*.98,q);if(dg){const[c,d,e]=this.px(V,{...o,y:0});sh(c,d+e*.98,e*.8)}if(hl){x.strokeStyle=F;x.lineWidth=5*u;x.beginPath();x.arc(a,b,q*(1.14+Math.sin(S.t*6)*.06),0,7);x.stroke()}dr7(x,im(o.w[0]),a-z/2+wb,b-z/2+(dg||o.y?0:Math.sin(S.t*2.2+o.hx)*2*u),z);if(o.sd||quiet)wd(o.w,a,b+q*1.17,q*.58,o.bk>0);H.sz.push([o,a,b,q])}
  H.mt=null;if(quiet){const s='Tap here: hear the words';tip91(x,w,h-24*u,u,s);H.mt=[w/2-150*u,h-44*u,300*u,44*u]}else if(H.st==='ask'&&H.i<2&&H.ti<7&&H.t>1&&!H.dg&&!H.ms&&!H.got)tip91(x,w,h-24*u,u,'Bring the one that rhymes!');
  if(V.f.length>1)tag75(x,V,S,2.7)}};
{let id=null,x0=0,y0=0,mv=0,o=null,dx=0,dy=0;const ok=()=>D?.team&&TM?.ph==='play'&&!PZ9&&KD75()==='abc'&&TM.vs.rh;
 addEventListener('pointerdown',e=>{if(e.target!==dc&&!e.target.closest?.('.fz')||!ok()||id!==null)return;const V=TM.vs,H=V.rh,[x,y]=pt46(e);if(!ac)try{ac=new AudioContext()}catch{}if(H.mt&&x>H.mt[0]&&x<H.mt[0]+H.mt[2]&&y>H.mt[1]){e.stopPropagation();mute=false;SND.set(1);H.ti=9.4;return}if(H.st!=='ask'){return}let m=1e9;o=null;for(const[q,a,b,s]of H.sz||[]){const d=Math.hypot(a-x,b-y);if(!q.bk&&d<s*1.35&&d<m){m=d;o=q;dx=a-x;dy=b-y}}
  if(!o){const p=RH104.px(V,{x:-TX104,y:0,z:TZ104},TR104);if(Math.hypot(p[0]-x,p[1]-y)<p[2]*1.1){e.stopPropagation();say87(H.a[1])}return}e.preventDefault();e.stopPropagation();id=e.pointerId;x0=x;y0=y;mv=0;H.ti=0},true);
 addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!ok()||TM.vs.rh.st!=='ask'){id=null;if(TM?.vs?.rh)TM.vs.rh.dg=null;return}const V=TM.vs,H=V.rh,[x,y]=pt46(e);if(!mv&&Math.hypot(x-x0,y-y0)>9){mv=1;H.dg=o;o.hm=0;V.go=null;for(const p of V.f)if(p.c104===o)p.c104=null;RH104.say(o)}
  if(mv){const[a,,s]=RH104.px(V,o);[o.x,o.z]=RH104.gr(x+dx,y+dy+s*.8);o.y=.45;const p=RH104.px(V,{x:0,y:0,z:TZ104},TR104);H.hv=Math.abs(p[0]-x)<p[2]*2.7&&Math.abs(p[1]-y)<p[2]*1.35}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==id)return;id=null;const V=TM?.vs,H=V?.rh;if(!H)return;H.dg=null;const hv=H.hv;H.hv=0;if(!ok()||H.st!=='ask'||!o)return;
  // a pull brings it there and then. Let go anywhere else and it stays where you put it
  if(mv){if(hv&&n==='pointerup')RH104.give(TM,V,o);return}
  // a tap says the word. Tap the same one again and your plushie carries it over
  if(o.sd&&V.go?.o!==o&&o.tp){V.go={x:o.x,z:o.z,o};note(660,.08,.04,'triangle')}else{RH104.say(o);for(const q of H.o)q.tp=0;o.tp=1}})}

// ======== THE GROWN-UPS PAGE: behind the sun on the first screen. Plain words: what they know, what they are learning, what comes next, and one small thing to do together away from the screen
const PT104=[
 {k:'let',t:0,n:'Letter names, big and small',g:'abc',w:'ABC Garden, on Vesta',s:c=>{const q=v104('abc87',c),a=q?sure104(q,0):0,b=q?sure104(q,1):0,m=q?Math.min(26,q.i):0;return{on:m>0,dn:a>25&&b>25,p:(a+b)/52,x:`Met ${m} of 26 letters. Sure of ${a} big and ${b} small ones (right on two different days).`}},h:'Letter hunt: pick one letter and find it three times around the house, on a box, a book, a shirt.'},
 {k:'snd',t:0,n:'The first sound of a word',g:'abc',w:'ABC Garden, after all the letters',s:c=>{const q=v104('abc87',c),a=q?sure104(q,2):0;return{on:q?.r>1,dn:a>25,p:a/26,x:`Sure of ${a} of 26.`}},h:'I spy with sounds: "I spy something that starts with mmm." Say the sound, not the letter name.'},
 {k:'rhy',t:0,n:'Rhymes',g:'rhyme',w:'The Rhyme Patch in ABC Garden, after every five letters',h:'Silly rhymes in the car: you say "cat", they say any word that rhymes. Made-up words like "zat" count too.'},
 {k:'bln',t:0,n:'Putting three sounds together: c, a, t is cat',nx:1,h:'Robot talk: say "c… u… p" slowly like a robot and let them guess the word, then go and get it.'},
 {k:'blk',t:0,n:'Measuring by counting blocks, 1 to 10',g:'snip',w:'Snip & Bridge, on Miranda',h:'Measure the table with spoons, end to end. How many spoons long is it?'},
 {k:'typ',t:1,n:'Typing with all fingers',g:'type',w:'Type Hop, on Makemake',s:c=>{const q=v104('typ87',c),l=q?q.l:0;return{on:l>0||!!q&&Object.keys(q.b||{}).length>0,dn:l>=TL87.length-1&&!!q?.b?.[TL87.length-1],p:l/TL87.length,x:`Lesson ${l+1} of ${TL87.length}.`}},h:'Let them type the shopping list while you say it. Slow and with the right fingers beats fast.'},
 {k:'tim',t:1,n:'Times tables to 10 × 10, then dividing',nx:1,h:'Count the wheels on parked cars by fours: 4, 8, 12. Then ask: how many cars make 20 wheels?'},
 {k:'cm',t:1,n:'Measuring in centimeters, half and quarter inches',g:'snip',w:'Snip & Bridge, on Miranda',h:'Guess first, then measure: how long is your shoe in inches? Look for the half and quarter marks.'},
 {k:'ang',t:1,n:'Angles in degrees',g:'mail',w:'Sky Mail, on Hyperion',h:'Angle hunt: open a door a little, half way, all the way. Which one is 90 degrees? What about pizza slices?'}],
 st104=(q,c)=>{if(q.s)return q.s(c);const s=PF.l104?.[c]?.s?.[q.k],N=ST104[q.k]||1;if(!s)return{on:0,dn:0,p:0,x:''};const l=s.h.slice(-10),r=l.reduce((a,b)=>a+b,0);return{on:1,dn:!!s.dn,due:due104(q.k,c),p:s.dn?1:(s.L+s.p.length/2)/N,x:(N>1&&!s.dn?`Step ${s.L+1} of ${N}. `:'')+(l.length?`${r} of the last ${l.length} right on the first try. `:'')+(!s.dn&&s.p.length?'One good day so far, one more to go.':'')}};
let gu104=[null,null];
function page104(){const g=$('gu'),E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},H=[...new Set([TM?.pk??HM9[0]??0,...Object.keys(PF.l104||{}).filter(c=>{const b=PF.l104[c];return Object.keys(b.s||{}).length||Object.keys(b.g||{}).length}).map(Number)])],c=H.includes(gu104[0])?gu104[0]:H[0],tr=gu104[1]??(yR()?0:1);
 const box=E('div','p104'),top=E('div','t104'),done=E('button','pri','Done');done.id='gx';done.onclick=()=>{g.hidden=true;g.replaceChildren()};top.append(E('h2','','For grown-ups'),done);box.append(top);
 const row=E('div','r104');for(const i of H){const b=E('button'),f=document.createElement('canvas');f.width=f.height=72;try{f.getContext('2d').drawImage(GFX.face(KK9[i],'#ff9dbb'),0,0,72,72)}catch{}b.append(f,nm9(i));b.setAttribute('aria-pressed',i===c);b.onclick=()=>{gu104[0]=i;page104()};row.append(b)}
 const r2=E('div','r104');['Letters and first numbers','Bigger kids'].forEach((n,i)=>{const b=E('button','',n);b.setAttribute('aria-pressed',i===tr);b.onclick=()=>{gu104[1]=i;page104()};r2.append(b)});box.append(row,r2);
 const L=PT104.filter(q=>q.t===tr).map(q=>({q,s:q.nx?null:st104(q,c)})),kn=L.filter(l=>l.s?.dn),ln=L.filter(l=>l.s&&!l.s.dn&&l.s.on),nx=L.filter(l=>l.s&&!l.s.dn&&!l.s.on),mk=L.filter(l=>l.q.nx),card=l=>{const d=E('div','c104'),a=E('div');a.append(E('b','',l.q.n));if(l.s.x)a.append(E('p','',l.s.x+(l.s.due?' Good to play again today.':'')));a.append(E('p','w104',l.q.w));if(l.s.on||l.s.dn){const i=E('i');i.style.setProperty('--w',Math.round(Math.max(.03,Math.min(1,l.s.p))*100)+'%');a.append(i)}const b=E('button','','Play');b.setAttribute('aria-label','Play '+l.q.n);b.onclick=()=>{g.hidden=true;g.replaceChildren();if(!TM)return;HM9=[c,...HM9.filter(x=>x!==c)];TM.pk=c;go14(l.q.g==='rhyme'?'abc':l.q.g);if(l.q.g==='rhyme')RH104.open(TM,TM.vs)};d.append(a,b);return d},sec=(t,l,no)=>{if(!l.length&&!no)return;box.append(E('h3','',t));if(!l.length)box.append(E('p','',no));for(const q of l)box.append(card(q))};
 sec('Learning now',ln,`${nm9(c)} has not started here yet. The first game is below.`);sec('Knows it',kn);sec('Next',nx);
 if(mk.length){box.append(E('p','',`Still being made: ${mk.map(l=>l.q.n.charAt(0).toLowerCase()+l.q.n.slice(1)).join('; ')}.`))}
 // one thing for today, about what they are learning now. A new one every day
 const l=ln.length?ln:nx.length?nx:kn,t=l.length?l[day104()%l.length].q:mk[0]?.q;if(t){const d=E('div','h104');d.append(E('b','','Five minutes together, no screen'),E('p','',t.h));box.append(d)}
 box.append(E('p','w104','"Knows it" means about 8 out of 10 right on the first try, on two different days. After that the skill is worth playing again after a day, three days and a week. Everything stays on this device.'));
 g.replaceChildren(box);g.hidden=false;g.scrollTop=0}
{const c=document.createElement('style');c.textContent='#gu:has(.p104){z-index:90}#gu .p104{max-width:680px;font:500 16px/1.4 "Baloo 2","Trebuchet MS",sans-serif}#gu .t104{display:flex;justify-content:space-between;align-items:center;gap:12px;position:sticky;top:-16px;background:#fff;z-index:2;padding:6px 0}#gu .r104{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}#gu .r104 button{display:inline-flex;align-items:center;gap:8px}#gu .r104 canvas{position:static;width:32px;height:32px;margin:0;flex:none}#gu .c104{display:flex;align-items:center;gap:12px;padding:10px 14px;margin:8px 0;border-radius:18px;background:#f6f0ff}#gu .c104>div{flex:1;min-width:0}#gu .p104 b{font-weight:700}#gu .p104 p{margin:2px 0}#gu .p104 .w104{color:#6b5580;font-size:14px}#gu .c104 i{display:block;height:10px;border-radius:5px;background:#e2d6f5;overflow:hidden;margin-top:6px}#gu .c104 i::after{content:"";display:block;height:100%;width:var(--w);background:#3fa36f}#gu .c104 button{flex:none;margin:0}#gu .h104{margin:18px 0 12px;padding:14px 16px;border-radius:18px;background:#fff0c9}';document.head.append(c)}
