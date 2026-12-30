# Tic-Tac-Toe in the Games room. usage: patch94.py in.html out.html (after patch93)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'GM56.ttt=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r("function R75(e,t,n,i,s,a){",open(H+'/gfx94.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(o.g==="shelf"){o.items.forEach','if(o.g==="ttt"){T94(r,t,o,i);A&&yn(A);return}if(o.g==="shelf"){o.items.forEach')
r(':G=M.indexOf(z)&1;',':G=o.tm&&o.g==="ttt"?(o.tm[1].includes(z.c)&&!o.tm[0].includes(z.c)||z.c===o.pal?1:0):M.indexOf(z)&1;')
r('l={shelf:6.6,','l={ttt:7.7,shelf:6.6,')
r('o.g==="match"||o.g==="pair"||o.g==="shad"?11.2','o.g==="ttt"?13.4:o.g==="match"||o.g==="pair"||o.g==="shad"?11.2')
r('()=>Hc(D[1])||at(','()=>D[0]==="ttt"?I([T("#ff5f8f",-.3,.3,0,.95,.24,.2,[0,0,.785],.1),T("#ff5f8f",-.3,.3,0,.95,.24,.2,[0,0,-.785],.1),N("#3f9fff",.38,-.22,.06,.3,.12)]):Hc(D[1])||at(')
k="// ======== FIND THE SAME and SHADOWS"
r(k,open(H+'/game94.js').read()+k)
open(sys.argv[2],'w').write(s)
