/* ---- the moves of the Golden Staff, in wool and light (Joe, 1 Jan 2027: "make his staff do cool effects"). Our own moves, for the Monkey King and for whoever carries his staff ----
 A move says where the middle of the staff is, which way it points, how long and how thick it is at time s. +x is the left hand, +z is the front.
 Because a move is only a sum, the same sum a moment earlier gives the trail: four strands of glowing yarn behind each end. */
var PI170=Math.PI,sm170=(a,b,v)=>{let u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)},
 n170=([x,y,z])=>{let l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]},
 MV170={
 // a wheel of gold in front of you
 wheel:{d:.62,c:["#ff8a1e","#ffd21f","#fff6c0","#ff5a2e"],f(s){let u=s/.62,a=PI170*5*(1-(1-u)**1.6);return{c:[0,1.5,1.3],d:[Math.sin(a),Math.cos(a),.12*Math.sin(a*2)],l:1+.25*Math.sin(u*PI170),w:1}}},
 // left, right, left: a figure eight that crosses in front
 eight:{d:.78,c:["#1f9bff","#5fe6ff","#7a4dff","#ff5fc8"],f(s){let u=s/.78,a=u*PI170*6,q=u*PI170*4;return{c:[1.15*Math.sin(q),1.5+.3*Math.sin(q*2),.75],d:n170([.55*Math.cos(q),Math.cos(a),Math.sin(a)]),l:1.1,w:1}}},
 // around above the head, so fast that petals fly
 whirl:{d:.8,c:["#ff4fa0","#ffffff","#12b886","#ffb02e"],f(s){let u=s/.8,a=u*PI170*7;return{c:[0,3.35+.25*Math.sin(u*PI170),0],d:n170([Math.cos(a),.14*Math.sin(a*.5),Math.sin(a)]),l:1+.75*Math.sin(u*PI170),w:1+.2*Math.sin(u*PI170)}}},
 // it grows up into the sky and comes down in front of you: stars
 slam:{d:1,hit:.5,c:["#ff3d2e","#ffd21f","#ff7a1e","#fff6c0"],f(s){let g=sm170(0,.3,s),k=sm170(.3,.5,s),b=-.35*g*(1-k)+1.74*k,e=sm170(.72,1,s),l=1+1.9*g*(1-e),h=1.25*l*.86;return{c:[0,1.35+Math.cos(b)*h+(1-g)*.1,.5+Math.sin(b)*h],d:[0,Math.cos(b),Math.sin(b)],l,w:1+.75*g*(1-e)}}},
 // at rest: on the back, slantwise
 back:{d:9,f:()=>({c:[0,1.28,-.72],d:n170([.72,1,0]),l:.8,w:.85})}},
 // one tap after the other: each time the next one
 OR170=["wheel","eight","whirl","slam"],LED170=["#ff3f7f","#ff9a2e","#ffe04d","#5cff8f","#3fd8ff","#8a6bff","#ff5fe0"];
function z170(o){let U=o.g.userData.s170;if(U)for(let k in U)U[k].visible=!1}
// the staff itself, and its trail. F: where the one who holds it is {p:position,q:turn}. f(s): the move
function staff170(o,key,F,f,s,k=1,col,T=.2){let g=o.g,U=g.userData.s170||={},m=U[key];if(!m){m=U[key]=new K75.Z(K75.I(stf150().map(q=>q.translate(0,-1.25,0))),K75.O.toy);m.castShadow=!0;g.add(m)}
 let V3=m.position.constructor,a=m.v170||=[0,1,2,3].map(()=>new V3()),put=(v,c)=>v.set(c[0]*k,c[1]*k,c[2]*k).applyQuaternion(F.q).add(F.p),P=f(s);m.visible=!0;put(m.position,P.c);a[0].set(P.d[0],P.d[1],P.d[2]).normalize();m.quaternion.setFromUnitVectors(a[1].set(0,1,0),a[0]).premultiply(F.q);m.scale.set(k*P.w,k*P.l,k*P.w);
 if(!col)return m;
 // the trail: a strip of two rows for every strand, newest first, fading into nothing
 const N=26,W=8;let r=U[key+"~"];if(!r){let G=new(K75.I([so84("#fff",0,0,0,1)]).constructor)(),A=m.geometry.attributes.position.constructor,ix=[];for(let w=0;w<W;w++)for(let i=0;i<N-1;i++){let j=(w*N+i)*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}let at=(n,z)=>{let q=new A(new Float32Array(n*z),z);q.usage=35048;return q};G.setAttribute("position",at(W*N*2,3));G.setAttribute("color",at(W*N*2,4));G.setIndex(ix);r=U[key+"~"]=new K75.Z(G,new K75.Jt({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1,toneMapped:!1}));r.frustumCulled=!1;r.renderOrder=4;r.c170=col.map(()=>0);g.add(r)}
 r.visible=!0;let C=K75.O.toy.color.constructor,cs=col.map(q=>(C.q170||=new Map).get(q)||(C.q170.set(q,new C(q)),C.q170.get(q))),pa=r.geometry.attributes.position,ca=r.geometry.attributes.color,X=pa.array,Y=ca.array;
 for(let i=0;i<N;i++){let u=i/(N-1),q=f(Math.max(0,s-u*T)),h=1.25*q.l;for(let e=0;e<2;e++)for(let w=0;w<4;w++)for(let b=0;b<2;b++){let t=(e?-1:1)*h*(1.04-w*.17-(b?.145:0)),j=((e*4+w)*N+i)*2+b,c=cs[w%cs.length];put(a[2],[q.c[0]+q.d[0]*t,q.c[1]+q.d[1]*t,q.c[2]+q.d[2]*t]);X[j*3]=a[2].x;X[j*3+1]=a[2].y;X[j*3+2]=a[2].z;Y[j*4]=c.r;Y[j*4+1]=c.g;Y[j*4+2]=c.b;Y[j*4+3]=(1-u)**.85*(.98-w*.1)*(s-u*T<0?0:1)}}
 pa.needsUpdate=ca.needsUpdate=!0;return m}
// what flies off: gold sparks, two colors of ribbon ends, petals, and stars with a ring on the ground. ball(x,up,z,size,color) is around the one who holds the staff
function fly170(kind,s,ball){let S=Math.sin,C=Math.cos,M=MV170[kind],u=s/M.d;if(u<0||u>1.5)return;
 if(kind==="wheel")for(let i=0;i<12;i++){let q=(u*1.3-i*.06);if(q<0||q>1)continue;let a=i*2.4;ball(C(a)*(1.5+q*1.7),1.5+S(a)*(1.5+q*1.7),1.3+q*1.1,.15*(1-q),M.c[i%3])}
 if(kind==="eight")for(let i=0;i<14;i++){let q=u*1.25-i*.05;if(q<0||q>1)continue;let p=(u-q*.5)*12.57;ball(1.9*S(p)+(i%2?1:-1)*q*.9,1.4+S(i*2.1)*1.1+q*.8,1+C(i)*.5,.16*(1-q),M.c[i%4])}
 if(kind==="whirl")for(let i=0;i<22;i++){let q=Math.min(1,u*1.1),a=i*2.4+u*9,r=1.3+q*(1.6+i%4*.5);ball(C(a)*r,.3+((i*.37+u*1.3)%1)*4,S(a)*r,.21*Math.min(1,u*6)*Math.max(0,1.3-u)*(.7+i%3*.25),["#ffb3d6","#ffffff","#8dff9d","#ff8fbf"][i%4])}
 if(kind==="slam"){let q=(s-M.hit)/.75;if(q<0||q>1)return;let e=1-(1-q)**3,f=1-q;for(let i=0;i<20;i++){let a=i*PI170/10;ball(S(a)*e*4.2,.18,4.6+C(a)*e*4.2,.4*f,i%2?"#ffe04d":"#ff7a3d")}for(let i=0;i<5;i++)for(let j=0;j<3;j++){let a=i*1.257+.3,r=e*(1.4+i%2*1);ball(S(a)*r+(j-1)*.17,.3+7*q*f*(1+i%3*.25)+(j===1?.16:0),4.6+C(a)*r,.24*Math.min(1,f*2),["#fff6c0","#ffd23d","#ff8fb0"][i%3])}}}
// everybody who carries the staff in the lands you walk in
function hold170(o,t,V,p,g,m,BL,gl){let B=p.b170||={k:"",t0:-9,n:-1,a:0,ta:t},dt=Math.min(.05,Math.max(0,t-B.ta)),at=p.at||0;B.ta=t;if(!B.F){let q=m.o.quaternion.constructor;B.F={p:m.o.position.clone(),q:new q()}}
 /* another tool is swinging just now (a camper's axe, bow, pan): hands off */if(p.wt>0&&at>0){B.at=at;B.t0=-9;return 0}
 let yw=m.o.rotation.y,F=B.F;F.p.set(p.x,p.y,p.z);F.q.set(0,Math.sin(yw/2),0,Math.cos(yw/2));
 // a new swing: the next move. Wait a while and it starts again with the first
 if(at>(B.at||0)+.05&&!(p.sn8>0)){B.n=t-B.t0>1.7?0:(B.n+1)%4;B.k=OR170[B.n];B.t0=t;B.h=0;window.sd170?.(B.k,p)}B.at=at;
 let s=t-B.t0,M=MV170[B.k],ar=(l,r=l)=>{m.al&&m.al.rotation.set(...l);m.ar&&m.ar.rotation.set(...r)},ball=(x,y,z,z1,c)=>{let S=Math.sin(yw),C=Math.cos(yw);put76(BL,p.x+x*C+z*S,p.y+y,p.z-x*S+z*C,z1,c)};
 // let go after holding: a giant staff goes all the way around, and its three little copies go around with it
 if(p.sn8>0){if(!B.sp){B.sp=1;B.s0=t}let R=p.r8||5,s=t-B.s0,l=sm170(0,.14,s)*Math.min(1,p.sn8*5),f=q=>({c:[0,1.35,0],d:[Math.cos(q*19),.05*Math.sin(q*7),Math.sin(q*19)],l:.8+(R/1.25-.8)*l,w:1+.9*l});F.q.set(0,0,0,1);staff170(o,"p"+g,F,f,s,1,["#ff3f7f","#ffe04d","#3fd8ff","#8a6bff"],.11);
  for(let i=0;i<3;i++){let b=i*2.094,h=q=>{let a=q*6+b,w=q*24+i;return{c:[Math.cos(a)*R*.7,2.7+.5*Math.sin(q*9+i),Math.sin(a)*R*.7],d:[Math.sin(w)*-Math.sin(a),Math.cos(w),Math.sin(w)*Math.cos(a)],l:.62*l+.01,w:.8*l+.01}};staff170(o,"p"+g+"c"+i,F,h,s,1,[LED170[i*2],"#fff6c0"],.1)}
  ar([-1.5,0,-.5],[-1.5,0,.5]);gl(p.x,p.y+.15,p.z,R*2.1*l,"#ffe08a");return 1}B.sp=0;
 // holding the button: it turns above you, faster, longer and brighter
 if(p.cg8>.02){let c=p.cg8,w=7+c*17;B.a+=dt*w;let a0=B.a,s0=t-(B.c0||=t),f=q=>{let a=a0-(s0-q)*w;return{c:[0,3.35+c*.2,0],d:[Math.cos(a),0,Math.sin(a)],l:1+c*.9,w:1+c*.35}};staff170(o,"p"+g,F,f,s0,1,c>=1?["#ff3f7f","#ffe04d","#2ee07a","#1fb8ff"]:["#ff8a1e","#ffd21f","#fff6c0","#ff5a2e"],.1+c*.07);ar([0,0,-2.8],[0,0,2.8]);gl(p.x,p.y+.15,p.z,2+c*4,"#ffe08a");return 1}B.c0=0;
 if(M&&s<M.d+.45)fly170(B.k,s,ball);
 if(M&&s<M.d&&!(p.rl>0)){staff170(o,"p"+g,F,M.f,s,B.k==="slam"?1:1.22,M.c);if(B.k==="slam"){let q=sm170(.3,.5,s);ar([-2.9+q*1.7,0,.25],[-2.9+q*1.7,0,-.25]);if(s>M.hit&&!B.h){B.h=1;window.sd170?.("hit",p)}if(s>M.hit)gl(p.x+Math.sin(yw)*4.6,p.y+.2,p.z+Math.cos(yw)*4.6,9*Math.max(0,1-(s-M.hit)*1.9),"#ffe04d")}else if(B.k==="whirl")ar([0,0,-2.8],[0,0,2.8]);else ar([-1.5+Math.sin(s*16)*.35,0,.3],[-1.5-Math.sin(s*16)*.35,0,-.3]);return 1}
 if(!(p.rl>0||p.tw1>0||p.cb||p.gl||p.swm||p.sp1>0||p.wt>0))staff170(o,"p"+g,F,MV170.back.f,0);return 1}
// the Monkey King shows what he can do: one move after the other, and a little rest with the staff planted beside him
var king170=()=>{let q=zh138("mking",3.1),tall=g=>{g.computeBoundingBox();let b=g.boundingBox;return b.max.y-b.min.y},k=q.findIndex(g=>{let b=(tall(g),g.boundingBox);return tall(g)>1.6&&b.max.x-b.min.x<.6});/* his own staff: a long stick and the two gold ends right after it */if(k>=0)q.splice(k,3);return K75.I(q)},REST170=s=>({c:[1.35,1.5,.55],d:n170([.1,1,0]),l:1.05,w:1}),
 show170=(o,key,ob,s,ball,rest=0)=>{let D=0;for(let n of OR170)D+=MV170[n].d+.12;let q=s%(D+rest);ob.updateMatrix();let F={p:ob.position,q:ob.quaternion};for(let n of OR170){let M=MV170[n];if(q<M.d+.12){staff170(o,key,F,M.f,Math.min(q,M.d),1.15,M.c);ball&&fly170(n,q,ball);return n}q-=M.d+.12}staff170(o,key,F,REST170,0,1.15);return""};
