// ======== THE SHIP ON THE WATER WITH ITS CANNON, AND A BEACH WITH TOYS, in wool (Joe, 1 Jan 2027) ========
// the same ship as src192, but the big cannon stands on deck and sticks out. Its water line is 1.5 above its keel
var can193=()=>{let{u,N,C,P,at}=K75,g="#ffc93a",cr="#fff6e6",B=[C("#2f8a94",0,3.4,0,1.95,2.5,7.6),u("#2b7a84",0,-.3,0,2.5,1.7,2.5),...[[.6,2.5,"#e8475c"],[2.9,2.27,g],[5,2.13,"#e8475c"]].map(([y,R,c])=>N(c,0,y,0,R,.3,[P/2,0,0])),N(g,0,7.2,0,2.08,.45,[P/2,0,0]),C("#16263f",0,7.24,0,1.78,1.78,.1),...[0,1,2,3].map(i=>{let a=i*P/2+P/4;return at("#ffd23d",0,0,0,.66).scale(1,1,.35).rotateY(a).translate(Math.sin(a)*2.3,1.75,Math.cos(a)*2.3)}),...[...Array(12)].map((_,i)=>{let a=i/12*2*P;return u(cr,Math.sin(a)*2.16,4,Math.cos(a)*2.16,.15,.26,.15)})];
 return B.map(q=>q.rotateX(.52).translate(0,5.7,-.3))},
 shp193=()=>{let{u,N,C,w,P}=K75,W="#b5713c",D="#8a4f2c",g="#ffc93a",cr="#fff6e6",r="#e8475c";return[
  lo7(W,[[-7.6,2.5,2.2,8.4,.25],[-6.8,3.1,1,8.2,.3],[-4.4,3.5,.3,7,.45],[0,3.75,.1,5.6,.5],[4,3.1,.5,5.9,.6],[6.8,1.7,1.9,6.9,.7],[8.3,.35,3.7,7.7,.9]],2,28),
  lo7(D,[[-7.7,2.6,5.4,6,.3],[-4.4,3.62,4.5,5.1,.4],[0,3.88,3.5,4.1,.5],[4,3.22,3.9,4.5,.6],[6.9,1.8,4.9,5.5,.7],[8.4,.45,5.9,6.4,.9]],1.5,24),
  lo7("#e0a268",[[-4.3,2.95,5.55,5.75,.3],[0,3.15,5.5,5.72,.4],[4.2,2.5,5.75,5.95,.5],[6.3,1.3,6.2,6.4,.6]],1.5,18),
  w("#e0a268",0,8.3,-6,5,.3,3,[0,0,0],.1),...[-1,1].flatMap(s=>[w(D,s*2.5,9,-6,.3,1.2,3.2,[0,0,0],.1),...[-7,-5].map(z=>u(g,s*2.5,9.8,z,.3)),...[-2.6,0,2.6].flatMap(z=>{let x=s*(3.62-Math.abs(z)*.07);return[N(g,x,3.1,z,.5,.16,[0,P/2,0]),C("#3a3350",x+s*.35,3.1,z,.34,.4,1.1,[0,0,P/2]),N(g,x+s*.9,3.1,z,.34,.1,[0,P/2,0])]})]),w(D,0,9,-7.4,5,1.2,.3,[0,0,0],.1),...[-1.4,0,1.4].map(x=>w("#ffe08a",x,5.6,-7.75,.95,1.2,.3,[0,0,0],.2)),
  // the cannon and the ring it stands in
  N(D,0,5.95,-.1,2.75,.4,[P/2,0,0]),...can193(),
  // a mast in front of it, low enough to fly over
  C(D,0,9.6,6.9,.22,.3,8.4),u(g,0,14,6.9,.34),C(D,0,12.9,6.9,.13,.13,5.8,[0,0,P/2]),C(D,0,9,6.9,.11,.11,4.8,[0,0,P/2]),
  ...[0,1,2,3].map(i=>w(i%2?cr:r,0,12.4-i*.98,7.2+Math.sin((i+.5)/4*P)*.75,5.5-i*.22,1.02,.22,[(i-1.5)*.24,0,0],.1)),
  ...[-1,1].flatMap(s=>[u("#f0b070",s*.62,11.75,8.15,.34,.34,.12),u("#2a1a2c",s*.3,11.05,8.32,.1,.16,.07)]),u("#f0b070",0,10.9,8.15,.86,.78,.14),u("#fff1dc",0,10.65,8.26,.36,.26,.09),u("#2a1a2c",0,10.76,8.35,.11,.09,.05),
  w(r,.65,14.6,6.9,1.3,.7,.1,[0,0,0],.04),u(g,0,5.2,8.7,.55),
  // foam along the water line
  ...[...Array(20)].map((_,i)=>{let a=i/20*2*P;return u("#ffffff",Math.sin(a)*3.95,1.62,Math.cos(a)*8.3,.75,.17,1)})]},
 SA193="#f0d498",wet193="#dcb878",
 PL193={buc:()=>{let{u,N,C,P}=K75;return[C("#ff5f7a",0,.5,0,.62,.45,1),N("#ffd23d",0,1,0,.62,.08,[P/2,0,0]),N("#fff6e6",0,1.02,0,.6,.05,[.35,0,0],P),K75.at("#ffd23d",0,.52,.56,.24)]},
  sho:()=>[K75.C("#ffd23d",0,1.1,0,.08,.08,1.2),K75.N("#ff5f7a",0,1.82,0,.2,.08),K75.w("#4db8ff",0,.35,0,.62,.72,.14,[0,0,0],.1),u9("#4db8ff",0,.02,0,.28,.2,.08)],
  bal:()=>[...[0,1,2,3,4,5].map(i=>{let a=i*1.047;return u9(["#ff5f7a","#ffffff","#4db8ff","#ffffff","#ffd23d","#ffffff"][i],Math.cos(a)*.2,.8,Math.sin(a)*.2,.62,.78,.62)}),u9("#fff6e6",0,1.55,0,.16,.08,.16)],
  msta:()=>[K75.at("#ffd23d",0,.3,0,.75).rotateX(-Math.PI/2).translate(0,.3,.3),K75.N("#ffb02e",0,.5,0,.22,.07,[0,0,0])],
  mfis:()=>fis193("#ff8a3d",.34),mhea:()=>hea193("#ff6fa8",.34),
  duc:()=>[u9("#ffd23d",0,.42,0,.6,.44,.75),u9("#ffd23d",0,1.05,.36,.42),u9("#ff9a2e",0,.98,.8,.2,.09,.17),...[-1,1].flatMap(s=>[u9("#2a1a2c",s*.17,1.16,.7,.07,.09,.05),u9("#ffc21e",s*.55,.5,-.1,.13,.25,.4)]),K75.$("#ffd23d",0,.72,-.75,.2,.5,[-.9,0,0])],
  flo:()=>[...[...Array(12)].map((_,i)=>u9(i%3?"#ff8fc4":"#ffffff",Math.cos(i*.524)*.95,.3,Math.sin(i*.524)*.95,.36,.3,.36))],
  pin:()=>[K75.C("#fff6e6",0,1.1,0,.07,.07,2.2)],pwh:()=>[...[0,1,2,3].map(i=>{let a=i*1.571;return u9(["#ff5f7a","#ffd23d","#4db8ff","#8fe08a"][i],Math.cos(a)*.42,Math.sin(a)*.42,0,.42,.2,.08,[0,0,a+.45])}),u9("#fff6e6",0,0,.08,.13)],
  // what you make with them
  tow:()=>[K75.C(SA193,0,.5,0,.5,.66,1),...[...Array(6)].map((_,i)=>K75.w("#f8e2b0",Math.cos(i*1.047)*.4,1.1,Math.sin(i*1.047)*.4,.24,.26,.24,[0,-i*1.047,0],.05)),K75.w("#a8763f",0,.3,.62,.24,.4,.06,[0,0,0],.08)],
  twr:()=>[K75.C(SA193,0,.8,0,.72,.92,1.6),...[...Array(8)].map((_,i)=>K75.w("#f8e2b0",Math.cos(i*.785)*.6,1.72,Math.sin(i*.785)*.6,.28,.3,.28,[0,-i*.785,0],.05)),K75.w("#a8763f",0,.45,.88,.46,.8,.08,[0,0,0],.14),...[-.34,.34].map(x=>u9("#a8763f",x,1.15,.76,.09,.14,.06)),K75.C("#8a5a3a",0,2.35,0,.05,.05,1.4),K75.w("#ff5f7a",.36,2.8,0,.7,.42,.06,[0,0,0],.03),...[0,1,2].map(i=>u9(["#ffb3c8","#ffffff","#c9a8ff"][i],-.5+i*.5,1.45,.68,.1))],
  ista:()=>[K75.at(wet193,0,0,0,.72).rotateX(-Math.PI/2).translate(0,.16,.28)],ifis:()=>fis193(wet193,.13),ihea:()=>hea193(wet193,.13),
  hol:()=>[u9("#b8935a",0,.02,0,.7,.09,.7),...[0,1,2,3,4].map(i=>u9(SA193,Math.cos(i*1.25)*.72,.06,Math.sin(i*1.25)*.72,.3,.2,.3))],
  xma:()=>[.785,-.785].map(a=>K75.w("#e8475c",0,.09,0,1.9,.14,.36,[0,a,0],.06)),
  she:()=>[...[-2,-1,0,1,2].map(i=>u9(i%2?"#ffd0de":"#ff9fb8",i*.16,.45,0,.13,.44-Math.abs(i)*.06,.12,[0,0,-i*.3])),u9("#ff8fb0",0,.1,0,.24,.13,.13)],
  sta:()=>[K75.at("#ff8a5c",0,.5,0,.5),...[-1,1].map(s=>u9("#2a1a2c",s*.1,.56,.2,.045,.06,.04))],
  coi:()=>[K75.C("#ffd23d",0,.5,0,.42,.42,.14,[Math.PI/2,0,0]),K75.at("#fff0a0",0,.5,.1,.22)],
  bon:()=>[K75.C("#fff8ea",0,.5,0,.1,.1,.8,[0,0,1.1]),...[-1,1].flatMap(s=>[-1,1].map(q=>u9("#fff8ea",s*.38+q*.04,.5+s*-.2+q*.11,0,.14)))],
  // what stands on the beach
  umb:()=>{let{C,P}=K75;return[C("#fff6e6",0,1.9,0,.09,.09,3.8),...[...Array(10)].map((_,i)=>{let a=i*.628;return u9(i%2?"#ffffff":"#ff6f8f",Math.cos(a)*1.05,3.55,Math.sin(a)*1.05,1.1,.3,.55,[0,-a,-.32])}),u9("#ffd23d",0,3.98,0,.2)]},
  twl:()=>[...[0,1,2,3,4].map(i=>K75.w(i%2?"#ffffff":"#5fc4f0",0,.07,-1.2+i*.6,1.7,.12,.62,[0,0,0],.04)),K75.w("#ffd98a",0,.2,-1.3,1.2,.24,.5,[0,0,0],.12)],
  plm:()=>[...[0,1,2,3,4,5].map(i=>K75.C(i%2?"#b98a52":"#a8763f",i*i*.05,.45+i*.85,0,.3-i*.02,.36-i*.02,.92,[0,0,-.1-i*.03])),...[...Array(8)].flatMap((_,i)=>{let a=i*.785;return[0,1,2].map(j=>u9(j%2?"#6fc46a":"#4da65a",1.5+Math.cos(a)*(.6+j*.72),5.35-j*j*.24,Math.sin(a)*(.6+j*.72),.62,.13,.3,[0,-a,-.15-j*.3]))}),...[0,2.1,4.2].map(a=>u9("#8a5a3a",1.5+Math.cos(a)*.32,5,Math.sin(a)*.32,.25))],
  crb:()=>[u9("#ff6f4a",0,.38,0,.52,.32,.4),...[-1,1].flatMap(s=>[K75.C("#ff6f4a",s*.18,.75,.2,.04,.04,.3),u9("#ffffff",s*.18,.95,.2,.12),u9("#2a1a2c",s*.18,.97,.3,.06),u9("#ff8a5c",s*.66,.52,.35,.24,.2,.17),...[0,1,2].map(i=>K75.C("#e85a38",s*.56,.18,-.25+i*.22,.04,.05,.4,[0,0,s*.7]))]),K75.N("#7a2a1a",0,.38,.38,.12,.025,[0,0,Math.PI],Math.PI)],
  sgn:()=>[K75.C("#a8763f",0,.9,0,.12,.14,1.8),K75.w("#c98a52",0,1.9,.05,2.5,.95,.16,[0,0,-.05],.1),K75.w("#ffe08a",0,1.9,.15,2.2,.68,.04,[0,0,-.05],.05),K75.N("#ff5f7a",-.65,1.9,.2,.2,.08),u9("#4db8ff",.05,1.85,.2,.2,.24,.05),K75.at("#ff8a5c",.7,1.88,.2,.27)]};
function fis193(c,h){return[u9(c,0,h*.6,0,.62,h,.36),K75.$(c,-.72,h*.6,0,.36,.5,[0,0,-Math.PI/2]).scale(1,1,1),u9(c,.1,h*.6,.3,.16,h*.7,.18)]}
function hea193(c,h){return[...[-1,1].map(s=>u9(c,s*.28,h*.6,-.2,.4,h,.4)),u9(c,0,h*.6,.2,.36,h,.42),u9(c,0,h*.6,.52,.16,h*.85,.22)]}
function S193(o,V,t,X){let W=V.W.big,b=W&&W.bch,q=V.q193;if(!b||!q||V.mv||X.dist(b.C)>130)return;let I=f=>K75.I(f()),it=(n,k,P,h,f,s=1,ro=0,pi=0)=>{let m=X.item(n,"b3"+k,()=>I(PL193[k]),P,0,s);X.veh(m,{P,h,f,pi,ro});m.scale.setScalar(s);return m},H=P=>W.ball?W.H(P):W.H(P[0],P[1]);
 for(let[i,z]of q.fix.entries())it("bx"+i,z.k,z.P,z.h,z.f,z.z);
 for(let[i,m]of q.mk.entries()){let a=Math.min(1,m.t*5);it("bm"+i+m.k,m.k,m.P,m.h,m.f,a*(m.z||1)*(m.go?Math.max(.01,1-m.go):1))}
 for(let[i,d]of q.dig.entries()){if(d.w>0)continue;it("bd"+i,"xma",d.P,d.h,d.f);if(!V.ri)X.ring(d.P,1.7,d.c,0)}
 for(let c of q.fnd){it("bf"+c.id,c.k,c.P,c.h+.8+Math.sin(Math.min(1,c.t)*1.571)*1.6,q.f0,1.5).rotateY(c.t*3);X.glowAt(c.P,c.h+2,3,"#ffe08a")}
 for(let[i,c]of q.crb.entries())it("cr"+i,"crb",c.P,c.h+Math.abs(Math.sin(t*12+i))*.07*(c.g?1:0),c.f,.95,Math.sin(t*9+i)*.05);
 for(let y of q.toy){let lf=y.up?1.1+Math.sin(t*6)*.08:0,m;
  m=it("ty"+y.k,y.k,y.P,y.h+lf+(y.y||0),y.f,y.up?1.22:y.z||1,(y.up?Math.sin(t*7)*.12:0)+(y.flo?Math.sin(t*2)*.09:0)+(y.ro||0),y.pi||0);if(y.k==="pin"){let p=it("typw","pwh",RI137.go(W,y.P,y.f,.16)[0],y.h+lf+2.15,y.f,1);p.rotateZ(y.sp=(y.sp||0)+.03+(y.vs||0))}
  if(y.up){let h=H(y.P);X.glowAt(y.P,Math.max(h,W.o.wy)+.15,3.6,"#fff6c0")}
  // the sand in the bucket, quarter by quarter
  if(y.k==="buc"&&q.sc>0){let s=X.item("bsd","b3snd",()=>K75.I([K75.C(SA193,0,0,0,.56,.5,.16)]),y.P,0,1);X.veh(s,{P:y.P,h:y.h+lf+(y.y||0)+.15+q.sc*.2,f:y.f,pi:y.pi||0,ro:0})}}
 if(!V.ri)X.ring(q.cst,2.3,q.cc,0)}
// the picture while the ship comes in: from the beach, out over the water
{const c0=cam137;cam137=function(V,a,cam,...r){let z=c0.call(this,V,a,cam,...r);let v=V.ri,c=v&&v.cn,W=V.W&&V.W.big,b=W&&W.bch;if(!c||!b||!c.sea||c.ph>1||c.ph===1&&c.t>1.1||!window.B193)return z;let k=c.ph?1-c.t/1.1:1,e=k*k*(3-2*k),p=window.B193.pt(V,W,b.at(-15,-10),8.5),q=window.B193.pt(V,W,b.at(13,1),4.2),c1=cam.position.clone(),q1=cam.quaternion.clone();cam.position.set(...p);cam.lookAt(...q);cam.position.lerp(c1,1-e);cam.quaternion.slerp(q1,1-e);return z}}
