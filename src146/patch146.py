# Sky Trail on real ground. usage: patch146.py in.html out.html (after patch145)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'gnd146=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx146.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r("a.d72?Vm86(t,n,a):a.hall?gr142(t):Yr(","a.d72?(Vm86(t,n,a),a.gr146&&gnd146(t,n,a)):a.hall?gr142(t):a.gr146?gnd146(t,n,a):Yr(")
r('if(l.sty==="rp"&&!o.wat&&!a.d72)for(let c of[-1,1])n(H.wleg','if(l.sty==="rp"&&!o.wat&&!a.d72&&!a.gr146)for(let c of[-1,1])n(H.wleg')
r("if(!p||W?.d72||W?.hall)return;","if(!p||W?.d72||W?.hall||W?.gr146)return;")
r("o.wat){let l=new q(new le(150,r+160)","o.wat&&!a.gr146){let l=new q(new le(150,r+160)")
# a slab that became land is not drawn. The little ones are stepping stones
r('if(t==="rx")return i(I([d("#fff",0,-9,0,.01)]),V.toy,e.x,e.y-30,e.z);','if(t==="rx"||e.gr146)return i(H.no146||(H.no146=I([d("#fff",0,-9,0,.01)])),V.toy,e.x,e.y-60,e.z);if(n.W.gr146&&t==="rp"&&e.w<10.5&&!e.mv&&e.hk===void 0){let g="sn"+e.w.toFixed(1)+"_"+e.d.toFixed(1)+n.W.env.n,c9=LN146[n.W.env.n]||LN146.work;return i(H[g]||(H[g]=I([T("#a89cb8",0,-1.3,0,e.w*.94,2.5,e.d*.94,[0,0,0],.7),T(c9[0],0,-.2,0,e.w,.42,e.d,[0,0,0],.2),d("#ff9fc4",e.w*.34,.12,-e.d*.34,.18),d("#fff0a0",-e.w*.36,.12,e.d*.3,.16)])),V.toy,e.x,e.y,e.z)}')
# ---- the rules
i=s.index("function lvlR(k){");s=s[:i]+open(H+'/game146.js').read()+s[i:]
r("g.c2=1;B.c2.push(g.si);z9=g.bz}}return B}","g.c2=1;B.c2.push(g.si);z9=g.bz}}return land146(B)}")
r("if(p.on&&p.on.bn){p.on.bq=1;p.vy=p.on.bv||15;","if(S.W.gr146&&p===S.p[0])edge146();if(p.on&&p.on.bn){p.on.bq=1;p.vy=p.on.bv||15;")
# closer to the ground, so you stand in the place instead of above it
r("return{yw:c[0],pit:c[1],d:c[2]*.95,f:0}}","return S.W.gr146?{yw:c[0]*.45,pit:Math.max(.26,c[1]*.68),d:c[2]*.9,f:0}:{yw:c[0],pit:c[1],d:c[2]*.95,f:0}}")
open(sys.argv[2],'w').write(s)
