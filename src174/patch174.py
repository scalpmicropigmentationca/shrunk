# Party boats with LED light under the water line and on the roof. usage: patch174.py in.html out.html (after patch173)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'BT174' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('[...car173,hel173,jet173,ridev172][v.k]()','[...car173,hel173,jet173,ridev172,boat174][v.k]()')
r('["rk9",ride169]','["rk9",ride169],["rk6",()=>boat174()]')
r('X.veh(z.b,on&&v.B||v);','X.veh(z.b,on&&v.B||v);if(v.k===6&&!L.ball){z.b.position.y+=bob174(v,t);z.b.rotation.z+=Math.sin(t*1.1+v.hu)*.03}')
r("function L138(V,t,X){if(V.ri?.k===5)return;",rd('gfx174.js')+"function L138(V,t,X){LED174(V,X,t);if(V.ri?.k>=5)return;")
r("const s=ST137[K.t],r2=","const s=ST137[K.s||K.t],r2=")
r("say87(K.t==='car'?K.n+'! Let’s drive!'","say87(K.bt?'Party time!':K.t==='car'?K.n+'! Let’s drive!'")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('boat174.js')+s[i:]
open(sys.argv[2],'w').write(s)
