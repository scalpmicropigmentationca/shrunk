# Four in a Row, Dominoes, Word Quilt. usage: patch97.py in.html out.html (after patch95)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'GM56.four=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r("function R75(e,t,n,i,s,a){",open(H+'/gfx97.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(o.g==="ttt"){T94(','if(["four","dom","word"].includes(o.g)){T97(r,t,o,i,A,E);A&&yn(A);return}if(o.g==="ttt"){T94(')
r('o.tm&&o.g==="ttt"?','o.tm&&["ttt","four","dom","word"].includes(o.g)?')
# the shelf has two rows once there are many boxes
r('l={ttt:7.7,shelf:6.6,','l={ttt:7.7,four:8.9,dom:9.7,word:10.1,shelf:o.items?.length>5?9.3:6.6,')
r('o.g==="ttt"?13.4:','o.g==="ttt"?13.4:o.g==="four"?15.6:o.g==="dom"?17.6:o.g==="word"?16.6:')
r('o.g==="shelf"?Math.max(9.5,o.items.length*2.6+.4)','o.g==="shelf"?Math.max(9.5,Math.min(5,o.items.length)*2.6+.4)')
r('x=Math.min(y-(g?.95:1.15),g?7.45:6.6)','x=Math.min(y-(g?.95:1.15),{four:7.6,dom:8.4,word:7.9}[o.g]||(g?7.45:6.6))')
r('it=g?2.9-J*1.5:2.1-J*1.8;','it=g?2.9-J*1.5:o.g==="dom"?(G?-3.7:3.9)-J*(G?-1.6:1.6):2.1-J*1.8;')
r('*1.6,it=2.75)','*1.6,it=o.items.length>5?4.5:2.75)')
r('J=(B-(G-1)/2)*(G>3?2.5:2.9),Z=','J=G>5?(B%4-1.5)*3.35:(B-(G-1)/2)*(G>3?2.5:2.9),zz=G>5?(B>3?2.05:-1.75):0,Z=')
r('Q.position.set(J,(1-mt)*3+0,.1)','Q.position.set(J,(1-mt)*3+0,.1+zz)')
r('rt.position.set(J,.95+(1-mt)*3+Math.sin(t*2+B)*.05,.12)','rt.position.set(J,.95+(1-mt)*3+Math.sin(t*2+B)*.05,.12+zz)')
r('E(J,.3,2.5,1)}),i("pk56","pk56",','E(J,.3+zz,2.5,1)}),(o.items.length>5?[0,1]:[2]).forEach(q=>i("pk56"+q,"pk56",')
r('*.62-13.3,1.5,-1.42,.12,.12,.1))])).position.set(0,0,.1)','*.62-13.3,1.5,-1.42,.12,.12,.1))])).position.set(0,q===1?-.02:0,.1+(q===2?0:q?2.05:-1.75)))')
r("const n=b.items.length,W=n>3?2.5:2.9;return b.items.map((q,i)=>({id:i,x:(i-(n-1)/2)*W,z:.1,w:W,d:3}))","const n=b.items.length,W=n>3?2.5:2.9;return n>5?b.items.map((q,i)=>({id:i,x:(i%4-1.5)*3.35,z:.1+(i>3?2.05:-1.75),w:3.35,d:3})):b.items.map((q,i)=>({id:i,x:(i-(n-1)/2)*W,z:.1,w:W,d:3}))")
r('Hc(D[1])||at(','(D[0]==="four"?I([0,1,2,3].map(q=>{let g=but97(["#ff5f8f","#3f9fff"][(q+(q>>1))%2]);return g.rotateX(P/2),g.scale(.68,.68,.68),g.translate((q&1)*.72-.36,.36-(q>>1)*.72,.02),g})):D[0]==="dom"?(()=>{let g=dom97(5,3);return g.rotateX(P/2),g.rotateZ(.5),g.scale(1.05,1.05,1.05),g})():D[0]==="word"?I([["A",-.45,.1,.12],["B",.45,-.05,-.12]].map(([,x,y,z],q)=>nt(new Le(.82,.82,.24,2,.1),q?"#bfe0ff":"#ffeec6",[x,y,q*.05],[1,1,1],[0,0,z])).concat([T("#ff5f8f",-.45,.12,.16,.12,.5,.08,[0,0,.12],.03),T("#ff5f8f",-.45,.1,.16,.36,.12,.08,[0,0,.12],.03),T("#3f7fd0",.45,-.03,.2,.12,.5,.08,[0,0,-.12],.03),T("#3f7fd0",.45,-.05,.2,.36,.12,.08,[0,0,-.12],.03)])):Hc(D[1]))||at(')
k="// ======== FIND THE SAME and SHADOWS"
r(k,open(H+'/game97.js').read()+k)
open(sys.argv[2],'w').write(s)
