// ======== BOSS FIGHTS: a hidden cave you walk into (Joe, 1 Jan 2027: "make it look more like a hidden cave you walk into", "it should fill the whole screen not be a platform") ========
// Three rooms, one merged shape each, only the one you are in is drawn: the hill with the hidden mouth, the big cavern with the clock, the den where you fight.
KD26.cave={title:"Cave",wall:"#4a4069",floor:"#4a4069",chk:"#4a4069",shelf:"#4a4069",cl:"#6a5f8f",alt:"#7a6ea3",tr:"#ffd78a",hi:"#8d80b8",hit:"#ffd78a",sky:"#2a2150",sea:"#3b3f86",slat:["#6a5f8f","#8d80b8"],tone:"#cfc6e8"};
var q142=i=>{let v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)},RC142=["#6d6194","#5b5080","#7a6ea6","#4f456f"],CR142=["#7df0ff","#ff9be6","#c3a6ff","#9dffb8"],
gr142=t=>{for(let[c,z,d]of[["#5f8f68",118,120],["#6b6096",-42,200]]){let r=new q(new le(260,d).rotateX(-P/2),Xe(c));r.position.set(0,0,z);r.receiveShadow=!0;r.renderOrder=-20;t.add(r)}},
// a bunch of crystals, a mushroom, a little pile of stones
cry142=(x,y,z,s,i)=>[0,1,2].map(j=>$(CR142[(i+(j===2))%4],x+(j-1)*.55*s,y+(j===1?1:.62)*s,z+(j===1?0:.2)*s,(j===1?.44:.3)*s,(j===1?2.3:1.4)*s,[0,0,(1-j)*.34])),
mus142=(x,z,s,c)=>[R("#fff3dc",x,.45*s,z,.2*s,.28*s,.9*s),d(c,x,1*s,z,.72*s,.46*s,.72*s),d("#fff6e6",x+.25*s,1.32*s,z+.34*s,.13*s),d("#fff6e6",x-.32*s,1.22*s,z+.36*s,.1*s)],
// walls like a bowl: every row of rocks is farther out and higher, so there is rock up to the edge of the picture
bowl142=(rx,rz,cz,gap)=>{let o=[];for(let k=0;k<4;k++){let n=13+k*2;for(let i=0;i<=n;i++){let a=-.42+i/n*(P+.84),X=Math.cos(a)*(rx+k*7.5),Z=cz-Math.sin(a)*(rz+k*6),v=q142(k*40+i),h=3.4+k*4.6+v*1.6;if(gap&&k<2&&Math.abs(X)<11&&Z<cz)continue;o.push(d(RC142[(i+k)%4],X,h*.34,Z,4.6+k*.9+v*1.2,h,4+v))}}
 for(let i=0;i<12;i++){let a=.1+i/11*(P-.2),s=.9+q142(i+9)*.9;if(gap&&Math.abs(Math.cos(a)*(rx-2.6))<8)continue;o.push(...(i%3===1?mus142(Math.cos(a)*(rx-5.6),cz-Math.sin(a)*(rz-5.2),s*1.3,["#ff8fb8","#6fc8ff","#ffb84d"][i%4%3]):cry142(Math.cos(a)*(rx-5.4),0,cz-Math.sin(a)*(rz-5),s*1.5,i)))}
 for(let i=0;i<9;i++){let a=.35+i/8*(P-.7);o.push(...cry142(Math.cos(a)*(rx+1.5),4.6+q142(i)*1.5,cz-Math.sin(a)*(rz+1),1.7,i+1))}
 return o},
// the way through: an arch of stones with the dark behind it
arch142=(x,z,w,h)=>[d("#120d26",x,h*.42,z-1.1,w*1.02,h*.72,.9),...[...Array(9)].map((_,i)=>{let a=-.12+i/8*(P+.24);return d(RC142[i%4],x+Math.cos(a)*(w+.7),Math.max(.7,Math.sin(a)*(h+.4)),z,1.5+q142(i+3)*.5,1.45+q142(i+5)*.4,1.5)})],
vin142=s=>{let o=[];for(let i=0;i<5;i++){let x=i*.98*s,L=5-i*.5+q142(i)*.6;for(let j=0;j<Math.round(L/.55);j++)o.push(d(j%2?"#6fbf74":"#57a663",x+Math.sin(j*1.3+i)*.14,-j*.55,.1*(i%2),.3,.36,.18,[0,0,j%2?.5:-.5]));if(i%2===0)o.push(d("#ff9fc4",x,-L*.55,.26,.24),d("#ffe04d",x,-L*.55,.46,.1))}return o},
tre142=(x,z,s)=>[R("#8a5f3c",x,1.5*s,z,.42*s,.6*s,3*s),d("#4f9a66",x,4.1*s,z,2*s,1.7*s,2*s),d("#62b377",x-.8*s,5.2*s,z+.3,1.4*s,1.2*s,1.4*s),d("#58a66c",x+.9*s,4.9*s,z+.2,1.3*s,1.1*s,1.3*s)],
out142=()=>{let o=arch142(0,58,5,7.6);
 // the hill, as wide as the screen
 for(let k=0;k<4;k++)for(let i=-7;i<=7;i++){let v=q142(k*31+i+50),x=i*6.4+(k%2?3.2:0),h=4.5+k*4.6+v*1.8;if(k<2&&Math.abs(x)<9.5)continue;o.push(d(k===3||v>.62?"#5f9a6c":RC142[(i+k+8)%4],x,h*.36,56-k*4.4-Math.abs(x)*-.13,4.7,h,4.2))}
 o.push(d("#5f9a6c",0,11.4,55.4,8,2.8,3.6),d("#6fae7a",-3.2,11,57.2,3,1.4,1.6),d("#6fae7a",3.6,10.7,57.1,2.7,1.2,1.5));
 for(let s of[-1,1])o.push(...tre142(s*10.5,64.5,1.15),...tre142(s*17,72,1.4),...tre142(s*24,67,1.7),...tre142(s*19.5,84,1.3),d("#57a663",s*7.9,.8,61.6,1.7,1.25,1.4),d("#6fbf74",s*8.2,.7,63,1.4,1,1.2),d("#ff9fc4",s*6.2,1.9,62.5,.24),d("#ffe04d",s*7.3,1.7,62.8,.22),...mus142(s*5.3,64.4,.85,s>0?"#ff8fb8":"#6fc8ff"),...cry142(s*6.5,0,60.6,.9,s>0?0:2));
 // flat stones show the way in
 for(let i=0;i<8;i++)o.push(R(i%2?"#a79bc9":"#b9aede",Math.sin(i*1.25)*.9,.06,62+i*3.6,1.15,1.25,.12));
 return o},
hal142=()=>[...bowl142(25.5,22.5,-12,1),R("#4a4069",0,7.4,-31.6,7.2,7.8,1.4,[P/2,0,0]),d("#5a4f80",0,4,-34,10,12,3),...[...Array(9)].flatMap((_,i)=>{let x=(i-4)*7+q142(i)*3;return[$(RC142[i%4],x,15.5-q142(i+2)*2,-31-q142(i+7)*4,1.5,7.5,[P,0,0])]})],
den142=()=>bowl142(19,17.5,0,0),
cv142=(e,t,m)=>{let c=Pt,s=e.R.s,g=e.W.steps[s],big=(n,k,f,x,z)=>{Hn[k]||=f;let v=m(n,k,x,0,z);v.castShadow=!1;return v};
 if(s===2){big("cvO","z142o",out142,0,0);let me=e.p[0],u=Math.min(1,Math.max(0,(70-me.z)/7)),w=u*u*(3-2*u);Hn.z142l||=()=>vin142(-1);Hn.z142r||=()=>vin142(1);
  // the leaves that hide the door move out of the way
  for(let q of[-1,1]){let v=m("vn"+q,q<0?"z142l":"z142r",q*(.35+w*3.6),8,59.5,1);v.rotation.z=q*w*.16+Math.sin(t*1.4+q)*.03;v.scale.set(1-w*.45,1,1)}
  // somebody is looking out
  Hn.z142e||=()=>[-.34,.34].map(x=>d("#ffe98a",x,0,0,.2,.26,.08)).concat([-.34,.34].map(x=>d("#2b1b3d",x,0,.07,.1,.16,.05)));for(let[x,y,o,S]of[[-1.5,2.1,0,1.1],[1.3,3.1,2.4,.85],[.3,1.2,4.1,.75]]){let b=Math.sin(t*.9+o)>.93?.08:1,v=m("ey"+o,"z142e",x+Math.sin(t*.5+o)*.2,y,58.25,S);v.scale.set(S,S*b,S);v.castShadow=!1}
  k(c.glow,0,2.6,58.6,7,1,7,P/2,0,0,"#6a4fd0");k(c.glow,0,.2,61.5,8,1,6,0,0,0,"#ffc75a");
  for(let i=0;i<8;i++){let f=(t*.5+i/8)%1;k(c.led,Math.sin(i*1.25)*.9,.5+f*.9,62+i*3.6,1.1*(1-f),1.1*(1-f),1.1*(1-f),0,0,0,"#ffd23d")}
  for(let i=0;i<14;i++)k(c.led,Math.sin(t*.4+i*2.1)*10,1.6+Math.sin(t*.9+i)*1,64+(i*5.3)%22+Math.cos(t*.5+i)*1.5,.8,.8,.8,0,0,0,"#d8ff8a")}
 else{let zc=s===0?-12:g.zc;if(s===0)big("cvH","z142h",hal142,0,0);else big("cvD","z142d",den142,0,zc);
  let rx=s===0?25.5:19,rz=s===0?22.5:17.5;Hn.z142t||=()=>[R("#8a5f3c",0,1.5,0,.16,.2,3),R("#ffc93a",0,3,0,.5,.34,.4),d("#ffb02e",0,3.55,0,.34,.55,.34),d("#fff0a0",0,3.45,.1,.2,.34,.24)];
  for(let i=0;i<6;i++){let a=.2+i/5*(P-.4),x=Math.cos(a)*(rx-6.2),z=zc-Math.sin(a)*(rz-5.8);if(s===0&&Math.abs(x)<7)continue;let v=m("tc"+i,"z142t",x,0,z,1);v.castShadow=!1;k(c.glow,x,3.6,z+.3,5+Math.sin(t*7+i)*.4,1,5,1,0,0,"#ffb04d");k(c.glow,x,.1,z,9,1,9,0,0,0,"#e07a2a")}
  for(let i=0;i<12;i++){let a=.1+i/11*(P-.2);k(c.glow,Math.cos(a)*(rx-5.4),.12,zc-Math.sin(a)*(rz-5),6.5,1,6.5,0,0,0,CR142[i%4])}
  for(let i=0;i<16;i++)k(c.led,Math.sin(t*.25+i*2.1)*rx*.8,3+Math.sin(t*.7+i)*1.6,zc+Math.cos(t*.3+i*1.7)*rz*.7,.7,.7,.7,0,0,0,CR142[i%4])}},
// the planet: a stone hill with the same mouth
pla142=()=>{let K=K75;return[...[...Array(9)].map((_,i)=>{let a=-.1+i/8*(P+.2);return K.u(RC142[i%4],Math.cos(a)*.56,.86+Math.max(0,Math.sin(a))*.62,.32,.2,.19,.2)}),K.u("#6a5f8f",0,1.14,-.1,.74,.6,.42),K.u("#5f9a6c",0,1.66,-.02,.5,.17,.32),K.u("#120d26",0,1.04,.3,.44,.48,.1),...[-.13,.13].flatMap(x=>[K.u("#ffe98a",x,1.16,.4,.075,.095,.04),K.u("#2b1b3d",x,1.16,.435,.035,.055,.02)]),...[-1,1].flatMap(s=>[K.$(CR142[s>0?0:1],s*.84,.98,.3,.11,.46),K.$(CR142[s>0?2:3],s*.98,.84,.34,.08,.3)]),...[-.4,-.24,.3].flatMap((x,i)=>[0,1,2,3].map(j=>K.u(j%2?"#6fbf74":"#57a663",x+(j%2)*.03,1.52-j*.1,.5-j*.01,.06,.075,.04)))].map(g=>g.translate(0,.16,.3).rotateX(.42))};
// ---- Forest Nights: every camper's card shows a toy weapon now, not a hat (Joe: "the art on that menu select is horrible try using weapons there instead"). The hats are still worn in the game
{let u=K75.u,w=K75.w,C=K75.C,N=K75.N,S=K75.$,H=Math.PI/2,W="#9a6238",W2="#c98a52",ST="#c3cee8",SD="#8794bd",G="#ffc93a",DK="#4a3a63",
 tilt=(a,g,y=.95)=>g.map(q=>q.translate(0,-y,0).rotateZ(a).translate(0,y,0)),grip=(x,y0,n,c="#e0506f")=>[...Array(n)].map((_,i)=>N(i%2?c:"#fff0d8",x,y0+i*.1,0,.105,.045,[H,0,0])),I=K75.I;
Object.assign(K75.Nt,{
 // bow and arrow
 w9cam:()=>I(tilt(-.6,[...[...Array(15)].map((_,i)=>{let a=-1.25+i*.1786;return u(i>5&&i<9?"#e0506f":i%2?W2:W,-.72+Math.cos(a)*1.02,.95+Math.sin(a)*1.02,0,.13,.15,.13)}),u(G,-.4,-.05,0,.14),u(G,-.4,1.95,0,.14),C("#fff6e6",-.42,.95,0,.022,.022,1.95),C(W2,.1,.95,.05,.045,.045,1.75,[0,0,H]),S(ST,1.12,.95,.05,.17,.38,[0,0,-H]),w("#ff6f8f",-.66,1.05,.05,.34,.14,.05,[0,0,.5],.03),w("#ff6f8f",-.66,.85,.05,.34,.14,.05,[0,0,-.5],.03)])),
 // the big two-sided axe
 w9cho:()=>I(tilt(-.5,[C(W,0,.8,0,.085,.1,1.9),...grip(0,.05,6),w(DK,0,1.45,0,.3,.52,.26,[0,0,0],.07),...[-1,1].flatMap(s=>[u(SD,s*.46,1.45,0,.42,.56,.11),u(ST,s*.62,1.45,0,.3,.62,.085),u("#eef4ff",s*.76,1.45,0,.15,.56,.05)]),u(G,0,1.45,.14,.11),S(G,0,1.9,0,.13,.34),u(G,0,-.16,0,.14)])),
 // a great hammer
 w9bld:()=>I(tilt(-.5,[C(W,0,.72,0,.09,.1,1.75),...grip(0,.02,6,"#3f9fe0"),w(SD,0,1.5,0,1.1,.58,.56,[0,0,0],.12),w(G,-.34,1.5,0,.14,.64,.62,[0,0,0],.05),w(G,.34,1.5,0,.14,.64,.62,[0,0,0],.05),w(ST,-.62,1.5,0,.18,.68,.66,[0,0,0],.08),w(ST,.62,1.5,0,.18,.68,.66,[0,0,0],.08),u("#4db8ff",0,1.5,.3,.14,.14,.07),u(G,0,-.2,0,.14)])),
 // a frying pan, the strongest thing in any camp
 w9coo:()=>I(tilt(-.55,[C(DK,0,1.3,0,.68,.6,.2,[H,0,0]),N("#6a5a86",0,1.3,.1,.66,.07),C("#2f2545",0,1.3,.09,.56,.56,.05,[H,0,0]),u("#fff6e6",.02,1.3,.15,.36,.3,.06),u(G,.06,1.32,.21,.14,.14,.08),C(DK,0,.42,0,.09,.08,.5),C("#e0506f",0,.02,0,.12,.13,.62),N(G,0,-.34,0,.09,.035)])),
 // a spear with a ribbon
 w9sco:()=>I(tilt(-.62,[C(W2,0,.66,0,.065,.07,2.1),...grip(0,.3,5,"#3fb98a"),S(ST,0,2.02,0,.24,.66),S(SD,0,1.64,0,.24,.2,[Math.PI,0,0]),N(G,0,1.58,0,.13,.06,[H,0,0]),w("#3fb98a",.2,1.38,0,.4,.13,.05,[0,0,-.5],.03),w("#6fe0b0",.17,1.24,.03,.34,.12,.05,[0,0,-.9],.03),u(G,0,-.42,0,.11)])),
 // a boomerang with paw prints, it always comes back
 w9ani:()=>I([...[-1,1].flatMap(s=>[w("#ff9a3d",s*.48,.98,0,1.2,.38,.2,[0,0,s*-.72],.17),w("#ffd98a",s*.5,.97,.07,.86,.15,.12,[0,0,s*-.72],.06),u("#e0506f",s*.9,.6,0,.21,.21,.14)]),u("#ff9a3d",0,1.34,0,.3,.26,.13),u("#5a2f58",0,1.3,.15,.13,.11,.05),...[-.16,-.055,.055,.16].map((x,i)=>u("#5a2f58",x,1.45+(i%3?.05:0),.14,.05,.06,.04))]),
 // a flame sword
 w9fir:()=>I(tilt(-.5,[...[...Array(7)].map((_,i)=>u(i%2?"#ff7a2e":"#ff5a3a",Math.sin(i*1.3)*.07,.78+i*.19,0,.24-i*.022,.2,.1)),...[...Array(6)].map((_,i)=>u(i%2?"#ffe04d":"#ffb02e",Math.sin(i*1.3)*.05,.8+i*.19,.06,.14-i*.014,.15,.07)),S("#ff7a2e",.05,2.16,0,.12,.34),S("#ff5a3a",.27,1.1,0,.09,.32,[0,0,-.5]),S("#ff5a3a",-.27,1.3,0,.09,.32,[0,0,.5]),w(G,0,.56,0,.8,.17,.22,[0,0,0],.07),u("#ff5f7a",0,.56,.12,.12),C(DK,0,.24,0,.09,.09,.5),...grip(0,.1,4),u(G,0,-.1,0,.15)])),
 // sword and shield
 w9gua:()=>I([...tilt(-.55,[w(ST,0,1.45,-.1,.28,1.3,.08,[0,0,0],.04),w("#eef4ff",0,1.45,-.06,.1,1.2,.08,[0,0,0],.03),S(ST,0,2.22,-.1,.17,.3),w(G,0,.76,-.1,.74,.15,.2,[0,0,0],.06),C("#7a5cff",0,.48,-.1,.08,.08,.5),u(G,0,.18,-.1,.13)]),u("#4d7ff0",-.24,.78,.16,.66,.72,.16),u("#4d7ff0",-.24,.42,.16,.42,.56,.14),...[...Array(16)].map((_,i)=>{let a=i*.3927;return u(G,-.24+Math.cos(a)*.63,.74+Math.sin(a)*(Math.sin(a)<0?.82:.7),.2,.085)}),K75.at("#fff0a0",-.24,.82,.36,.34)])})}
// ---- the instrument is a ukulele (Joe: "change the instrument to a ukelele"): two round halves, a hole, a bridge, a neck with frets, four pegs, four strings. It faces away from the one who plays it
var uke142=()=>[d("#c9783f",-.72,0,0,.6,.6,.2),d("#c9783f",-.02,0,0,.47,.47,.2),d("#e8a15f",-.72,0,.1,.54,.54,.13),d("#e8a15f",-.02,0,.1,.41,.41,.13),...[...Array(20)].map((_,i)=>{let a=.75+i*.252;return d("#fff0d2",-.72+Math.cos(a)*.57,Math.sin(a)*.57,.1,.05)}),N("#fff0d2",-.1,0,.22,.2,.04),R("#3a2030",-.1,0,.21,.18,.18,.05,[P/2,0,0]),T("#6a3a24",-.86,0,.23,.12,.44,.1,[0,0,0],.04),T("#8a5230",.95,0,.1,1.3,.24,.16,[0,0,0],.05),...[0,1,2,3,4,5].map(i=>T("#ffe0a0",.5+i*.2,0,.19,.03,.24,.03,[0,0,0],.01)),d("#ff8fb8",.8,0,.2,.04),d("#ff8fb8",1.2,0,.2,.04),T("#c9783f",1.78,0,.08,.46,.4,.15,[0,0,0],.08),...[-1,1].flatMap(s=>[0,1].map(i=>d(["#ff6f7f","#ffb02e","#5fd08a","#4db8ff"][i*2+(s>0?1:0)],1.68+i*.22,s*.27,.08,.085))),...[-1.5,-.5,.5,1.5].map(q=>T("#ffffff",.42,q*.058,.28,2.6,.018,.018,[0,0,0],.008))].map(g=>g.translate(-.3,0,0).rotateZ(.3));
