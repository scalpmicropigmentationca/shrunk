// ======== TIC-TAC-TOE on the game table (Joe, 29 Dec 2026). Wool kisses and hugs: X is a kiss, O is a hug. Three in a row wins.
// Pull a piece out of your basket and put it down, or just tap a square. "Only Three" never ends in a tie: a fourth piece sends your oldest one home
SH56.push(['ttt','❌','Tic-Tac-Toe']);
SUB56.ttt=()=>{const m=seats56().length>1;return[['ttt:1','🐥','Friendly'],['ttt:2','🤖','Clever'],['ttt:n','🌀','Only Three'],['ttt:v',m?'👪':'🧸',m?'With friends':'Two players']]};
const L94=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],sq94=i=>[(i%3-1)*1.95,((i/3|0)-1)*1.95],bk94=(s,n,m)=>[(s?1:-1)*(4.35+(m>3?(n&1)*.0:0)),-2.35+n*(m>3?1.16:1.9)],
 win94=(a,s)=>L94.find(l=>l.every(i=>a[i]===s));
GM56.ttt={fit:7.9,reach:.82,drop:1,
 open(b,o){const l=seats56();b.o=o;b.three=o.m==='n';b.m=b.three?l.length>1?'v':'1':o.m||'1';const vs=b.m==='v';b.lv=vs?0:b.three?1:+b.m;b.g0={t:0};b.a=Array(9).fill(-1);b.nm=[0,0];b.sel=null;b.k=b.three?4:5;b.rd=(PF.tt94||0)%2;
  b.tm=vs?l.length>1?[l.filter((_,i)=>i%2===0),l.filter((_,i)=>i%2)]:[[l[0]],[l[0]]]:[l,[]];const f=[...Array(12).keys()].filter(c=>!TM.wh.hm.includes(c));b.pal=vs&&l.length>1?null:pick(f);if(b.pal!=null&&!wF(b.pal)){const p=mkW(b.pal,1);p.rm='games';const a=at48('games');p.x=a.x;p.z=a.z+2;TM.wh.pl.push(p)}b.tl=l;
  b.pc=[];for(const s of[0,1])for(let n=0;n<b.k;n++){const[x,z]=bk94(s,n,b.k);b.pc.push({s,n,q:-1,x,z,y:3+n*.5,vy:0,wb:0,hl:0,ag:0,del:n*.06,gl:0})}
  // take turns at who starts. The clever robot lets you go first
  b.g0.t=b.lv?0:b.rd;PF.tt94=(PF.tt94||0)+1;keep()},
 spots(b){const l=[...Array(9).keys()].map(i=>{const[x,z]=sq94(i);return{id:i,x,z,w:1.95,d:1.95}});for(const p of b.pc)if(p.q<0){const[x,z]=bk94(p.s,p.n,b.k);l.push({id:10+p.s*10+p.n,x,z,w:1.5,d:1.15})}return l},first:()=>4,
 crew(b){GM56.chess.crew.call(this,b)},turn:b=>GM56.chess.turn(b),may:(b,c)=>GM56.chess.may(b,c),
 grab(b,id,c){if(id<10){const p=b.pc.find(p=>p.q===id);if(p){p.wb=.7;squeak9(p.s*3+1,.035)}return false}const p=b.pc.find(p=>p.q<0&&10+p.s*10+p.n===id);if(!p)return false;p.wb=.6;if(p.s!==b.g0.t){squeak9(p.s*3+1,.035);return false}b.idle9=0;return true},
 // a tap on a square is enough
 act(b,id,c){if(id>9||b.a[id]>=0)return;const p=b.pc.find(p=>p.q<0&&p.s===b.g0.t);if(p){hop56(c,6);this.move(b,p,id)}},
 put(b,id,o,c){const p=b.pc.find(p=>p.q<0&&10+p.s*10+p.n===id);if(!p||o>9||b.a[o]>=0||p.s!==b.g0.t)return false;hop56(c,6);this.move(b,p,o);return true},
 back(b,id){const p=b.pc.find(p=>p.q<0&&10+p.s*10+p.n===id);if(p){p.wb=.6;note(392,.1,.04,'triangle')}},
 move(b,p,o,slow){const s=p.s;for(const k in b.hold){const h=b.hold[k];if(h.id===10+p.s*10+p.n){p.x=h.ox;p.z=h.oz;p.y=.9;delete b.hold[k]}}p.q=o;p.ag=++b.mvn||(b.mvn=1);p.fx=p.x;p.fz=p.z;p.gl=.01;p.sl=slow?.6:.22;p.wb=1;b.a[o]=s;note(s?392:523,.12,.05,'triangle');
  // only three: the oldest one walks home to the basket, and its square is free again
  if(b.three){const m=b.pc.filter(q=>q.s===s&&q.q>=0).sort((x,y)=>x.ag-y.ag);if(m.length>3){const q=m[0];b.a[q.q]=-1;q.q=-1;q.fx=q.x;q.fz=q.z;q.gl=.01;q.sl=.6;note(330,.12,.035,'sine')}}
  b.sel=null;b.idle9=0;b.nm[s]++;b.mv=.45;const w=win94(b.a,s);if(w){b.done=.01;b.wn=s;b.wl=w;return}if(b.a.every(v=>v>=0)){b.done=.01;b.wn=-1;return}b.g0={t:1-s}},
 // the plushie across the table. Friendly sees a win but sometimes forgets to look. Clever never misses
 ai(b){const a=b.a,E=a.map((v,i)=>v<0?i:-1).filter(i=>i>=0),tr=(s)=>E.find(i=>{a[i]=s;const w=win94(a,s);a[i]=-1;return w});if(b.three){const m=b.pc.filter(q=>q.s===1&&q.q>=0).sort((x,y)=>x.ag-y.ag),old=m.length>2?m[0].q:-1,best=E.find(i=>{const c=[...a];if(old>=0)c[old]=-1;c[i]=1;return win94(c,1)});if(best!==undefined&&R()<.8)return best;const bl=tr(0);if(bl!==undefined&&R()<.65)return bl;return pick(E)}
  if(b.lv===1){let i=R()<.7?tr(1):undefined;if(i===undefined&&R()<(yR()?.35:.6))i=tr(0);return i??pick(E)}
  const mm=(s,d)=>{if(win94(a,1-s))return[-10+d];const e=a.map((v,i)=>v<0?i:-1).filter(i=>i>=0);if(!e.length)return[0];let r=[-99],l=[];for(const i of e){a[i]=s;const v=-mm(1-s,d+1)[0];a[i]=-1;if(v>r[0]){r=[v,i];l=[i]}else if(v===r[0])l.push(i)}return d?r:[r[0],pick(l)]};return mm(1,0)[1]},
 tick(b,dt){this.crew(b);b.idle9=(b.idle9||0)+dt;b.mv=Math.max(0,(b.mv||0)-dt);
  for(const p of b.pc){const h=Object.values(b.hold).find(h=>p.q<0&&h.id===10+p.s*10+p.n);p.wb=Math.max(0,p.wb-dt*.9);if(h){p.hl=Math.min(1,p.hl+dt*9);p.x=h.ox;p.z=h.oz;p.y=.95*p.hl;p.vy=0;continue}p.hl=0;const[X,Z]=p.q<0?bk94(p.s,p.n,b.k):sq94(p.q);
   if(p.gl){p.gl+=dt/p.sl;const u=Math.min(1,p.gl),e=u*u*(3-2*u);p.x=p.fx+(X-p.fx)*e;p.z=p.fz+(Z-p.fz)*e;p.y=Math.sin(u*Math.PI)*(p.q<0?1.8:1.1);if(u>=1){p.gl=0;p.y=0;p.vy=0;p.wb=1;nz52(.08,.06,500);if(p.q>=0){b.fx.push({x:X,z:Z,t:0,k:'puff',s:p.s});squeak9(p.s*3+1,.04)}}continue}
   const k=1-Math.exp(-dt*16);p.x+=(X-p.x)*k;p.z+=(Z-p.z)*k;if(b.t<p.del)continue;p.vy-=30*dt;p.y+=p.vy*dt;if(p.y<=0){if(p.vy<-3)p.wb=Math.max(p.wb,.8);p.y=0;p.vy=0}}
  for(const f of b.fx)f.t+=dt;b.fx=b.fx.filter(f=>f.t<1.4);
  if(b.done){b.done+=dt;if(b.wl&&b.done>.4&&(b.jt=(b.jt||0)-dt)<0){b.jt=.5;b.wl.forEach((i,j)=>{const p=b.pc.find(p=>p.q===i);if(p)setTimeout(()=>{p.vy=6.5;p.y=.01},j*110)})}
   if(b.done>.6&&!b.pd){b.pd=1;PF.dust+=8;keep();b.wn<0?yes56([523,587,523]):fanfare();all56(1.8);const S=TM,l=b.wn<0?'A tie! You both blocked everything!':b.lv&&b.wn===1?'So close! Try again!':'Three in a row!';setTimeout(()=>TM===S&&cute2(l),350)}
   if(b.wl&&b.done>.6&&b.done<4&&(b.nt=(b.nt||0)-dt)<0){b.nt=.3;b.ni=(b.ni||0)+1;note([523,659,784,1047][b.ni%4],.2,.04,'triangle');b.fx.push({x:(R()-.5)*7,z:(R()-.5)*6,t:0,k:'conf'})}return}
  if(b.lv&&b.g0.t&&!b.mv){b.tk=(b.tk||0)+dt;if(b.tk>(yR()?1.1:.75)){b.tk=0;const i=this.ai(b),p=b.pc.find(p=>p.q<0&&p.s===1);if(i!==undefined&&p){hop56(b.pal,6);this.move(b,p,i,1);b.mv=.8}}}},
 again(b){if(b.done>1.4)open56('ttt',b.o)},
 hud(b,x,w,h){if(b.done){pill56(x,w,b.wn<0?null:b.tm[b.wn][0]??b.pal,b.wn<0?'A tie! Again?':'Three in a row! Again?');return}const t=b.g0.t,c=this.turn(b)??b.pal,two=b.m==='v'&&b.tm[0][0]===b.tm[1][0];pill56(x,w,two&&t?b.pal:c,t?'Hug':'Kiss',{bg:t?'#dff0fff2':'#ffe6eff2'})}};
