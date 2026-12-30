# Touching the plushie works again (bath, dress-up, decorating): a helper from src87 was called P0 and overwrote the 3D engine's own P0. usage: patch102.py in.html out.html (after patch100b)
import sys
s=open(sys.argv[1]).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r("var P0=()=>K75.P/2;","var hpi87=()=>K75.P/2;")
r("[0,a-P0(),0]","[0,a-hpi87(),0]")
# washing takes a few good rubs, not a hundred
r("DG60.push({sel:'[data-h^=\"d:\"]'","const SCR102=2.4;DG60.push({sel:'[data-h^=\"d:\"]'")
r("hRub(x,y,Math.hypot(dx,dy))}\nfunction hUp","hRub(x,y,Math.hypot(dx,dy)*SCR102)}\nfunction hUp")
r("if(HS.tool!==k)hAct(b.dataset.h);hRub(x,y,d)}","if(HS.tool!==k)hAct(b.dataset.h);hRub(x,y,d*SCR102)}")
open(sys.argv[2],'w').write(s)
