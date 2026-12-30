/* ---- Yarn Pop and Button Swap, in wool: six yarn balls, six sewing buttons, a hill at sunset and a sewing table ---- */
{let u=K75.u,w=K75.w,C=K75.C,N=K75.N,P=K75.P,I=K75.I,at=K75.at,T=K75.Nt,
 YB=[["#ff5f7a","#ff9fb0"],["#3f9bff","#9fd0ff"],["#ffc21f","#ffe89a"],["#46c26a","#a5eab0"],["#9a5cf0","#cfb0ff"],["#ff8a2e","#ffc79a"]],
 // every color is wound its own way, so you can also tell them apart by the stripes
 yb=(a,b,i)=>[u(a,0,1,0,1,1,1),...[-.5,-.17,.17,.5].map(q=>N(b,Math.cos(i*.52+P/2)*q,1+Math.sin(i*.52+P/2)*q,0,Math.sqrt(1.03-q*q),.055,[0,P/2,i*.52,"YXZ"])),...[-.3,.12].map(q=>N(b,q,1,.05,Math.sqrt(1.02-q*q),.05,[0,P/2-.2,0]))];
 YB.forEach(([a,b],i)=>{T["y9"+i]=()=>I([u(a,0,1,0,1,1,1),...[-.62,-.31,0,.31,.62].map(q=>{let g=N(b,0,0,q,Math.sqrt(1.02-q*q),.06);g.rotateY(.95);g.rotateZ(i*.55);g.translate(0,1,0);return g})])});
 T.y9r=()=>I([u("#ffffff",0,1,0,1,1,1),...[-.66,-.4,-.13,.13,.4,.66].map((q,i)=>{let g=N(YB[[0,5,2,3,1,4][i]][0],0,0,q,Math.sqrt(1.03-q*q),.13);g.rotateY(.95);g.rotateZ(.5);g.translate(0,1,0);return g})]);
 let disc=(c,r,h=.34,z=0,s=1)=>{let g=C(c,0,0,0,r,r,h);g.rotateX(P/2);g.scale(s,1,1);g.translate(0,1,z);return g},hole=(L,c="#4a2a4a")=>L.map(([x,y])=>{let g=C(c,0,0,0,.11,.11,.1);g.rotateX(P/2);g.translate(x,1+y,.24);return g}),H4=[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]],H2=[[-.2,0],[.2,0]];
 T.z90=()=>I([disc("#ff4f6d",.95),N("#ff8fa3",0,1,.17,.78,.12),...hole(H4)]);
 T.z91=()=>I([w("#3f9bff",0,1,0,1.6,1.6,.36,[0,0,0],.3),w("#8cc6ff",0,1,.16,1.16,1.16,.12,[0,0,0],.2),...hole(H4)]);
 T.z92=()=>I([at("#ffc21f",0,1,0,1.12),disc("#ffe48a",.44,.2,.2),...hole(H2.map(([x,y])=>[x*.8,y]).map(q=>q)).map(g=>g.translate(0,0,.1))]);
 T.z93=()=>I([w("#3fbf6a",0,1,0,1.36,1.36,.36,[0,0,P/4],.16),w("#97e6a8",0,1,.16,.94,.94,.12,[0,0,P/4],.12),...hole(H2)]);
 T.z94=()=>I([...Array.from({length:6},(_,i)=>u("#9a5cf0",Math.cos(i*1.047)*.58,1+Math.sin(i*1.047)*.58,0,.42,.42,.2)),disc("#d9c0ff",.46,.44),...hole(H2)]);
 T.z95=()=>I([u("#ff8a2e",-.42,1.3,0,.52,.5,.2),u("#ff8a2e",.42,1.3,0,.52,.5,.2),w("#ff8a2e",0,1.02,0,1.06,1.06,.36,[0,0,P/4],.2),u("#ffc79a",-.42,1.38,.14,.26,.2,.1),...hole([[-.2,.12],[.2,.12]])]);
 T.z9r=()=>I([disc("#fff6e6",.98,.3),...YB.map(([a],i)=>u(a,Math.cos(i*1.047+.5)*.62,1+Math.sin(i*1.047+.5)*.62,.14,.3,.3,.16)),disc("#fff6e6",.36,.5),...hole(H2,"#c050a0").map(g=>g.translate(0,0,.06))]);
 T.x9pop=()=>I([u("#ff5f7a",-.5,.7,.1,.62),u("#3f9bff",.55,.7,.1,.62),u("#ffc21f",0,1.6,0,.62),...[[-.5,.7,"#ff9fb0"],[.55,.7,"#9fd0ff"],[0,1.6,"#ffe89a"]].flatMap(([x,y,c])=>[N(c,x,y,.1,.62,.05,[.6,.3,0]),N(c,x,y,.1,.62,.05,[.2,-.5,.4])])]);
 T.x9swp=T.z94}
function B91(e,g,t){let V=e.vs,n=l=>t(K75.I(l),K75.O.toy,0,0,0,1,0),pop=V.kd==="pop",C=["#ff7fa8","#ffb02e","#5fd08a","#5fb4ff","#b48aff"],s=sky75(new K75.le(230,100),...(pop?["#8a7bf0","#f2a8d8","#ffe0c8"]:["#5fc4c8","#a8e6dc","#fff2d8"]),0);s.position.set(0,12,-46);g.add(s);
 n([[-26,20,1],[-8,24,.8],[14,22,1.1],[32,18,.9]].flatMap(([x,y,r])=>[K75.u("#fffaf4",x,y,-40,5*r,2.4*r,1.6),K75.u("#fffaf4",x+3.6*r,y-.5,-39.5,3.4*r,1.8*r,1.5),K75.u("#fffaf4",x-3.7*r,y-.6,-39.5,3.2*r,1.7*r,1.5)]));
 if(pop)n([K75.u("#7fcf9a",0,-9,-6,34,9.4,16),K75.u("#5fb98a",-22,-6,-22,18,12,8),K75.u("#6cc492",24,-6,-24,20,13,8),...Array.from({length:12},(_,i)=>{let x=(i-5.5)*4.4,z=-9-(i%3)*2.4;return[K75.u(C[i%5],x,1.2,z,1.5),K75.N("#fff6e6",x,1.2,z,1.5,.09,[.6,i,0]),K75.N("#fff6e6",x,1.2,z,1.5,.09,[1.4,i,0])]}).flat()]);
 else n([K75.w("#f0c090",0,-1,-3,90,2,26,[0,0,0],.4),...Array.from({length:14},(_,i)=>K75.w(C[i%5],(i-6.5)*4.6,.06,4,4.5,.12,4.4,[0,0,0],.05)),...[-15,-9,9,15].flatMap((x,i)=>[K75.C("#fff1dc",x,.3,-7,1.8,1.8,.5),K75.C(C[i],x,1.9,-7,1.4,1.4,2.8),...[0,1,2,3].map(j=>K75.N("#ffffff",x,.9+j*.62,-7,1.42,.07,[K75.P/2,0,0])),K75.C("#fff1dc",x,3.5,-7,1.8,1.8,.5)])])}
function R91(e,t,o,V,A,a,BL,model,i,cam,P){let d=Math.max(20,16/(.6115*a)),hw=.31*d*a;cam.position.set(Math.sin(t*.13)*.2,5.4,d);cam.lookAt(0,3.2,0);o.l.position.set(-8,18,11);o.l.target.position.set(0,0,0);o.l.target.updateMatrixWorld();
 A.forEach((p,g)=>{let q=g%2?1:-1,x=q*(a>1.3?hw*.8+(g>>1)*1.5:hw*.6);model(g,p,a>1.3?2.5:1.8,x,p.y,1.2-(g>>1)*1.5,p.ch>0?{cheer:1}:{idle:1})})}
