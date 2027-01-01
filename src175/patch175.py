# Forest Nights: the camper you pick brings the weapon on the picture, so nobody is asked twice. The bag swaps it any time. usage: patch175.py in.html out.html (after patch174)
import sys
s=open(sys.argv[1]).read()
if 'r175' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
r("if(z7&&a&&PF.wq143?.[String(B171.me()?.c)]===undefined","if(z7&&a&&S.vs.kd!=='woods'&&PF.wq143?.[String(B171.me()?.c)]===undefined")
r("o.tick=function(S,V,dt){const r=t0.call(this,S,V,dt);A171.tick(S,V,dt);return r}}\n// the village","o.tick=function(S,V,dt){const r=t0.call(this,S,V,dt);if(V.ph==='go'&&!V.x9?.ps)for(const p of V.f)if(p.r9&&p.r175!==p.r9&&W143[p.r9]){p.r175=p.r9;(PF.wq143??={})[String(p.c)]=p.r9}A171.tick(S,V,dt);return r}}\n// the village")
open(sys.argv[2],'w').write(s)
