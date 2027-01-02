// ======== BUTTERFLIES AND FLOWERS (Jade, 2 Jan 2027), in wool
var FC201=["#ff6f9f","#ffd23d","#5f9ff0","#a47cf0","#ff8f3d","#ffffff"],
 flo201=(c,x,z,h,s=1,o=0)=>{let{u,C}=K75;return[C("#5fb05a",x,h/2,z,.05*s,.07*s,h),u("#6fc46a",x+.17*s,h*.45,z,.18*s,.05*s,.09*s,[0,0,.5]),...[0,1,2,3,4,5].map(i=>u(c,x+Math.cos(i*1.047+o)*.25*s,h+.03,z+Math.sin(i*1.047+o)*.25*s,.19*s,.08*s,.19*s)),u(c==="#ffd23d"?"#c9762a":"#ffd23d",x,h+.07,z,.17*s,.12*s,.17*s)]},
 // a garden is all one color, so you can find it from far away
 gar201=c=>[...Array.from({length:13},(_,i)=>{let a=i*2.4,r=Math.sqrt(i/13)*2.5;return flo201(FC201[c],Math.cos(a)*r,Math.sin(a)*r,.65+(i*7%5)*.13,1.15,i)}).flat(),...Array.from({length:9},(_,i)=>K75.u(i%2?"#6fbf5f":"#82cf70",Math.cos(i*.7)*(1.6+i%3*.5),.08,Math.sin(i*.7)*(1.6+i%3*.5),.42,.16,.42))],
 wng201=(c,s)=>{let{u}=K75,w=c==="#ffffff"?"#e4dcf6":"#ffffff";return[u(c,s*.42,0,.16,.4,.05,.33,[0,s*-.35,0]),u(c,s*.34,0,-.26,.3,.05,.25,[0,s*.4,0]),u(w,s*.5,.035,.2,.13,.04,.12),u(w,s*.38,.035,-.28,.09,.04,.08)]},
 bod201=()=>{let{u,C}=K75;return[u("#4a3550",0,0,0,.07,.07,.3),u("#4a3550",0,.04,.3,.1,.1,.1),...[-1,1].flatMap(s=>[C("#4a3550",s*.07,.16,.38,.015,.015,.24,[.5,0,-s*.4]),u("#ffd23d",s*.12,.28,.44,.04),u("#ffffff",s*.04,.07,.385,.03)])]};
function S201(o,V,t,X){let q=V.q191,F=q?.ja201;if(!F||!V.W.big||V.mv)return;
 F.g.forEach((g,i)=>{if(X.dist(g.P)>85||!X.ahead(g.P))return;let k=Math.min(1,g.t*2),b=g.bl>0?1+Math.sin(Math.min(1,g.bl)*Math.PI*.5)*.32:1,m=X.item("jg"+i,"gd"+g.c,()=>K75.I(gar201(g.c)),g.P,0,1);X.veh(m,{P:g.P,h:g.h-.05,f:g.f,pi:0,ro:Math.sin(t*1.4+i)*.02});m.scale.setScalar(k*b);if(g.bl>0)X.glowAt(g.P,g.h+.3,9+Math.sin(t*3),FC201[g.c])});
 F.b.forEach((b,i)=>{if(X.dist(b.P)>55||!X.ahead(b.P))return;let fl=Math.sin(t*(b.sit?3:15)+i*2)*(b.sit?.5:.85),v={P:b.P,h:b.h,f:b.f,pi:b.sit?0:.15,ro:0};
  let m=X.item("jb"+i,"bb",()=>K75.I(bod201()),b.P,0,1.6);X.veh(m,v);m.scale.setScalar(b.by!=null?1.05:1.6);
  for(let s of[-1,1]){let w=X.item("jw"+i+s,"bw"+b.c+s,()=>K75.I(wng201(FC201[b.c],s)),b.P,0,1.6);X.veh(w,{...v,ro:s*(fl+.25)});w.scale.setScalar(b.by!=null?1.05:1.6)}
  if(b.by!=null)X.glowAt(b.P,b.h,1.6,FC201[b.c])})}
// over the worms' ice they only fly for fun
function W201(i,t,c,see){for(let j=0;j<16;j++){let k=j%22,a=k*2.4,r=Math.sqrt((k+.6)/22)*.86,x=Math.cos(a)*r*66.4+Math.sin(t*.5+j)*4+Math.sin(t*1.3+j*2)*1.3,z=Math.sin(a)*r*39.5+Math.cos(t*.4+j*1.7)*3.4;if(!see(x,z))continue;let y=2.3+Math.sin(t*2+j)*.5,yw=Math.atan2(Math.cos(t*.5+j)*2+Math.cos(t*1.3+j*2)*1.7,-Math.sin(t*.4+j*1.7)*1.4),f=Math.sin(t*15+j*2)*.85,C=FC201[j%6];
  let b=i("wj"+j,"wjb",()=>K75.I(bod201()));b.position.set(x,y,z);b.rotation.set(-.15,yw,0,"YXZ");b.scale.setScalar(1.5);for(let s of[-1,1]){let w=i("wj"+j+"_"+s,"wjw"+j%6+s,()=>K75.I(wng201(C,s)));w.position.set(x,y,z);w.rotation.set(-.15,yw,s*(f+.25),"YXZ");w.scale.setScalar(1.5)}}}
