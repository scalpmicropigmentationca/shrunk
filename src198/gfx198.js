// ======== THE ZOMBIES FROM THE COVER, in the game (Joe, 2 Jan 2027: "I want to see that same zombie in the game")
// Bald green wool, two odd buttons for eyes, a laugh with two teeth, patches with stitches, loose threads, torn shorts, arms out. 0 and 1 are the two on the cover
// h: the knitting needles of whoever asks (ball, cylinder, box, ring, cone), they all take the same order
var ZC198=[["#9fc48a","#4a9fd8","#d8604a","#7a4a34","#d8a0a4",1],["#a8c88c","#c4cc3e","#9a6ac0","#44688c","#a888b8",-1],["#93bd92","#ffb02e","#2fa89a","#7a5aa8","#e8a888",1],["#b0cc86","#ff7fa8","#4a78d8","#5a8a5a","#c0a0d0",-1]],
 zo198=(h,v)=>{let[sk,e1,e2,sh,pt,m]=ZC198[v%4],{d,R,T,N}=h,P=Math.PI,dk="#3a2430",st="#6a3440",
  eye=(c,x,y,z,r,a)=>{let n=[P/2-a[0],0,0];return[R(c,x,y,z,r,r,.1,n),N(c,x,y+.01,z+.05,r*.84,r*.17,[-a[0],0,0]),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,j])=>d(dk,x+i*r*.27,y+j*r*.27+.01,z+.055,r*.13,r*.13,.03)),...[-1,1].map(i=>T(e2===c?"#3a5a8a":"#c8623a",x,y+.01,z+.075,r*.78,r*.14,.03,[0,0,i*P/4],.01))]},
  sti=(x,y,z,r,l=.15)=>T(st,x,y,z,.035,l,.04,[0,0,r],.01);
  return[d(sk,0,2.02,0,.88,.8,.76),...[-1,1].flatMap(s=>[d(sk,s*.9,1.84,0,.18,.22,.13),d("#7fa070",s*.94,1.84,.07,.09,.12,.07),d("#f0a0a0",s*.55,1.74,.5,.15,.1,.09),d(dk,s*.07,1.95,.765,.04,.065,.03,[0,0,s*-.35])]),
   ...eye(e1,-.36*m,2.1,.68,.25,[.08]),...eye(e2,.35*m,2.22,.66,.17,[.16]),
   // the big laugh
   d("#4a1f2c",0,1.64,.64,.36,.17,.11),d("#d8606c",0,1.56,.7,.2,.07,.06),d(sk,0,1.83,.62,.42,.09,.13),T("#fff3d8",-.15,1.74,.74,.12,.13,.06,[0,0,.06],.03),T("#fff3d8",.17,1.73,.73,.1,.1,.06,[0,0,-.06],.03),
   // patches and stitches
   d(pt,.42*m,2.52,.3,.34,.27,.34),...[[.16,2.44,.62,.9],[.3,2.33,.66,.3],[.47,2.28,.6,-.1],[.62,2.3,.47,-.5]].map(([x,y,z,r])=>sti(x*m,y,z,r*m)),d(pt,-.55*m,2.42,.36,.14,.12,.14),sti(-.46*m,2.36,.52,.6*m,.12),sti(-.6*m,2.34,.46,-.4*m,.12),
   // loose threads on top
   ...[[0,2.88,0,.3],[-.5,2.66,-.1,1],[.56,2.66,0,-.9]].flatMap(([x,y,z,r])=>[R("#7a5040",x,y,z,.02,.025,.26,[0,0,r]),d("#7a5040",x-Math.sin(r)*.16,y+Math.cos(r)*.13+.02,z,.035)]),
   d(sk,0,1,0,.58,.58,.46),d(pt,.3*m,.88,.3,.22,.24,.18),...[[.13,.98,-.9],[.14,.8,.9],[.32,1.12,0],[.46,1.04,-.5]].map(([x,y,r])=>sti(x*m,y,.46-Math.max(0,x-.2)*.4,r*m,.13)),
   R(sh,0,.55,0,.55,.56,.34),...[0,1,2,3,4,5,6,7].map(i=>T(sh,Math.sin(i*.785)*.47,.38-(i%2)*.06,Math.cos(i*.785)*.42,.3,.24,.16,[0,i*.785,(i%3-1)*.3],.04)),
   ...[-1,1].flatMap(s=>[d(sk,s*.25,.24,0,.19,.28,.2),d(sk,s*.26,.11,.14,.22,.13,.32),
    // arms out in front, one a little higher
    d(sk,s*.56,1.26,.14,.22,.22,.24),R(sk,s*.6,1.28+s*m*.06,.52,.17,.19,.78,[P/2-.1*s*m,0,0]),d(sk,s*.6,1.3+s*m*.1,.98,.2,.16,.2),...[-1,0,1].map(j=>d(sk,s*.6+j*.12,1.3+s*m*.1-Math.abs(j)*.02,1.16,.068,.075,.13)),d(sk,s*.42,1.34+s*m*.1,1.02,.07,.07,.1),
    sti(s*.6-.05,1.45+s*m*.05,.5,.6,.13),sti(s*.6+.06,1.45+s*m*.05,.56,.6,.13)]),
   ...[0,1,2,3].map(i=>d("#7a5040",.66*m+Math.sin(i)*.03,1.1-i*.08,.72,.028,.05,.028))]},
 zk198=v=>zo198({d:K75.u,R:K75.C,T:K75.w,N:K75.N},v);
// a friend wears a flower crown
var zf198=v=>[...zk198(v),...[...Array(10)].flatMap((_,i)=>{let a=i*.628,x=Math.sin(a)*.74,z=Math.cos(a)*.64,c=["#ff6f9f","#ffd23d","#ffffff","#b48aff","#ff8f3d"][i%5];return[K75.u(c,x,2.56,z,.19,.15,.19),K75.u(c==="#ffd23d"?"#c9762a":"#ffd23d",x*1.18,2.6,z*1.18,.075)]})];
// they stroll through the four big lands
function S198(o,V,t,X){let q=V.q191,L=V.W.big;if(!q?.zo||!L||V.mv||V.ri&&0)return;
 for(let[i,b]of q.zo.entries()){let fr=b.by!=null;if(fr&&V.ri||X.dist(b.P)>70||!X.ahead(b.P))continue;let m=X.item("zo"+i,(fr?"zf":"zb")+b.v,()=>K75.I(fr?zf198(b.v):zk198(b.v)),b.P,0,1),w=b.w*5,k=Math.min(1,b.t2*3),j=b.hop>0?Math.abs(Math.sin(b.hop*8))*1.1:0;
  X.veh(m,{P:b.P,h:b.h-.04+j+Math.abs(Math.sin(w*.5))*.14,f:b.f,pi:.06,ro:Math.sin(w*.5+(j?t*9:0))*.1});let s=(fr?.62:1.08)*k;m.scale.set(s,s*(1+Math.sin(w)*.03),s)}}
