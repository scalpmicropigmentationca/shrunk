# First person, more sounds, a bag that fits. usage: patch205.py in.html out.html (after patch204)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'fpv205' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function S192(o,V,t,X){',rd('gfx205.js')+'function S192(o,V,t,X){')
r('S204(o,V,t,X);S193','S204(o,V,t,X);S205(o,V,t,X);S193')
r('if(!shop192c(V,cam))look190(V,cam);return}','if(!shop192c(V,cam)&&!fpv205(V,at,cam))look190(V,cam);return}')
# every picture starts with the normal eyes
i=s.index('function R76(e,t,n,i,s,a){let o=K75.zt,V=e.vs,');s=s[:i]+'function R76(e,t,n,i,s,a){fpo205(K75.ft);let o=K75.zt,V=e.vs,'+s[i+len('function R76(e,t,n,i,s,a){let o=K75.zt,V=e.vs,'):]
# your own plushie is not in front of your own eyes
r('let model=(g,p,M,x,y,z,pose,dz=0)=>{let m=s(g);','let model=(g,p,M,x,y,z,pose,dz=0)=>{if(V.fp205&&p===window.me205?.(V))M=.0001;let m=s(g);')
r('let w=window.wear192?.(p.c);if(!w||p.dn>0||p.rl>0)return;','let w=window.wear192?.(p.c);if(!w||p.dn>0||p.rl>0||V.fp205&&p===window.me205?.(V))return;')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('see205.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
