# One way to know where to go: gold rings under the arrows, one trail of buttons. usage: patch147.py in.html out.html (after patch146)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'ring147' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx147.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r('if(c&&!(e.p[c.i].sw||e.p[c.i].fly)){let u=i("hint"','if(c&&!(e.p[c.i].sw||e.p[c.i].fly)){rin147(i,c,t);let u=i("hint"')
# the trail is made of buttons
r('{let I=pool("dt136",36,ball76);I.castShadow=!1;','{let I=pool("dt147",36,()=>K75.I([but76().rotateX(Math.PI/2),but76().rotateX(-Math.PI/2)]));I.castShadow=!1;let A7=window.DR147?.(V),J7=pool("ar147",1,arw147);if(A7){let p=at(A7.a,A7.h+Math.sin(t*4)*.08),q=at(A7.b,A7.h);put76(J7,p[0],p[1],p[2],.95,"#ffffff",Math.atan2(p[0]-q[0],p[2]-q[2]));V.as147=p}else V.as147=null;')
r('PL(I,q,.42+Math.sin(t*5-q.k*.7)*.07,["#ffd23d","#ff6fa8","#ff9a3d"][q.k%3]','PL(I,q,1.25+Math.sin(t*5-q.k*.7)*.14,["#ffd23d","#ff6fa8","#5fc4ff"][q.k%3]')
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game147.js').read()+s[i:]
r("if(TM?.st===4){friend138(dt);","if(TM?.st===4){ring147(dt);friend138(dt);")
# the night is seen from lower, closer to you
r("if(g.ty==='night')return{yw:0,pit:.98,d:35,x:0,y:1,z:-.4,f:1}","if(g.ty==='night'){const p=S.p[myI()];return{yw:0,pit:.62,d:DV.w<DV.h?36:29,x:p.x*.45,y:1.4,z:-1+p.z*.45,f:1}}")
open(sys.argv[2],'w').write(s)
