# The drop, done over: bus, dive, glide, clean screen. usage: patch160.py in.html out.html (after patch159)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'D160=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the old bubbles are out (kept in src159)
a=s.index("{const t9=A137.tick;A137.tick=function(S,V,dt){t9.call(this,S,V,dt);const W=V.W.big;if(W)C159.tick");b=s.index(" for(const k of['globe','roam','ville','woods']){const h=Q76[k].hud;Q76[k].hud",a);e=s.index("}catch{}return r}}}",b)+len("}catch{}return r}}}")
s=s[:b].rstrip()+"}"+s[e:]
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('drop160.js')+s[i:]
# the cloud: big while it is the bus, and it flies on without you
r("X.veh(z.b,v);","X.veh(z.b,on&&v.B||v);if(v.k===5){z.b.scale.setScalar(on?1.7:1);if(on&&!v.B)z.b.visible=!1}")
r("if(q?.rg&&!V.ri&&!m)X.ring(q.rg.P,2.9,q.rg.f,1);","S160(o,V,t,X);if(q?.rg&&!V.ri&&!m)X.ring(q.rg.P,2.9,q.rg.f,1);")
r("var K137V={};","var K137V={};"+rd('gfx160.js'))
# the towns are giants from up there
r("if(d<112){if(!m){m=new K75.Z(geo137(p.k),K75.O.toy);","let up0=V.cm159?.up||0;if(d<112+up0*230){if(!m){m=new K75.Z(geo137(p.k),K75.O.toy);")
r("m.visible=d<14||X.ahead(p.P)}else if(m)","m.visible=d<14||X.ahead(p.P);if(up0||m.up0){m.scale.setScalar(1.12*(1+2.6*up0));m.up0=up0}}else if(m)")
# the camera
r('function cam137(V,at,cam){let k=V.mv?.cm;if(!k){','function cam137(V,at,cam){let k=V.mv?.cm;if(!k&&V.cm159?.P){let z=V.cm159,b=Math.min(1,Math.max(0,z.b));b=b*b*(3-2*b);orb145(cam,0,V.c.d*1.05+1);let p0=cam.position.clone(),q0=cam.quaternion.clone(),p=at(z.P,z.h),q=at(z.Q,z.lh);cam.position.set(p[0],p[1],p[2]);cam.lookAt(q[0],q[1],q[2]);cam.position.lerp(p0,1-b);cam.quaternion.slerp(q0,1-b);return}if(!k){')
r("(f.far===112||f.far===120||e.f101)&&(e.f101=0,1)","(f.far===112||f.far===120||e.f101||f.s160)&&(e.f101=0,f.s160=0,1)")
# no lights under the cloud
r('function L138(V,t,X){','function L138(V,t,X){if(V.ri?.k===5)return;')
open(sys.argv[2],'w').write(s)
