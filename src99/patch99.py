# Balloon Blasters, in place of Pop Parade, on Enceladus. usage: patch99.py in.html out.html (after patch98)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'function B99(' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
a=s.index('// ======== ENCELADUS: POP PARADE');b=s.index('// ======== ',a+20);s=s[:a]+open(H+'/game99.js').read()+s[b:]
r("function R75(e,t,n,i,s,a){",open(H+'/gfx99.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('{B95(e,g,t);return}','{B99(e,g,t);return}');r('R95(e,t,o,V,A,a,BL,model,i,cam,P);\n','R99(e,t,o,V,A,a,BL,model,i,cam,P);\n')
r('parad:["#a8dcf5","#cfeafc"]','parad:["#ffb36a","#ffe2b0"]')
r("'Pop Parade'","'Balloon Blasters'")
r("mouse: pull helpers onto the grass &nbsp; arrows: walk &nbsp; <b>Space</b> toss &nbsp; <b>X</b> big breath","mouse: pull guns onto the ground &nbsp; arrows: walk &nbsp; <b>Space</b> fire &nbsp; <b>X</b> shockwave")
i=s.index('parad:{c:"#a8dcf5"');j=s.index('noodl:{c:"#f0b050"');k=s.index('kingd:{c:',i) if s.find('kingd:{c:',i)>0 and s.find('kingd:{c:',i)<j else j
s=s[:i]+'parad:{c:"#d9a860",s:.8,l:()=>[...HB98.dart().map(g=>g.scale(.46,.46,.46).translate(.3,.92,.5)),...[["#e8402e",-.55,1.55,.35],["#2f7fe8",.75,1.75,.2],["#46b84a",1.05,1.2,.35]].flatMap(([c,x,y,z])=>[so84(c,x,y,z,.27,.31,.27),K75.$(c,x,y-.33,z,.06,.08),...ang98(y+.05,z+.25,.55,"#2a1420").map(g=>g.translate(x,0,0))])],w:[["kboy",-.6,1.08,.35,.2,1]]},'+s[k:]
open(sys.argv[2],'w').write(s)
