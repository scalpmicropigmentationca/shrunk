// ======== GIANT DINOSAURS, in wool (Joe, 1 Jan 2027: "We need dinosaurs giant ones on the map moving around too")
// a round tube along a bent line, the same left and right: [forward, up, half thickness, half width]. Smooth between the points
var tb190=(c,S,k=1,n=18)=>{let Q=[],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),F=S.map(q=>[q[0],q[1],q[2],q[3]??q[2]]);for(let i=0;i<F.length-1;i++)for(let j=0;j<4;j++)Q.push([0,1,2,3].map(m=>cr(F[Math.max(0,i-1)][m],F[i][m],F[i+1][m],F[Math.min(F.length-1,i+2)][m],j/4)));Q.push(F.at(-1));
 let g=new(Object.getPrototypeOf(K75.le)),A=new K75.le(1,1).attributes.position.constructor,p=[],u=[],ix=[],m=Q.length,ln=0;
 for(let i=0;i<m;i++){let a=Q[Math.max(0,i-1)],b=Q[Math.min(m-1,i+1)],z=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(z,y)||1,[qz,qy,r,w]=Q[i];r=Math.max(.02,r);w=Math.max(.02,w);z/=l;y/=l;if(i)ln+=Math.hypot(qz-Q[i-1][0],qy-Q[i-1][1]);for(let j=0;j<=n;j++){let t=j/n*2*Math.PI,C=Math.cos(t),N=Math.sin(t);p.push(w*C,qy+r*N*z,qz-r*N*y);u.push(j/n*Math.round(26*k)*.06,ln*2.2*.06)}}
 for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){let a=i*(n+1)+j,b=a+1,d=a+n+1,e=d+1;ix.push(a,b,d,b,e,d)}
 for(let[i,f]of[[0,1],[m-1,0]]){let o=p.length/3;p.push(0,Q[i][1],Q[i][0]);u.push(0,0);for(let j=0;j<n;j++){let q=i*(n+1)+j;f?ix.push(o,q+1,q):ix.push(o,q,q+1)}}
 g.setAttribute("position",new A(p,3));g.setAttribute("uv",new A(u,2));g.setIndex(ix);g.computeVertexNormals();return K75.nt(g,c)},
 // the lighter tummy: the same line, a little lower and slimmer
 tm190=(c,S,k,d=.13)=>tb190(c,S.map(([z,y,r,w=r])=>[z,y-r*d,r*.93,w*.9]),k),
 // a soft leg that hangs from its hip
 lg190=(c,toe,h,r,f=1.2)=>[so84(c,0,-r*.1,0,r*1.12,r*1.3,r*1.25),K75.C(c,0,-h*.5,0,r,r*.82,h*.9),so84(c,0,-h+r*.5,r*.22,r*f,r*.62,r*f*1.1),...[-1,0,1].map(i=>so84(toe,i*r*.62,-h+r*.34,r*(1.34-Math.abs(i)*.2)*f*.98,r*.25,r*.27,r*.2))],
 // a big friendly face: eyes, shine, cheeks, smile
 fa190=(x,y,z,s,ch=[x*1.1,y-.95*s,z+.35*s])=>[-1,1].flatMap(q=>[so84("#2a1a2c",q*x,y,z,.3*s,.46*s,.46*s),so84("#ffffff",q*(x+.2*s),y+.18*s,z+.2*s,.12*s,.16*s,.16*s),so84("#ff9fb8",q*ch[0],ch[1],ch[2],.16*s,.28*s,.34*s)]),
 sp190=(c,L)=>L.flatMap(([x,y,z,s])=>[-1,1].map(q=>so84(c,q*x,y,z,.24*s,s,s))),
 mv190=(L,y,z,x=0)=>L.map(g=>g.translate(x,y,z)),
 // body, then the parts that move: [what, where it hangs (x, up, forward), its wool, when it steps]
 DN190=[
 // ---- the long neck. Its front legs are longer than its back legs
 ()=>{let c="#62c3dc",b="#fff1d2",d="#3f9fc4",B=[[-5.6,6.5,1.1],[-3.8,7.4,2.5,2.5],[-.6,8.3,3.05,3],[2.4,9.2,2.75,2.6],[4.4,10.4,1.7,1.6],[5.2,11.1,1.1]],Nk=[[-1.4,-1.1,1.7,1.65],[0,.6,1.45],[1.5,3.1,1.12],[2.6,6,.92],[3.5,8.6,.84],[4.4,9.8,.8]];
  return{b:[tb190(c,B,1.6),tm190(b,B,1.5),...sp190(d,[[2.55,9.4,-.8,.62],[2.2,10.2,.9,.45],[2.5,8.4,-2.6,.5],[2.35,9.9,2.3,.5]])],p:[
   ["n",[0,10.2,4.1],[tb190(c,Nk,1),tm190(b,Nk,.9,.16),...sp190(d,[[1.12,3.2,1.25,.3],[.92,5.4,2.2,.24],[1.34,1,.1,.36]]),so84(c,0,10.25,4.9,1.25,1.15,1.5),so84(c,0,9.85,6.2,1.02,.78,1.15),so84(b,0,9.5,6.1,.94,.55,1.1),so84(c,0,11.25,4.75,.5,.42,.6),...[-1,1].map(q=>so84("#2f7f9f",q*.34,10.2,7.12,.1,.13,.1)),...fa190(1.06,10.65,5.3,.95,[.98,9.85,6])]],
   ["t",[0,6.7,-4.6],[tb190(c,[[1,.1,1.6,1.7],[-1,-.2,1.35],[-3.4,-1.2,.95],[-6,-2.6,.6],[-8.8,-3.5,.34],[-10.8,-3.4,.16]],1)]],
   ["l",[-1.75,7.9,2.7],lg190(c,b,7.9,1.05),0],["l",[1.75,7.9,2.7],lg190(c,b,7.9,1.05),.5],["l",[-1.75,6.5,-3],lg190(c,b,6.5,1.12),.5],["l",[1.75,6.5,-3],lg190(c,b,6.5,1.12),0]]}},
 // ---- three horns
 ()=>{let c="#ff9a5a",b="#fff1d2",d="#e8743a",f="#ff7fa8",B=[[-4.6,3.7,.7],[-3.6,4.1,1.9,1.9],[-1.2,4.7,2.5,2.55],[1.4,4.6,2.35,2.4],[3.2,4.4,1.6,1.7],[4,4.3,1]];
  return{b:[tb190(c,B,1.4),tm190(b,B,1.3),...sp190(d,[[2.2,5.9,-1.1,.55],[1.9,6.1,.5,.38],[2.05,5.6,-2.5,.4]])],p:[
   ["n",[0,4.6,3.2],[so84(f,0,1.5,.25,2.9,2.55,.55,[-.34,0,0]),so84("#ffd0de",0,1.35,.55,2.2,1.9,.42,[-.34,0,0]),...Array.from({length:9},(_,i)=>{let a=-.25+i/8*3.64;return so84("#ffe08a",Math.cos(a)*2.85,1.5+Math.sin(a)*2.4,.2-Math.sin(a)*.8,.42)}),so84(c,0,.1,1.7,1.55,1.4,1.75),so84(c,0,-.35,3,1.05,.95,1.05),so84("#ffcf7a",0,-.45,3.75,.62,.75,.6),so84(b,0,-.95,2.5,1.1,.5,1.4),...[-1,1].flatMap(q=>[K75.$("#fffaf0",q*.95,2.05,2.5,.4,2.5,[.85,0,-q*.16]),so84(c,q*.92,1.2,1.85,.52,.42,.52)]),K75.$("#fffaf0",0,.9,3.5,.34,1.1,[.6,0,0]),...fa190(1.4,.4,2.3,.9,[1.25,-.42,2.75])]],
   ["t",[0,4,-4],[tb190(c,[[.8,.1,1.1,1.2],[-.8,-.3,.95],[-2.6,-1,.55],[-4.2,-1.3,.2]],.9)]],
   ["l",[-1.55,3.5,1.9],lg190(c,b,3.5,.85),0],["l",[1.55,3.5,1.9],lg190(c,b,3.5,.85),.5],["l",[-1.6,3.6,-2.5],lg190(c,b,3.6,.95),.5],["l",[1.6,3.6,-2.5],lg190(c,b,3.6,.95),0]]}},
 // ---- plates on its back
 ()=>{let c="#86cf74",b="#fff6d8",d="#5fae58",B=[[-4.6,4.3,.9],[-3,5.3,2.1,1.9],[-.6,5.9,2.6,2.35],[1.9,5,2.1,1.95],[3.7,3.8,1.2],[4.5,3.3,.8]],top=[[3.9,4.9,.75],[2.5,6.9,1.05],[.9,8.15,1.4],[-.9,8.45,1.6],[-2.6,7.55,1.35],[-4.1,5.9,1]];
  return{b:[tb190(c,B,1.4),tm190(b,B,1.3),...top.flatMap(([z,y,s],i)=>{let x=(i%2?1:-1)*.42,C=i%2?"#ffd23d":"#ff8fb8";return[so84(C,x,y+s*.55,z,.26,s*1.15,s*.95),so84("#fff6e6",x,y+s*.55,z,.3,s*.62,s*.5)]}),...sp190(d,[[2.15,6.4,-.8,.5],[1.85,6,1,.36],[1.9,6.3,-2.4,.38]])],p:[
   ["n",[0,3.7,3.8],[tb190(c,[[-.9,0,1.15],[.5,-.1,.95],[1.8,-.05,.85]],.8),so84(c,0,.05,2.5,1.02,.95,1.25),so84(c,0,-.18,3.5,.78,.62,.85),so84(b,0,-.5,3,.76,.45,1.15),...[-1,1].map(q=>so84(d,q*.26,.1,4.24,.08,.1,.08)),...fa190(.88,.38,2.85,.78,[.82,-.25,3.3])]],
   ["t",[0,4.5,-4],[tb190(c,[[.9,.1,1.2],[-.9,-.3,1],[-3,-1.1,.65],[-5,-1.4,.38],[-6.4,-1.2,.2]],.9),so84("#ff8fb8",0,.95,-1.3,.24,.8,.65),so84("#ffd23d",0,0,-2.9,.2,.6,.5),...[-1,1].flatMap(q=>[-4.6,-5.7].map(z=>K75.$("#fffaf0",q*.75,-.75,z,.22,1.3,[-.3,0,-q*.95])))]],
   ["l",[-1.3,3,2.2],lg190(c,b,3,.72),0],["l",[1.3,3,2.2],lg190(c,b,3,.72),.5],["l",[-1.4,4.2,-2.2],lg190(c,b,4.2,.95),.5],["l",[1.4,4.2,-2.2],lg190(c,b,4.2,.95),0]]}},
 // ---- the king with the little arms, two fingers on each hand. He only ever smiles
 ()=>{let c="#a98af2",b="#fff1dc",d="#8463dc",B=[[-3.6,6.2,1.2],[-2.2,6.8,2.1,2],[0,7.5,2.4,2.25],[1.9,8.6,2,1.9],[3,9.8,1.35],[3.5,10.5,1]];
  return{b:[tb190(c,B,1.3),tm190(b,B,1.2,.15),...sp190(d,[[1.95,8.4,-.4,.45],[1.75,8.5,-1.7,.36],[1.7,9.6,1.2,.34]]),...[-1,1].flatMap(q=>[so84(c,q*1.75,8,2.9,.42,.5,.85,[.5,0,0]),so84(c,q*1.72,7.45,3.55,.3,.5,.34),...[-.16,.16].map(o=>so84(b,q*(1.72+o),7,3.75,.12,.22,.13))])],p:[
   ["n",[0,10,2.9],[tb190(c,[[-.7,-.8,1.45],[.1,.5,1.4],[.9,1.6,1.3]],.8),so84(c,0,2.35,1.6,1.75,1.55,1.75),so84(c,0,2.05,3.4,1.5,1.05,1.75),so84(b,0,1.3,3,1.42,.72,1.9),K75.N("#7a4f9f",0,1.72,3.35,1.44,.075,[Math.PI/2,0,0],Math.PI).scale(1,1,1),...[-1,1].map(q=>so84(d,q*.5,2.55,4.92,.13,.16,.12)),...[-1,1].map(q=>so84(d,q*.85,3.6,1.9,.55,.25,.6)),...[[0,4,.9,.42],[0,3.5,-.1,.38]].map(([x,y,z,s])=>so84("#ffd23d",x,y,z,.22,s*1.3,s)),...fa190(1.46,2.85,2.4,1.05,[1.45,1.95,3.2])]],
   ["t",[0,6.3,-2.8],[tb190(c,[[1,.2,1.6,1.5],[-1,0,1.35],[-3.4,-.4,.95],[-5.8,-.6,.55],[-7.8,-.3,.22]],.9)]],
   ["l",[-1.45,6.2,-.5],[so84(c,-.25,-.7,.1,1.05,1.9,1.45),...lg190(c,b,6.2,.82,1.35)],0],["l",[1.45,6.2,-.5],[so84(c,.25,-.7,.1,1.05,1.9,1.45),...lg190(c,b,6.2,.82,1.35)],.5]]}}],
 G190=DN190.map(()=>null),
 // everything in one piece, standing still: the picture on the map
 st190=i=>{let M=DN190[i]();return[...M.b,...M.p.flatMap(([,p,g])=>mv190(g,p[1],p[2],p[0]))]},
 db190=[0,1,2,3].map(i=>()=>{let M=DN190[i]();G190[i]=M.p.map(([k,p,g,o])=>({k,p,o:o||0,g:K75.I(g)}));return M.b});
function mk190(z,v){z.d=G190[v.k-7].map(q=>{let m=new K75.Z(q.g,K75.O.toy);m.position.set(...q.p);m.castShadow=m.receiveShadow=!0;m.frustumCulled=!1;z.b.add(m);return[m,q]})}
// walk: legs swing two and two, the head nods along, the tail sways. Standing: it breathes, looks around and bends down to say hello
function an190(z,v,t){let fu=v.lu||0;if(fu)z.b.translateZ(fu*2.2);let K=RK137x[v.k-7],w=(v.wh||0)/K.st*6.283,a=Math.min(1,(v.sp||0)/2.2),hi=v.hi||0,o=v.k*1.7+(v.hu||0);z.b.position.y+=0;
 for(let[m,q]of z.d){if(q.k==="l"){let s=Math.sin(w+q.o*6.283);m.rotation.x=-s*K.sw*a;m.position.y=q.p[1]+Math.max(0,Math.cos(w+q.o*6.283))*.45*a}
  else if(q.k==="n"){m.rotation.x=Math.sin(w*2)*.03*a+Math.sin(t*.8+o)*.03+hi*K.bow;m.rotation.y=Math.sin(t*.45+o)*.16*(1-hi)+(v.lo||0)*hi}
  else{m.rotation.y=Math.sin(t*(1.1+a*.6)+o)*.2;m.rotation.x=Math.sin(t*.7+o)*.04}}}
// how long a step is, how far the legs swing, how deep it bows
var RK137x=[{st:9,sw:.4,bow:.42},{st:6.5,sw:.45,bow:.2},{st:6.5,sw:.42,bow:.14},{st:8.5,sw:.48,bow:.3}];
// next to a giant the picture steps back and looks up, so you see its face and not only its toes
function look190(V,cam){let b=V.lu190||0;b=b*b*(3-2*b);let p=cam.position,D=V.c.d*1.05+1,m=(cam.updateMatrixWorld(),cam.matrixWorld.elements),f=[p.x-m[8]*D,p.y-m[9]*D,p.z-m[10]*D],x=p.x-f[0],y=p.y-f[1],z=p.z-f[2],l=Math.hypot(x,y,z)||1,h=Math.hypot(x,z)||.001;V.sg190=null;if(!V.ri&&!V.mv)V.sg190=[f,p];if(b<.01)return;let a=Math.atan2(y,h),u=V.lh190||4,L=l+(l*.25+u*1.15)*b;a+=(Math.min(a,.2)-a)*b;p.set(f[0]+x/h*Math.cos(a)*L,f[1]+Math.sin(a)*L,f[2]+z/h*Math.cos(a)*L);cam.lookAt(f[0],f[1]+u*b,f[2])}
// a dinosaur between you and the picture turns into thin wool, so you never lose yourself behind it
var th190=(z,V)=>{let q=V.sg190,on=0;if(q){let[f,p]=q,o=z.b.position,dx=f[0]-p.x,dz=f[2]-p.z,l=dx*dx+dz*dz||1,t=Math.max(-.1,Math.min(1,((o.x-p.x)*dx+(o.z-p.z)*dz)/l));on=t<.8&&Math.hypot(p.x+dx*t-o.x,p.z+dz*t-o.z)<(z.th?6.4:5.6)}
 if(on!==!!z.th){z.th=on;let m=K75.O.toy;if(on){if(!K75.O.thin190){let c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;c.transparent=!0;c.opacity=.22;c.depthWrite=!1;K75.O.thin190=c}m=K75.O.thin190}z.b.material=m;for(let[c]of z.d)c.material=m}};
