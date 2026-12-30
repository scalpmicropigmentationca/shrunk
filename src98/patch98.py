# Cannon Kingdom on Triton. usage: patch98.py in.html out.html (after patch97)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.kingd=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={kingd:["#f0a878","#ffe0b8"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx98.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="parad"){B95(e,g,t);return}','if(V.kd==="kingd"){B98(e,g,t);return}if(V.kd==="parad"){B95(e,g,t);return}')
r('else if(V.kd==="parad")R95(','else if(V.kd==="kingd")R98(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="parad")R95(')
r("parad:22}","parad:22,kingd:23}")
r("parad:bX95}","parad:bX95,kingd:bX98}")
r("['make','Neptune','My Town','town'],","['make','Neptune','My Town','town'],['kingd','Triton','Cannon Kingdom','kingd'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game98.js').read()+k)
r("HK={parad:","HK={kingd:'mouse: pull things onto the field &nbsp; arrows: walk &nbsp; <b>Space</b> fire &nbsp; <b>X</b> repair &nbsp; <b>Esc</b> planets',parad:")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'kingd:{c:"#a0ac68",s:.8,l:()=>[...HB98.castle().map(g=>g.scale(.32,.32,.32).translate(.38,.86,.35)),...HB98.wall().map(g=>g.scale(.3,.3,.3).translate(.98,.7,.55)),...HB98.dart().map(g=>g.scale(.36,.36,.36).translate(-.12,.98,.85))],w:[["kboy",-.6,1.08,.35,.2,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
