# Noodle Birds: the big finish. usage: patch81.py in.html out.html (after patch80)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'fin81' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r("// counting numbers in wool, one or two digits",open(H+'/fx81.js').read()+"// counting numbers in wool, one or two digits")
i=s.index("Q76.bird=")
def q(a,b):
    global s
    k=s.index(a,i);assert s.count(a,i,i+9000)==1,(s.count(a,i,i+9000),a);s=s[:k]+b+s[k+len(a):]
q("if(V.ph==='go'&&A.length&&A.every(","tick81(S,V,dt);if(V.ph==='go'&&A.length&&A.every(")
q("V.ph==='pic'&&V.T>2.3","V.ph==='pic'&&V.T>(V.fn81?3.3:2.3)")
q("hud(x,w,h,S,V,u,A){const L=V.L,","hud(x,w,h,S,V,u,A){hud81(x,w,h,S,V,u);const L=V.L,")
# the whole bird waves while it celebrates
q("return[((a[0]+(q[0]-a[0])*k)-(L.w-1)/2)*U76,(a[1]+(y-a[1])*k-p.fk)*U76]","return[((a[0]+(q[0]-a[0])*k)-(L.w-1)/2)*U76,(a[1]+(y-a[1])*k-p.fk)*U76+(p.hm76?Math.abs(Math.sin(S.t*6-i*.55))*.42:0)]")
# picture: the camera leans in, the star leaves its nest, and the wool turns rainbow
r('yy=H/2+.45-(two?d*.085:0);cam.position.set(X+Math.sin(t*.13)*.4,yy+1.75,d);cam.lookAt(X,yy,0);','yy=H/2+.45-(two?d*.085:0);{let f=V.fn81,z=f?Math.min(1,f.t/.5)*(1-Math.min(1,Math.max(0,(f.t-1.5)/.8))):0;z=z*z*(3-2*z);if(z>0){X+=(f.x*.55-X)*z;yy+=(f.y*.55+H*.2-yy)*z;d*=1-.2*z}}cam.position.set(X+Math.sin(t*.13)*.4,yy+1.75,d);cam.lookAt(X,yy,0);')
r('m.position.set(x,y+1.75+Math.sin(t*3)*.12,0);m.rotation.set(0,op?t*3:0,0);m.scale.setScalar(op?1.1+Math.sin(t*6)*.12:.62);','m.visible=!V.fn81;m.position.set(x,y+1.75+Math.sin(t*3)*.12,0);m.rotation.set(0,op?t*3:0,0);m.scale.setScalar(op?1.35+Math.sin(t*6)*.16:.62);')
r('put76(BL,q[0]+ox,q[1]+.72+oy,z,r,j%3===2?"#fff6e6":K[j%2])','put76(BL,q[0]+ox,q[1]+.72+oy,z,r,p.hm76?["#ff5f7a","#ffb02e","#ffe04d","#5fd08a","#5fb4ff","#b48aff"][(j+Math.floor(t*7))%6]:j%3===2?"#fff6e6":K[j%2])')
open(sys.argv[2],'w').write(s)
