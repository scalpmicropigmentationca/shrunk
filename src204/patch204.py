# Real houses: walls, floors, ceilings, roofs, doors and windows in four styles. And an easier camera. usage: patch204.py in.html out.html (after patch203)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'BW204' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function S192(o,V,t,X){',rd('gfx204.js')+'function S192(o,V,t,X){')
r('S203(o,V,t,X);S193','S203(o,V,t,X);S204(o,V,t,X);S193')
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)','''Object.assign(K75.Nt,Object.fromEntries(["wood","brick","stone","metal"].flatMap(s=>[["b4h"+s,()=>fit203(K75.I(hs204(s)).rotateY(-.55).rotateX(.2))],..."fcwdglst".split("").map(k=>["b4"+k+s,()=>fit203(K75.I(KD204[k](s).slice(0,k==="f"?-1:undefined)).rotateY(k==="s"?-.9:-.45).rotateX(k==="f"||k==="c"?.75:.12),k==="f"||k==="c"?2.1:1.9)]),["b4r"+s,()=>fit203(K75.I(s==="metal"?rf204(s):[...rf204(s),...rf204(s).map(g=>g.rotateY(K75.P).translate(4,0,0))]).rotateY(-.5).rotateX(.25),2.1)]])),{b4ham:()=>fit203(K75.I([K75.C("#b5763f",0,.9,0,.13,.16,1.9),K75.w("#8a96a8",0,1.95,0,1.25,.5,.5,[0,0,0],.12),K75.w("#c4d2dc",.5,1.95,0,.3,.56,.56,[0,0,0],.08)]).rotateZ(-.6)),b4und:()=>fit203(K75.I([K75.N("#5fa8ff",0,1,0,.7,.17,[0,0,-.4],4.6),K75.$("#5fa8ff",-.78,1.25,0,.42,.7,[0,0,.5])]))});
Object.assign(K75.Nt,{hq9:()=>qh191(1)''')
r('const dw=(W.cd||15)+','const dw=(W.cd||15)+(c.bk4||0)*8+')
# the camera turns with a short swipe, and stays where you left it (Joe: "Turning the camera with the right finger is hard to do")
r('c.yw-=LK1.dx*.0072+','c.yw-=LK1.dx*(.0118+Math.min(.008,Math.abs(LK1.dx)*.0004))+')
r('c.pt=clamp(c.pt+LK1.dy*.004+ry*1.4*dt,.08,1.05);c.mn=1.5;','c.pt=clamp(c.pt+LK1.dy*.0065+ry*1.4*dt,.08,1.05);c.mn=3.2;')
r('right:0;top:18%;bottom:0;width:58%;pointer-events:auto;touch-action:none;z-index:0}','right:0;top:12%;bottom:0;width:66%;pointer-events:auto;touch-action:none;z-index:0}')
r('CM145.p=clamp(CM145.p+dy*.0046,-.5,.85)','CM145.p=clamp(CM145.p+dy*.0072,-.5,.85)')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('house204.js')+s[i:]
# the toy box waits while somebody builds
r("&&!PZ9&&!sn9&&BM137.o.hidden&&wm143.hidden&&!document.body.classList.contains('sp192')&&!BL9.on,","&&!PZ9&&!sn9&&BM137.o.hidden&&wm143.hidden&&!document.body.classList.contains('sp192')&&!BL9.on&&!TM.vs.bw204?.on,")
open(sys.argv[2],'w',encoding='utf8').write(s)
