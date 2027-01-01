# Seasons, and Season 1. usage: patch158.py in.html out.html (after patch157)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'SEA158' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function cz156(){',rd('gfx158.js')+'function cz156(){')
r('zp={...cz156(),','zp={...cz156(),...se158g(),')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('sea158.js')+s[i:]
# finishing a planet game, and a right answer on the first try
r("win75=(S,n)=>{fanfare();","win75=(S,n)=>{fanfare();did158(S.vs?.kd);")
r("const s=bk104(c).s[k]||={L:0,n:0,h:[],p:[],d:0,q:[]},t=day104();ok=ok?1:0;","const s=bk104(c).s[k]||={L:0,n:0,h:[],p:[],d:0,q:[]},t=day104();ok=ok?1:0;if(ok)did158('learn');")
r("w.prepend(L,Rr,sg,s2,bd,l80);if(hm){","w.prepend(L,Rr,sg,s2,bd,l80);if(!hm)door158(w);if(hm){")
# the prizes are costumes: a place on the plushie, a name and a hook on the Costume Wall
r("zsnl:['b']};","zsnl:['b'],ylan:['h'],yfan:['b'],yknt:['n'],ygot:['h'],ycap:['b']};")
r("zsnl:'Snail shell',","zsnl:'Snail shell',ylan:'Lantern hat',yfan:'Festival fan',yknt:'Lucky knot',ygot:'Goat horns',ycap:'Festival cape',")
r("'sund','zbee','zmsh'],[","'sund','zbee','zmsh','ylan','ygot'],[")
r("'zwng','zsnl','mitts','kicks']]","'zwng','zsnl','yfan','ycap','yknt','mitts','kicks']]")
r("x:(i-(r.length-1)/2)*1.38,","x:(i-(r.length-1)/2)*1.22,")
r("w.k[0]==='z'?'We sew this one here soon!'","w.k[0]==='y'?'Light the lanterns on the planet screen!':w.k[0]==='z'?'We sew this one here soon!'")
r('back=["cape","zwng","zsnl","fry"]','back=["cape","zwng","zsnl","fry","yfan","ycap"]')
open(sys.argv[2],'w').write(s)
