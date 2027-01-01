# Pick your weapon and the bag, in Sky Trail and Boss Fights. usage: patch143.py in.html out.html (after patch142)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'W143=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
# ---- drawing: the bow stays as it was, every other weapon is drawn by arm143 and fly143
r('function Pb(e,t,n){let i=Pt,s=e.W,a=e.st===4&&s?.d72',open(H+'/gfx143.js').read()+'function Pb(e,t,n){let i=Pt,s=e.W,a=e.st===4&&s?.d72')
r('["#4dc3ff","#5dff8a","#ff6ad5","#b98cff","#ffd23d","#ff7a4d"][m%6],_=f("nd"+m,"ndb",()=>I(bw135()));','["#4dc3ff","#5dff8a","#ff6ad5","#b98cff","#ffd23d","#ff7a4d"][m%6];y.o.updateMatrixWorld();let w1=arm143(e,h,m,y,f,x),_=w1?0:f("nd"+m,"ndb",()=>I(bw135()));if(!w1){')
r('_b.castShadow=!1,_b.visible=!(u5>=0&&u5<.2);if(!h.ns135){let A=h.su72||0,S=y.o.matrixWorld','_b.castShadow=!1,_b.visible=!(u5>=0&&u5<.2)}let v=y.o.rotation.y;if(!h.ns135){let A=h.su72||0,S=y.o.matrixWorld')
r('(e.ar135||[]).forEach((h,m)=>{let y=f("ar"+m','(e.ar135||[]).forEach((h,m)=>{if(fly143(h,m,t,f)){k(i.glow,h.x,h.y,h.z,2.4,1,2.4,1.57,0,0,h.w==="fir"?"#ff8a3d":"#ffe08a");return}let y=f("ar"+m')
# ---- shooting
r("f=f44(p);if(S.t-f.pT<.24)return;","f=f44(p),w1=wp143(p);if(S.t-f.pT<W143[w1].cd)return;")
r("if(a)p.yaw=Math.atan2(a[0]-p.x,a[2]-p.z);\n const x=p.x+Math.sin(p.yaw)*.45","if(a)p.yaw=Math.atan2(a[0]-p.x,a[2]-p.z);if(w1!=='cam')return use143(p,i,w1);\n const x=p.x+Math.sin(p.yaw)*.45")
r("S.ar135=S.ar135.filter(q=>{q.l-=dt;","S.ar135=S.ar135.filter(q=>{q.l-=dt;if(q.w)back143(q);")
r("if(hit43(q.x,q.y,q.z,.85,1)){","if(hit43(q.x,q.y,q.z,q.r||.85,1)){")
r("arm72(p)?'ndl72':WP72","arm72(p)?icon143(p):WP72")
r("S.tip72={s:'Tap to shoot your bow!',t:3}","S.tip72={s:`Tap to use your ${W143[my143()].n9}!`,t:3}")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game143.js').read()+s[i:]
open(sys.argv[2],'w').write(s)
