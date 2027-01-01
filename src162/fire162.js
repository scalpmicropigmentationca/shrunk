// ======== HOLIDAY FIREWORKS (Joe, 1 Jan 2027: "every new year and chinese new year and July 4th make fireworks appear randomly")
// Woolly fireworks over every game, now and then, in the phone's own time. New Year: Dec 31 from 6 pm and all of Jan 1. Lunar New Year: the same, by our own checked dates (YS138, to 2060). July 4: all day
// Behind the signs, cards and buttons of every game, so a puzzle is never covered
// Soft on purpose: they open slowly and fade, nothing flashes, they take no taps and stay away from the corners where the buttons are. No sound before the sound is on. None in the bedtime book
// To look on any other day: add ?fireworks=ny, ?fireworks=lunar or ?fireworks=july to the address
const H162={ny:{n:'Happy New Year!',c:['#ffd23d','#ff8fb0','#8fd0ff','#8fe0c0','#b79ad8','#fff6e6'],s:['ball','ring','heart','star']},
 lunar:{n:'Happy Lunar New Year!',c:['#e8402e','#ffc93d','#ff8a3d','#ffe9a8','#ff9dbb'],s:['ball','flower','ring','flower']},
 july:{n:'Happy 4th of July!',c:['#e8404e','#ffffff','#5f9cff'],s:['star','ball','star','ring']}},
 day162=(d=new Date)=>{const q=(location.search.match(/[?&]fireworks=(\w+)/)||[])[1];if(H162[q])return q;const k=d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate(),t=k(d),e=d.getHours()>=18?k(new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)):t,is=md=>t%1e4===md||e%1e4===md;
  return is(101)?'ny':YS138.includes(''+t)||YS138.includes(''+e)?'lunar':t%1e4===704?'july':null},
 F162={l:[],nx:6,cv:null,t:0,said:0};
Object.assign(window,{day162,F162});
{const V9=F162,shape=(s,n)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;
   if(s==='ring')return[Math.cos(a),Math.sin(a)];if(s==='heart')return[Math.sin(a)**3*1.05,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/15.5];
   if(s==='star'){const k=i/n*10,j=Math.floor(k),f=k-j,p=m=>{const r=m%2?.45:1.05,b=-Math.PI/2+m*Math.PI/5;return[Math.cos(b)*r,Math.sin(b)*r]},A=p(j),B=p(j+1);return[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]}
   if(s==='flower'){const r=.62+.42*Math.abs(Math.cos(a*2.5));return[Math.cos(a)*r,Math.sin(a)*r]}
   const r=Math.sqrt((i+.5)/n),b=i*2.39996;return[Math.cos(b)*r,Math.sin(b)*r]}),
  // one goes up: a little thread, then it opens like a ball of wool
  up=(k,w=0)=>{const h=H162[k],s=pick(h.s),n=s==='ball'?34:s==='flower'?30:26;V9.l.push({t:-w,x:.25+R()*.48,y:.16+R()*.2,x0:(R()-.5)*.08,s,p:shape(s,calm?Math.round(n/2):n),c:pick(h.c),c2:pick(h.c),r:.11+R()*.06,a:s==='heart'||s==='star'?(R()-.5)*.3:R()*6})},
  quiet=()=>TM?.vs?.kd==='book'||TM?.night&&TM.st===6||document.querySelector('.bo158,#gu:not([hidden])')&&!document.querySelector('#gu[hidden]');
 V9.up=up;let last=0;
 const draw=now=>{const k=day162();if(!k){if(V9.cv){V9.cv.remove();V9.cv=null}V9.l=[];return setTimeout(()=>requestAnimationFrame(draw),20000)}
  requestAnimationFrame(draw);if(now-last<30)return;const dt=Math.min(.06,(now-last)/1000);last=now;if(document.hidden)return;
  const host=$('dash');if(!host||host.hidden||!TM)return;if(!V9.cv?.isConnected){const c=V9.cv=document.createElement('canvas');c.id='fw162';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';const a=$('dc');a&&a.parentElement===host?a.before(c):host.append(c)}
  const pd=$('pad21'),z=pd&&!pd.hidden&&pd.offsetWidth?'31':'';if(V9.cv.style.zIndex!==z){V9.cv.style.zIndex=z;V9.cv.style.opacity=z?'.4':''}
  V9.t+=dt;if((V9.nx-=dt)<=0&&!quiet()){const n=R()<.16?6:1+ri(3);for(let i=0;i<(calm?1:n);i++)up(k,i*(.45+R()*.5));V9.nx=14+R()*30;
   if(!V9.said&&sol9?.w.isConnected){V9.said=1;const y=yr138();card158(H162[k].n,k==='lunar'?`The Year of the ${cap138(y.a)}`:'Look up!',k==='lunar'?'x9ylan':'x9ystr',0)}}
  const c=V9.cv,q=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(!V9.l.length){if(V9.on){c.getContext('2d').clearRect(0,0,c.width,c.height);V9.on=0}return}V9.on=1;if(c.width!==Math.round(W*q)||c.height!==Math.round(H*q)){c.width=Math.round(W*q);c.height=Math.round(H*q)}
  const x=c.getContext('2d'),m=Math.min(W,H*1.6);x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);
  for(const f of V9.l){f.t+=dt;const X=f.x*W,Y=f.y*H,U=.85;if(f.t<0)continue;
   if(f.t<U){if(!f.n1){f.n1=1;if(!mute)note(430+R()*120,.35,.014,'sine')}const u=f.t/U,e=1-(1-u)**2;for(let i=0;i<7;i++){const v=Math.max(0,e-i*.045),a=X+f.x0*W*(1-v),b=H*.72+(Y-H*.72)*v;x.globalAlpha=(1-i/7)*.75*Math.min(1,u*4);x.fillStyle=f.c;x.beginPath();x.arc(a,b,(3.4-i*.32)*m/400,0,7);x.fill()}continue}
   if(!f.n2){f.n2=1;if(!mute){note(92,.22,.05,'sine');[784,988,1175].forEach((h,i)=>setTimeout(()=>note(h*(.94+R()*.12),.3,.012,'triangle'),90+i*80))}}
   const u=Math.min(1,(f.t-U)/2.6),e=1-(1-Math.min(1,u*1.35))**3,al=Math.min(1,u*9)*(u>.5?1-(u-.5)/.5:1),r=f.r*m*e,sz=m*.0125*(1-.45*u),C=Math.cos(f.a),N=Math.sin(f.a);
   x.globalAlpha=al*.16;const g=x.createRadialGradient(X,Y,0,X,Y,r*1.35+1);g.addColorStop(0,f.c);g.addColorStop(1,f.c+'00');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*1.35+1,0,7);x.fill();
   f.p.forEach((p,i)=>{const a=X+(p[0]*C-p[1]*N)*r,b=Y+(p[0]*N+p[1]*C)*r+u*u*H*.045;x.globalAlpha=al*.95;x.fillStyle=i%3?f.c:f.c2;x.beginPath();x.arc(a,b,sz,0,7);x.fill();x.globalAlpha=al*.4;x.strokeStyle='#3a2443';x.lineWidth=Math.max(.6,sz*.16);x.beginPath();x.arc(a,b,sz*.55,.4+i,2.7+i);x.stroke()})}
  x.globalAlpha=1;V9.l=V9.l.filter(f=>f.t<3.5)};
 requestAnimationFrame(draw)}
