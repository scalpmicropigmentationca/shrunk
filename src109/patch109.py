# The Corner Market: a store to stop at while you drive. usage: patch109.py in.html out.html (after patch108)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.corner=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
r('var N76={','var N76={corner:["#f7dfa0","#fbeccb"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx109.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="cook"){B107(e,g,t);return}','if(V.kd==="corner"){B109(e,g,t);return}if(V.kd==="cook"){B107(e,g,t);return}')
r(' else if(V.kd==="roam")R84(',' else if(V.kd==="corner")R109(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="roam")R84(')
r("globe:32}","globe:32,corner:34}")
# the building with the number 6
r('for(let b of V.bl){let W=b.w-.8,d=b.d-.8,L=[],z=d/2;if(b.k==="tower")','for(let b of V.bl){let W=b.w-.8,d=b.d-.8,L=[],z=d/2;if(b.k==="mart"){mk109(t,n,b,W,d);n([K75.N("#fff1c4",0,0,0,2,.12,[K75.P/2,0,0]),K75.C(b.c,0,-.02,0,1.7,1.7,.05)],b.px,.1,b.pz);continue}if(b.k==="tower")')
# taxis drive a little further from the curb, and never bump a parked car
r("[[4,14],[4,2],[28,2],[28,14]]","[[4,14.9],[4,2],[28,2],[28,14.9]]")
r("const bl=A.some(p=>Math.hypot(p.x-t.x-dx/d*2.6","const bl=A.some(p=>!p.pk9&&Math.hypot(p.x-t.x-dx/d*2.6")
r("  for(const t of V.tx){const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz)||1;if(d<2&&p.y<1.1){","  if(!p.pk9)for(const t of V.tx){const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz)||1;if(d<2&&p.y<1.1){")
r("function tickD75(S,V,dt){const A=V.f;","function tickD75(S,V,dt){const A=V.f;park109(S,V,dt);")
r("  if(p.bo&&p.bc<=0&&!p.back){p.bs=1.1;p.bc=2;","  if(p.bo&&V.pk===p){p.bo=0;in109(S)}\n  if(p.bo&&p.bc<=0&&!p.back){p.bs=p.sn>0?(p.sn--,2.1):1.1;p.bc=p.bs>2?2.6:2;")
r("  tag75(x,V,S,3.2)}\n x.restore()}","""  if(V.pk){const W=212*u,H=52*u,X=w/2-W/2,Y=h-H-16*u,k=1+Math.sin(S.t*5)*.02;V.pb9=[X,Y,W,H];RR('#2a104a66',X,Y+5*u,W,H,H/2);RR('#46b06a',X-W*(k-1)/2,Y,W*k,H,H/2);sewn13(x,X,Y,W,H,H/2,'#fff6e6b0');dr7(x,src7('m9chr'),X+10*u,Y+6*u,40*u);word87(x,'Go in the store',X+W/2+20*u,Y+H/2+1*u,20*u,'#fff6e6',null)}
  tag75(x,V,S,3.2)}
 x.restore()}""")
# one bad number must never hide a plushie for good
r("let model=(g,p,M,x,y,z,pose,dz=0)=>{let m=s(g),","let model=(g,p,M,x,y,z,pose,dz=0)=>{let m=s(g);if(!(m.yaw<9e9))m.yaw=p.yaw||0;let ")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game109.js').read()+k)
r("HK={globe:","HK={corner:'<b>← ↑ ↓ →</b> walk &nbsp; click a snack to take it &nbsp; <b>Esc</b> planets',globe:")
r("cook:'puzzle',","cook:'puzzle',corner:'puzzle',")
r("ST104={","ST104={mny:1,")
r("PT104=[","PT104=[\n {k:'mny',t:0,n:'Counting out dollars',g:'drive',w:'the Corner Market, in Driving on Saturn (park on the blue P)',h:'At a real store, let them count out the dollar bills and hand them over.'},\n {k:'mny',t:1,n:'Paying with coins, and making change',g:'drive',w:'the Corner Market, in Driving on Saturn (park on the blue P)',h:'Empty the coin jar together. Ask: show me $1.35 in two different ways.'},")
open(sys.argv[2],'w').write(s)
