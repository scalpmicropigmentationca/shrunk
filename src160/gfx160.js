// up in the sky: the far land, clear air, and a little cloud under every plushie that glides
function S160(o,V,t,X){let z=V.cm159,L=V.W.big,U=o.g.userData,b=z?Math.max(0,Math.min(1,z.b)):0,M=U.lod160;b=b*b*(3-2*b);if(U.s84)U.s84.visible=U.k84.visible=b<.03;
 if(b>0&&L.lod&&!M){let l=L.lod,T=Object.getPrototypeOf(K75.le),A=new K75.le(1,1).attributes.position.constructor,g=new T,C=new K75.O.toy.color.constructor,c=new Float32Array(l.cl.length*3),m={};l.cl.forEach((k,i)=>{let q=m[k];if(!q){C.set(k);q=m[k]=[C.r,C.g,C.b]}c.set(q,i*3)});g.setAttribute("position",new A(new Float32Array(l.pos),3));g.setAttribute("color",new A(c,3));g.setAttribute("kt",new A(new Float32Array(l.kt),2));g.setIndex(l.ix);g.computeVertexNormals();M=U.lod160=new K75.Z(g,K75.O.toy);M.frustumCulled=!1;M.castShadow=M.receiveShadow=!1;X.G.add(M)}
 if(M)M.visible=b>.01;if(!z)return;let f=o.s.fog;f.near+=(150-f.near)*b;f.far+=(480-f.far)*b;f.s160=1;
 let v=V.ri;if(!v||v.k!==5)return;
 if(v.st===2){let k=Math.min(1,v.gt*3.5);k=k*(1.6-.6*k);[...V.f,...(V.pal?[V.pal]:[])].forEach((p,i)=>{let P=L.ball?p.n:[p.x,p.z],h=L.ball?p.h:p.y,m=X.item("mc"+i,"c",()=>K75.I(clo159()),P,0,1);X.veh(m,{P,h:h-.42,f:L.ball?p.fw:v.f,pi:0,ro:v.ro});m.scale.setScalar(.44*k)})}
 // a soft ring on the ground right under you: that is where you come down
 if(v.st&&(z.up||0)<.3&&v.h-(L.ball?L.H(v.P):L.H(v.P[0],v.P[1]))>4)X.ring(v.to||v.P,3.4+(z.up||0)*6,0,0)}
