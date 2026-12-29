/* ---- THE BAY AREA, in wool: one bridge, one skyline and one kind of sign, shared by every map ---- */
var RED76="#d9482f",
 /* the long red bridge, running along x from -L to L, road at height 0 */
 gate76=(L=17,h=4.4,T=9)=>{let g=[w(RED76,0,0,0,L*2,.32,1.7,[0,0,0],.1),w("#6f6684",0,.17,0,L*2,.06,1.3,[0,0,0],.02)];for(let i=0;i<L;i++)g.push(w("#fff1c4",-L+1+i*2,.22,0,.8,.04,.1,[0,0,0],.01));
  for(let q of[-1,1]){for(let z of[-.8,.8])g.push(w(RED76,q*T,(h-3)/2,z,.55,h+3.2,.42,[0,0,0],.1));for(let y of[1.3,2.7,h-.25])g.push(w(RED76,q*T,y,0,.42,.36,1.8,[0,0,0],.08));g.push(w("#e9d9c4",q*T,-2.6,0,1.7,.8,2.8,[0,0,0],.2))}
  let H=x=>{let a=Math.abs(x);return a<T?.5+(h-.7)*(x/T)*(x/T):h-.2-(h-.4)*(a-T)/(L-T)};for(let z of[-.8,.8])for(let i=0;i<34;i++){let x=-L+(i+.5)*L/17,s=(H(x+L/34)-H(x-L/34))/(L/17);g.push(C("#ff7a55",x,H(x),z,.09,.09,L/17*Math.hypot(1,s)+.06,[0,0,Math.atan(s)-P/2]));if(H(x)>.5)g.push(C("#ff7a55",x,H(x)/2,z,.035,.035,H(x)))}return g},
 pyr76=(h=6,r=1.05)=>[nt(new fe(.03,r*1.35,h,4,1),"#fff6ea",[0,h/2,0],[1,1,1],[0,P/4,0]),...[-1,1].map(q=>w("#f0e2d2",q*r*.42,h*.62,0,.24,h*.34,.4,[0,0,0],.05)),...[.12,.22,.32,.42,.52].map(k=>w("#a9c8ea",0,h*k,0,r*1.94*(1-k),.14,r*1.94*(1-k),[0,0,0],.03))],
 sale76=(h=7,r=.95)=>[C("#8fc4ff",0,h*.42,0,r*.86,r,h*.84),u("#b9dcff",0,h*.84,0,r*.86,h*.16,r*.86),...[.15,.3,.45,.6,.75].map(k=>N("#e6f4ff",0,h*k,0,r*.93,.05,[P/2,0,0]))],
 coit76=(h=3.4)=>[C("#fff3df",0,h/2,0,.5,.58,h),C("#f0dfc4",0,h,0,.62,.62,.5),...[0,1,2,3,4,5].map(i=>w("#b98a68",Math.cos(i*1.047)*.56,h,Math.sin(i*1.047)*.56,.16,.34,.16,[0,0,0],.04)),C("#fff3df",0,h+.35,0,.5,.55,.24)],
 lady76=(c,x=0)=>[w(c,x,.8,0,1.15,1.6,1.3,[0,0,0],.08),nt(new fe(.002,.95,.95,4,1),"#7a5a8a",[x,2.05,0],[1,1,1.1],[0,P/4,0]),w("#fff6ea",x,1.62,.6,1.25,.14,.2,[0,0,0],.04),u("#fff6ea",x-.25,.85,.62,.3,.52,.16),w("#8fc4ff",x-.25,.9,.77,.24,.44,.06,[0,0,0],.03),w("#6a4a7a",x+.32,.42,.66,.3,.7,.08,[0,0,0],.04),u("#ffe89a",x,1.95,.62,.14,.14,.06),w("#e9d9c4",x+.32,.06,.85,.36,.14,.4,[0,0,0],.03)],
 ferry76=()=>[w("#f3e4c8",0,.65,0,6,1.3,1.8,[0,0,0],.12),w("#c98a5e",0,1.36,0,6.2,.2,2,[0,0,0],.08),...[-2.5,-1.7,-.9,.9,1.7,2.5].map(x=>w("#7a9ac4",x,.6,.92,.46,.8,.06,[0,0,0],.05)),w("#f3e4c8",0,2.7,0,1.05,3.4,1.05,[0,0,0],.08),u("#fffdf5",0,3.4,.54,.4,.4,.06),w("#4a3a6c",0,3.5,.62,.06,.26,.04,[0,0,0],.01),w("#4a3a6c",.09,3.4,.62,.22,.06,.04,[0,0,0],.01),w("#e8d3ae",0,4.6,0,.72,.6,.72,[0,0,0],.06),$("#c98a5e",0,5.25,0,.45,.8)],
 sutro76=(h=6)=>[...[0,1,2].map(i=>{let a=i*2.094+.5;return C(i%2?"#fff6ea":RED76,Math.cos(a)*.55,h/2,Math.sin(a)*.55,.1,.16,h)}),...[.2,.45,.7,.9].map((k,i)=>N(i%2?"#fff6ea":RED76,0,h*k,0,.6,.1,[P/2,0,0]))],
 rock76=()=>[u("#b9a48a",0,-.2,0,3.4,1.1,2.1),u("#8fc27a",.6,.5,0,2.3,.5,1.3),w("#f3e4c8",.3,1.35,-.1,2.7,1.1,.9,[0,0,0],.08),w("#c9b28f",.3,1.95,-.1,2.9,.18,1.1,[0,0,0],.05),...[-.7,-.1,.5,1.1].map(x=>w("#6f7f9c",x+.1,1.35,.38,.24,.4,.06,[0,0,0],.03)),C("#fffaf0",-1.7,1.5,.2,.2,.3,2.1),C("#4a4a5c",-1.7,2.62,.2,.26,.26,.3),u("#ffe27a",-1.7,2.85,.2,.2)];
/* a knitted name board. Text is painted once and kept */
function sign76(g,tx,x,y,z,W=5,rx=-.5,c="#d0567e"){let k=document.createElement("canvas");k.width=1024;k.height=200;let q=k.getContext("2d");q.fillStyle="#fff1dc";q.fillRect(0,0,1024,200);q.fillStyle=c;q.beginPath();q.roundRect(14,14,996,172,60);q.fill();q.strokeStyle="#fff6e6";q.lineWidth=7;q.setLineDash([24,15]);q.beginPath();q.roundRect(30,30,964,140,48);q.stroke();q.setLineDash([]);q.fillStyle="#fffaf0";q.textAlign="center";q.textBaseline="middle";let f=108;do q.font="700 "+(f-=4)+"px 'Baloo 2',ui-rounded,sans-serif";while(q.measureText(tx).width>880&&f>40);q.fillText(tx,512,106);
 let H=W*.195,T=new Bn(k);T.colorSpace=nn;T.anisotropy=4;let m=new Z(new le(W*.97,H*.92),new Jt({map:T,fog:!1})),b=new Z(I([w("#fff1dc",0,0,-.14,W+.2,H+.2,.22,[0,0,0],.1),...[-1,1].map(e=>C("#c98a5e",e*W*.36,-H*.5-.7,-.16,.12,.12,1.6))]),O.toy);b.add(m);m.position.z=.01;b.position.set(x,y,z);b.rotation.x=rx;b.castShadow=!0;g.add(b);return b}
/* FLYING: the plane crosses San Francisco Bay. First thing you meet: the city on the right, the bridge, the rock with its lighthouse, and the fog */
function bay77(o,e,n){let r=e.sc||0,B=o.b76;if(!B){o.isl.forEach((g,f)=>{if(f>2)g.z0+=22});let old=Yt;Yt=Ls;try{B=o.b76=new o.isl[0].constructor;let add=(l,x,y,z,s=1,ry=0)=>{let m=new Z(I(l),O.toy);m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.y=ry;m.position.x+=B.k||0;B.add(m);return m};
  add([u("#8fc27a",0,-.4,0,7.5,2.6,5),u("#a6d18c",3,-.3,2.4,4,1.7,3),u("#7fb56c",-3,.2,-2,4.5,2.6,3.4)],-29,-6.9,-4.5);
  add(gate76(16,4.2,8.6),-12,-4.5,-4.5);
  /* the city */B.k=-5.5;
  add([w("#d9cbb4",0,-.3,0,20,1,13,[0,0,0],.5),w("#cfe3b4",0,.22,0,19,.16,12,[0,0,0],.08),u("#9fd08a",-1,.2,-3.4,3.6,1.5,2.2),u("#9fd08a",6,.2,-3.6,3,1.9,2)],18,-6.9,-1);
  add(pyr76(5.2),14.6,-6.6,.6);add(sale76(5.6),17.2,-6.6,-.6);add(coit76(2.3),10.6,-6.4,-1.4);add([u("#8fc87a",0,0,0,1.6,.7,1.4)],10.6,-6.5,-1.4);add(sutro76(3.4),24,-5.2,-4.6);add(ferry76(),14.4,-6.6,3.7,.82);
  add(["#ffb3c8","#a9dcff","#fff0a8","#c4ecc0","#d8c0ff"].flatMap((c,i)=>lady76(c,i*1.22)),19.4,-6.6,3.9);
  add([[12.4,.6,1.8,"#ffc9a3"],[12.6,-1.4,2.4,"#a9d2ff"],[19.4,.6,3,"#ffd98a"],[19.6,-1.6,2.2,"#ff9fb8"],[21.6,.4,2.4,"#bfe8dc"],[23.6,.6,1.7,"#e2ccff"],[15.6,-2.4,2.8,"#fff1dc"],[21.6,-1.8,1.8,"#ffb38a"]].flatMap(([x,z,h,c])=>[w(c,x-16,h/2,z,1.35,h,1.35,[0,0,0],.12),...[0,1,2].filter(k=>k*.6+.5<h).map(k=>w("#fff3b8",x-16,k*.6+.45,z+.7,.95,.24,.05,[0,0,0],.03))]),16,-6.6,0);
  B.k=0;add(rock76(),-5.5,-6.7,4.2,.95);
  add([-15,-10,-.6].flatMap((x,i)=>[u(["#ff7a5c","#5fb4ff","#ffd23d"][i],x,.1,i-1,.35,.22,.8),nt(new fe(.002,.55,1.7,3,1),"#fffaf0",[x,1.1,i-1],[.35,1,1],[0,0,0])]),0,-6.9,1.5);
  sign76(B,"San Francisco",9.4,-5.4,6.1,7.4,-.75);sign76(B,"Golden Gate Bridge",-14,-5.6,-.6,7.4,-.75,"#c9432c");sign76(B,"Alcatraz",-5.5,-5.9,7.4,4.2,-.75,"#5b7fb0");
 }finally{Yt=old}o.s.add(B)}
 let z=(38.5+r)%110-62;B.visible=z<24;B.position.z=z;if(!B.visible)return;
 /* the fog rolls in under the bridge towers, and out again */
 for(let i=0;i<9;i++){let x=-24+((i*4.1+n*.5)%36),q=At(i,77);D(o.cl,x,-5.7+q*.5,z-6.4+q*3.4,1.1+q*.5,.75,.85)}}
/* DRIVING: San Francisco from above. North is up */
function city76(V,g,t,n,flat){let S=(tx,x,y,z,W,c)=>sign76(g,tx,x,y,z,W,-.62,c);
 let sea=t(new le(300,240).rotateX(-P/2),Xe("#4aa9dd"),0,-.75,0);sea.castShadow=!1;
 n(Array.from({length:46},(_,i)=>{let x=-60+(i*13.7)%130,z=-46+(i*7.3)%34;return N("#d9f3ff",x,-.7,z,.8,.08,[-P/2,0,0],P)}));
 flat("#ffe6b0",.7,-1.05,24.6,75,2,80.4,.6);flat("#9fd68a",1.4,-1,24.8,71,2,78,.6);/* the city */
 flat("#ffe6b0",-27,-1.05,-42.5,35,2,23,.6);flat("#8fc87a",-27,-1,-43,33,2,22.4,.6);/* Marin */
 flat("#ffe6b0",62,-1.05,16,31,2,57,.6);flat("#a9d68f",63,-1,16,30,2,55.4,.6);/* Oakland */
 flat("#c98a5e",9,-1.0,-18.4,10.6,2,7.6,.2);n(Array.from({length:9},(_,i)=>w("#a8743f",4.2+i*1.2,.02,-18.4,.1,.06,7.4,[0,0,0],.02)));
 flat("#d9c3a0",35,-1.0,-4.6,7,2,12,.4);
 for(let[a,b,c,d]of V.rd){let h=b===d,m=flat("#8a7f9c",(a+c)/2,h?0:.012,(b+d)/2,h?c-a+4.4:4.4,.14,h?4.4:d-b+4.4,.05);m.castShadow=!1}
 {let L=[];for(let[a,b,c,d]of V.rd){let h=b===d,m=h?c-a:d-b;for(let i=1;i<m;i+=2.4)L.push(w("#fff1c4",h?a+i:a,.1,h?b:b+i,h?1.1:.16,.05,h?.16:1.1,[0,0,0],.02))}n(L)}
 /* Golden Gate Bridge: you drive right through the towers */
 {let L=[];for(let q of[-1,1]){L.push(w(RED76,q*2.45,.35,0,.3,.7,16.4,[0,0,0],.1));for(let z of[-4.8,4.8]){L.push(w(RED76,q*2.55,3.4,z,.62,8.4,.7,[0,0,0],.15))}for(let i=0;i<=16;i++){let z=-8+i,a=Math.abs(z),y=a<4.8?1.5+a*a*.25:7.3-(a-4.8)*1.95;L.push(u("#ff7a55",q*2.55,Math.max(.8,y),z,.2,.2,.42),C("#ff7a55",q*2.55,Math.max(.8,y)/2+.2,z,.05,.05,Math.max(.6,y-.3)))}}for(let z of[-4.8,4.8])for(let y of[4,5.6,7.3])L.push(w(RED76,0,y,z,5.1,.45,.5,[0,0,0],.14));n(L,-27,0,-23.4)}
 S("Golden Gate Bridge",-37.6,1.6,-24,9.5,"#c9432c");
 /* the Bay Bridge, silver, east to Oakland */
 {let L=[];for(let q of[-1,1]){L.push(w("#b9c4d6",0,.35,q*2.45,11,.7,.3,[0,0,0],.1),w("#cfd8e6",0,2.9,q*2.55,.62,6.6,.62,[0,0,0],.15));for(let i=1;i<6;i++)for(let k of[-1,1]){let x=i*.92*k,y=6-i*1.05;L.push(C("#e9f0fa",x,y/2+.3,q*2.55,.05,.05,Math.max(.4,y)),u("#e9f0fa",x,Math.max(.7,y),q*2.55,.18))}}L.push(w("#cfd8e6",0,5.9,0,.55,.5,5.1,[0,0,0],.14));n(L,42.2,0,2)}
 S("Bay Bridge",42.4,1.4,9,5.4,"#6f7f9c");
 n(rock76(),6,-.3,-31,2);S("Alcatraz",6,1.2,-24.6,6,"#5b7fb0");
 n(rock76().slice(0,2),-8,-.5,-37,1.3);
 S("San Francisco",-6,1.5,-17.3,13);
 S("Marin",-34,1.5,-37.6,5,"#4f9d68");S("Oakland",62,1.5,8.6,6,"#4f9d68");S("Pacific Ocean",-41.6,.6,12,8,"#3f8fc0");
 /* Ocean Beach */
 n([0,1,2,3].flatMap(i=>[C("#fff6e6",-35.2,.9,6+i*5.4,.05,.05,1.8),$(["#ff7a5c","#ffd23d","#5fb4ff","#ff8fb8"][i],-35.2,1.9,6+i*5.4,1,.6)]));
 /* Lombard Street: brick curls between flower beds */
 {let L=[],X=z=>Math.sin((z+9.4)*1.42)*2.5;for(let i=0;i<62;i++){let z=-9.3+i*.145,x=X(z),x2=X(z+.145),d=x2-x;L.push(w(i%2?"#d9765a":"#e88a6a",-6+(x+x2)/2,.06,z+.07,.62,.1,Math.hypot(d,.145)+.1,[0,Math.atan2(d,.145),0],.03))}
  for(let i=0;i<5;i++){let z=-9.4+(i+.5)*2.212-1.1,q=i%2?-1:1;for(let k=0;k<4;k++)L.push(u(["#ff8fb8","#ffd23d","#fff6e6","#c48aff"][(i+k)%4],-6+q*(-1.2+k*.75)-q*1.6,.3,z+1.1,.33),u("#5fae6a",-6+q*(-1.2+k*.75)-q*1.6,.1,z+1.1,.46,.22,.36))}n(L)}S("Lombard Street",-6,.9,-.6,5.6,"#8a5fd0");
 S("Painted Ladies",-6,1.1,13.3,6,"#d0567e");S("Golden Gate Park",-23,1.1,13.3,7.4,"#4f9d68");S("Fisherman's Wharf",9,1.2,-14.9,7,"#c98a3a")}
/* the landmark buildings of that map. Each one stands on b.x, b.z */
function mark76(b,n,w0){let k=b.k,G=(l,s=1,x=0,z=0,y=0)=>n(l,b.x+x,y,b.z+z,s);
 if(k==="pyr"){G(pyr76(10.5,2));return 1}
 if(k==="sale"){G(sale76(11,1.7));return 1}
 if(k==="coit"){G([u("#8fc87a",0,0,0,2.2,.9,2)]);G(coit76(4.6),1.2,0,0,.4);return 1}
 if(k==="ladies"){G(["#ffb3c8","#a9dcff","#fff0a8","#c4ecc0","#d8c0ff"].flatMap((c,i)=>lady76(c,(i-2)*1.24)),1.55);return 1}
 if(k==="ferry"){n(ferry76(),b.x,0,b.z,1.4,P/2);return 1}
 if(k==="sutro"){G([u("#8fc87a",0,0,0,4.4,2.2,3.4),u("#a6d18c",2.2,0,1,2.4,1.3,2)]);G(sutro76(6),1.1,0,0,1.8);return 1}
 if(k==="palace"){G([w("#f0d9b8",0,.2,0,8,.4,5,[0,0,0],.15),...[0,1,2,3,4,5,6,7].map(i=>C("#f3c9a0",Math.cos(i*.785)*2,1.9,Math.sin(i*.785)*2,.26,.3,3.2)),C("#f0d9b8",0,3.6,0,2.4,2.4,.5),u("#e8a06a",0,3.8,0,2.2,1.7,2.2),...[-1,1].flatMap(q=>[2.8,3.7].map(x=>C("#f3c9a0",q*x,1.3,1.2,.2,.24,2.2))),...[-1,1].map(q=>w("#f0d9b8",q*3.2,2.5,1.2,1.7,.3,.7,[0,0,0],.08))]);return 1}
 if(k==="mill"){G([C("#fff3df",0,2,0,.9,1.5,4),$("#c9563e",0,4.6,0,1.25,1.4),...[0,1,2,3].flatMap(i=>{let a=i*P/2+.5;return[C("#a8743f",Math.cos(a)*1.4,3.9+Math.sin(a)*1.4,1.35,.07,.07,2.9,[0,0,a+P/2]),w("#fffaf0",Math.cos(a)*1.7-Math.sin(a)*.3,3.9+Math.sin(a)*1.7+Math.cos(a)*.3,1.35,1.9,.6,.08,[0,0,a],.03)]}),u("#ffd23d",0,3.9,1.45,.22),w("#8a5fd0",0,.8,1.4,.8,1.5,.2,[0,0,0],.08),...[-1,1].flatMap(q=>[0,1,2].map(i=>u(["#ff8fb8","#ffd23d","#c48aff"][i],q*(2+i*.6),.3,1.5-i*.5,.38)))]);return 1}
 if(k==="ball"){G([N("#e08f5a",0,1.2,0,3.4,.75,[P/2,0,0]).scale(1.15,1,.72),N("#5b8f6a",0,1.9,0,3.7,.4,[P/2,0,0]).scale(1.15,1,.72),u("#8fd07a",0,.12,0,3.1,.12,1.9),w("#d9a86a",0,.24,.5,1.3,.06,1.3,[0,P/4,0],.02),u("#fffaf0",0,.32,.5,.22),...[-3,3].flatMap(x=>[C("#fff6ea",x,2.6,-1.9,.1,.12,4.6),w("#fff0a8",x,5,-1.9,1.4,.7,.2,[0,0,0],.08)])]);return 1}
 if(k==="cabin"){G([w("#b9794e",0,1.2,0,4.4,2.4,3.4,[0,0,0],.2),nt(new Oe(3.5,1.9,4),"#5f8f5a",[0,3.3,0],[1,1,.85],[0,P/4,0]),w("#6a4a7a",0,.9,1.75,1.1,1.8,.14,[0,0,0],.1),...[-1,1].map(q=>w("#ffe9a8",q*1.4,1.4,1.75,.8,.8,.1,[0,0,0],.05)),...[-4.6,4.4,-3.6].flatMap((x,i)=>[C("#a5583a",x,1.6,-.6-i*.4,.34,.5,3.4),...[0,1,2].map(j=>$("#3f8f5f",x,3.4+j*1.3,-.6-i*.4,1.5-j*.35,2))])]);return 1}
 if(k==="port"){G([-1.9,1.9].flatMap(x=>[...[-1,1].flatMap(q=>[-1,1].map(e=>C("#fffaf0",x+q*.8,2.1,e*1.1,.12,.12,4.2))),w("#fffaf0",x,4.3,0,1.9,.4,2.6,[0,0,0],.1),w("#fffaf0",x,4.9,1.6,.4,.34,6,[0,0,0],.08),C("#fffaf0",x,5.6,0,.1,.12,2,[0,0,0]),w("#5fb4ff",x,3.2,2.6,.9,.6,.9,[0,0,0],.08)]).concat([["#ff7a5c",-3.4,.4],["#5fb4ff",-3.4,1.2],["#ffd23d",3.5,.4],["#8fdc9a",0,.4]].map(([c,x,y])=>w(c,x,y,-1,1.5,.76,2.4,[0,0,0],.08))));return 1}
 return 0}
var cable76=()=>I([w("#8a3a4a",0,.62,0,1.5,.36,3.1,[0,0,0],.12),w("#c9563e",0,1.05,0,1.42,.6,2.9,[0,0,0],.1),w("#ffe9a8",0,1.05,0,1.46,.26,2.5,[0,0,0],.04),...[-1,1].flatMap(q=>[-1.2,-.4,.4,1.2].map(z=>C("#e0b060",q*.66,1.7,z,.05,.05,.9))),w("#fff1dc",0,2.2,0,1.7,.24,3.3,[0,0,0],.12),w("#c9563e",0,2.42,0,.8,.24,2.5,[0,0,0],.08),u("#ffd23d",0,1.0,1.56,.2,.2,.1),...[-1,1].flatMap(q=>[-1,1].map(z=>C("#4a3a5c",q*.66,.26,z,.28,.28,.2,[0,0,P/2]))),...[[-.5,.7,"#ffd9b8"],[.5,-.3,"#c98a5e"],[-.5,-.9,"#8a5a3c"]].map(([x,z,c])=>u(c,x,1.62,z,.24))]);
/* Pluto, with its heart, a pair of big ears and a microphone */
var pluto76=()=>[u("#fff1e2",-.12,-.1,1.12,.34,.3,.2),u("#fff1e2",.28,-.06,1.1,.32,.3,.2),u("#fff1e2",.08,-.34,1.04,.32,.3,.22),u("#c9a088",-.8,.45,.75,.24,.2,.14),u("#c9a088",.75,.55,.75,.2,.17,.12),...[-1,1].flatMap(q=>[u("#e3c3ad",q*1.2,.55,0,.5,.6,.24),u("#ffb3c0",q*1.24,.55,.14,.32,.42,.16)]),C("#5a4a86",1.02,1.25,.5,.09,.12,.7,[0,0,-.5]),u("#ff6f8f",1.2,1.62,.5,.26,.28,.26),N("#ffd23d",1.13,1.47,.5,.21,.05,[P/2-.2,.5,0])];
