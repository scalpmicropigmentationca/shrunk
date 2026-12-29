// ---- everybody you add who has no kid holding them plays by themselves (Joe, 29 Dec 2026). They climb, slap and want the crown, but they dawdle,
// they trip, and their crown fills slowly, so a kid who keeps going wins. Player one's stick and buttons stay exactly the same however many join
const isB74=p=>!!TM.lv74?.bt?.includes(p.c);
function bots74(S,V,dt){if(V.sm?.[0]!==undefined)NZ.id[V.sm[0]]=0;for(const c of V.bt||[])NZ.id[c]=0;V.bs=Math.max(0,(V.bs??(yR()?9:5))-dt);V.bb=Math.max(0,(V.bb||0)-dt);if(!V.bt?.length)return;
 const hu=V.f.filter(p=>!isB74(p)),hy=Math.max(-9,...hu.map(p=>p.y)),up=V.f.filter(p=>isB74(p)&&p.y>TI74*3+.6).length;for(const p of V.f)if(isB74(p))bot74(p,dt,V,hy,up)}
function bot74(p,dt,V,hy,up){const lil=yR(),m=p.m74||={w:.3+R()*1.2,sl:3+R()*4,wu:0,at:null,tg:null,fp:0,tp:0,wx:0};p.ix=p.iz=p.ja=p.bo=0;m.sl-=dt;
 if(V.ph!=='go'){m.w=.2+R()*1.3;m.tg=null;m.wu=0;return}if(p.fl||p.tb>0){m.tg=null;m.wu=0;m.fp=0;m.tp=0;return}
 // the big hand: first a look, a squeak and a little squash, so there is time to hop away or slap first
 if(m.wu>0){const o=lF74(m.at);if(o)p.yaw=Math.atan2(o.x-p.x,(o.z-p.z)*.5+.01);m.wu-=dt;if(m.wu<=0){m.wu=0;if(o&&!o.fl&&Math.abs(o.x-p.x)<3.2)p.bo=1;m.sl=(lil?6:4)+R()*4;if(o&&!isB74(o))V.bs=(lil?10:7)+R()*3}return}
 if(p.on&&m.sl<=0&&p.cd<=0&&V.ct>4){let o=null,d=2.7;for(const q of V.f){if(q===p||q.fl||q.tb>0||q.iv>0||Math.abs(q.y-p.y)>1.5||(isB74(q)?V.bb>0||p.b?.f===undefined:V.bs>0||q.b?.k!=='top'))continue;const e=Math.abs(q.x-p.x);if(e<d){d=e;o=q}}if(o){if(isB74(o))V.bb=lil?5:3.5;m.at=o.c;m.wu=lil?.75:.55;p.sq=.5;note(240,.16,.03,'triangle');return}m.sl=.4}
 if(p.on&&p.b){const b=p.b;m.tg=null;m.fp=0;
  if(b.k==='top'){if(!m.tp)p.iv=Math.max(p.iv,lil?1.2:1.1);m.tp+=dt;if(Math.abs(m.wx-p.x)<.4||R()<dt*.4)m.wx=(R()-.5)*5.4;p.ix=Math.sign(m.wx-p.x)*.42;p.iz=Math.sin(TM.t*1.3+p.c)*.3;
   // had a good turn up here? A happy cannonball off the side, and the top is free again
   if(m.tp>(lil?9:14)+p.c%5){m.tp=0;m.w=1+R()*2;m.fp=2;m.dv=p.x<0?-1:1}if(m.fp===2)p.ja=1;return}
  m.tp=0;m.w-=dt*(V.ly>p.y-3.2?4:p.y>hy+6?.4:p.y<hy-3?(lil?4:6):1);const t=V.b[b.i+1];if(!t)return;if(t.k==='top')m.w=Math.min(m.w,lil?.35:.1);
  if(b.f===3&&up>=(lil?2:3)&&V.ly<p.y-1.5)m.w=Math.max(m.w,.5+R());
  if(b.g||t.no||m.w>0){const e=b.cx+Math.sin(TM.t*.9+p.c*2)*b.w*.24-p.x;if(Math.abs(e)>.3)p.ix=Math.sign(e)*.35;return}
  if(t.k==='top')p.iv=Math.max(p.iv,lil?1.2:1.3);p.ja=1;p.ix=Math.sign(t.cx-p.x)*.95;m.tg=t;m.fp=R()<(p.y<hy-3?.02:lil?.12:.08)?1:0;m.w=(lil?.6:.3)+R()*(lil?.9:.6);return}
 if(m.fp===2){p.ix=m.dv;return}
 let t=m.tg;if(!t||t.no||p.y<t.cy-3.4){const h=p.y+(p.vy>0?p.vy*p.vy/G74/2:0)-.2;t=null;for(const q of V.b)if(!q.no&&q.cy<=h&&Math.abs(q.cx-p.x)<5.5&&(!t||q.cy>t.cy))t=q;if(!t)return;if(p.vy<2)m.tg=t}
 const e=t.cx-p.x;if(Math.abs(e)>.25)p.ix=clamp(e/.9,-.95,.95)*(m.fp?.3:1);if(Math.abs(p.ix)<.2&&Math.abs(e)>.25)p.ix=Math.sign(e)*.2;if(!m.fp&&!p.dj&&p.vy<.5&&p.y<t.cy+.05)p.ja=1}
// two kids really sharing one phone? One small button gives the second plushie its own stick. A second controller does it by itself
const k74=document.createElement('button');k74.id='kd74';k74.hidden=true;k74.setAttribute('aria-label','Second kid on this phone');{const c=document.createElement('style');c.textContent='#dash #w4 #kd74{left:auto;top:max(14px,var(--st));right:max(14px,var(--sr));width:auto;height:44px;padding:0 16px;border-radius:22px;font:700 17px "Baloo 2","Trebuchet MS",sans-serif;color:#2b3a6b;background:#b9d3f3;border:2px dashed #fff;opacity:.92}';document.head.append(c)}$('w4').append(k74);
k74.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const V=TM?.lv74;if(!V)return;V.two=V.two?0:1;for(const q of IN4)q.x=q.z=0;note(V.two?784:523,.14,.05,'triangle')});
function kid74(S,V){k74.hidden=!(V.sm?.length>1);const t=V.two?'1 kid':'2 kids';if(k74.textContent!==t)k74.textContent=t}
