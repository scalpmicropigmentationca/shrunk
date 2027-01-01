// ======== SKY TRAIL ON REAL GROUND (Joe, 1 Jan 2027: "sky trail is still on a platform for all of the levels", "it should fill the whole screen not be a platform", "like eventually we will add it to Apple Vision Pro and it will be a game you're walking around in") ========
// The courses stay exactly as they are, hop for hop. Every big slab becomes land: hills to both sides, a path in the middle, hedges where the edge was, streams where the gaps were. Nobody falls off a side any more.
const land146=B=>{if(!B||B.hall||B.env.n==='night')return B;const A=B.box.filter(b=>(b.sty==='rp'||b.sty==='rl')&&!b.mv&&!b.m72&&!b.bn&&!b.cv&&b.hk===undefined&&b.ps===undefined&&b.cl===undefined&&b.nk72===undefined&&!b.sway&&Math.abs(b.x)<3&&b.w>=10.5).sort((a,b)=>b.z+b.d/2-a.z-a.d/2),L=[];
 for(const b of A){const z0=b.z+b.d/2,z1=b.z-b.d/2,o=L.find(s=>Math.min(s.z0,z0)-Math.max(s.z1,z1)>.6);if(o){if(Math.abs(o.y-b.y)<.05){o.z0=Math.max(o.z0,z0);o.z1=Math.min(o.z1,z1);b.gr146=1}continue}L.push({z0,z1,y:b.y,h:b.w/2,x:b.x});b.gr146=1}
 L.sort((a,b)=>b.z0-a.z0);B.gr146=L;return B},
 // you stay on the land: the hedges hold you, the streams do not
 edge146=()=>{const S=TM,L=S.W?.gr146;if(!L)return;if(S.ln)S.ln.length=0;for(const p of all52()){if(p.fly||p.ride||p.gh||!p.on&&p.y<-900)continue;const s=L.find(s=>p.z<=s.z0+.2&&p.z>=s.z1-.2);
  // a bank of earth is solid: you hop up, you never walk into the hill
  if(s&&p.y<s.y-.9&&p.z<s.z0+.3&&p.z>s.z0-2.4){p.z=s.z0+.34;p.run=0}
  if(s&&p.y>s.y-3&&p.y<s.y+9&&(Math.abs(p.x-s.x)<s.h-.5||!S.W.box.some(b=>!b.gr146&&!b.lo7&&b.sty!=='wl7'&&Math.sign(b.cx-s.x)===Math.sign(p.x-s.x)&&Math.abs(b.cx-s.x)>s.h-1&&Math.abs(b.cz-p.z)<b.d/2+3)))p.x=clamp(p.x,s.x-s.h+.5,s.x+s.h-.5)}};
