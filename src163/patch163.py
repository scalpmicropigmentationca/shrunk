# The collection. usage: patch163.py in.html out.html (after patch162)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'SET163' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function se158g(){',rd('gfx163.js')+'function se158g(){')
r('...se161g(),','...se161g(),...se163g(),')
r("S160(o,V,t,X);if(q?.rg","S160(o,V,t,X);S163(o,V,t,X);if(q?.rg")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('col163.js')+s[i:]
r("if(!hm)door158(w);","if(!hm){door158(w);G163.door(w)}")
open(sys.argv[2],'w').write(s)
