/* ---- the hot air balloon: twelve wool stripes, a woven basket you can see into, little flags and a scarf of pompoms ---- */
Object.assign(K75.Nt,{dn136:()=>K75.I([K75.w("#fff6e6",0,1.15,0,.5,.9,.3,[0,0,0],.12),K75.$("#ff8f5c",0,.5,0,.62,.8,[K75.P,0,0])]),
 ba136:()=>{let{C,N,u,w,nt,Te,I,P}=K75,L=[],col=["#ff6f7f","#fff3d6","#ffb43d","#fff3d6","#6fcf8a","#fff3d6","#5fb4ff","#fff3d6","#b48aff","#fff3d6","#ff8fc4","#fff3d6"],RR=4.3,CY=11.2;
  for(let i=0;i<12;i++){let g=new Te(RR,5,22,i*P/6,P/6+.004),p=g.attributes.position;for(let j=0;j<p.count;j++){let y=p.getY(j)/RR,k=1;if(y<0){k=1-.2*y*y-.28*y*y*y*y;p.setY(j,y*RR*1.24)}let a=Math.atan2(p.getZ(j),p.getX(j)),f=(a-Math.round((a-P/12)/(P/6))*P/6-P/12)/(P/12);k*=1+.035*(1-f*f);p.setX(j,p.getX(j)*k);p.setZ(j,p.getZ(j)*k)}g.computeVertexNormals();L.push(nt(g,col[i],[0,CY,0]))}
  L.push(u("#ffb43d",0,CY+RR+.1,0,.55,.35,.55),N("#e0608f",0,CY-4.6,0,1.55,.2,[P/2,0,0]),C("#e0608f",0,CY-5.05,0,1.5,1.15,.8));
  for(let i=0;i<24;i++){let a=i*P/12;L.push(u(i%2?"#ffd23d":"#ff8fb8",Math.cos(a)*(RR+.16),CY-.1+(i%2)*.16,Math.sin(a)*(RR+.16),.24))}
  for(let i=0;i<4;i++){let a=i*P/2+P/4,c=Math.cos(a),s=Math.sin(a);L.push(C("#8a5a3a",c*1.5,4,s*1.5,.055,.055,4.9,[-s*.11*1.2,0,c*.11*1.2]))}
  L.push(C("#c98a4a",0,.2,0,1.75,1.7,.34));for(let i=0;i<5;i++)L.push(N(i%2?"#e0a86a":"#c98a4a",0,.34+i*.27,0,1.72+i*.045,.19,[P/2,0,0]));L.push(N("#a8683a",0,1.68,0,1.96,.2,[P/2,0,0]));
  for(let i=0;i<8;i++){let a=i*P/4+P/8;L.push(u("#fff3d6",Math.cos(a)*2.12,.62,Math.sin(a)*2.12,.26,.3,.26),C(["#ff6f7f","#5fb4ff"][i%2],Math.cos(a)*2.1,1.12,Math.sin(a)*2.1,.05,.05,.7))}
  L.push(C("#8a8aa0",0,5.35,0,.3,.42,.4));return I(L)},
 rg136:()=>K75.I([K75.N("#ffd23d",0,0,0,4.1,.17,[K75.P/2,0,0]),...Array.from({length:12},(_,i)=>K75.u("#fff6e6",Math.cos(i*.5236)*4.1,.1,Math.sin(i*.5236)*4.1,.3,.16,.3))])});
function R136(e,t,o,V,F,at,prop,glo,see,PL,pool){{let I=pool("dt136",36,ball76);I.castShadow=!1;for(let q of V.trl||[])if(!q.off&&see(q.n,.62))PL(I,q,.42+Math.sin(t*5-q.k*.7)*.07,["#ffd23d","#ff6fa8","#ff9a3d"][q.k%3],Math.sin(t*4-q.k*.7)*.12)}
 (V.bl||[]).forEach((b,j)=>{let on=V.fl===b;if(!on&&!see(b.n,.3))return;let m=prop("ba136",b.n,b.h,b.f,1,"ba"+j);if(on){let v=b.vt,s=.018;m.rotateOnWorldAxis(new m.position.constructor(1,0,0),Math.max(-.16,Math.min(.16,gv8.dot(v,F.b)*-s)));m.rotateOnWorldAxis(new m.position.constructor(0,0,1),Math.max(-.16,Math.min(.16,gv8.dot(v,F.r)*s)))}
 {let p=at(b.n,b.h+6.1),k=on?b.fi>0?1+Math.sin(t*40)*.15:.34:.0;if(k>0){K75.D(o.glow,p[0],p[1],p[2]+1.2,5*k,1,7*k,K75.P/2,0,0,"#ffb040");K75.D(o.glow,p[0],p[1]-.2,p[2]+1.3,2.4*k,1,4*k,K75.P/2,0,0,"#fff0b0")}}
 if(!on&&!V.fl&&!V.tk&&!V.pop&&!(V.pty>0)&&!b.lk){let s=1+Math.sin(t*3)*.03;prop("rg136",b.n,gH8(b.n)+.16,null,s,"rg"+j);glo(b.n,gH8(b.n)+.25,10+b.c*4,"#ffe08a")}
 else if(on&&b.dn){let p=at(b.to,gH8(b.to)+.3);K75.D(o.glow,p[0],p[1],p[2],9+Math.sin(t*6),1,9+Math.sin(t*6),0,0,0,"#8cf0a0")}})}
