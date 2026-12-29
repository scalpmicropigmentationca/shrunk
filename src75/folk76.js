/* ---- FLYING: the tiny knitted folk who live on the islands. They pop out of their front door when the plane comes near, then wave, dance, hoop, jump and play catch. One rows a boat past the beach. Nothing to hit, nothing to lose ---- */
var LK76=[["#ffd9b8","#5a3a2a","#ff5f7a","#4d7fd9"],["#8a5a3c","#2a1a2c","#ffd23d","#3fa88f"],["#f2c08f","#2a1a2c","#5fc8ff","#ff8a4d"],["#c98a5e","#6a3a1a","#8fe07a","#8a5cff"],["#ffe3cc","#ff9a3d","#b48aff","#ff5f9d"],["#6a4230","#1a1220","#ff8fb8","#ffd23d"]],
 /* legs a,b swing; arms c,d open sideways from hanging (0) to straight up (3.1) */
 folk76=(k,ps)=>{let[s,h,c,b]=LK76[k],[la,lb,aa,ab,ln=0,fw=0]=ps,g=[u(c,0,.52,0,.23,.27,.19),u(b,0,.33,0,.2,.12,.17),u(s,0,.98,0,.26,.25,.25),u(h,0,1.08,-.05,.275,.21,.255),
  ...[-1,1].flatMap(q=>{let a=q<0?aa:ab,l=q<0?la:lb,x=Math.sin(a)*q,y=-Math.cos(a);return[u("#2a1a2c",q*.09,.99,.235,.03,.04,.02),u("#ff9fb0",q*.16,.91,.2,.045,.03,.02),
   C(c,q*.19+x*.13,.64+y*.13,fw*.13,.065,.065,.28,[fw?-1.35*fw:0,0,q*a]),u(s,q*.19+x*(fw?.02:.31),.64+y*(fw?.05:.31),fw*.3,.075),
   C(b,q*.1,.19,l*.09,.075,.075,.3,[-l*.6,0,0]),u("#fff6e6",q*.1,.05,l*.19+.03,.09,.06,.12)]})];
  if(k%3===0)g.push(u(h,-.24,.98,-.08,.09,.14,.09),u(h,.24,.98,-.08,.09,.14,.09));if(k%3===1)g.push(C(c,0,1.22,0,.2,.24,.14),C(c,0,1.16,0,.36,.36,.04));if(k%3===2)g.push(u(h,0,1.32,-.04,.12));
  return ln?g.map(q=>q.rotateZ(ln)):g},
 PO76={w0:[1,-1,.5,.5],w1:[-1,1,.5,.5],v0:[0,0,.35,2.45],v1:[0,0,.35,3],y0:[0,0,2.4,2.4],y1:[0,0,3,3],d0:[.8,0,2.8,1.2,.16],d1:[0,0,1.6,1.6],d2:[0,.8,1.2,2.8,-.16],j0:[0,0,.3,.3],j1:[0,0,2.7,2.7],h0:[0,0,1.6,1.6,.07],h1:[0,0,1.6,1.6,-.07],t0:[0,0,.6,.6,0,1],t1:[0,0,2.7,2.7],r0:[0,0,.3,.3,0,1],r1:[0,0,1,1,0,1]},
 boat76=()=>I([u("#e0503f",0,.12,0,.62,.36,1.15),u("#fff1dc",0,.34,0,.5,.18,.98),N("#fff6e6",0,.34,0,.56,.07,[P/2,0,0]).scale(1,1,1.85),w("#c98a5e",0,.42,-.1,.9,.08,.26,[0,0,0],.03),w("#c98a5e",0,.42,.55,.7,.08,.2,[0,0,0],.03)]),
 oar76=()=>I([C("#c98a5e",.55,0,0,.04,.04,1.2,[0,0,P/2]),u("#ffd23d",1.2,0,0,.24,.05,.14)]);
/* the clear bits of grass on one island, and the longest open stretch of water beside it. Worked out once */
function plan76(o,g,f){if(g.f76)return g.f76;let R=g.r75,hx=At(f,2)-.5,ob=[];for(let x=0;x<7;x++){let a=x*.9+f;ob.push([Math.cos(a)*R*.8,Math.sin(a)*R*.74,.75])}for(let x=0;x<3;x++)ob.push([Math.cos(x*2.1+f)*R*.45,1+Math.sin(x*2.1+f)*R*.3,.7]);
 let D0=[hx,.55],sg=(a,b,p)=>{let X=b[0]-a[0],Y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*X+(p[1]-a[1])*Y)/(X*X+Y*Y||1)));return Math.hypot(a[0]+X*t-p[0],a[1]+Y*t-p[1])},S=[];
 for(let j=0;j<3;j++){let b=null,m=-1e9;for(let z=1;z<R*1.05;z+=.25)for(let x=-R*.95;x<=R*.95;x+=.25){if(Math.hypot(x,z)>R*1.02)continue;let q=[x,z],v=Math.min(.55,...ob.map(p=>Math.hypot(x-p[0],z-p[1])-p[2]))*3+Math.min(.1,...ob.map(p=>sg(D0,q,p)-p[2]*.7))*2+Math.min(2.5,...S.map(p=>Math.hypot(x-p[0],z-p[1])))*2-Math.hypot(x-hx,z-1.8)*.12;if(v>m){m=v;b=q}}S.push(b)}
 let br=R*1.36+1.25,ok=a=>o.isl.every(q=>{if(q===g)return 1;let dz=(q.z0-g.z0+165)%110-55;return Math.hypot(g.x0+Math.cos(a)*br-q.x0,Math.sin(a)*br-dz)>q.r75*1.36+1.1}),L=[],c=[];for(let i=0;i<96;i++){let a=i*P/48;if(ok(a)){c.push(a);if(c.length>L.length)L=[...c];if(c.length>47)break}else c=[]}
 return g.f76={d0:D0,S,br,a:L.length>5?[L[0],L[L.length-1]]:null,t:0}}
function folk77(o,e,n,l){let dt=Math.min(.05,Math.max(0,n-(o.n76??n)));o.n76=n;o.isl.forEach((g,f)=>{let F=plan76(o,g,f),X=g.position.x,Zz=g.position.z;if(Zz<-30||Zz>13){F.t=0;return}F.t+=dt;
 let near=Math.hypot(e.p.x-X,e.p.z-Zz)<g.r75+1.6;
 for(let j=0;j<3;j++){let T=F.t-.5-j*.75;if(T<0)continue;let k=(f+j*2)%6,[x1,z1]=F.S[j],[x0,z0]=F.d0,W=Math.max(.8,Math.hypot(x1-x0,z1-z0)/1.7),u1=Math.min(1,T/W),x=x0+(x1-x0)*u1,z=z0+(z1-z0)*u1,ry=.15*(j-1),y=0,ps,s=Math.min(1,T*4);
  if(u1<1){ps="w"+Math.floor(n*7+j)%2;ry=Math.atan2(x1-x0,z1-z0);y=Math.abs(Math.sin(n*11+j))*.07}
  else{let a=near?9:T-W<1.6?0:Math.floor((T-W-1.6)/4.2+f+j*2)%5;
   if(a===9){ps="y"+Math.floor(n*7+j)%2;y=Math.abs(Math.sin(n*9+j))*.35}
   else if(a===0)ps="v"+Math.floor(n*6+j)%2;
   else if(a===1){let b=Math.floor(n*5+j)%4;ps=["d0","d1","d2","d1"][b];y=Math.abs(Math.sin(n*P*2.5+j))*.13;ry+=Math.sin(n*2.5+j)*.6}
   else if(a===2){let b=Math.abs(Math.sin(n*5+j));ps=b>.45?"j1":"j0";y=b*.42}
   else if(a===3){ps="h"+Math.floor(n*6)%2;let h=l("fh"+f+j,"hoop"+k%3,()=>I([N(["#ff5f9d","#5fe0ff","#ffd23d"][k%3],0,0,0,.42,.05,[P/2,0,0]),N("#fff6e6",0,.03,0,.42,.025,[P/2,0,0])]));h.position.set(X+x+Math.cos(n*9)*.1,-6.35+.5,Zz+z+Math.sin(n*9)*.1);h.rotation.set(Math.sin(n*9)*.18,n*9,Math.cos(n*9)*.18)}
   else{let b=(n*.75+j*.37)%1,B=Math.sin(b*P);ps=b>.12&&b<.88?"t1":"t0";D(o.dot,X+x,-6.35+1.25+B*1.5,Zz+z+.12,.2,.2,.2,0,0,0,["#ff5f7a","#5fc8ff","#ffd23d"][j])}}
  let m=l("fk"+f+j,"fk"+k+ps,()=>I(folk76(k,PO76[ps])));m.position.set(X+x,-6.35+y,Zz+z);m.rotation.set(-.3,ry,0,"YXZ");m.scale.setScalar(1.12*s)}
 /* the rower goes up and down the open water, one stroke at a time, and looks up to wave when you pass */
 if(F.a){let[a0,a1]=F.a,w0=.5*(1-Math.cos(n*.16+f*1.3)),a=a0+(a1-a0)*w0,dr=Math.sin(n*.16+f*1.3)>=0?1:-1,x=X+Math.cos(a)*F.br,z=Zz+Math.sin(a)*F.br,ry=dr>0?-a:P-a,st=n*3.2+f,wv=near||Math.sin(n*.5+f*2)>.8,b=-6.98+Math.sin(n*1.7+f)*.05,k=(f+3)%6,
  m=l("bt"+f,"boat76",boat76);m.position.set(x,b,z);m.rotation.set(Math.sin(st)*.05,ry,Math.sin(n*1.3+f)*.06,"YXZ");
  let c=l("bf"+f,"fk"+k+(wv?"v"+Math.floor(n*6)%2:"r"+(Math.sin(st)>0?1:0)),()=>I(folk76(k,PO76[wv?"v"+Math.floor(n*6)%2:"r"+(Math.sin(st)>0?1:0)])));c.position.set(x,b+.16,z);c.rotation.set(wv?0:Math.sin(st)*.2,ry,0,"YXZ");c.scale.setScalar(1.05);
  for(let q of[-1,1]){let r=l("oa"+f+q,"oar76",oar76);r.position.set(x+Math.cos(ry)*q*.42,b+.5,z-Math.sin(ry)*q*.42);r.rotation.set(0,ry+(q<0?P:0)+(wv?0:Math.cos(st)*.5*q),-.3+(wv?.2:Math.sin(st)*.24),"YXZ")}
  for(let q=1;q<4;q++)D(o.puff,x-Math.sin(ry)*(.9+q*.4),-6.95,z-Math.cos(ry)*(.9+q*.4),.17-q*.035)}})}
