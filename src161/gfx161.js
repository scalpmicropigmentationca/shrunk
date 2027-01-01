/* ---- Lunar New Year, in wool: a village street at dusk, and a lion made of two plushies. Our own lion ---- */
function li161(c,d){let u=K75.u,w=K75.w,C=K75.C,N=K75.N,P=K75.P,k="#3a2432",f="#fff6e6";return[u(c,0,.1,0,1.02,.8,.95),u(c,0,.05,.62,.86,.46,.6),w(d,0,-.2,1.06,1.34,.16,.34,[0,0,0],.08),w("#c4304a",0,-.36,.82,1.14,.2,.62,[0,0,0],.08),w(d,0,-.62,.78,1.2,.18,.7,[.22,0,0],.08),...[-.42,-.14,.14,.42].map(x=>w(f,x,-.32,1.13,.17,.16,.1,[0,0,0],.03)),
 u(d,0,.2,1.16,.26,.18,.18),u(d,0,.98,.1,.17,.36,.17,[-.25,0,0]),K75.at("#ffe04d",0,.66,.72,.2),
 ...[-1,1].flatMap(s=>[u(f,s*.44,.38,.78,.3,.32,.22),u(k,s*.42,.38,.96,.15,.19,.09),u("#ffffff",s*.37,.45,1.04,.05),...[0,1,2,3].map(i=>u(f,s*(.2+i*.17),.74-(i>2?.1:0)+(i%2)*.05,.68-i*.07,.14,.13,.13)),u("#f58aa2",s*.74,.02,.78,.17,.13,.12),u(c,s*.94,.62,-.1,.2,.34,.14,[0,0,-s*.5]),u("#ffb3a0",s*.95,.62,.02,.1,.2,.06,[0,0,-s*.5]),...[0,1,2,3,4].map(i=>u(i&1?d:f,s*(1-i*.02),.36-i*.24,-.06+i*.07,.19,.19,.2))]),
 ...Array.from({length:7},(_,i)=>u(i&1?f:d,(i-3)*.19,-.78-(3-Math.abs(i-3))*.05,.86,.13,.19,.12)),...Array.from({length:9},(_,i)=>{let a=(i/8-.5)*3;return u(i&1?f:d,Math.sin(a)*1,.16+Math.cos(a)*.78,-.4,.22,.22,.2)})]}
// one piece of the cloth back, with a fringe
function lb161(c,d){let u=K75.u,w=K75.w,P=K75.P;return[u(c,0,0,0,.94,.4,.52),u(d,0,.34,0,.26,.16,.34),...[-1,1].flatMap(s=>[u("#fff6e6",s*.8,-.2,0,.2,.24,.44),u(d,s*.9,-.42,-.16,.1,.19,.12),u(d,s*.9,-.42,.16,.1,.19,.12)])]}
var C161=[["#e0442e","#ffc93d"],["#f0a92a","#d9402e"],["#3b9aa3","#ffd98a"]],
 M161=[
 // a lantern, a tangerine with its leaf, a blossom branch, a drum
 ()=>{let u=K75.u,N=K75.N,C=K75.C,P=K75.P;return[u("#d9402e",0,0,0,.72,.58,.72),...[0,1,2].map(i=>N("#ffc93d",0,0,0,.69,.04,[0,i*P/3,0])),C("#ffc93d",0,.56,0,.3,.3,.14),C("#ffc93d",0,-.56,0,.32,.32,.14),...[-1,0,1].map(i=>C("#ffc93d",i*.1,-.82,0,.035,.035,.44))]},
 ()=>{let u=K75.u,C=K75.C;return[u("#f58a1f",0,-.06,0,.74,.64,.74),u("#ffb04d",-.24,.18,.52,.2,.14,.1),C("#6a4a2a",0,.62,0,.06,.06,.22),u("#4f9a4a",.3,.7,.02,.34,.08,.2,[0,0,.35]),u("#6fbf5a",-.24,.68,.04,.24,.07,.15,[0,0,-.4])]},
 ()=>{let u=K75.u;return[...[0,1,2,3,4].map(i=>{let a=i*1.2566+1.57;return u(i&1?"#ff9dbb":"#f57fa6",Math.cos(a)*.46,Math.sin(a)*.46,0,.36,.36,.16)}),u("#ffe04d",0,0,.14,.22,.22,.14),...[0,1,2,3,4].map(i=>{let a=i*1.2566+.94;return u("#c9902f",Math.cos(a)*.3,Math.sin(a)*.3,.2,.05)})]},
 ()=>{let u=K75.u,N=K75.N,C=K75.C,P=K75.P;return[C("#3f6fae",0,0,0,.7,.7,.86),C("#fff0d8",0,.45,0,.62,.62,.06),N("#ffc93d",0,.43,0,.7,.08,[P/2,0,0]),N("#ffc93d",0,-.43,0,.7,.08,[P/2,0,0]),...Array.from({length:8},(_,i)=>u("#ffc93d",Math.cos(i*.785)*.71,(i&1?.14:-.14),Math.sin(i*.785)*.71,.07)),C("#a86a3a",.22,.74,.1,.05,.05,.95,[.2,0,1.05]),u("#d9402e",-.24,.96,.02,.12)]}];
function se161g(){let u=K75.u,N=K75.N,P=K75.P;["x9tln","x9ttg","x9tbl","x9tdr"].forEach((k,i)=>K75.Nt[k]=()=>{let g=K75.I(M161[i]());if(i===3)g.rotateX(.5);return g.scale(1.25,1.25,1.25).translate(0,1.1,0)});K75.Nt.x9tet=()=>K75.I(li161(...C161[0])).rotateY(-.3).scale(1.02,1.02,1.02).translate(0,1.05,0);
 return{nlio:()=>K75.I(li161(...C161[0])).scale(.34,.34,.34).translate(0,.45,.02)&&li161(...C161[0]).map(g=>g.scale(.3,.3,.3).translate(0,.46,.02))}}
function Btet(e,g,t){let P=K75.P,u=K75.u,w=K75.w,C=K75.C,N=K75.N,c$=K75.$,n=(l,x=0,y=0,z=0,s=1,r=0)=>t(K75.I(l),K75.O.toy,x,y,z,s,r),q0=K75.Yt;K75.Yt=K75.Ls;try{
 // the ground goes on to the hills: a paved street with moss beside it
 n([w("#6b8a55",0,-.6,-6,110,1,70,[0,0,0],.3)]);n([w("#c9a884",0,-.1,2.2,30,.22,15,[0,0,0],.1)]);
 n(Array.from({length:66},(_,i)=>{let r=i/11|0,c=i%11;return w(["#d9bc98","#cfae8a","#e0c6a4"][(i*7+r)%3],(c-5)*2.45+(r&1?.6:-.6),.03,-3.4+r*2.15,2.2,.1,1.95,[0,0,0],.05)}));
 n([[-26,-26,11],[-8,-32,14],[14,-30,12],[31,-24,11],[-40,-18,10],[44,-16,9]].map(([x,z,r],i)=>u(["#4f7a5a","#456c56","#587f58"][i%3],x,-3,z-8,r*1.5,r*.62,r)));
 // four houses with curved tile roofs, each with a bracket for its sign
 T161.x.forEach((X,i)=>{let c=["#f0d9a8","#e9b8a0","#f0d9a8","#b9d3c0"][i],rf=["#8e3a2a","#2b6a74","#8e3a2a","#6a4585"][i];n([w(c,X,2.3,-8.2,4.7,4.8,3.6,[0,0,0],.15),w("#8a5c3c",X,.3,-6.36,4.9,.5,.3,[0,0,0],.08),w("#6a3a2a",X,1.55,-6.3,1.7,2.9,.25,[0,0,0],.08),w("#8e4a34",X-.42,1.5,-6.14,.76,2.6,.14,[0,0,0],.05),w("#8e4a34",X+.42,1.5,-6.14,.76,2.6,.14,[0,0,0],.05),...[-1,1].flatMap(s=>[w("#ffe0a0",X+s*1.62,2,-6.34,.84,1.1,.12,[0,0,0],.05),w("#6a3a2a",X+s*1.62,2,-6.26,.08,1.1,.1,[0,0,0],.02),w("#c4302a",X+s*.98,1.9,-6.1,.26,2,.08,[0,0,0],.03),u("#ffc93d",X+s*.98,2.6,-6.03,.08),u("#ffc93d",X+s*.98,1.9,-6.03,.08)]),
   ...[0,1,2,3].map(j=>w(j&1?rf:K75.Bt(rf,.12),X,5.05+j*.36,-7.9-j*.28,5.6-j*.55,.34,4.4-j*.7,[0,0,0],.14)),...[-1,1].flatMap(s=>[u(rf,X+s*2.75,5.25,-6.1,.3,.24,.5,[.3,0,s*.5]),u("#ffc93d",X+s*2.96,5.5,-5.8,.14)]),w("#ffc93d",X,6.5,-8.75,3.7,.24,.34,[0,0,0],.1),
   C("#6a3a2a",X,6.35,-5.5,.07,.07,2.1,[P/2,0,0]),C("#eeddce",X,5.35,T161.sz,.035,.035,2)]);
  n([C(i&1?"#2b6a74":"#b4532c",X,.1,T161.z,1.2,1.2,.1),N("#ffd98a",X,.16,T161.z,1.12,.09,[P/2,0,0])])});
 // a yellow apricot tree and a pink peach tree, the two New Year trees of Vietnam, and kumquats in pots
 for(let[x,c,d]of[[-12.9,"#ffd23d","#ffe98a"],[12.9,"#ff9dbb","#f57fa6"]])n([C("#8a5c3c",x,1.5,-1.4,.2,.34,3),C("#8a5c3c",x-.5,3,-1.4,.1,.16,1.7,[0,0,.7]),C("#8a5c3c",x+.5,3.1,-1.4,.1,.16,1.8,[0,0,-.6]),...Array.from({length:30},(_,i)=>{let a=i*2.4,r=.35+((i*7)%10)*.16;return u(i%3?c:d,x+Math.cos(a)*r,3.4+((i*3)%9)*.2,-1.4+Math.sin(a)*r*.8,.2+(i%4)*.03)}),C("#b4532c",x,.3,-1.4,.85,.65,.7)]);
 for(let x of[-5.6,0,5.6])n([C("#3f6fae",x,.4,-5.8,.44,.34,.8),u("#4f9a4a",x,1.35,-5.8,.62,.72,.6),...Array.from({length:9},(_,i)=>u("#f58a1f",x+Math.cos(i*2.4)*.55,1+((i*5)%8)*.12,-5.8+Math.sin(i*2.4)*.4+.2,.12))]);
 // square rice cakes tied with a red string (bánh chưng) on one table, dumplings on the other
 n([w("#8a5c3c",-12.4,.75,3.2,2,.16,2,[0,0,0],.05),...[-.7,.7].map(z=>C("#6a3a2a",-12.4,.35,3.2+z,.1,.1,.7)),...[[-.45,-.45],[.45,-.4],[-.4,.45],[.1,0,1]].flatMap(([a,b,k])=>[w("#5f8a3a",-12.4+a,1.08+(k?.46:0),3.2+b,.74,.42,.74,[0,.1,0],.06),w("#d9402e",-12.4+a,1.08+(k?.46:0),3.2+b,.1,.45,.77,[0,.1,0],.02),w("#d9402e",-12.4+a,1.08+(k?.46:0),3.2+b,.77,.45,.1,[0,.1,0],.02)])]);
 n([w("#8a5c3c",12.4,.75,3.2,2,.16,2,[0,0,0],.05),...[-.7,.7].map(z=>C("#6a3a2a",12.4,.35,3.2+z,.1,.1,.7)),C("#c98c5f",12.4,1,3.2,.86,.8,.34),...Array.from({length:7},(_,i)=>{let a=i*1.05,r=i===6?0:.5;return u("#fff3e0",12.4+Math.cos(a)*r,1.24,3.2+Math.sin(a)*r,.24,.17,.17,[0,a,0])})]);
 // the firecracker strings (paper), and the star to end on
 for(let s of[-1,1])n([C("#6a3a2a",s*11.6,2.6,-4.6,.1,.12,5.2),...Array.from({length:12},(_,i)=>C(i&1?"#e0442e":"#c4302a",s*11.6+(i&1?.16:-.16),1+i*.29,-4.35,.1,.1,.34,[0,0,i&1?-.6:.6])),u("#ffc93d",s*11.6,4.7,-4.35,.24)]);
 {let[x,z]=T161.rug;n([C("#8e3a2a",x,.1,z,1.9,1.9,.1),N("#ffd98a",x,.16,z,1.82,.09,[P/2,0,0])]);let s=n([K75.at("#ffd23d",0,0,.05,1.2)],x,.2,z);s.rotation.x=-P/2}
 // strings of lanterns across the street
 n(Array.from({length:23},(_,i)=>{let a=i/22*2-1;return[K75.u(i&1?"#ffb03d":"#e0442e",a*13.4,8.3+a*a*1.5-(i&1)*.1,-4.9,.34,.38,.34),C("#ffc93d",a*13.4,7.84+a*a*1.5-(i&1)*.1,-4.9,.09,.09,.14)]}).flat());
 }finally{K75.Yt=q0}}
function Rtet(e,t,o,V,A,a,BL,model,i,cam,P){let wd=.6115*a,D=Math.max(20.5,27.5/wd),k0=V.ph==="in"?Math.max(0,1-V.T):0,en=V.ph==="end"?1:0;k0=k0*k0*(3-2*k0);V.z156=(V.z156||0)+(en-(V.z156||0))*.03;let Z=V.z156;cam.position.set(0,D*.42+1.6+k0*3-Z*2,D*.9+k0*4-Z*2);cam.lookAt(0,2.5+Z*.7,-1.6);
 o.l.position.set(-8,18,13);o.l.target.position.set(0,0,-1);o.l.target.updateMatrixWorld();o.s.fog.near=46;o.s.fog.far=120;let gl=(x,y,z,s,col)=>K75.D(o.glow,x,y,z,s,1,s,0,0,0,col),q=V.q;
 T161.x.forEach((X,j)=>{gl(X,.2,-5.4,5,"#ffb35a");let v=q?.op[j],no=q?.no.includes(j),sh=q?.sh[j]||0,hit=V.li.some(l=>l.at===j),show=q&&v!=null&&V.ph==="go"&&!(V.md&&q.t>2);if(!show)return;
  let x=X+Math.sin(sh*22)*.2*sh,y=3.55+Math.sin(t*1.5+j)*.05,S=(hit?1.42:1.22),dn=q.ok&&v===q.an;if(V.e5){let m=i("sg"+j,"tk161"+v,()=>K75.I(M161[v]()));m.position.set(x,y,T161.sz+.35);m.rotation.set(v===3?.55:0,Math.sin(t*1.2+j)*.25+(dn?t*3:0),0);m.scale.setScalar(S);K75.tint105(m,no?"#5a5470":"#ffffff")}
  else{let m=i("sg"+j,"tb161",()=>K75.I([K75.w("#fff0d8",0,0,0,2.1,1.5,.2,[0,0,0],.12),K75.w("#b4532c",0,.8,0,2.3,.2,.3,[0,0,0],.08),K75.w("#b4532c",0,-.8,0,2.3,.2,.3,[0,0,0],.08)]));m.position.set(x,y,T161.sz);m.rotation.set(0,0,Math.sin(t*1.2+j)*.03);m.scale.setScalar(hit?1.1:1);K75.tint105(m,no?"#6a6480":"#ffffff")}
  // the greens hang under the sign until a lion picks them
  if(!no&&!(dn&&q.t>.3)){let m=i("gr"+j,"gr161",()=>K75.I([...Array.from({length:9},(_,k)=>K75.u(["#7fd06a","#5fae4f","#a5e08a"][k%3],Math.cos(k*.7)*.3,-.1-(k%3)*.12,Math.sin(k*.7)*.3,.26,.32,.14,[.3*Math.sin(k*.7),-k*.7,0])),K75.w("#d9402e",0,.26,0,.2,.34,.06,[0,0,0],.03)]));m.position.set(x,4.72,T161.sz+.25);m.rotation.set(0,t*.5,Math.sin(t*2+j)*.07);m.scale.setScalar(.7)}
  if(!no)gl(X,.24,T161.z,hit?4.9:3.3+Math.sin(t*3+j)*.35,hit?"#8dff9d":"#ffe8b0")});
 if(V.md&&V.mt>2.4&&!en){let[x,z]=T161.rug;gl(x,.3,z,5.6+Math.sin(t*3)*.7,"#ffd23d")}
 // soft woolly fireworks when the dance is done: slow blooms, never a flash
 if(en||V.md)for(let k=0;k<(en?4:2);k++){let T=(V.t5*.34+k*.27)%1,c=Math.floor(V.t5*.34+k*.27),X=((c*37+k*53)%21)-10,Y=8.6+((c*17+k*29)%3),r=Math.sin(Math.min(1,T*1.5)*P/2)*3.1,s=.3*Math.sin(Math.min(1,T*1.05)*P),cl=["#ffd23d","#ff8fb0","#8fe0c0","#ffb04d","#b79ad8"][(c+k)%5];if(s>.03)for(let j=0;j<14;j++){let b=j*.4488,dummy=K75.D(BL,X+Math.cos(b)*r,Y+Math.sin(b)*r-T*T*1.4,-11,s,s,s,0,0,0,cl)}}
 // the plushies, and the lion over them
 let all=[...V.f,...V.hp];all.forEach((p,g)=>{let M=2.1,l=V.li.find(l=>l.a===p||l.b===p),m=model(g,p,M,p.x,p.y,p.z,p.ch>0&&!p.run?{cheer:1}:!p.on?{air:1}:p.run?{walk:1.15,rate:17}:{hold:1,both:1});if(l&&V.ph!=="in"){m.al.rotation.set(-2.5,0,-.1);m.ar.rotation.set(-2.5,0,.1)}gl(p.x,p.y+.1,p.z,p.help?2.6:3.4,p.col||"#e07a4e")});
 for(let l of V.li){let c=l.c%3,{a:h,b:T}=l,n=6,hx=h.x+Math.sin(l.yw||0)*.15,hz=h.z+Math.cos(l.yw||0)*.15,run=h.run||T.run,b0=run?Math.abs(Math.sin(t*9))*.18:Math.sin(t*2)*.04,hy=h.y+3.05+b0,ty=T.y+2.55,fy=l.yw||0,look=en?0:l.up?0:fy;
  // the face turns toward you when the lion stands still, so you can always see who it is
  l.fy??=0;let want=run?fy:Math.max(-.7,Math.min(.7,Math.atan2(Math.sin(fy),Math.cos(fy))*.35));l.fy+=(Math.atan2(Math.sin(want-l.fy),Math.cos(want-l.fy)))*.12;
  let H=i("lh"+l.c,"lh161"+c,()=>K75.I(li161(...C161[c])));H.castShadow=!0;H.position.set(hx,hy+.25,hz);H.rotation.set(l.up?-.35:run?Math.sin(t*9)*.1:Math.sin(t*1.7)*.06,l.fy,run?Math.sin(t*4.5)*.14:Math.sin(t*1.1)*.05);H.scale.setScalar(1.06);
  for(let j=0;j<n;j++){let f=(j+.9)/n,X=hx+(T.x-hx)*f,Zz=hz-.35+(T.z-hz+.35)*f,y=hy-.12+(ty-hy)*f+Math.sin(f*P)*.22+Math.sin(t*(run?9:2)-j*.8)*(run?.13:.03),s=1-f*.16,m=i("lb"+l.c+j,"lb161"+c,()=>K75.I(lb161(...C161[c])));m.position.set(X,y,Zz);m.rotation.set(0,Math.atan2(hx-T.x,hz-T.z),0);m.scale.set(s,s,.82)}
  let m=i("lt"+l.c,"lt161"+c,()=>K75.I([0,1,2,3,4].map(k=>K75.u(k&1?"#fff6e6":C161[c][1],(k-2)*.13,.3+(2-Math.abs(k-2))*.16,-.1,.12,.34,.12,[-.3,0,-(k-2)*.3]))));let d=Math.atan2(hx-T.x,hz-T.z);m.position.set(T.x-Math.sin(d)*.45,ty+.1,T.z-Math.cos(d)*.45);m.rotation.set(0,d,Math.sin(t*(run?10:4))*.35);m.scale.setScalar(1)}}
