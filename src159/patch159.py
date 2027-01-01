# The Golden Cloud. usage: patch159.py in.html out.html (after patch158)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'C159=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('Object.assign(K75.Nt,Object.fromEntries([...car137.map((f,i)=>["rk"+i,f]),',rd('gfx159.js')+'Object.assign(K75.Nt,Object.fromEntries([...car137.map((f,i)=>["rk"+i,f]),["rk5",clo159],')
r('K75.I([...car137,hel137,jet137][v.k]())','K75.I([...car137,hel137,jet137,clo159][v.k]())')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('cloud159.js')+s[i:]
open(sys.argv[2],'w').write(s)
