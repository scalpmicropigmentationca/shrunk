/* ---- The boutique, in wool: gold and ivory cubbies with their own lights, round stages, velvet curtains ---- */
var g197="#e9b84a",
 // the shelf: five wide, four high. cw, ch: one cubby. Starts at 0,0
 shf197=(cw,ch)=>{let{w,C,u,N,P}=K75,W=cw*5,H=ch*4,L=[w("#b98a5a",W/2,H/2,-.55,W+.5,H+.5,.3,[0,0,0],.12)];
  for(let r=0;r<4;r++)for(let c=0;c<5;c++)L.push(w((r+c)%2?"#fff2dd":"#ffeacb",(c+.5)*cw,(r+.5)*ch,-.36,cw-.1,ch-.1,.16,[0,0,0],.06));
  for(let r=0;r<5;r++)L.push(w("#fffaf2",W/2,r*ch,.1,W+.5,.13,1.1,[0,0,0],.05),w(g197,W/2,r*ch,.68,W+.5,.17,.1,[0,0,0],.04));
  for(let c=0;c<6;c++)L.push(w("#fffaf2",c*cw,H/2,.06,.11,H,1,[0,0,0],.04),w(g197,c*cw,H/2,.64,.13,H+.1,.12,[0,0,0],.04));return L},
 // one piece of clothing, its middle at 0,0,0 and one big
 it197=k=>K75.H["s7"+k]||(K75.H["s7"+k]=(()=>{let L=K75.zp[k](),{C,N,u,P}=K75,c=C165.d[+k[2]],c2=C165.p[+k[2]];if(k[1]==='d')L.push(C(c,0,.41,0,.125,.15,.17),N(c2,0,.49,0,.118,.016,[P/2,0,0]),...[-1,1].map(q=>N(c,q*.08,.5,0,.07,.02,[0,P/2,0])),u(c2,0,.35,.15,.035));let G=K75.I(L);G.computeBoundingBox();let b=G.boundingBox,s=1/Math.max((b.max.x-b.min.x)*.92,(b.max.y-b.min.y)*1.16,.01);G.translate(-(b.max.x+b.min.x)/2,-(b.max.y+b.min.y)/2,-(b.max.z+b.min.z)/2);G.scale(s,s*(k[1]==='d'?1.3:k[1]==='o'?1.25:1),s);return G})());
function Bshop(e,g,t){let{u,w,C,N,$,at,P}=K75,n=(l,x=0,y=0,z=0,s=1,r=0)=>t(K75.I(l),K75.O.toy,x,y,z,s,r),q0=K75.Yt;K75.Yt=K75.Ls;try{
 n([w("#e9c9c4",0,5,-1.6,46,14,.5,[0,0,0],.1),...[...Array(23)].map((_,i)=>w("#f2dad4",-22+i*2,5,-1.3,1.1,13,.14,[0,0,0],.06))]);
 n([w("#f6ebe2",0,-.5,5,46,1,13.6,[0,0,0],.1),...[...Array(23)].map((_,i)=>w(i%2?"#efdccb":"#fbf3ea",-22+i*2,.02,5,1.94,.08,13.4,[0,0,0],.03))]);
 n([w("#fffaf2",0,9.5,-.9,46,.7,1,[0,0,0],.12),w(g197,0,9.1,-.5,46,.16,.5,[0,0,0],.05)])}finally{K75.Yt=q0}}
// the left side: an arch with curtains. It moves with the edge of the shelf, so it fits every screen
var lf197=()=>{let{u,w,C,N,at,P}=K75,L=[w("#c95f7c",-5,4.6,-.9,8.6,9,.3,[0,0,0],.2)];for(let s of[-1,1])for(let i=0;i<4;i++)L.push(C(i%2?"#d8738f":"#b94d6c",-5+s*(4.1-i*.48),4.5,-.45+(i%2)*.14,.34,.42,9));
 L.push(C(g197,-5,8.9,-.2,.13,.13,9.6,[0,0,P/2]),...[-9.8,-.2].map(x=>u(g197,x,8.9,-.2,.3)),...[...Array(9)].map((_,i)=>u(i%2?"#ffe0c4":"#fff6ea",-9+i,8.5-Math.sin(i/8*P)*.5,0,.3,.3,.14)),N(g197,-5,5,-.65,2.9,.14),C("#dff3ff",-5,5,-.72,2.85,2.85,.1,[P/2,0,0]),w("#ffffff",-6,6,-.62,.22,1.9,.04,[0,0,-.6],.02));return L},
 pod197=()=>{let{C,N,P}=K75;return[C("#fffaf2",0,-.3,0,1,1.06,.55),N(g197,0,-.04,0,.99,.05,[P/2,0,0]),N(g197,0,-.5,0,1.05,.06,[P/2,0,0]),C("#f2b8c6",0,-.02,0,.9,.9,.05)]};
function its197(e,t,o,V,i,at,sz,z,skip,rx=.12){SH197.list(V).forEach((q,j)=>{let[x,y]=at(q);K75.D(o.glow,x,y-.1,z-.42,sz*1.9,sz*1.9,1,0,0,0,"#ffe9bf");if(skip(q))return;let m=i("si"+j,"s7"+q.k,()=>it197(q.k)),hv=V.sh&&V.f.some(p=>p.cu&&p.cu.r===q.r&&p.cu.c===q.c);m.position.set(x,y-.03*sz,z);m.rotation.set(rx,-.22+Math.sin(t*.9+j)*.1+(hv?Math.sin(t*3)*.4:0),0);m.scale.setScalar(sz*(hv?1.14:1))})}
function Rshop(e,t,o,V,A,a,BL,model,i,cam,P){let S=SH197,G=S.geo(),H=V.sh,D=Math.max(G.D,2*G.HW/(.6115*a)),I=K75.I,gl=(x,y,z,s,c)=>K75.D(o.glow,x,y,z,s,1,s,0,0,0,c),h1=it=>it;
 cam.position.set(0,S.Y,D);cam.lookAt(0,S.Y,0);o.s.background.set("#e9c9c4");o.s.fog.color.set("#e9c9c4");o.s.fog.near=90;o.s.fog.far=200;o.l.position.set(-5,15,17);o.l.target.position.set(0,2,0);o.l.target.updateMatrixWorld();
 {let m=i("lf7","lf197",()=>I(lf197()));m.position.set(G.XS-.3,0,0);m.scale.set((G.HW+G.XS-.1)/10,1,1);m.castShadow=!1}
 {let m=i("sf7","sf"+G.cw.toFixed(2),()=>I(shf197(G.cw,G.ch)));m.position.set(G.x0,G.y0,0);m.castShadow=!1}
 for(let c=0;c<5;c++)for(let r=0;r<4;r++)put76(BL,G.x0+(c+.5)*G.cw,G.y0+(r+1)*G.ch-.16,.5,.07,"#ffd98a",0,.07);
 let sz=Math.min(G.cw*.8,G.ch*.84);its197(e,t,o,V,i,q=>S.at(G,q),sz,.35,q=>H.dg.some(d=>d.k===q.k&&d.mv&&!d.p)||H.fly.some(f=>f.k===q.k));
 // in the hand, a little above the fingertip, and bigger near somebody
 H.dg.forEach((d,j)=>{if(!d.k||!d.mv)return;let z=5,[x,y]=S.hold(G,d),m=i("dg"+j,"s7"+d.k,()=>it197(d.k));d.sz=(d.sz||1)+((d.to?1.25:1.05)-(d.sz||1))*.25;m.position.set(x,y,z);m.rotation.set(.1,Math.sin(t*4)*.2,Math.sin(t*6)*.08);m.scale.setScalar(sz*d.sz);for(let q=0;q<4;q++)K75.D(o.star,x+Math.cos(t*3+q*1.57)*sz*.75,y+Math.sin(t*3+q*1.57)*sz*.65,z,.3,.3,.3,0,t*4+q,0)});
 H.fly.forEach((f,j)=>{let q=S.list(V).find(q=>q.k===f.k);if(!q)return;let[x,y]=S.wp(G,f.x,f.y,5),[a1,b]=S.at(G,q),k=f.t*f.t*(3-2*f.t),m=i("fl"+j,"s7"+f.k,()=>it197(f.k));m.position.set(x+(a1-x)*k,y+(b-y)*k+Math.sin(k*P)*.6,5+(.35-5)*k);m.rotation.set(.1,k*P*2,0);m.scale.setScalar(sz)});
 // nobody has dragged yet: one piece shows the way, again and again
 V.de=null;let L=[...V.f,...V.hp];if(!H.use&&!H.dg.length&&H.t>1.2&&L[0]&&V.ph==="go"){let q=S.list(V)[6],c=(H.t-1.2)%3.4,k=Math.min(1,Math.max(0,(c-.5)/1.5));k=k*k*(3-2*k);let[x,y]=S.at(G,q),p=L[0],F=(G.D-4.3)/(G.D-p.z),x1=p.x*F,y1=S.Y+(p.y+V.M7*.75-S.Y)*F,X=x+(x1-x)*k,Y=y+(y1-y)*k+Math.sin(k*P)*.5;if(c<2.7){V.de=[X,Y,4.4];let m=i("dem","s7"+q.k,()=>it197(q.k));m.position.set(X,Y,4.3);m.rotation.set(.1,0,0);m.scale.setScalar(sz*.95*Math.min(1,(2.7-c)*4,c*4+.01))}}
 L.forEach((p,g)=>{let M=V.M7||3,pd=i("pd"+g,"pod197",()=>I(pod197()));pd.position.set(p.x,p.y,p.z);pd.scale.set(M*.42,1,M*.42);gl(p.x,p.y+.06,p.z,M*(p.h9?1.7:1.15),p.h9?"#ffe04d":p.col||"#ffd98a");let m=model(g,p,M*(p.h9?1.05:1),p.x,p.y,p.z,p.ch>0||p.h9?{cheer:1}:{idle:1});dress156(m,p.wr||{});if(p.spin>0)m.o.rotation.y=m.yaw+(1-p.spin/.4)*P*2})}
// the same shelf in the castle's closet, a bit smaller, and a light on the floor in front of it
function Rwd197(e,t,o,V,i,BL,P){let cw=2,ch=1.5,I=K75.I,m=i("sfw","sfw197",()=>I(shf197(cw,ch)));m.position.set(-5,.35,-4.95);V.g5||="g";its197(e,t,o,V,i,q=>[-5+(q.c+.5)*cw,.35+(3-q.r+.5)*ch],1.2,-4.6,()=>0,-.25);let p=i("wdr","wdr197",()=>I([K75.C("#fffaf2",0,.03,0,1.45,1.45,.08),K75.N(g197,0,.09,0,1.38,.08,[P/2,0,0]),K75.C("#f2b8c6",0,.06,0,1.2,1.2,.07)]));p.position.set(0,0,-3);K75.D(o.glow,0,.2,-3,4.4+Math.sin(t*3)*.5,1,4.4,0,0,0,"#ffe04d")}
