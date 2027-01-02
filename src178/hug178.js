// ======== PLUSH MOUNTAIN TAKES TWO (1 Jan 2027). Same story, same order: the mountain of plushies, Jaxon asleep on his pillow, the big bear nobody wakes, the tickle, the pillow slide, the rocket
// The move of this mountain is a hug from both sides. Three plush friends sit in the way. Find the right one, one of you on the left, one on the right, stand still: squeeze! Then the friends make the stairs
// Jaxon wakes up from three squeezes. The pillow and the rocket steer when both lean (src168), and a rocket part comes along when two pick it up
// Little: feelings. Find the face for the word, then find who would say it. Big: word parts (un, re, pre; then ful, less, er; then mis, dis, ness). A miss says why, and the same one comes again. No timer
const FE178={happy:'A big smile!',sad:'A tear, and the mouth goes down.',mad:'The eyebrows go down.',sleepy:'The eyes are closed.',surprised:'Big eyes and a round mouth.'},
 // who says this, and which faces would not be fair next to it
 SA178=[['My ice cream fell!','sad','mad surprised'],['I can not find my toy.','sad','mad surprised'],['I miss my friend.','sad','mad sleepy'],['It is my birthday!','happy','surprised'],['Grandma is here!','happy','surprised'],['We won the race!','happy','surprised'],['Hey! That was MY cookie!','mad','sad surprised'],['Stop kicking my tower!','mad','sad surprised'],['I want my bed.','sleepy','sad mad'],['Yaaawn. Good night.','sleepy',''],['Whoa! What was THAT?','surprised','mad'],['A fish in my shoe?!','surprised','mad happy']],
 // word part, the rest, what the whole word means
 WP178=[[['un','happy','not happy'],['un','kind','not kind'],['un','safe','not safe'],['un','fair','not fair'],['un','true','not true'],['re','read','read it again'],['re','play','play it again'],['re','build','build it again'],['re','fill','fill it again'],['pre','heat','heat it before'],['pre','pay','pay before'],['pre','wash','wash it before']],
  [['ful','hope','full of hope'],['ful','color','full of color'],['ful','joy','full of joy'],['ful','play','full of play'],['less','fear','without fear'],['less','spot','without a spot'],['less','end','without an end'],['less','cloud','without clouds'],['er','teach','a person who teaches'],['er','paint','a person who paints'],['er','sing','a person who sings'],['er','farm','a person who farms']],
  [['mis','spell','spell it wrong'],['mis','count','count it wrong'],['mis','read','read it wrong'],['dis','agree','not agree'],['dis','obey','not obey'],['dis','honest','not honest'],['ness','kind','being kind'],['ness','dark','being dark'],['ness','soft','being soft'],['ness','sad','being sad']]],
 MN178={un:'not',re:'again',pre:'before',ful:'full of',less:'without',er:'a person who',mis:'wrong',dis:'not',ness:'being'},SF178=['ful','less','er','ness'],
 pt178=p=>SF178.includes(p)?'-'+p:p+'-',cp178=s=>s[0].toUpperCase()+s.slice(1);
RT.hug={
 // the spot of one of you: left or right of a friend
 side:(l,s,g)=>[g.X[l]+s*1.85,g.z+.3],
 near(p,g){if(!p.on||Math.abs(p.z-g.z-.2)>2)return-1;let b=-1,m=2.75;g.X.forEach((X,l)=>{const d=Math.min(Math.abs(p.x-X-1.85),Math.abs(p.x-X+1.85),Math.abs(p.x-X)+.6);if(d<Math.min(m,1.25)){m=d;b=l}});return b},
 ask(g){const e=grade()<3,k=e?'fee':'wpt',L=P176.lv(k),F=Object.keys(FE178),old=TM.o178||=[],nw=(a,f)=>{const l=a.filter(v=>!old.includes(f(v))),v=pick(l.length?l:a);old.push(f(v));if(old.length>5)old.shift();return v};let Q;
  if(e){if(!L){const a=nw(F,v=>v);Q={a,t:cp178(a),say:`Who is ${a}?`,l:[a,...shuf(F.filter(v=>v!==a)).slice(0,2)]}}else{const s=nw(SA178,v=>v[0]),a=s[1];Q={a,t:s[0],q:1,say:`${s[0]} Who says that?`,l:[a,...shuf(F.filter(v=>v!==a&&!s[2].includes(v))).slice(0,2)]}}Q.l=shuf(Q.l).map(f=>({f}));Q.c=Q.l.findIndex(o=>o.f===Q.a)}
  else{const s=nw(WP178[L],v=>v.join()),a=s[0],sf=SF178.includes(a),pool=(sf?SF178:['un','re','pre','mis','dis']).filter(v=>v!==a&&!(a==='un'&&v==='dis')&&!(a==='dis'&&v==='un')&&(L===2||L===1||!['mis','dis'].includes(v))&&(L===2||v!=='ness'));Q={a,sf,r:s[1],m:s[2],w:sf?s[1]+a:a+s[1],say:`${cp178(s[1])}. Which part makes it mean: ${s[2]}?`,l:shuf([a,...shuf(pool).slice(0,2)]).map(p=>({p}))};Q.c=Q.l.findIndex(o=>o.p===a)}
  return{...Q,e,k,L,T:-1.6,tr:0}},
 init(g,R){g.w=0;g.pk=-1;g.lk=0;g.id=0;g.ok=0;g.n0=0;g.al=null;g.no=null;g.say=null;g.q178=g.one?null:RT.hug.ask(g)},
 // a helper comes to the other side of the friend you stand at, never to another one
 pos(i,g){if(g.ok)return null;if(P176.hum(i))return g.one?RT.hug.side(1,i?1:-1,g):null;const o=TM.p[1-i],l=RT.hug.near(o,g);if(l<0)return[clamp(o.x+(i?1.6:-1.6),-7,7),Math.max(g.z+4,Math.min(g.bz-1,o.z+1))];return RT.hug.side(l,o.x<g.X[l]?1:-1,g)},
 tick(g,dt){const S=TM,R=S.R,Q=g.q178;if(Q)Q.T+=dt;if(Q&&!g.ok&&Q.T>0)S.tip72=null;if(g.say&&(g.say.t-=dt)<=0)g.say=null;if(g.no&&(g.no.t-=dt)<=0)g.no=null;if(g.ok){g.ok+=dt;if(g.ok>1.5)nxt();return}if(Q&&!Q.sd&&Q.T>0){Q.sd=1;say87(Q.say)}
  const up=P176.up(),aw=P176.aw();
  // soft, but not air: nobody stands inside a friend
  for(const p of up)for(const X of g.X){const dx=p.x-X,dz=p.z-g.z;if(p.on&&Math.abs(dx)<1.15&&Math.abs(dz)<1.1){if(Math.abs(dz)>.75&&Math.abs(dx)<.8)p.z=g.z+Math.sign(dz)*1.1;else p.x=X+(dx<0?-1:1)*1.15}}
  const l=aw.map(p=>RT.hug.near(p,g)),a=l[0],all=aw.length>0&&a>=0&&l.every(v=>v===a),at=all?up.filter(p=>RT.hug.near(p,g)===a):[],L=at.some(p=>p.x<g.X[a]),Rr=at.some(p=>p.x>=g.X[a]),still=aw.every(p=>!p.run);
  if(g.lk){if(!all||a!==g.pk)g.lk=0;else{g.w=0;return}}g.pk=all?a:-1;
  g.al=aw.length>1&&l.filter(v=>v>=0).length>1&&!all?'Same friend, together!':all&&aw.length>1&&!(L&&Rr)?'One on each side!':null;
  const go=all&&L&&Rr&&still&&(!Q||Q.T>.3);g.w=clamp(g.w+(go?dt/(g.one?.75:1.05):-dt*2),0,1);if(go)for(const p of at){p.gr=.3;if(!p.run)p.yaw=p.x<g.X[a]?Math.PI/2:-Math.PI/2}
  // nobody came to the other side: hop, there is your helper
  if(all&&!(L&&Rr)&&aw.length<2){if((g.id+=dt)>3.5){g.id=0;const q=S.p.find(p=>!aw.includes(p)&&!p.gh);if(q){const s=RT.hug.side(a,L?1:-1,g);tPuff(q.x,q.y+1,q.z,16,1);Object.assign(q,{x:s[0],z:s[1],y:g.y+1.2,vy:0,on:0,fly:null,sf:[s[0],g.y,s[1]]})}}}else g.id=0;
  if(g.w<1)return;g.w=0;
  if(g.one){g.n0++;R.h++;note(330+g.n0*110,.16,.07,'triangle');note(660+g.n0*110,.2,.05,'triangle');tPuff(0,g.y+2,g.z,20,1);for(const p of at)p.bst=.25;const t=g.each?.[g.n0-1];if(t)talk(g.n0%2?0:1,t);if(g.n0>=g.n){g.ok=.4;tStar(3)}return}
  const ok=a===Q.c,b=Q.l[a];if(!Q.tr)for(const i of[0,1])if(P176.hum(i))mark104(Q.k,ok,id4(i));
  if(ok){g.ok=.01;R.h++;R.j=1;const m=Q.e?(Q.q?`${cp178(Q.a)}! Good listening!`:`${cp178(Q.a)}! ${FE178[Q.a]}`):(Q.sf?`${Q.r} + ${Q.a}`:`${Q.a} + ${Q.r}`)+` = ${Q.w}!`;S.tip72={s:m,t:3.2};P176.yay(Q.e?m:`${Q.w}. ${Q.m}!`);for(let j=0;j<3;j++)setTimeout(()=>{if(TM===S)GFX.yarnFx?.('conf',g.X[a],g.y+3.4,g.z,CL168[j],1.8)},j*180);tPuff(g.X[a],g.y+3,g.z,40,1)}
  else{Q.tr=1;g.lk=1;g.no={l:a,t:1.2};const m=Q.e?`This one is ${b.f}. ${FE178[b.f]}`:`${pt178(b.p)} means "${MN178[b.p]}". We need "${Q.m}".`;g.say={s:m,t:6};P176.aww(Q.e?`${m} ${Q.q?'Who says: '+Q.t:'Who is '+Q.a+'?'}`:m.replace(/["-]/g,''))}},
 hud(x,w,h,g){const Q=g.q178,u=Math.min(w/844,h/390)*1.05;if(g.ok)return;
  if(g.w>0&&g.pk>=0){const s=GFX.spot(g.X[g.pk],g.y+.1,g.z+1.9);if(s)ring75(x,s[0],s[1],20*u,g.w,7*u)}
  if(g.one){if(g.w<=0)P176.say(x,w,h,g.al||'One on each side! Squeeze!');return}if(!Q||Q.T<0)return;TM.say=[];
  const card=(X,Y,W,H,c,b='#eeddce')=>{RR('#0f243c55',X-W/2,Y-H/2+3*u,W,H,14*u);RR(b,X-W/2,Y-H/2,W,H,14*u);sewn13(x,X-W/2,Y-H/2,W,H,14*u,c)};
  if(Q.e){const t=Q.q?`“${Q.t}”`:`Who is ${Q.a}?`;font87(x,25*u);card(w/2,68*u,x.measureText(t).width+46*u,44*u,'#c9902f');word87(x,t,w/2,69*u,25*u,'#1b3b63',null)}
  else{font87(x,26*u);const wr=x.measureText(Q.r).width,bw=58*u,W0=wr+bw+12*u;font87(x,19*u);const wm=x.measureText(Q.m).width,W=Math.max(W0,wm)+44*u;card(w/2,82*u,W,70*u,'#c9902f');const L=w/2-W0/2,bx=Q.sf?L+wr+12*u:L,rx=Q.sf?L+wr/2:L+bw+12*u+wr/2;RR('#fff6e6',bx,55*u,bw,30*u,9*u);sewn13(x,bx,55*u,bw,30*u,9*u,'#b4532c');const p=g.pk>=0&&!g.lk?Q.l[g.pk].p:'?';word87(x,p,bx+bw/2,71*u,(p.length>3?17:20)*u,'#b4532c',null);word87(x,Q.r,rx,71*u,26*u,'#1b3b63',null);word87(x,Q.m,w/2,102*u,19*u,'#2b6a74',null);
   Q.l.forEach((o,i)=>{const s=GFX.spot(g.X[i],g.y+1.15,g.z+1.1);if(!s)return;const on=g.pk===i&&!g.lk,z=on?1.15:1,t=pt178(o.p);font87(x,25*u*z);card(s[0],s[1],Math.max(66*u,x.measureText(t).width+26*u),38*u*z,CL168[i],on?'#fff6e6':'#eeddce');word87(x,t,s[0],s[1]+1*u,25*u*z,'#1b3b63',null)})}
  P176.say(x,w,h,g.say?g.say.s:g.al||(Q.e?'Hug the right friend, one on each side!':'Hug the right word part, one on each side!'))}};
// one thing at a time: the bag and the button counter step aside while you look for a friend
{const c=document.createElement('style');c.textContent='body.on178 #dash #bg143,body.on178 #ln22{opacity:0!important;pointer-events:none!important}';document.head.append(c);setInterval(()=>{const S=TM,g=S?.st===4&&S.ph==='play'&&!S.cn&&S.W?.steps?gR():null;if(g?.two168&&S.R.b===1&&g.q168)S.tip72=null;document.body.classList.toggle('on178',g?.ty==='hug'&&!g.one&&!S.R?.mk)},150)}
Object.assign(window,{FE178,WP178,SA178});
