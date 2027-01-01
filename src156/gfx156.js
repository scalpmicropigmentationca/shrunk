/* ---- The Costume Wall, in wool: a dressing room behind a little theater ---- */
function cz156(){let u=K75.u,w=K75.w,C=K75.C,N=K75.N,c$=K75.$,P=K75.P,at=K75.at;
 // six new pieces, sewn in this room. Our own designs, made to fit every plushie
 let L={
  zmsh:()=>[u("#d9523c",0,.34,0,.4,.24,.4),C("#fff0dc",0,.2,0,.2,.24,.1),...[[0,.54,.16],[.24,.42,.16],[-.24,.42,.16],[.2,.44,-.2],[-.18,.46,-.2],[0,.36,.38]].map(([a,b,c])=>u("#fff6e6",a,b,c,.075,.05,.075))],
  zbee:()=>[N("#3a2f2a",0,.1,0,.3,.03,[0,0,0],P),...[-1,1].flatMap(q=>[C("#3a2f2a",q*.16,.48,0,.02,.02,.3,[0,0,-q*.3]),u("#ffc93d",q*.21,.66,0,.085)]),...[-1,1].map(q=>w("#ffc93d",q*.1,.36,.06,.1,.06,.08,[0,0,0],.02))],
  zflr:()=>Array.from({length:10},(_,i)=>{let a=i*.628,X=Math.cos(a)*.25,Z=Math.sin(a)*.25;return[u(["#e58fa2","#f0c060","#fff0dc","#b79ad8","#e07a4e"][i%5],X,.27,Z,.085,.07,.085),u("#c9902f",X*1.22,.29,Z*1.22,.03)]}).flat().concat([N("#5f8a4a",0,.24,0,.25,.035,[P/2,0,0])]),
  zbow:()=>[...[-1,1].flatMap(q=>[w("#d8435f",q*.15,.33,.19,.24,.2,.08,[0,0,q*.18],.05),u("#fff6e6",q*.11,.35,.24,.028),u("#fff6e6",q*.2,.31,.24,.028)]),u("#f0788a",0,.33,.22,.06),w("#d8435f",-.05,.2,.18,.07,.18,.04,[0,0,-.25],.02),w("#d8435f",.05,.2,.18,.07,.18,.04,[0,0,.25],.02)],
  zwng:()=>[-1,1].flatMap(q=>[u("#7a5ac0",q*.34,.44,-.24,.27,.24,.035,[0,0,q*.5]),u("#3b9aa3",q*.28,.1,-.24,.2,.19,.035,[0,0,-q*.4]),u("#ffd98a",q*.36,.46,-.275,.13,.12,.025,[0,0,q*.5]),u("#f4a9b8",q*.29,.1,-.275,.09,.08,.025)]),
  zsnl:()=>[u("#c9803c",0,.2,-.3,.29,.29,.18),N("#8e5a2a",0,.2,-.42,.2,.04),N("#8e5a2a",.02,.2,-.46,.1,.035),u("#8e5a2a",.03,.2,-.49,.04),...[-1,1].map(q=>N("#eeddce",q*.13,.26,-.02,.13,.025,[0,P/2,0]))]};
 K75.Nt.x9cos=()=>K75.I([c$("#6a4585",0,1.5,0,.62,1.5),N("#ffd23d",0,.88,0,.62,.13,[P/2,0,0]),C("#6a4585",0,.78,0,1.08,1.08,.12),at("#ffd23d",0,1.35,.5,.3),u("#fff6e6",0,2.3,0,.16)]);return L}
function dress156(m,r){let f=JSON.stringify(r);if(m.cid==="w"+f)return;m.cid="w"+f;for(let c of m.cosm||[])c.parent?.remove(c);m.cosm=[];m.c156=f==="{}"?0:1;let put=(k,u)=>{let h=new K75.Jt3(K75.H["cos"+k]||(K75.H["cos"+k]=K75.I(K75.zp[k]())),K75.O.toy);h.castShadow=!0;u.add(h);m.cosm.push(h)};for(let s in r){let k=r[s];if(!K75.zp[k])continue;if(s==="g"){put(k,m.al);put(k,m.ar)}else if(s==="f"){put(k,m.ll);put(k,m.lr)}else put(k,"hep".includes(s)?m.head:m.inr)}}
var fab156=["#d58a97","#3b9aa3","#e0a63f","#8a76a8","#d9764a"],
 pch156=n=>{let P=K75.P,g=(r,h)=>{let q=new K75.fe(r,r,h,n||28);q.rotateY(n?(n%2?P:P/n):0);q.rotateX(P/2);return q};return K75.I([K75.nt(g(.82,.26),"#ffffff"),K75.nt(g(.6,.34),"#f4ece4")])};
function Bcosw(e,g,t){let P=K75.P,u=K75.u,w=K75.w,C=K75.C,N=K75.N,n=(l,x=0,y=0,z=0,s=1,r=0)=>t(K75.I(l),K75.O.toy,x,y,z,s,r),q0=K75.Yt;K75.Yt=K75.Ls;try{
 n([w("#b98a5e",0,-.5,-1,27,1,19,[0,0,0],.2),...Array.from({length:12},(_,i)=>w(i&1?"#c4976a":"#ad7e54",-12.1+i*2.2,.02,-1,2.1,.08,18.4,[0,0,0],.03))]);
 // the wall, quilted, with a warm curtain on each side
 n([w("#6a4585",0,5.4,-8.6,27,12,.6,[0,0,0],.2),...Array.from({length:9},(_,i)=>w(i&1?"#7a5596":"#5d3c78",-11.2+i*2.8,5.4,-8.3,2.5,11,.2,[0,0,0],.1)),w("#c9902f",0,10.4,-8,27,.7,.9,[0,0,0],.2),w("#8e3a2a",0,.4,-8.1,27,.9,.5,[0,0,0],.15)]);
 for(let q of[-1,1])n([...[0,1,2,3].map(i=>C(i&1?"#b4532c":"#9c4223",q*(13.3-i*.75),5.2,-7.4+i*.15,.5,.62,10.4)),N("#ffd98a",q*12.3,3.1,-7.2,1.5,.16,[P/2,0,0]),w("#8a5c3c",q*13.6,1.6,-1,.5,3.6,18,[0,0,0],.15)]);
 // bulbs along the top
 n(Array.from({length:17},(_,i)=>u("#ffe3a8",-12+i*1.5,10.4,-7.4,.24)));
 // ropes with a fat tassel, the two round mats, the star rug
 for(let[x,z]of CW156.rope)n([N("#ffd23d",x,.1,z,1.25,.13,[P/2,0,0]),C("#eeddce",x,5.3,z-1.2,.09,.09,9),u("#b4532c",x,.95,z-1.2,.34),C("#d9764a",x,.5,z-1.2,.2,.34,.7),N("#ffd23d",x,.84,z-1.2,.25,.07,[P/2,0,0])]);
 CW156.pad.forEach(([x,z],j)=>n([C(j?"#2b6a74":"#b4532c",x,.07,z,1.05,1.05,.1),N("#ffd98a",x,.13,z,.98,.09,[P/2,0,0])]));
 {let[x,z]=CW156.rug;n([C("#27507f",x,.07,z,1.75,1.75,.1),N("#eeddce",x,.13,z,1.68,.09,[P/2,0,0])]);let s=n([K75.at("#ffd23d",0,0,.05,1.15)],x,.16,z);s.rotation.x=-P/2}
 // the dress form in the middle, and things a dressing room has
 {let[x,z]=CW156.fm;n([C("#8a5c3c",x,.5,z,.12,.12,1),C("#8a5c3c",x,.08,z,.8,.9,.16),u("#eeddce",x,1.6,z,.72,.85,.58),u("#d9c4ac",x,2.45,z,.22,.22,.22),...[1.2,1.6,2].map(y=>N("#c9a88a",x,y,z,y===1.6?.7:.62,.03,[P/2,0,0]))])}
 n([w("#2b6a74",-12,.8,-4.6,1.7,1.5,2.2,[0,.1,0],.2),w("#c9902f",-12,1.5,-4.6,1.8,.3,2.3,[0,.1,0],.12),u("#d58a97",-12,1.9,-4.9,.5),u("#e0a63f",-11.7,1.8,-4.1,.42)]);
 n([w("#8a5c3c",12.1,2.3,-4.8,.3,4.2,2.6,[0,-.2,0],.15),w("#cfe6ee",11.9,2.3,-4.8,.1,3.7,2.1,[0,-.2,0],.1),...[[-.9,4.2],[.9,4.2],[0,4.5]].map(([a,b])=>u("#ffd98a",11.9,b,-4.8+a,.16))])}finally{K75.Yt=q0}}
function Rcosw(e,t,o,V,A,a,BL,model,i,cam,P){let wd=.6115*a,D=Math.max(21,13/wd*1.02),k0=V.ph==="in"?Math.max(0,1-V.T):0;k0=k0*k0*(3-2*k0);let en=V.ph==="end"?1:0;V.z156=(V.z156||0)+(en-(V.z156||0))*.04;let Z=V.z156;D=D*(1-.3*Z);cam.position.set(0,D*.55+1.2+k0*3,D*.82+k0*3+Z*1.5);cam.lookAt(0,1.2+Z*.5,-1.2+Z*2.8);
 o.l.position.set(-7,19,12);o.l.target.position.set(0,0,-1);o.l.target.updateMatrixWorld();o.s.fog.near=60;o.s.fog.far=140;let gl=(x,y,z,s,col)=>K75.D(o.glow,x,y,z,s,1,s,0,0,0,col),T=V.t5||0;
 // the wall comes down while somebody holds the rope
 let r=V.rp;r=r*r*(3-2*r);let hu=V.f;for(let q of WL156){let on=own156(q.k),g=K75.H["cw"+q.k]||(K75.H["cw"+q.k]=(()=>{let G=K75.I(K75.zp[q.k]());G.computeBoundingBox();let b=G.boundingBox,s=1/Math.max(b.max.x-b.min.x,(b.max.y-b.min.y)*.95,.01);G.userData.q156=[s,-(b.max.x+b.min.x)/2,-(b.max.y+b.min.y)/2,-(b.max.z+b.min.z)/2];return G})()),m=i("cw"+q.k,"cwm"+q.k,()=>g),[s0,cx,cy,cz]=g.userData.q156;
  let y=(q.j?3.1:5.1)*(1-r)+(q.j?2.95:3.25)*r,z=-7.5*(1-r)+q.z*r,near=r>.9&&hu.some(p=>Q156(V,p)===q),back=["cape","zwng","zsnl","fry"].includes(q.k),S=s0*(near?1.42+Math.sin(t*6)*.05:1.12),sw=Math.sin(t*1.4+q.x)*.06+(r>0&&r<1?Math.sin(t*11+q.x)*.1:0),ry=back?P:near?Math.sin(t*2)*.5:0,f=Math.cos(ry);
  m.position.set(q.x+cx*S*f,y+cy*S,z+cz*S*f);m.rotation.set(0,ry,sw);m.scale.setScalar(S);K75.tint105(m,on?"#ffffff":"#3a3a5e");m.castShadow=r>.3;
  let hg=i("hg"+q.k,"hng156",()=>K75.I([K75.C("#eeddce",0,1.5,0,.03,.03,3),K75.N("#c9902f",0,.06,0,.13,.035)]));hg.castShadow=!1;hg.position.set(q.x,y+.62,z-.05);hg.scale.set(1,1,1);
  if(on)gl(q.x,.1,r>.3?q.z:-99,near?2.6:1.5,near?"#ffe04d":"#ffc36a")}
 for(let[x,z]of CW156.rope){let h=V.hr.some(p=>Math.hypot(p.x-x,p.z-z)<1.3);gl(x,.12,z,h?5.2:3.4+Math.sin(t*3)*.5,h?"#8dff9d":"#ffd23d")}
 // the new costume grows on the dress form, seam by seam, then hops over to the wall
 {let[x,z]=CW156.fm,k=V.nk,g=K75.H["cw"+k],[s0,cx,cy,cz]=g.userData.q156,done=V.md,fly=done?Math.max(0,Math.min(1,(V.mt-3.6)/1.1)):0;if(fly<1){let m=i("nw156","nwm"+k,()=>g),wl=WL156.find(q=>q.k===k),f=fly*fly*(3-2*fly),S=s0*(1.9+(done?Math.sin(Math.min(1,V.mt*1.4)*P)*.7:0)-f*.78),y=3.05+Math.sin(t*2)*.06,ry=done?t*3*(1-f)+(["zwng","zsnl"].includes(k)?P:0):Math.sin(t*.8)*.5+(["zwng","zsnl"].includes(k)?P:0),c=Math.cos(ry),n=Math.sin(ry);m.position.set(x+(wl.x-x)*f+(cx*c+cz*n)*S,y+((wl.j?3.1:5.1)-y)*f+Math.sin(f*P)*2+cy*S,z+.1+(-7.5-z)*f+(cz*c-cx*n)*S);m.rotation.set(0,ry,0);m.scale.setScalar(S);K75.tint105(m,["#4a4a72","#85809a","#c4bcc8","#ffffff"][Math.min(3,V.st9)]);if(done)gl(x,.1,z,8+Math.sin(t*4),"#ffd23d")}}
 let q=V.sw;if(q&&!q.ok){CW156.pad.forEach(([x,z],j)=>gl(x,.14,z,q.on[j]?4.2:3+Math.sin(t*4)*.4,q.on[j]?"#8dff9d":"#ffe8b0"));
  for(let p of q.ps){let h=p.by!=null&&[...V.f,...V.hp].find(a=>a.c===p.by),X=p.x,Y=.95+Math.sin(t*2.4+p.id)*.1,Z2=p.z,ry=Math.sin(t*1.1+p.id)*.3,S=.86;if(h){X=h.x;Y=h.y+2.85;Z2=h.z+.1;S=.74;let j=q.on.findIndex(o=>o?.p===h);if(j>=0&&q.w>0){let f=Math.min(1,q.w/.55);X+=(-X)*f*.6;Y-=f*.7}}
   let m;if(V.e5){m=i("ps"+p.id,"pch156"+p.v,()=>pch156(p.v));m.rotation.set(-.28,ry,0)}else{m=i("ps"+p.id,"spl156",()=>K75.I([K75.C("#c98c5f",0,-.5,0,.5,.5,.14),K75.C("#c98c5f",0,.5,0,.5,.5,.14),K75.C("#ffffff",0,0,0,.42,.42,.9),...[-.27,-.09,.09,.27].map(y=>K75.N("#e9e2dc",0,y,0,.41,.07,[P/2,0,0]))]));m.rotation.set(.15,t*.6+p.id,.1);S*=.82;Y-=h?.1:0}
   K75.tint105(m,fab156[p.c]);m.position.set(X,Y,Z2);m.scale.setScalar(S);if(!h)gl(p.x,.1,p.z,2.9,"#ffe8b0")}}
 if(V.md&&V.mt>3&&!en){let[x,z]=CW156.rug;gl(x,.2,z,5.5+Math.sin(t*3)*.7,"#ffd23d")}
 [...V.f,...V.hp].forEach((p,g)=>{let M=2.1,hold=V.hr.includes(p)&&!p.run,arms=p.pc!=null,m=model(g,p,M,p.x,p.y,p.z,p.ch>0&&!p.run?{cheer:1}:!p.on?{air:1}:p.run?{walk:1.15,rate:17}:hold||arms?{hold:1,both:1}:{idle:1});dress156(m,p.wr||{});if(hold&&p.ch<=0){m.al.rotation.set(-2.7+Math.sin(t*5)*.12,0,-.1);m.ar.rotation.set(-2.7-Math.sin(t*5)*.12,0,.1)}if(p.spin>0)m.o.rotation.y=m.yaw+(1-p.spin/.4)*P*2;gl(p.x,p.y+.1,p.z,p.help?2.6:3.4,p.col||"#e07a4e")})}
var Q156=(V,p)=>Q76W.above(V,p);
