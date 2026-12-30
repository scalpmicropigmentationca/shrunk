// ======== THE ADVENTURE ENGINE (Joe, 29 Dec 2026: a complete multiplayer adventure). One set of legs, one camera, one player profile, for every walk-around adventure.
// A new adventure is only a place (W: ground, things to bump into, things to climb) and its own rules. Everything else is here, once.
const W1={ville:1,woods:1},wk101=k=>!!W1[k],LK1={dx:0,dy:0,q:0,e:0,on:0};
// ---- THE PROFILE: every star caught in any game is a coin and a point here. It is kept with everything else on this device
const GE101={axe:['Big Axe',120,'Chops twice as fast'],boot:['Bouncy Boots',150,'Run faster, jump higher'],mitt:['Super Mitt',200,'Stronger bops'],pin:['Heart Pin',250,'One more heart']},
 PE101=[['Chick','#ffe04d',80],['Frog','#6fd07a',120],['Bunny','#ffb3cf',180],['Fox','#ff9a4d',260],['Owl','#b48aff',400],['Dragon','#4fd0c0',600]],
 AB101=[[1,'Double jump'],[2,'Roll'],[3,'Glide: hold jump'],[5,'Spin bop: every third bop'],[8,'Triple jump']],
 TR101=[['stars',50,'Catch 50 stars','xAsta'],['stars',500,'Catch 500 stars','xAsta'],['games',5,'Play 5 different games','xAdor'],['games',15,'Play 15 different games','xAdor'],['win',10,'Win 10 times','xAcup'],['chop',40,'Chop 40 trees','xAlog'],['moth',50,'Chase off 50 moths','xAmot'],['night',3,'Last 3 forest nights','xAmoo'],['night',10,'Last 10 forest nights','xAmoo'],['boss',1,'Beat the Moth King','xAkin'],['help',5,'Help a friend up 5 times','xAhea'],['chest',5,'Open 5 team chests','xAche'],['climb',1,'Climb the lookout','xAflg'],['pets',3,'Make 3 pet friends','xAp0']],
 QD101=[[['stars',25,'Catch 25 stars in any game','xAsta'],['stars',40,'Catch 40 stars in any game','xAsta'],['coin',15,'Find 15 coins in the village','xAcoi']],[['play',2,'Play 2 games','xAdor'],['play',3,'Play 3 games','xAdor'],['climb',1,'Climb the lookout tower','xAflg']],[['chop',6,'Chop 6 trees in the forest','xAlog'],['moth',8,'Chase off 8 moths','xAmot'],['night',1,'Last one forest night','xAmoo'],['chest',1,'Open a team chest','xAche']]],
 QW101=[['stars',250,'Catch 250 stars this week','xAsta'],['night',5,'Last 5 forest nights this week','xAmoo'],['play',12,'Play 12 games this week','xAdor']];
const pr101=()=>{const q=PF.w1||={};q.xp??=0;q.co??=0;q.ge??=0;q.g||={};q.p||=[];q.pet??=-1;q.c||={};q.a||={};q.gm||={};return q},day101=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()},wke101=()=>Math.floor((Date.now()/864e5+3)/7),
 need101=l=>40+l*30,lv101=()=>{let x=pr101().xp,l=1;while(x>=need101(l)){x-=need101(l);l++}return[l,x/need101(l)]},gear101=k=>pr101().g[k]?1:0,abl101=l=>lv101()[0]>=l;
function qst101(){const q=pr101(),d=day101(),w=wke101();if(q.d!==d){q.d=d;q.dq=QD101.map((l,i)=>[(d*7+i*3+(d%10)*(i+1))%l.length,0,0]);keep()}if(q.w!==w){q.w=w;q.wq=[w%QW101.length,0,0];keep()}return[...q.dq.map((s,i)=>({s,q:QD101[i][s[0]]||QD101[i][0],r:[40,1]})),{s:q.wq,q:QW101[q.wq[0]]||QW101[0],r:[200,5],wk:1}]}
// little good-news tags, one after the other, never in the way of a finger
const TS101=document.createElement('div');TS101.id='ts101';TS101.hidden=true;$('dash').append(TS101);const TQ101=[];let tb101=0;
const tell101=(ic,t)=>{if(TQ101.length<6)TQ101.push([ic,t]);if(!tb101)nxt101()},nxt101=()=>{const q=TQ101.shift();if(!q){tb101=0;TS101.hidden=true;return}tb101=1;TS101.replaceChildren(im7(q[0]),document.createTextNode(q[1]));TS101.hidden=false;TS101.style.animation='none';TS101.offsetWidth;TS101.style.animation='';setTimeout(nxt101,2300)};
function xp101(n){const a=lv101()[0];pr101().xp+=n;const b=lv101()[0];if(b>a){pay101(25,1);const u=AB101.find(q=>q[0]===b);tell101('xAsta','Level '+b+'!'+(u?' New: '+u[1]:''));fx100('upgrade',.6)}keep()}
const pay101=(c,g=0)=>{const q=pr101();q.co+=c;q.ge+=g;keep()};
function cnt101(k,n=1){const q=pr101();q.c[k]=(q.c[k]||0)+n;for(const o of qst101())if(!o.s[2]&&o.q[0]===k&&(o.s[1]+=n)>=o.q[1]){o.s[2]=1;pay101(...o.r);tell101(o.q[3],(o.wk?'Week quest':'Quest')+' done! +'+o.r[0]+' coins');fx100('win',.35);xp101(o.wk?60:20)}
 TR101.forEach((t,i)=>{if(!q.a[i]&&t[0]===k&&q.c[k]>=t[1]){q.a[i]=1;pay101(30,2);tell101('xAcup','Trophy: '+t[2]);fx100('twinkle',.6)}});keep()}
// ---- one quiet watcher for every game there is: stars, wins, and which game it was
const ST101={g:'',s:0,e:0,t:0};
const gid101=()=>{const S=TM;if(!D)return twn62()?'town':'';if(D.sky)return'fly';if(D.seek)return'seek';if(D.home)return'home';if(D.menu||D.pack||D.edit)return'';if(D.team){if(!S||S.ph!=='play')return'';return S.st===7?S.vs?.kd||'vs':S.st===10?'lava':S.st===6?'home':S.st===8?'tidy':S.st===4||S.st===5?'team':''}return D.L?'run':''};
function see101(dt){const Z=ST101;if((Z.t-=dt)>0||PZ9)return;Z.t=.3;const g=gid101(),S=TM,s=(D?.sky?SY?.stars:D?.team?S?.stars:D?.stars)||0;if(g!==Z.g){Z.g=g;Z.s=s;Z.e=0;Z.p=0;if(!g||g==='ville')return}
 if(g&&g!=='ville'&&(Z.p+=.3)>12&&Z.p<12.31){const q=pr101();cnt101('play');if(!q.gm[g]){q.gm[g]=1;q.c.games=Object.keys(q.gm).length-1;cnt101('games')}}
 if(s>Z.s){const n=Math.min(40,s-Z.s);pay101(n);xp101(n);cnt101('stars',n)}Z.s=s;
 const e=g==='fly'?SY?.win:g==='run'?D?.end:S?.st===7?S.vs?.ph==='end':S?.st===10?S.lv74?.ph==='end':0;if(e&&!Z.e){cnt101('win');xp101(15);pay101(10)}Z.e=e?1:0}

// ---- LEGS: run, jump (twice, later three times), roll, climb, swim, glide. Same for a thumb, a keyboard and a controller
const gnd101=(W,p)=>{let g=W.H(p.x,p.z);const l=p.y+.75;for(const q of W.pl)if(q.y<=l&&q.y>g&&Math.hypot(q.x-p.x,q.z-p.z)<q.r)g=q.y;return g},hum101=p=>!bt20(p.c),
 scr101=(c,x,z)=>[Math.cos(c.yw)*x-Math.sin(c.yw)*z,Math.sin(c.yw)*x+Math.cos(c.yw)*z];
function mv101(S,V,p,dt,W){const c=V.c,hu=hum101(p),H=!hu?0:rem21(p.c)?own40(p.c)?.h:IN4[Math.max(0,V.lc.indexOf(p.c))]?.h,me=hu&&!rem21(p.c);if(p.dn>0||V.cin>0){p.ix=p.iz=p.ja=p.bo=p.ro=0}
 const m=Math.min(1,Math.hypot(p.ix||0,p.iz||0));let ax=p.ix||0,az=p.iz||0;if(m>.08&&!p.bw){const s=Math.sin(c.yw),k=Math.cos(c.yw);ax=k*p.ix+s*p.iz;az=-s*p.ix+k*p.iz}p.m1=m;
 const sw=W.wy!=null&&W.H(p.x,p.z)<W.wy-.75&&p.y<W.wy+.1,bo=me?gear101('boot'):0;p.swm=sw?1:0;p.rl=Math.max(-.3,(p.rl||0)-dt);
 if(p.ro&&p.rl<=-.2&&!p.cb&&(!me||abl101(2))){p.rl=.42;p.iv=Math.max(p.iv,.45);p.ra=m>.1?Math.atan2(ax,az):p.yaw;p.sq=.5;fx100('swish',.45);tPuff(p.x,p.y+.2,p.z,7)}p.ro=0;
 const v=(sw?5:8.4)*(1+bo*.13)*(p.big1||1),n=m||1,rl=p.rl>0,k=1-Math.exp(-dt*(p.on||sw?11:4.5));if(rl){p.vx=Math.sin(p.ra)*15;p.vz=Math.cos(p.ra)*15}else{const q=m>.1?Math.min(1,m*1.15)*v/n:0;p.vx+=(ax*q-p.vx)*k;p.vz+=(az*q-p.vz)*k}
 // climbing: walk into a ladder and up you go. Jump to let go
 let cl=null;if(p.dn<=0)for(const q of W.cl){const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||1;if(d<q.r+.85&&p.y<q.y+.02&&(ax*dx+az*dz)/d>.35){cl=q;p.yaw=Math.atan2(dx,dz);if(p.ja){p.ja=0;cl=null;p.vy=8;p.on=0;p.vx=-dx/d*9;p.vz=-dz/d*9}break}}
 if(cl){p.cb=1;p.on=0;p.vy=0;p.vx=p.vz=0;p.y+=5.2*dt;if((p.ct1=(p.ct1||0)-dt)<0){p.ct1=.2;fx100('tap',.25,.8)}if(p.y>=cl.y-.2){const dx=cl.x-p.x,dz=cl.z-p.z,d=Math.hypot(dx,dz)||1;p.y=cl.y+.1;p.x+=dx/d*(d-cl.r+.7);p.z+=dz/d*(d-cl.r+.7);p.cb=0;p.on=1;if(hu&&cl.k&&!p.cu){p.cu=1;cnt101('climb');p.ch=1;tell101('xAflg','What a view!')}}p.dj=0}
 else{p.cb=0;p.x+=p.vx*dt;p.z+=p.vz*dt;if(p.on&&p.y<1.5)p.cu=0}
 const sp=Math.hypot(p.vx,p.vz);p.run=sp>.7&&!cl?1:0;p.v84=sp;if(sp>.7&&!cl)p.yaw=Math.atan2(p.vx,p.vz);
 if(!cl)for(const q of W.so){const dx=p.x-q[0],dz=p.z-q[1];if(q[4]||Math.abs(dx)>5||Math.abs(dz)>5)continue;const d=Math.hypot(dx,dz)||.01,r=q[2]+.42;if(d<r&&p.y<q[3]-.3){p.x=q[0]+dx/d*r;p.z=q[1]+dz/d*r}}
 const e=Math.hypot(p.x,p.z);if(e>W.R){p.x*=W.R/e;p.z*=W.R/e}
 const g=Math.max(gnd101(W,p),W.wy!=null?W.wy-.95:-99);p.co1=p.on?.12:Math.max(0,(p.co1||0)-dt);p.jb=p.ja?.14:Math.max(0,(p.jb||0)-dt);p.ja=0;const mj=me?abl101(8)?2:1:1;
 if(p.jb>0&&!cl&&(p.on||p.co1>0||sw||(p.dj||0)<mj)){const a=!(p.on||p.co1>0||sw);if(a){p.dj=(p.dj||0)+1;p.tw1=.4}else p.dj=0;p.jb=p.co1=0;p.vy=(sw?8.4:a?9:10.2)*(1+bo*.1);p.on=0;p.sq=.4;fx100('hop',.4,a?1.25:1);squeak9(p.c,.03);tPuff(p.x,p.y+.1,p.z,5)}p.tw1=Math.max(0,(p.tw1||0)-dt);
 if(p.on){if(g<p.y-.6){p.on=0;p.vy=0}else p.y=g}
 if(!p.on&&!cl){p.vy-=26*dt;const w=p.gl;p.gl=H&&p.vy<0&&p.y>g+1&&(!me||abl101(3))?1:0;if(p.gl){p.vy=Math.max(p.vy,-2.4);if(!w)fx100('swish',.3,.7)}p.y+=p.vy*dt;if(p.y<=g){if(p.vy<-9){p.sq=.6;tPuff(p.x,g+.2,p.z,8)}if(p.vy<-5)fx100(sw?'splash':'land',.35);p.y=g;p.vy=0;p.on=1;p.gl=0;p.dj=0}}
 const t=(p.tr84||=[])[0];if(!t||Math.hypot(t[0]-p.x,t[2]-p.z)>.45){p.tr84.unshift([p.x,p.y,p.z]);if(p.tr84.length>30)p.tr84.length=30}}
const back101=(V,p,L)=>{const a=R()*6.283;p.x=L.x+Math.cos(a)*1.8;p.z=L.z+Math.sin(a)*1.8;p.y=Math.max(V.W.H(p.x,p.z),L.y)+1.6;p.vx=p.vz=p.vy=0;p.on=0;tPuff(p.x,p.y,p.z,18,1)};
// ---- THE CAMERA: over your shoulder, turns with you, looks at what you fight, and never goes inside a hill or a house. Drag the right side to look around
function cam101(S,V,dt,W,L){const c=V.c,hs=V.f.filter(p=>hum101(p)),lp=(a,b,k)=>a+(b-a)*k,ta=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;let rx=0,ry=0;try{for(const g of navigator.getGamepads?.()||[])if(g&&g.connected!==false&&g.axes.length>3){const f=v=>Math.abs(v)>.2?v:0;rx=f(g.axes[2]);ry=f(g.axes[3]);break}}catch{}
 const ky=(LK1.e?1:0)-(LK1.q?1:0);if(LK1.dx||LK1.dy||rx||ry||ky){c.yw-=LK1.dx*.0072+rx*2.6*dt+ky*2.2*dt;c.pt=clamp(c.pt+LK1.dy*.004+ry*1.4*dt,.08,1.05);c.mn=1.5;LK1.dx=LK1.dy=0}c.mn=Math.max(0,(c.mn||0)-dt);
 if(V.cin>0&&V.cf){V.cin-=dt;const f=V.cf,k=1-Math.exp(-dt*3);c.x=lp(c.x,f.x,k);c.y=lp(c.y,f.y+2.2,k);c.z=lp(c.z,f.z,k);c.yw+=dt*.35;c.pt=lp(c.pt,.2,k);c.d=lp(c.d,13,k);return}
 const E=V.lk;if(!c.mn){if(E)c.yw=ta(c.yw,Math.atan2(L.x-E.x,L.z-E.z),1-Math.exp(-dt*1.7));else if(L.run&&!L.bw)c.yw-=clamp(L.ix||0,-1,1)*dt*1.15*(c.d>20?.5:1);c.pt=lp(c.pt,E?E.k==='king'?.2:.42:.36,1-Math.exp(-dt*1.2))}
 let X=L.x,Z=L.z,Y=L.y,far=0;for(const p of hs)far=Math.max(far,Math.hypot(p.x-L.x,p.z-L.z));if(hs.length>1){X=hs.reduce((a,p)=>a+p.x,0)/hs.length;Z=hs.reduce((a,p)=>a+p.z,0)/hs.length}else{X+=Math.cos(c.yw)*.9;Z-=Math.sin(c.yw)*.9}X+=L.vx*.12;Z+=L.vz*.12;
 const k=c.go?1-Math.exp(-dt*7):1;c.go=1;c.x=lp(c.x,X,k);c.z=lp(c.z,Z,k);c.y=lp(c.y,Y+1.7,k*(L.on||L.cb?.8:.45));
 const dw=(W.cd||15)+Math.min(16,far*1.05)+(E?E.k==='king'?6:2:0),sn=Math.sin(c.yw)*Math.cos(c.pt),cs=Math.cos(c.yw)*Math.cos(c.pt),up=Math.sin(c.pt);let lim=dw;for(let t=2;t<dw;t+=.7){const x=c.x+sn*t,z=c.z+cs*t,y=c.y+up*t;if(y<W.H(x,z)+.7){lim=t-.8;break}let h=0;for(const q of W.bg)if(y<q[3]&&Math.hypot(x-q[0],z-q[1])<q[2]+.5){h=1;break}if(h){lim=t-.6;break}}
 lim=Math.max(4.5,lim);c.d=c.d>lim?lp(c.d,lim,1-Math.exp(-dt*14)):lp(c.d,lim,1-Math.exp(-dt*2.2));V.sh98>0&&(V.sh98-=dt)}
// computer plushies walk with you, and help with whatever you are doing
function bW101(S,V,p,dt,L){p.bw=1;if(!L||L===p||p.dn>0||V.cin>0)return;let x,z,st=.7,act=0;const T=Q76[V.kd].job?.(S,V,p,L);if(T){x=T.x-p.x;z=T.z-p.z;st=T.r||1.4;act=T.a}else{const i=V.f.indexOf(p),s=i%2?1:-1,a=L.yaw;x=L.x-Math.sin(a)*1.6+Math.cos(a)*s*(1.7+(i>>1)*.7)-p.x;z=L.z-Math.cos(a)*1.6-Math.sin(a)*s*(1.7+(i>>1)*.7)-p.z}
 const d=Math.hypot(x,z);if(d<(p.g84?st:st+1.6)){p.g84=0;if(act&&(p.cd||0)<=0){p.bo=1;p.cd=.8+R()*.5}return}p.g84=1;const k=Math.min(1,.35+d*.16);p.ix=x/d*k;p.iz=z/d*k;p.s84=(p.v84||0)<1.4?(p.s84||0)+dt:0;if(p.s84>.7&&p.on)p.ja=1;if(p.s84>2.6||d>24){p.s84=0;back101(V,p,L)}}
// ---- stand on it and it fills up: portals, shops, building spots and switches all work the same way
function pad101(V,l,dt,f){let b=null,m=9;const L=V.L1;for(const q of l){q.on1=0;for(const p of V.f)if(!(p.dn>0)&&Math.hypot(p.x-q.x,p.z-q.z)<(q.r||1.5)&&Math.abs(p.y-(q.y??p.y))<2.5&&(p===L||q.any&&hum101(p)))q.on1++;const d=Math.hypot(L.x-q.x,L.z-q.z);if(d<m){m=d;b=q}if(!q.on1){q.f=Math.max(0,(q.f||0)-dt*2.5);q.dn1=0}else if(!q.dn1){const ok=f(q,0);if(ok){q.f=(q.f||0)+dt*q.on1/(q.T||1.1);if(q.f>=1){q.f=0;q.dn1=1;f(q,1)}}else if(!q.no1){q.no1=1;fx100('nope',.3);setTimeout(()=>q.no1=0,1500)}}}V.nr=m<(b?.see||4)?b:null}

// ======== THE BOOK: quests, trophies and me. One page at a time, big pictures, and it closes itself when you walk away ========
const BK1=document.createElement('div');BK1.id='bk101';BK1.hidden=true;$('dash').append(BK1);
function book101(tab='q'){const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},q=pr101(),w=E('div','w'),h=E('div','h'),b=E('div','b'),row=(ic,t,f,no,ex)=>{const r=E('div','r'+(f>=1?' ok':'')),i=E('i'),m=E('div','m');i.append(im7(ic));m.append(E('span','',t));if(f!=null){const p=E('u'),s=E('s');s.style.width=Math.min(1,f)*100+'%';p.append(s);m.append(p)}r.append(i,m,E('b','',f>=1?'✓':no||''));if(ex)r.append(ex);b.append(r)};
 for(const[k,ic,n]of[['q','xAscr','Quests'],['t','xAcup','Trophies'],['m','xAsta','Me']]){const o=E('button',k===tab?'on':'');o.append(im7(ic),E('span','',n));o.onclick=()=>{fx100('tap',.4);book101(k)};h.append(o)}const x=E('button','x','✕');x.setAttribute('aria-label','Close');x.onclick=()=>{BK1.hidden=true;fx100('tap',.4)};h.append(x);
 if(tab==='q')for(const o of qst101())row(o.q[3],(o.wk?'This week: ':'')+o.q[2],o.s[2]?1:o.s[1]/o.q[1],o.s[1]+'/'+o.q[1]);
 if(tab==='t')TR101.forEach((t,i)=>row(t[3],t[2],q.a[i]?1:(q.c[t[0]]||0)/t[1],Math.min(t[1],q.c[t[0]]||0)+'/'+t[1]));
 if(tab==='m'){const[l,f]=lv101();row('xAsta','Level '+l,Math.min(.99,f),'');row('xAcoi',q.co+' coins, '+q.ge+' gems');for(const[n,t]of AB101)row(l>=n?'xAflg':'xAloc',t,l>=n?1:null,'Level '+n);for(const k in GE101)row('xAg'+k,GE101[k][0]+': '+GE101[k][2],q.g[k]?1:null,'Shop')}
 w.append(h,b);BK1.replaceChildren(w);BK1.hidden=false}

// ======== ADVENTURE VILLAGE: the middle of everything. Every game is a doorway here, and you walk through it ========
const gh101=(R0,R1,f)=>(x,z)=>{const r=Math.hypot(x,z),e=clamp((r-R0)/(R1-R0),0,1);const h=f(x,z,r);return h+(-3.6-h)*e*e*(3-2*e)},rn101=s=>()=>(s=s*16807%2147483647)/2147483647;
const WV1=(()=>{const po=[19,-15],bump=(x,z,r)=>{const f=clamp((r-34)/8,0,1);let h=.8+f*(.7+.5*Math.sin(x*.17)*Math.cos(z*.15));const d=Math.hypot(x-po[0],z-po[1]);if(d<7.5)h-=3*(1-(d/7.5)**2);return h},H=gh101(44,56,bump),r=rn101(9101),T=[],F=[],G=[];
 // the doorways stand in one big ring
 const PO=SP9.filter(q=>q[3]&&q[3]!=='ville'),n=PO.length,RP=27.5,pt=PO.map((q,i)=>{const a=-Math.PI/2+i/n*Math.PI*2+Math.PI/n*0;return{x:Math.cos(a)*RP,z:Math.sin(a)*RP,a,q,k:q[3],id:q[0],n:q[2],r:1.5,T:.9,see:6}});
 const st=[{k:'bk',x:0,z:-9.5,n:'Quests',ic:'xAscr',T:.45},{k:'wear',x:-10.6,z:8.6,n:'Clothes',ic:'xAhat',T:.8},{k:'lev',x:10.6,z:8.6,n:'Team Work levels',ic:'xAdor',T:.8},{k:'gift',x:0,z:6,n:'Present of the day',ic:'xAche',T:.7},...Object.keys(GE101).map((k,i)=>({k:'g',g:k,x:-15.5+i%2*3.6,z:-7+(i>>1)*3.8,n:GE101[k][0],ic:'xAg'+k,c:GE101[k][1]})),...PE101.map((p,i)=>({k:'p',g:i,x:10.2+i%2*3.3,z:-3.6+(i>>1)*3.2,n:p[0],ic:'xAp'+i,c:p[2]}))];
 const ho=[[-14,-12.5,'#ffd9a8','#ff8a5c',.75,'g'],[17.5,1,'#ffc9de','#b48aff',-1.4,'p'],[-13.5,12.2,'#c9e8ff','#5fa8ff',2.4,'w'],[13.5,12.2,'#fff0c0','#ffb02e',-2.4,'l']],tw=[-5,-17,1.7,9.2];
 const so=[[0,0,3,5],[...tw],...ho.map(h=>[h[0],h[1],2.5,6]),...pt.flatMap(p=>[-1,1].map(s=>[p.x-Math.sin(p.a)*2.1*s,p.z+Math.cos(p.a)*2.1*s,.4,6]))];
 for(let i=0;i<900&&T.length<70;i++){const a=r()*6.283,q=32+r()*13,x=Math.cos(a)*q,z=Math.sin(a)*q;if(T.some(t=>Math.hypot(t.x-x,t.z-z)<3)||pt.some(p=>Math.hypot(p.x*1.13-x,p.z*1.13-z)<3.4))continue;T.push({x,z,y:H(x,z)-.1,k:0,s:.9+r()*.5,c:['#5fc46a','#7bd36c','#4db36a','#ff9fc4','#ffc4dc'][Math.floor(r()*5)],r:r()*6});so.push([x,z,.7,6])}
 for(let i=0;i<520;i++){const a=r()*6.283,q=5+Math.sqrt(r())*39,x=Math.cos(a)*q,z=Math.sin(a)*q;if(H(x,z)<.3||Math.abs(q-22)<2.2||q<8||so.some(s=>Math.hypot(s[0]-x,s[1]-z)<s[2]+.5))continue;(i%3?G:F).push({x,z,y:H(x,z),k:0,c:['#ff7fa8','#ffd23d','#fff6e6','#b48aff','#ff8a5c'][i%5],s:.75+r()*.5,r:r()*6})}
 for(const s of so)s[3]+=.8;
 return{H,wy:-.5,R:50,T,F,G,so,bg:so.filter(s=>s[2]>1),cl:[{x:tw[0],z:tw[1],r:tw[2],y:tw[3]+.8,k:1}],pl:[{x:tw[0],z:tw[1],r:2.5,y:tw[3]+.8}],pt,st,ho,tw,po,cd:15.5,pt0:.36,
  col(x,z,j){const q=Math.hypot(x,z);if(q>46)return H(x,z)<-1?'#d8c69a':'#f5dfae';if(Math.hypot(x-po[0],z-po[1])<7.6)return'#f5dfae';if(q<8+j*.5||Math.abs(q-22)<1.9+j*.3||pt.some(p=>{const u=x*Math.cos(p.a)+z*Math.sin(p.a),v=-x*Math.sin(p.a)+z*Math.cos(p.a);return u>21&&u<27.6&&Math.abs(v)<1.5})||(Math.abs(x)<1.7||Math.abs(z)<1.7)&&q<22)return j>.2?'#f0d8ae':'#ead0a2';return j>.3?'#93dd7e':j<-.35?'#74c96c':'#82d275'}}})();
let BKV1=0;// came from the village? The home button brings you back to it
function vill101(){if(!BKV1)return;BKV1=0;if(TM&&TM.hub===1)start75('ville')}
function gate101(q){const S=TM;if(!S||S.vs?.kd!=='ville'||sn9)return;fx100('rocket',.4);soft9('zoom',()=>{if(TM!==S)return;const k=q.k;BKV1=1;PF.vl1=q.id;keep();if(k==='fly')OLD9.fly();else if(k==='home')startWk('home');else if(k==='town')town62(S);else if(k==='wear')startWk('locker');else if(k==='team'||k==='run'||k==='seek'){openDash(1);TM.pk=HM9[0];go14(k)}else go14(k)})}
Q76.ville={seed:0,ic:'xAmal',
 set(S){const V=S.vs;BKV1=0;V.W=WV1;V.L1=null;qst101();const b=WV1.pt.find(p=>p.id===PF.vl1);V.at=b;V.c={x:0,y:2,z:6,yw:0,pt:.34,d:15,mn:0};if(b)V.c.yw=Math.atan2(-Math.cos(b.a),-Math.sin(b.a));V.pt=WV1.pt.map(p=>({...p}));V.st=WV1.st.map(p=>({...p}));V.cn1=[];for(let i=0;i<34;i++)this.coin(V,i);V.nm=null;V.pet=null},
 coin(V,i){const a=i*2.39996+R()*.4,r=6+R()*37,x=Math.cos(a)*r,z=Math.sin(a)*r,W=WV1;V.cn1[i]=W.H(x,z)<.2||W.so.some(s=>Math.hypot(s[0]-x,s[1]-z)<s[2]+1)?{x:Math.cos(a)*22,z:Math.sin(a)*22,y:1.6,t:0}:{x,z,y:W.H(x,z)+.8,t:0};if(!i)V.cn1[i]={x:W.tw[0],z:W.tw[1],y:W.tw[3]+1.9,t:0,g:1}},
 seat(S,p,i){const b=S.vs.at,X=b?Math.cos(b.a)*22:0,Z=b?Math.sin(b.a)*22:7;Object.assign(p,{x:X+(i%3-1)*1.7*(i?1:0)+(i?.5:0),z:Z+(b?0:2.4)+(i?1.6:0),y:1.5,vx:0,vz:0,vy:0,on:0,yaw:b?Math.atan2(-X,-Z):Math.PI,rl:-.3,dn:0,dj:0,tr84:[]})},
 tick(S,V,dt){const A=V.f,L=A.find(p=>V.lc?.[0]===p.c)||A[0],W=WV1;if(!L)return;V.L1=L;if(V.ph==='in'&&V.T>.3){V.ph='go';V.T=0}
  for(const p of A){if(p.bo&&!(p.at>0)){p.at=.34;p.ch=hum101(p)?0:.4;fx100('swish',.3)}p.bo=0;p.at=Math.max(0,(p.at||0)-dt);p.dn=0;mv101(S,V,p,dt,W);if(p!==L&&Math.hypot(p.x-L.x,p.z-L.z)>(hum101(p)?26:20))back101(V,p,L);
   if(hum101(p))V.cn1.forEach((c,i)=>{if(c.t>0)return;const pet=pr101().pet>=0?2.4:1.3;if(Math.hypot(c.x-p.x,c.z-p.z)<pet&&Math.abs(c.y-p.y-.8)<2){c.t=c.g?1e9:20+R()*20;if(c.g){pay101(0,1);tell101('xAgem','A gem! +1')}else{pay101(1);xp101(1);cnt101('coin')}fx100(c.g?'twinkle':'coin',.45);tPuff(c.x,c.y,c.z,7,1)}})}
  V.cn1.forEach((c,i)=>{if(c.t>0&&(c.t-=dt)<=0)this.coin(V,i)});
  if(V.ph==='go'&&V.T>1){const q=pr101(),pay=(o,c)=>{q.co-=c;fx100('coin',.6);fx100('upgrade',.4);tPuff(L.x,L.y+1,L.z,34,1);L.ch=1.2;keep()};
   pad101(V,[...V.pt,...V.st],dt,(o,go)=>{if(o.q){if(go)gate101(o);return 1}
    if(o.k==='bk'){if(go)book101('q');return 1}if(o.k==='gift'){if(q.gd===day101())return 0;if(go){q.gd=day101();pay101(50,1);tell101('xAche','Today’s present: 50 coins, 1 gem');fx100('win',.4);L.ch=1.2;tPuff(o.x,2.4,o.z,40,1)}return 1}
    if(o.k==='wear'){if(go)gate101({k:'wear',id:''});return 1}if(o.k==='lev'){if(go){const S0=TM;soft9('up',()=>{if(TM!==S0)return;openDash(1);BKV1=1;lv80(TM,'team')})}return 1}
    if(o.k==='g'){if(q.g[o.g])return 1;if(q.co<o.c)return 0;if(go){pay(o,o.c);q.g[o.g]=1;tell101('xAg'+o.g,GE101[o.g][2]+'!')}return 1}
    if(o.k==='p'){if(q.p.includes(o.g)){if(go){q.pet=q.pet===o.g?-1:o.g;keep();fx100('cheep',.5);tell101('xAp'+o.g,q.pet<0?'Nap time!':PE101[o.g][0]+' comes along!')}return 1}if(q.co<o.c)return 0;if(go){pay(o,o.c);q.p.push(o.g);q.pet=o.g;q.c.pets=q.p.length-1;cnt101('pets');tell101('xAp'+o.g,PE101[o.g][0]+' is your friend! Finds coins from farther away')}return 1}return 0})}
  if(!BK1.hidden&&Math.hypot(L.x,L.z+9.5)>4)BK1.hidden=true;pet101(V,L,dt);cam101(S,V,dt,W,L)},
 job:()=>null,
 hud(x,w,h,S,V,u,A){const q=pr101(),[l,f]=lv101(),z=24*u,W=z*7.6,X=w/2-W/2,F9=k=>`700 ${k*u}px 'Baloo 2',ui-rounded,sans-serif`;pill75(x,X,6*u,W,z+9*u);ring75(x,X+z*.78,10.5*u+z/2,z*.44,f,4*u);x.font=F9(14);x.fillStyle='#fff6e6';x.textAlign='center';x.textBaseline='middle';x.fillText(l,X+z*.78,11.5*u+z/2);x.textAlign='start';x.font=F9(17);dr7(x,src7('xAcoi'),X+z*1.6,10*u,z);x.fillText(q.co,X+z*2.75,12*u+z/2);dr7(x,src7('xAgem'),X+z*5.1,10*u,z);x.fillText(q.ge,X+z*6.2,12*u+z/2);
  const n=V.nr;if(n&&BK1.hidden){const[a,b]=GFX.spot(n.x,(n.y??V.W.H(n.x,n.z))+(n.q?6:3.9),n.z),own=n.k==='g'?q.g[n.g]:n.k==='p'?q.p.includes(n.g):0,t=n.k==='gift'&&q.gd===day101()?'Come back tomorrow!':n.n+(n.c?own?' ✓':'  '+n.c:'');x.font=F9(17);const m=x.measureText(t).width+(n.c&&!own?20*u:0),B=clamp(b,62*u,h*.72),Aa=clamp(a,m/2+24*u,w-m/2-24*u);pill75(x,Aa-m/2-13*u,B-15*u,m+26*u,30*u,n.c&&!own&&q.co<n.c?'#7a5a68d8':'#5a2f58d8');x.fillStyle='#fff6e6';x.textAlign='center';x.fillText(t,Aa-(n.c&&!own?9*u:0),B+1.5*u);if(n.c&&!own)dr7(x,src7('xAcoi'),Aa+m/2-15*u,B-9*u,18*u)}
  for(const o of[...V.pt,...V.st])if(o.f>0){const[a,b]=GFX.spot(o.x,V.W.H(o.x,o.z)+3,o.z);ring75(x,a,b,17*u,o.f,6*u)}x.textAlign='start';x.textBaseline='alphabetic';if(V.hm.length>1)tag75(x,V,S,2.9)}};
function pet101(V,L,dt){const k=pr101().pet;if(k<0){V.pet=null;return}const t=L.tr84?.[7]||[L.x-1,L.y,L.z];let q=V.pet;if(!q||q.k!==k)q=V.pet={k,x:t[0],y:t[1],z:t[2],yaw:0,w:0};const d=Math.hypot(t[0]-q.x,t[2]-q.z),e=1-Math.exp(-dt*6);if(d>.15)q.yaw=Math.atan2(t[0]-q.x,t[2]-q.z);q.w+=dt*(d>.3?10:2.5);q.x+=(t[0]-q.x)*e;q.z+=(t[2]-q.z)*e;q.y=(k>3?1.5:0)+Math.max(V.W.H(q.x,q.z),V.W.wy??-99,t[1]-.3)+Math.abs(Math.sin(q.w))*(d>.3?.35:.08)}
