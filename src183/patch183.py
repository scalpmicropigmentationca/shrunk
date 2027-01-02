# Dig & Discover. usage: patch183.py in.html out.html (after patch194)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'D183' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function se163g(){',rd('gfx183.js')+'function se163g(){Object.assign(CR163,dg183());nt183();')
r('S193(o,V,t,X);S163(o,V,t,X);' if 'S193(o,V,t,X);S163(o,V,t,X);' in s else ';S163(o,V,t,X);',('S193(o,V,t,X);' if 'S193(o,V,t,X);S163(o,V,t,X);' in s else ';')+'S183(o,V,t,X);S163(o,V,t,X);')
r("'Look for presents in the big worlds!'","s.y?'Look for digging spots in the big worlds!':'Look for presents in the big worlds!'")
r("if(set==='xmas'&&!xm163())o.append(","if(set==='dig')o.append(E('p','',`Buttons dug up: ${bk104(c).g.bt183||0}`));if(set==='xmas'&&!xm163())o.append(")
r('let hide=p.gl||p.swm||p.cb||','let hide=p.s183!=null||p.gl||p.swm||p.cb||')
r('if(go&&l>9){let b=0;','if(go&&l>9&&!window.D183?.busy(V)){let b=0;')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('dig183.js')+s[i:]
open(sys.argv[2],'w').write(s)
