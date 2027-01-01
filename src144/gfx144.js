// ======== THE LONG CAVE: twelve paths in zodiac order, and a lab at the end of each (Joe, 1 Jan 2027: "make different paths that lead to different bosses, put the paths in the correct order and make the map bigger so it's an experience getting them", "inside of a glass liquid with tubes", "make these bosses look even more powerful"). Our own lab: wool pipes, brass, star lamps ========
var zr144=r=>-48-r*26,cx144=z=>z>-20?0:-6*Math.cos((z+30)*.055)*Math.min(1,(-20-z)/8),END144=-206,
COL144=["#7fd8ff","#ffb06a","#ffa03d","#ff9fd0","#5fe8c8","#9df06a","#ff8a5c","#fff0b0","#ffc46a","#ffe04d","#8fb4ff","#ff8fb0","#ffd23d"],
AN144=["rat","ox","tiger","rabbit","dragon","snake","horse","goat","monkey","rooster","dog","pig","mking"],
// see-through things and things without shadow live with the level, so they go away with it
pool144=(k,g,f,mat)=>{let P=Pt.g.userData.p144||(Pt.g.userData.p144=new Map),v=P.get(k);if(!v||v.gk!==g){v&&Pt.g.remove(v);v=new q(H[g]||(H[g]=f()),mat||V.toy);v.gk=g;v.castShadow=!1;Pt.g.add(v);P.set(k,v)}v.visible=!0;v.on144=Pt.fr144;return v},
done144=()=>{let P=Pt.g?.userData.p144;if(P)for(let v of P.values())if(v.on144!==Pt.fr144)v.visible=!1},
liq144=c=>V["lq"+c]||(V["lq"+c]=new ei({color:c,emissive:c,emissiveIntensity:.35,transparent:!0,opacity:.17,roughness:.1,metalness:0,depthWrite:!1})),
pipe144=(c,a,b,h,r=.2)=>{let o=[],n=14;for(let i=0;i<=n;i++){let u=i/n;o.push(d(i%4===1?"#ffc93a":c,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+Math.sin(u*P)*h,a[2]+(b[2]-a[2])*u,r*(i%4===1?1.3:1.08)))}return o},
// the machine round the tank: a wide foot, a cap with a crown of coils, two boilers, pipes, lamps
lab144=(c,brk)=>{let S=[-1,1];return[R("#3d3560",0,.3,0,4.1,4.5,.6),R("#5a5088",0,.75,0,3.6,3.9,.4),N("#ffc93a",0,.95,0,3.55,.16,[P/2,0,0]),N(c,0,.62,0,3.95,.12,[P/2,0,0]),...[...Array(12)].map((_,i)=>d(i%2?c:"#fff0c0",Math.cos(i*.5236)*4.02,.42,Math.sin(i*.5236)*4.02,.19)),
 ...(brk?[...Array(9)].map((_,i)=>$("#cfefff",Math.cos(i*.698)*3.2,1.5+q142(i)*.5,Math.sin(i*.698)*3.2,.5,1.3+q142(i+4)*1.2,[Math.sin(i*.698)*.15,i,Math.cos(i*.698)*-.15])):[R("#3d3560",0,9.15,0,3.3,3.6,.7),R("#5a5088",0,9.75,0,2.3,3.1,.6),N("#ffc93a",0,8.85,0,3.5,.18,[P/2,0,0]),...[0,1,2].map(i=>N(i%2?"#ffc93a":c,0,10.25+i*.42,0,1.5-i*.3,.17,[P/2,0,0])),d(c,0,11.6,0,.55),...[...Array(4)].map((_,i)=>R("#ffc93a",Math.cos(i*1.571+.785)*3.35,4.9,Math.sin(i*1.571+.785)*3.35,.12,.12,7.9))]),
 ...S.flatMap(s=>[R("#5a5088",s*6,1.9,-1.2,1.25,1.35,3.8),d("#7a6fb0",s*6,3.8,-1.2,1.25,.7,1.25),N("#ffc93a",s*6,1.2,-1.2,1.33,.12,[P/2,0,0]),N("#ffc93a",s*6,2.9,-1.2,1.28,.12,[P/2,0,0]),R("#fff6e6",s*5.9,2.1,.08,.5,.5,.12,[P/2,0,0]),T("#e0506f",s*5.9+.1,2.2,.18,.08,.42,.05,[0,0,-.6],.02),...[0,1,2].map(i=>d(["#ff6f7f","#ffe04d","#7dff9a"][i],s*6+(i-1)*.42,3.3,.02,.14))]),
 ...(brk?S.flatMap(s=>pipe144("#8a7fc0",[s*6,4.3,-1.2],[s*3.3,3.6,-.8],1.6)):S.flatMap(s=>[...pipe144("#8a7fc0",[s*6,4.3,-1.2],[s*2.6,9.7,-.6],2.4),...pipe144("#6a5fa0",[s*6.9,2.2,-1.5],[s*3.6,.9,-2.2],1.4,.16),...pipe144(c,[s*5.4,1,-.2],[s*3.7,1,1.6],.5,.13)]))]},
// what makes a boss look strong: crystal shoulders, a crown of horns, a collar of stars. It sits around the boss, the boss stays cute
pow144=c=>{let S=[-1,1];return[...S.flatMap(s=>[$(c,s*.82,1.18,-.1,.15,.62,[0,0,s*-.75]),$("#ffffff",s*.7,1.02,.12,.1,.42,[0,0,s*-.95]),$(c,s*.66,.9,-.3,.11,.46,[-.4,0,s*-1]),d("#ffc93a",s*.62,.98,-.02,.17,.15,.19)]),...[...Array(7)].map((_,i)=>{let a=(i-3)*.36;return $(i%2?"#ffc93a":c,Math.sin(a)*.5,2.42-Math.abs(i-3)*.07,-.12,.085,i===3?.62:.42,[0,0,-a])}),N("#ffc93a",0,2.2,-.12,.5,.055,[P/2-.15,0,0])]},
// one stretch of the cave: high walls far out, low rocks between the side paths, crystals and mushrooms on the way
row144=r=>{let z0=zr144(r),o=[],s0=r*50+7;for(let s of[-1,1]){for(let k=0;k<3;k++)for(let i=0;i<5;i++){let v=q142(s0+k*9+i+s*3),h=5+k*5+v*2.5;o.push(d(RC142[(i+k)%4],s*(33+k*6.5+v*2),h*.34,z0-11+i*5.8,4.4+k+v,h,4.2+v))}
  for(let i=0;i<5;i++){let v=q142(s0+i*3+s*11),x=cx144(z0-13)+s*(8.2+i*5.4);if(Math.abs(x)>32)continue;o.push(d(RC142[(i+r)%4],x,1.1,z0-13+v*1.5,3.2+v*.8,2.7+v*1.3,2.5))}
  o.push(...cry142(s*13.6,0,z0-7.6,1.25,r+(s>0?2:0)),...cry142(s*29.5,0,z0+5,1.5,r+1),...mus142(s*13.2,z0+6.2,1.15,["#ff8fb8","#6fc8ff","#ffb84d"][r%3]),...mus142(s*14.9,z0+6.8,.8,["#6fc8ff","#ffb84d","#ff8fb8"][r%3]));
  // the two stones at the start of a side path
  for(let q of[-1,1])o.push(d("#8478b0",s*(cx144(z0)*s+7.4),.9,z0+q*4.3,1.05,1.5,1.05),d("#ffc93a",s*(cx144(z0)*s+7.4),2.5,z0+q*4.3,.3))}
 // stepping lights in the floor
 for(let i=0;i<6;i++){let z=z0+11-i*4.3;o.push(R(i%2?"#a79bc9":"#b9aede",cx144(z),.05,z,1.5,1.65,.1))}
 for(let s of[-1,1])for(let i=0;i<3;i++)o.push(R("#9a8fc4",cx144(z0)+s*(4.4+i*3),.05,z0,1,1.1,.1));return o},
end144=()=>[...bowl142(20,17,END144,0),R("#3d3560",0,.2,END144-3,9,9.6,.4),N("#ffc93a",0,.42,END144-3,8.8,.2,[P/2,0,0])],
hub144=()=>{let o=[];for(let k=0;k<4;k++)for(let i=0;i<=16;i++){let a=-.42+i/16*(P+.84),X=Math.cos(a)*(25.5+k*7.5),Z=-12-Math.sin(a)*(22.5+k*6),v=q142(k*40+i),h=3.4+k*4.6+v*1.6;if(Math.abs(X+6)<(k<2?8.6:k<3?10:0)&&Z<-12)continue;if(k>1&&Math.abs(X)<26&&Z<-30){if(k===3)continue;h*=.62}o.push(d(RC142[(i+k)%4],X,h*.34,Z,4.6+k*.9+v*1.2,h,4+v))}
 for(let i=0;i<10;i++){let a=.05+i/9*(P-.1);if(Math.abs(Math.cos(a)*20+6)<9&&i>1&&i<8)continue;o.push(...(i%3===1?mus142(Math.cos(a)*19.5,-12-Math.sin(a)*17,1.5,["#ff8fb8","#6fc8ff","#ffb84d"][i%3]):cry142(Math.cos(a)*20,0,-12-Math.sin(a)*17.4,1.7,i)))}
 // the arch to the long path, and a round place for the clock
 for(let i=0;i<9;i++){let a=-.12+i/8*(P+.24);o.push(d(RC142[i%4],-6+Math.cos(a)*6.4,Math.max(.7,Math.sin(a)*8),-30.5,1.9+q142(i+3)*.5,1.8+q142(i+5)*.4,1.8))}
 o.push(R("#4a4069",10,6.6,-28.9,6.3,6.9,1.3,[P/2,0,0]),d("#5a4f80",10,3.6,-31.4,9,11,2.6));for(let i=0;i<8;i++){let z=1-i*4.1;o.push(R(i%2?"#a79bc9":"#b9aede",cx144(z),.05,z,1.5,1.65,.1))}return o},
ck144=(e,t,m)=>{Hn.zck138||=()=>[R("#fff6e6",0,.03,0,7.6,7.6,.06),N("#8a5cff",0,.06,0,7.6,.22,[P/2,0,0]),...[...Array(60)].map((_,k)=>{let a=k*P/30,b=k%5===0;return T(b?"#5a2f8a":"#c9bce8",Math.sin(a)*(b?6.5:6.9),.1,-Math.cos(a)*(b?6.5:6.9),b?.3:.12,.06,b?1.3:.6,[0,-a,0],.03)})];Hn.zhs138||=()=>[T("#ff5f8f",0,.24,-1.9,.55,.14,4.2,[0,0,0],.06),$("#ff5f8f",0,.24,-4.5,.7,1.2,[-P/2,0,0]),R("#ffd23d",0,.26,0,.6,.6,.24)];Hn.zhl138||=()=>[T("#4db8ff",0,.16,-2.9,.34,.1,6,[0,0,0],.04),$("#4db8ff",0,.16,-6.2,.44,.8,[-P/2,0,0])];
 let q=e.qh138;if(!q)return;let M=q.m||0,a=-((q.h%12)+M/12)*P/6,b=-M*P/6;e.ha138??=a;let D=Math.atan2(Math.sin(a-e.ha138),Math.cos(a-e.ha138));e.ha138+=D*.12;m("hck","zck138",10,6.6,-28.1,.78).rotation.set(P/2,0,0);m("hhs","zhs138",10,6.6,-28,.78).rotation.set(P/2,e.ha138,0);m("hhl","zhl138",10,6.6,-28,.78).rotation.set(P/2,b,0)},
// a tank with somebody in it
tank144=(e,t,m,j,x,z,on)=>{let c=COL144[j],a=AN144[j],k9="zt"+a,B=e.brk144?.j===j?Math.min(1,e.brk144.t/.9):0,S=Math.sin,big=j===12?1.25:1;Hn[k9]||=()=>zh138(a,3.9);
 m("lb"+j,(Hn["lab"+j]||=()=>lab144(c,0),"lab"+j),x,0,z,big).castShadow=!1;
 let bob=S(t*1.5+j)*.28,v=m("ha"+j,k9,x+(B?S(t*70)*.25*B:0),(2.2+bob)*big,z,big*(1+B*.18),e.dn144?.a===a?t*5:S(t*.7+j)*.32+(x<0?.5:x>0?-.5:0));v.rotation.z=S(t*1.1+j)*.08;v.castShadow=!1;
 m("pw"+j,(Hn["pow"+j]||=()=>pow144(c),"pow"+j),v.position.x,v.position.y,z,1.55*big,v.rotation.y).castShadow=!1;
 let g=pool144("gl"+j,"gl144",()=>I([R("#ffffff",0,4.95,0,3.15,3.15,7.7)]),liq144(c));g.position.set(x,0,z);g.scale.setScalar(big*(1+B*.05*S(t*60)));g.renderOrder=6;
 let w=pool144("gw"+j,"gw144",()=>I([R("#ffffff",0,4.95,0,3.28,3.28,7.75)]),V.gl144||(V.gl144=new ei({color:"#eafaff",transparent:!0,opacity:.1,roughness:.03,metalness:0,envMapIntensity:2.2,clearcoat:1,depthWrite:!1})));w.position.set(x,0,z);w.scale.setScalar(big);w.renderOrder=7;
 for(let i=0;i<14;i++){let f=(t*(.16+q142(i)*.2)+i/14)%1,r=2.6*q142(i+20);k(Pt.led,x+Math.cos(i*2.4+t*.3)*r*big,(1.4+f*7)*big,z+Math.sin(i*2.4)*r*big+.3,.9+q142(i)*1.3,.9+q142(i)*1.3,.9+q142(i)*1.3,0,0,0,"#ffffff")}
 let p=1+S(t*2.6+j)*.14+(on?.5:0)+B;k(Pt.glow,x,4.8*big,z-2.6,15*p,1,15*p,P/2,0,0,c);k(Pt.glow,x,.12,z+1.5,19*p,1,15*p,0,0,0,c);
 // sparks jump between the boilers and the cap
 if(S(t*3.1+j*1.7)>.1||on||B)for(let s of[-1,1])for(let i=0;i<9;i++){let u=i/8,n=Math.floor(t*16)+i*7+j;k(Pt.led,x+s*(6-u*5.4)*big+(q142(n)-.5)*.9,(4.9+u*6.6)*big+(q142(n+3)-.5)*.9,z-1.1*big+(q142(n+5)-.5)*.5,1.5,1.5,1.5,0,0,0,i%2?"#ffffff":c)}
 if(B)for(let i=0;i<10;i++){let n=Math.floor(t*12)+i*13;k(Pt.star,x+(q142(n)-.5)*6.4,2+q142(n+2)*6,z+3.3,.6+B,.6+B,.6+B,0,0,q142(n)*6,"#ffffff")}},
// everything in the long cave
cave144=(e,t,m)=>{Pt.fr144=(Pt.fr144||0)+1;let s=e.R.s,c=Pt;if(s===0){let me=e.p.find(p=>!p.gh)||e.p[0],F=Pt.s.fog,z=me.z;D0=Math.hypot(ct.position.x-me.x,ct.position.y-me.y,ct.position.z-z);F.near=D0+12;F.far=D0+74;
  if(z>-29){let v=m("cvH","z144h",0,0,0);v.castShadow=!1;ck144(e,t,m);hk138(e,t,m,0);for(let i=0;i<4;i++){let[x,Z]=[[-17,-14],[17,-16],[-13.5,-25],[1.5,-27]][i];torch144(m,"th"+i,x,Z,t)}}
  for(let r=0;r<6;r++){let z0=zr144(r);if(z0>z+17||z0<z-84)continue;m("rw"+r,(Hn["z144r"+r]||=()=>row144(r),"z144r"+r),0,0,0).castShadow=!1;
   for(let q of[0,1]){let j=r*2+q,S=q?1:-1,x=S*23;if(z0>z+13||z0<z-64)continue;tank144(e,t,m,j,x,z0-3.6,e.R.hj===j);for(let n=0;n<14;n++){let f=n*.449+t;k138(c.led,S*17+Math.cos(f)*1.9,.16,z0+1.6+Math.sin(f)*1.9,e.R.hj===j?"#8dff9d":"#ffd23d")}torch144(m,"ts"+j,S*11.8,z0-5.6,t);k(c.glow,S*(cx144(z0)*S+7.4),2.5,z0+4.3,3.4,1,3.4,1,0,0,COL144[j])}}
  if(z<-150){Hn.z144e||=end144;m("cvE","z144e",0,0,0).castShadow=!1;let on=e.R.hj===12;if(window.KG138?.())for(let n=0;n<18;n++){let f=n*.349-t;k138(c.led,Math.cos(f)*2.3,.5,END144+6+Math.sin(f)*2.3,on?"#8dff9d":"#ff6f5a")}tank144(e,t,m,12,0,END144-4,on);for(let i=0;i<4;i++)torch144(m,"te"+i,[-9,9,-13,13][i],END144+[-8,-8,1,1][i],t)}
  for(let i=0;i<16;i++)k(c.led,me.x+Math.sin(t*.25+i*2.1)*15,2+Math.sin(t*.7+i)*1.4,z-8+Math.cos(t*.3+i*1.7)*13,.7,.7,.7,0,0,0,CR142[i%4])}
 else if(s===1){let g=e.W.steps[1],F=e.bf,j=e.th138|0,col=COL144[j];m("lbB",(Hn["labB"+j]||=()=>lab144(col,1),"labB"+j),0,0,g.z1-.4,1.1).castShadow=!1;k(c.glow,0,3,g.z1-2,22,1,16,P/2,0,0,col);
  if(F&&F.st!=="fin"&&!F.hide){let M=(F.g?.s||3),hit=F.st==="hurt"||F.st==="open",p=1+Math.sin(t*5)*.12;
   // the power around a boss: a light behind him, a ring at his feet, crystals that circle him, sparks
   k(c.glow,F.x,F.y+M*1.2,F.z-1.4,M*5.4*p,1,M*5.4*p,P/2,0,0,col);k(c.glow,F.x,F.y+.1,F.z,M*5*p,1,M*5*p,0,0,0,col);
   let bm=null;for(let K in Pt.m)if(K.startsWith("8bs0")&&Pt.m[K].visible)bm=Pt.m[K];let w=M,h=M*2;if(bm){bm.geometry.boundingBox||bm.geometry.computeBoundingBox();let b=bm.geometry.boundingBox;w=Math.max(b.max.x,-b.min.x)*bm.scale.x;h=b.max.y*bm.scale.y}
   let cw=m("bcr",(Hn["zbc"+j]||=()=>[N("#ffc93a",0,0,0,1,.1,[P/2,0,0]),...[...Array(9)].map((_,i)=>$(i%3===0?"#ffc93a":col,Math.cos(i*.698),.42+(i%3===0?.2:0),Math.sin(i*.698),.15,i%3===0?1.1:.75))],"zbc"+j),F.x,F.y+h+.5+Math.sin(t*2)*.18,F.z,w*.5,t*.7);cw.castShadow=!1;
   if(!hit)for(let i=0;i<6;i++){let a=i*1.047+t*1.1,v=m("or"+i,(Hn["zor"+j]||=()=>[$(col,0,.34,0,.2,.68),$(col,0,-.2,0,.2,.4,[P,0,0])],"zor"+j),F.x+Math.cos(a)*w*1.5,F.y+h*(.55+Math.sin(t*2+i)*.1),F.z+Math.sin(a)*w*1.1,w*.55,a);v.rotation.z=.2;v.castShadow=!1}
   for(let i=0;i<26;i++){let a=i*.2417+t*2.2;k138(c.led,F.x+Math.cos(a)*M*1.1,F.y+.2+(i%2)*.2,F.z+Math.sin(a)*M*1.1,i%2?"#ffffff":col)}
   if(Math.sin(t*2.3)>.2)for(let b=0;b<3;b++){let a0=Math.floor(t*9+b*3)*2.1+b*2.1;for(let i=0;i<7;i++){let n=Math.floor(t*18)+i*5+b*31;k(c.led,F.x+Math.cos(a0)*M*(.6+i*.13)+(q142(n)-.5)*.6,F.y+M*(.5+i*.24)+(q142(n+2)-.5)*.5,F.z+Math.sin(a0)*M*.7+.6,1.7,1.7,1.7,0,0,0,i%2?"#ffffff":col)}}}}
 done144()},
torch144=(m,n,x,z,t)=>{Hn.z142t||=()=>[R("#8a5f3c",0,1.5,0,.16,.2,3),R("#ffc93a",0,3,0,.5,.34,.4),d("#ffb02e",0,3.55,0,.34,.55,.34),d("#fff0a0",0,3.45,.1,.2,.34,.24)];m(n,"z142t",x,0,z,1).castShadow=!1;k(Pt.glow,x,3.6,z+.3,5+Math.sin(t*7+x)*.4,1,5,1,0,0,"#ffb04d");k(Pt.glow,x,.1,z,9,1,9,0,0,0,"#e07a2a")};
Hn.z144h=()=>hub144();
