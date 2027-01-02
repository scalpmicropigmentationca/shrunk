// ======== A SHIP THAT COULD REALLY SAIL (Joe, 1 Jan 2027: "this ship with the cannon still looks weird like it wouldn't exist in the real world") ========
// A long wooden hull with a cabin and the wheel at the back, two masts with square sails, a bowsprit, rails and gun doors. The cannon is a real ship's cannon: black iron with gold bands,
// lying on a wooden carriage with four wheels on the front deck, looking out over the bow. Its water line is 1.5 above its keel
var shp195=()=>{let{u,N,C,w,P}=K75,W="#a8683a",D="#7a4526",L0="#d9a066",g="#f2b733",cr="#fff6e6",r="#d9404e",k="#3a3f58",rope="#e8d3a0";
 let hull=(c,t,b,o)=>lo7(c,[[-9.4,2.3,2.2+t,5.2+b,.3],[-8.4,2.75,1.2+t,5.15+b,.4],[-6,3.2,.4+t,5+b,.5],[-2,3.45,.1+t,4.7+b,.55],[2,3.3,.1+t,4.6+b,.6],[5.5,2.5,.5+t,5+b,.7],[8.2,1.25,1.7+t,5.7+b,.8],[10,.25,3.6+t,6.5+b,.9]].map(([z,x,a,q,e])=>[z,x+o,a,q,e]),2,28),
  rail=(pts,h,c,t=.13)=>pts.slice(1).map((p,i)=>{let q=pts[i],dx=p[0]-q[0],dz=p[1]-q[1],dy=p[2]-q[2],l=Math.hypot(dx,dz,dy);return w(c,(p[0]+q[0])/2,(p[2]+q[2])/2+h,(p[1]+q[1])/2,t*1.6,t,l+.1,[-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0],.04)}),
  side=[[2.95,-3.6,5.15],[3.15,-1,4.75],[3.1,2,4.65],[2.35,5.5,5.05],[1.25,8,5.65],[.25,9.7,6.4]],
  mast=(z,h,sw,rows)=>[C(D,0,4.4+h/2,z,.2,.32,h),u(g,0,4.5+h,z,.3),...rows.flatMap(([y,hh,ww])=>[C(D,0,y+hh/2,z+.25,.13,.13,ww+.9,[0,0,P/2]),C(D,0,y-hh/2,z+.25,.1,.1,ww+.5,[0,0,P/2]),...[0,1,2,3,4].map(i=>{let e=(i+.5)/5;return w(i%2?r:cr,0,y+hh/2-e*hh,z+.35+Math.sin(e*P)*.75,ww,hh/5+.1,.16,[(e-.5)*1.1,0,0],.07)})])],
  cy=8.05,cz=3.1,el=.52,dy=Math.sin(el),dz=Math.cos(el),bar=(c,a,R,t,o)=>C(c,0,cy+dy*a,cz+dz*a,R,o??R,t,[P/2-el,0,0]),ring=(c,a,R,t)=>N(c,0,cy+dy*a,cz+dz*a,R,t,[-el,0,0]);
 return[hull(W,0,0,0),...[1.35,2.3,3.25].map(y=>lo7(y>3?r:D,[[-9.45,2.14,y+.9,y+1.16,.4],[-8.4,2.8,y+.55,y+.81,.4],[-6,3.27,y+.2,y+.46,.5],[-2,3.52,y,y+.26,.55],[2,3.37,y,y+.26,.6],[5.5,2.57,y+.25,y+.51,.7],[8.2,1.32,y+.8,y+1.06,.8],[10,.3,y+1.9,y+2.1,.9]],1.4,24)),
  // the deck, and the higher one with the cabin under it
  lo7(L0,[[-4,2.95,4.5,4.72,.3],[0,3.05,4.25,4.46,.35],[3,2.9,4.3,4.5,.4],[6,2.1,4.75,4.95,.5],[8.6,.8,5.6,5.8,.6]],1.5,18),
  w(W,0,6.3,-6.7,5.3,3.6,5,[0,0,0],.18),w(L0,0,8.15,-6.6,5.6,.28,5.6,[0,0,0],.1),w(D,0,6.2,-4.12,1.3,2.5,.16,[0,0,0],.4),...[-1.7,1.7].map(x=>w("#ffe08a",x,6.5,-4.14,.9,1,.14,[0,0,0],.3)),...[-1.6,0,1.6].map(x=>w("#ffe08a",x,6.7,-9.25,1.05,1.2,.2,[0,0,0],.2)),...[-1.6,0,1.6].map(x=>N(g,x,6.7,-9.3,.66,.09)),
  ...[-1,1].flatMap(s=>[...[0,1,2,3].map(i=>C(D,s*2.6,8.9,-9+i*1.6,.1,.12,1.3)),w(D,s*2.6,9.6,-6.6,.3,.18,5.4,[0,0,0],.06)]),w(D,0,9.6,-9.2,5.4,.18,.3,[0,0,0],.06),...[-1.7,-.6,.6,1.7].map(x=>C(D,x,8.9,-9.2,.1,.12,1.3)),
  ...[-1,1].map(s=>C(g,s*2.6,10.1,-9.2,.16,.2,.5)),...[-1,1].map(s=>u("#ffe89a",s*2.6,10.55,-9.2,.34)),
  // rails along the deck
  ...[-1,1].flatMap(s=>{let p=side.map(([x,z,y])=>[x*s,z,y]);return[...rail(p,.95,D),...p.slice(0,5).map(([x,z,y])=>C(D,x,y+.45,z,.1,.12,1))]}),
  // three gun doors on each side
  ...[-1,1].flatMap(s=>[-3.6,-.9,1.8].flatMap(z=>{let x=s*(z<-2?3.35:z>1?3.35:3.48);return[w(D,x,2.95,z,.2,.95,1.05,[0,0,0],.06),C(k,x+s*.32,2.95,z,.26,.3,.7,[0,0,P/2]),w(r,x+s*.34,3.68,z,.7,.1,1,[0,0,s*.35],.04)]})),
  // the wheel
  C(D,0,9,-5.1,.16,.22,1.4),N(D,0,10,-5.05,.8,.13),...[...Array(8)].map((_,i)=>C(g,Math.sin(i*.785)*.55,10+Math.cos(i*.785)*.55,-5.05,.07,.07,1.1,[0,0,-i*.785])),u(g,0,10,-4.95,.2),
  // masts, sails, bowsprit and ropes
  ...mast(-2.6,14.2,6,[[14.6,3.9,5.8]]),...mast(-7.6,11,4,[[16,2.7,4]]),w(r,.8,19.3,-2.6,1.5,.85,.1,[0,0,0],.04),u(cr,.75,19.3,-2.53,.2),N(D,0,17.7,-2.6,.62,.3,[P/2,0,0]),
  C(D,0,7.5,11.3,.13,.24,4.4,[P/2-.42,0,0]),...[-1,1].flatMap(s=>[[2.9,4.9,-3.6],[2.95,4.8,-1.6]].map(([x,y,z])=>{let a=[0,16.5,-2.6],b=[s*x,y,z],m=a.map((v,i)=>(v+b[i])/2),d=a.map((v,i)=>v-b[i]),l=Math.hypot(...d);return tub195(rope,[b,m,a],.05,5)})),tub195(rope,[[0,8.3,13],[0,12,5.6],[0,17.4,-2.5]],.05,5),
  u("#ffd98a",0,6.3,10.3,.42,.5,.5),
  // the carriage: two wooden cheeks with steps, axles and four wheels
  ...[-1.55,1.55].flatMap(x=>[w(D,x,6.15,2.6,.36,1.5,4.6,[0,0,0],.1),w(D,x,7.05,3.1,.36,.9,2.8,[0,0,0],.1),...[.9,4.3].flatMap(z=>[C("#8f5a34",x*1.2,5.35,z,.68,.68,.4,[0,0,P/2]),C(g,x*1.35,5.35,z,.2,.2,.14,[0,0,P/2])])]),...[.9,4.3].map(z=>C(D,0,5.35,z,.16,.16,4,[0,0,P/2])),w(D,0,5.9,2.6,3,.3,4.4,[0,0,0],.08),
  // the barrel, thicker at the back, a ring at the mouth and a round knob behind
  bar(k,1.1,1.42,7,1.78),u(k,0,cy-dy*2.45,cz-dz*2.45,1.78,1.78,1.5),u(g,0,cy-dy*4.1,cz-dz*4.1,.42),C(k,0,cy-dy*3.7,cz-dz*3.7,.26,.3,.8,[P/2-el,0,0]),ring(g,-2.2,1.8,.16),ring(g,.2,1.64,.14),ring(g,2.6,1.52,.13),ring(g,4.5,1.48,.3),bar("#11131f",4.62,1.3,.06),C(g,0,cy+dy*.2,cz+dz*.2,.34,.34,3.9,[0,0,P/2]),
  // foam along the water line
  ...[...Array(24)].map((_,i)=>{let a=i/24*2*P,z=Math.cos(a)*9.5,x=Math.sin(a)*(3.7-Math.max(0,z)*.16);return u("#ffffff",x,1.62,z,.72,.15,.95)})]};
