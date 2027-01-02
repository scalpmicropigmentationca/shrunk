// ======== THE ENDING, POLISHED (1 Jan 2027). Same place, same jobs, same story: the belt, the counter, the two bells, the star, the crew, the photo
// Alone you could not finish: the other plushie walked along behind you and never took his own spot. Now he does the other half: he holds the button while you cross, stands at the ring to boost you (or hops up himself), rings the far bell, and holds on to the star with you
const spot182=(i,o)=>{const S=TM,q=S.q,z=zoneOf(o);if(S.lv!==9||q.grow)return null;if(q.bell)return[i?1:-1,6,-83.8];
  if(!q.stop)return z>0||at4(o,-6.4,-14,2)?[-6.4,0,-55.6]:o.z<-3?[-6.4,0,-14]:null;
  if(!q.rcp)return i===1?(z===2||o.z<-58.5?[0,0,-67.4]:null):S.up182?[0,6,-71.6]:at4(o,0,-67.6,2.4)?[1.4,0,-66.6]:null;
  if(z<2)return i===0&&S.up182?[1.6,6,-74]:null;return at4(o,-6.4,-81,2.4)?[6.4,6,-81]:at4(o,6.4,-81,2.4)?[-6.4,6,-81]:null},
 // what YOU do next, when your partner does the other half
 hint182=()=>{const S=TM,q=S.q,i=S.me,p=S.p[i],o=S.p[1-i],z=zoneOf(p),H=(x,y,z,a)=>({i,x,y,z,a});if(S.nx||q.grow)return null;if(q.bell)return at4(p,i?1:-1,-83.4,1.2)?null:H(i?1:-1,6,-83.4);
  if(!q.stop)return z>0?null:p.z>-3?H(0,0,-8):at4(o,-6.4,-14,1.5)||at4(o,-6.4,-55.6,1.5)?H(0,0,p.z>-16?-17:-55):null;
  if(!q.rcp)return i?(at4(p,0,-67.4,1.2)?null:H(0,0,-67.4)):z===2?H(0,6,-71.6):H(1.2,0,-66.6);
  return z<2?H(0,0,p.z<-67.2&&Math.abs(p.x)<1?-73:-68,'climb'):at4(p,i?6.4:-6.4,-81,1.2)?null:H(i?6.4:-6.4,6,-81)},
 // stand on your spot for a blink and it happens, no button needed
 auto182=dt=>{const S=TM;if(S.lv!==9||tnet&&!tnet.host)return;const w=S.w182||=[0,0];if(S.q.rcp)return;for(const i of[0,1]){const c=S.p[i].flat>0?null:ctx6(i);w[i]=c?w[i]+dt:Math.max(0,w[i]-dt*2);if(w[i]>.8){w[0]=w[1]=0;if(c.k==='wup'&&gh72(0))S.up182=1;c.f();return}}};
