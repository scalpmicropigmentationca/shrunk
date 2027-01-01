// the party boat: a round little hull, a roof on four posts with bunting, two speakers and a disco ball
var boat174=()=>{let{u,w,C,N,P,at}=K75,K=["#ff5f8f","#ffb02e","#ffe04d","#5fd08a","#3fb8e8","#9a7aef"],cr="#fff6e6",L=[
  lo7(cr,[[-3.05,1.5,.1,1.3,.7],[-2.7,1.85,-.2,1.32,.75],[-.6,2,-.4,1.34,.75],[1.2,1.85,-.35,1.4,.75],[2.5,1.15,-.05,1.55,.8],[3.15,.35,.5,1.68,.9]]),
  lo7("#e8457a",[[-3.1,1.54,.55,.92,.7],[-2.7,1.9,.52,.92,.7],[-.6,2.06,.5,.92,.7],[1.2,1.92,.54,.98,.7],[2.5,1.22,.68,1.14,.8],[3.2,.4,.86,1.32,.9]],.8),
  lo7("#d9a86a",[[-2.75,1.45,1.1,1.42,.4],[-.6,1.7,1.1,1.42,.4],[1.2,1.55,1.1,1.44,.4],[2.1,1,1.1,1.5,.5]],.8),
  w("#3fb8c8",0,4.75,-.55,3.9,.22,4.3,[0,0,0],.1),w(cr,0,4.92,-.55,3.1,.16,3.5,[0,0,0],.07)];
 for(let x of[-1.65,1.65])for(let z of[-2.45,1.35])L.push(C("#e0a63f",x,3.05,z,.1,.1,3.4));
 for(let i=0;i<22;i++){let a=i/22*4,k=Math.floor(a),q=a-k,x=k===0?-1.95+3.9*q:k===1?1.95:k===2?1.95-3.9*q:-1.95,z=k===0?1.6:k===1?1.6-4.3*q:k===2?-2.7:-2.7+4.3*q;L.push(K75.$(K[i%6],x,4.42,z,.24,.5,[P,0,0]))}
 L.push(u("#e6ecff",0,4.02,-.5,.42),N("#9fb4ff",0,4.02,-.5,.42,.05),N("#9fb4ff",0,4.02,-.5,.42,.05,[P/2,0,0]),C("#8a7a9a",0,4.55,-.5,.04,.04,.4),
  w("#4a3f5c",0,1.95,-2.45,2.3,1,.6,[0,0,0],.14),w("#8a5fa8",0,2.48,-2.45,2.4,.14,.75,[0,0,0],.06),...[-.55,.55].flatMap(x=>[C("#2a2033",x,2.6,-2.45,.3,.3,.08),u("#ffd23d",x,2.66,-2.45,.09,.05,.09)]),...[-1.35,1.35].flatMap(x=>[w("#4a3f5c",x,2.05,-2.35,.62,1.2,.62,[0,0,0],.12),N("#ff9fc0",x,2.28,-2.03,.17,.06),N("#7fe0e6",x,1.82,-2.03,.2,.07)]),
  ...[-1,1].flatMap(s=>[N(K[s>0?0:4],s*2.06,.95,.2,.42,.15,[0,P/2,0]),at("#ffd23d",s*1.25,1.15,2.35,.2)]),N("#2a1f2e",0,2.2,1.75,.34,.06,[-.4,0,0]),C("#8a5c3c",0,1.8,1.95,.07,.09,.9,[.3,0,0]),C("#e0a63f",0,5.2,1.2,.04,.04,.9),w("#e8457a",.35,5.5,1.2,.7,.42,.06,[0,0,0],.03));return L};
// LED, on the bottom and on top: a rainbow that walks around the boat slowly, and its light on the water
function LED174(V,X,t){let L=V.W.big;if(!L||V.mv)return;for(let v of V.vh||[]){if(v.k!==6)continue;let d=X.dist(v.P);if(d>95||v.h==null)continue;let on=V.ri===v,S=L.ball?0:0,f=v.f,at=(r,z)=>{if(L.ball){let e=Math.atan2(gv8.dot(f,gv8.x(gv8.N(v.P),v.P)),gv8.dot(f,gv8.N(v.P))),s=Math.sin(e),c=Math.cos(e);return L.at(v.P,z*s+r*c,z*c-r*s)}return[v.P[0]+f[0]*z-f[1]*r,v.P[1]+f[1]*z+f[0]*r]},y0=v.h+bob174(v,t),n=d<45?24:12,q=d<45?1:1.5;
  for(let i=0;i<n;i++){let a=i/n*6.283,C=Math.cos(a),N=Math.sin(a),c=LED138[Math.floor((i*7/n+t*1.6)%7)],b=at(C*2.15,N*(N>0?3.25:3.05)),u=at(Math.max(-2.02,Math.min(2.02,C*2.9)),-.55+Math.max(-2.22,Math.min(2.22,N*3.1)));X.led(b,y0+.42,1.5*q,c);X.led(u,y0+4.9,1.25*q,c);if(i%2===0)X.glowAt(at(C*2.7,N*3.8),L.o.wy+(L.ball?.5:.17),3.4,c)}
  for(let i=0;i<3;i++)X.glowAt(at(Math.sin(t*.7+i*2.1)*4.6,Math.cos(t*.7+i*2.1)*4.9),L.o.wy+(L.ball?.55:.16),4.4,LED138[(i*2+Math.floor(t*.5))%7])}}
var bob174=(v,t)=>Math.sin(t*1.5+(v.hu||0)*2)*.09;
