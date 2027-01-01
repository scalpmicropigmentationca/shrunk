/* ---- episodes of the ring scenes: the Monkey King, what he uses, and a different effect for every place ---- */
// where ball i of n is at time u (0..1): [x, up, z, size, color]. No two of them move alike
var FB151=(k,i,n,u,b)=>{let S=Math.sin,C=Math.cos,P=Math.PI,e=1-Math.pow(1-Math.min(1,u*1.5),3),f=i/n,a=i*2.4+b.s,z=b.z,fade=Math.min(1,(1-u)*2.4),pop=Math.min(1,u*8);
 switch(k){
 case"splash":{let r=(1.2+(i%3)*.9)*e*z*2,h=(4+(i%3)*1.6)*z;return[C(a)*r,S(Math.min(1,u*1.1)*P)*h-.6,S(a)*r,z*(.42-.1*(i%3))*pop*fade*1.3,["#58b8ff","#9fe0ff","#ffffff","#2f8fe8"][i%4]]}
 case"fountain":{let j=i%5,g=(f*3+u*1.6)%1,A=j*1.257+b.s;return[C(A)*g*4.2*z,S(g*P)*6.5*z,S(A)*g*4.2*z,z*.42*fade*pop,["#7fe0ff","#ffffff","#3fa8f0"][i%3]]}
 case"snow":{let r=(1+f*5)*e*z;return[C(a)*r,(1-f)*2.6*z*(1-u*.6)+S(u*5+i)*.3,S(a)*r,z*(.75-.4*f)*fade*pop,i%4?"#ffffff":"#cfeaff"]}
 case"leaf":{let g=f*1.2+u*1.4;return[b.sd*(g*9-4)*z,S(g*7+i)*1.3+1+i%4*.6,C(g*6+i)*1.6,z*.42*fade*pop,["#7fd070","#b6e86a","#ffe08a","#ffffff"][i%4]]}
 case"swirl":{let g=f*P*6+u*9,r=(.6+f*4)*z*Math.min(1,u*3);return[C(g)*r,f*6*z*Math.min(1,u*2.4),S(g)*r,z*(.28+f*.45)*fade,["#ffffff","#ffe9b0","#bfe8ff"][i%3]]}
 case"star":{let j=i%8,g=(Math.floor(i/8)+1)/(n/8),A=j*P/4+b.s;return[C(A)*g*6*e*z,S(A)*g*6*e*z+1,0,z*(.75-.5*g)*fade*pop,["#ffd23d","#fff6c0","#ffb02e"][i%3]]}
 case"night":{let j=i%6,g=Math.floor(i/6)/(n/6),A=j*1.047;return[C(A)*(1.5+g*3.5)*e*z+b.sd*(g-u)*5,7*z*(1-e)+g*3,S(A)*(1.5+g*3.5)*e*z,z*(.5-.3*g)*fade*pop,["#8a7bff","#ffe98a","#5a4fd0","#ffffff"][i%4]]}
 case"ring":case"light":{let j=i%2,q=Math.max(0,u-j*.14),r=q*11*z;return[C(a)*r,k==="light"?.4+j*2.2:1.2+S(a*3+u*9)*.3,S(a)*r,z*.5*fade*Math.min(1,q*9),k==="light"?["#fff6b0","#ffffff","#ffe04d"][i%3]:["#ffc93a","#ffe9a0"][i%2]]}
 case"clock":{let j=i%12,A=j*P/6-P/2,on=u*16>j,r=(i<12?3.6:2.5)*z;return[C(A)*r,S(A)*r+2.6,0,on?z*(i<12?.62:.3)*fade:.01,i<12?(j%3?"#fff3dc":"#ff7a6a"):"#8fd4ff"]}
 case"paint":{let r=(1.5+i%4*1.3)*e*z,h=Math.max(-.9,2.6*S(Math.min(1,u*2)*P)-u*1.5);return[C(a)*r,h,S(a)*r,z*(.95-.14*(i%4))*fade*pop,["#ff5fa2","#ffd23d","#4fc3ff","#6fe08a","#a77bff"][i%5]]}
 case"pop":{let g=u*(5+i%4*1.5)*z;return[C(a)*(1+i%3*1.3)*z,g+S(i)*.6,S(a)*(1+i%3*1.3)*z,(u*1.25+i%5*.05)>1?.01:z*(.34+i%3*.16)*pop,["#ffb0d8","#8fe4ff","#ffe98a","#b8a0ff"][i%4]]}
 case"goo":{let c=i<n*.45,h=c?i/(n*.45)*3.6*e*z:3.6*e*z+S(a)*.5,r=c?.45*z:(1+e*1.3)*z;return[C(a)*r,h,S(a)*r,z*(c?.7:1)*fade*pop,["#fff6ee","#ffd9e6","#ffffff"][i%3]]}
 case"smoke":{let r=(.6+e*1.8)*z*(.5+(i%3)*.35);return[C(a+u)*r,(i%4)*.7*z+u*2.6*z,S(a+u)*r,z*(.5+e*.75)*fade*pop,["#ffffff","#f1e6ff","#ffe6d0"][i%3]]}
 case"dirt":{let r=(1+i%5*.8)*e*z;return[C(a)*r,4.2*z*u*(1.9-2.3*u)*(1+i%3*.35),S(a)*r,z*(i%3?.3:.62)*fade*pop,["#a8714a","#6fbf5a","#d89a6a","#ff8fb0"][i%4]]}
 case"pumpkin":{let r=(1+i%3)*e*z*1.5,ey=(1-(i+.5)/n*1.5);return[C(a)*r,ey*2.6*e*z+1,S(a)*r,z*(i%5?.7:.34)*fade*pop,i%5?["#ff8a2e","#ffb35a"][i%2]:"#6fae4a"]}
 case"thread":{let g=f*P*10,r=3.4*e*z;return[C(g)*r*S(f*P),C(f*P)*r+1.4,S(g)*r*S(f*P),z*.3*fade*pop,["#ff7fb0","#ffb6d4"][i%2]]}
 case"heart":{let A=f*P*2,x=16*S(A)**3,y=13*C(A)-5*C(2*A)-2*C(3*A)-C(4*A),q=.2*e*z*(1+S(u*18)*.06);return[x*q,y*q+2.6+u,0,z*.5*fade*pop,["#ff6f9f","#ff9fc0","#ffd23d"][i%3]]}}
 return null},
 // what he uses
 bel151=()=>{let{C,u,N,P}=K75,g="#ffc93a",d="#e09a22";return[C(g,0,2.1,0,1.75,2.35,2.9),u(g,0,3.55,0,1.75,1.1,1.75),N(d,0,.72,0,2.35,.24,[P/2,0,0]),N("#d8433c",0,2.5,0,1.95,.13,[P/2,0,0]),N(d,0,4.85,0,.42,.14),...[0,1,2,3,4,5,6,7].map(i=>u("#fff0b0",Math.cos(i*.785)*2.05,1.6,Math.sin(i*.785)*2.05,.2))]},
 fan151=()=>{let{u,C,w}=K75;return[C("#c98f55",0,.6,0,.13,.16,2.2),u("#5fb85a",0,3.1,0,1.75,1.95,.2),...[-3,-2,-1,0,1,2,3].map(i=>C(i%2?"#8fdc78":"#b6ef8f",Math.sin(i*.3)*1,2.95+Math.cos(i*.3)*.25,.16,.06,.1,2.5-Math.abs(i)*.3,[0,0,-i*.3])),u("#ffc93a",0,1.62,.1,.32,.32,.24)]},
 grd151=()=>{let{u,C,N,P}=K75;return[u("#b06ad8",0,1,0,1.15,1.05,1.15),u("#c487e6",0,2.3,0,.74,.72,.74),C("#ffc93a",0,3.05,0,.26,.34,.4),N("#d8433c",0,1.78,0,.62,.16,[P/2,0,0]),u("#d8433c",.62,1.72,.2,.2),u("#ffe48a",0,1.05,1.05,.34,.34,.14)]},
 bsk151=()=>{let{C,N,P}=K75;return[C("#c98f55",0,.5,0,1,.78,1),N("#e8b878",0,1,0,1,.13,[P/2,0,0]),...[[0,0,0],[.5,-.1,.2],[-.5,-.1,.1],[.1,-.1,-.5],[-.1,-.05,.55]].flatMap(([x,y,z])=>pch150().map(g=>g.scale(.55,.55,.55).translate(x,1+y,z)))]};
// draws the episode. X is the same for the flat lands and for the round one
function E151(V,t,X,BM){let m=V.mv,K=m.kg,k=K.k,s=m.s,g=m.k1,T=m.t,P=Math.PI,put=(n,key,f,e,o,y,z)=>{let q=X.item(n,key,f,m.L(e,o),0,z);X.lift(q,m.L(e,o),m.h+y);return q},face=(z,a=0)=>z.rotateY((s>0?-P*.5:P*.5)*-1+a);
 if(g?.v){let z=put("mk51","king",()=>K75.I(zh138("mking",3.1)),g.e,g.o,g.y,1);face(z,g.r+g.sp);for(let i=0;i<9;i++){let a=i*.7;X.ball(BM,m.L(g.e,g.o),Math.cos(a)*1.25,m.h+g.y-.18+(i%2)*.1,Math.sin(a)*1.05,.62+(i%3)*.12,i%3?"#ffffff":"#ffe6f0")}X.glow(m.L(g.e,g.o),g.y+.6,6,"#fff0b0")}
 if(k==="staff"&&T>3.1&&T<5.6){let u=Math.min(1,(T-3.1)/.5)*Math.min(1,(5.6-T)/.4),z=put("kst","st",()=>K75.I(stf150().map(q=>q.translate(0,.1,0))),s*3.4,-8.5,1+Math.sin(T*9)*.25,1);z.rotateZ(-s*(P/2));z.scale.set(1.7,.1+u*4.2,1.7)}
 if(k==="copy"&&T>3.35&&T<5.9)for(let i=0;i<12;i++){let u=Math.min(1,(T-3.35-i*.05)/.7);if(u<0)continue;let b=m.b[i%3],a=i*2.1+T*3,e=s*4.5+(b.e+Math.cos(a)*1.9-s*4.5)*u,o=-8.4+(b.o+Math.sin(a)*1.5+8.4)*u,z=put("km"+i,"mi",()=>K75.I(zh138("monkey",1.25)),e,o,Math.sin(u*P)*2.4+Math.abs(Math.sin(T*13+i))*.55,1);face(z,i%2?0:P)}
 if(k==="bell"&&T>3.45&&T<5.4){let u=Math.min(1,(T-3.45)/.38),z=put("kbl","bl",()=>K75.I(bel151()),s*9.2,-8.6,11*(1-u*u),1.12);z.rotateZ(u>=1?Math.sin((T-3.83)*16)*.13*Math.max(0,1-(T-3.83)*.6):0)}
 if(k==="fan"&&T>3){let w=T<5.2?Math.sin(T*9)*.6:0,z=put("kfn","fn",()=>K75.I(fan151()),s*4.3,-9,1.1+Math.min(0,(T-3.3)*2),T>6.9?.01:1.25);face(z,w);if(T>3.4&&T<5.2)for(let i=0;i<26;i++){let u=(i*.137+T*1.3)%1;X.ball(BM,m.L(s*(5+u*15),-8.6),0,m.h+1+(i%5)*.8+Math.sin(u*9+i)*.4,(i%4-1.5)*.9,.2*Math.sin(u*P)+.05,i%3?"#ffffff":"#b6ef8f")}}
 if(k==="gourd"&&T>3&&T<6.9){let z=put("kgd","gd",()=>K75.I(grd151()),s*3.4,-9.4,T<3.3?(3.3-T)*6:0,1.05*Math.min(1,(6.9-T)*3));z.rotateZ(Math.sin(T*20)*(T>3.6&&T<5.1?.1:0));if(T>3.4&&T<4.6)for(let i=0;i<24;i++){let u=1-(i*.113+T*1.5)%1,a=i+T*8;X.ball(BM,m.L(s*(3.4+u*5),-9.1),0,m.h+3.2-u*1.6+Math.sin(a)*u*1.2,Math.cos(a)*u*1.2,.22,i%2?"#d8a6ff":"#ffe98a")}}
 if(k==="trick"&&T>3.2&&T<4.25)for(let j=0;j<3;j++)for(let i=0;i<12;i++){let u=i/12,b=m.b[j];X.glowAt(m.L(g.e+(b.e-g.e)*u,g.o+(b.o-g.o)*u),m.h+g.y+2.2+(1-g.y-1.2)*u,1.5,"#ffe04d")}
 if(k==="kind"&&T>4.6)m.b.forEach((b,i)=>{let u=Math.min(1,Math.max(0,(T-4.6-i*.15)/.6)),z=put("kpc"+i,"pc",()=>K75.I(pch150()),g.e+(b.x-s*1.5-g.e)*u,g.o+(b.o-.2-g.o)*u,1+Math.sin(u*P)*2.6,.85);z.rotateY(T*2)})}
