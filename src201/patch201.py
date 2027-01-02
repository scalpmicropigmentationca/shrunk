# Butterflies and flowers, for Jade. usage: patch201.py in.html out.html (after patch200)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'JF201' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function S192(o,V,t,X){',rd('gfx201.js')+'function S192(o,V,t,X){')
r('S198(o,V,t,X);S193','S198(o,V,t,X);S201(o,V,t,X);S193')
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)','Object.assign(K75.Nt,Object.fromEntries([0,1,2,3,4,5].map(c=>["bf201"+c,()=>K75.I([...bod201(),...wng201(FC201[c],1),...wng201(FC201[c],-1)]).rotateX(1.1).scale(1.5,1.5,1.5)])));\nObject.assign(K75.Nt,{hq9:()=>qh191(1)')
# the worms: flowers at the ponds, butterflies above
r("  /* Europa really has rust-coloured","  n(Array.from({length:66},(_,k)=>{let i=k%22,a=i*2.4,r=Math.sqrt((i+.6)/22)*.86,b=k*2.1+i,d=(3+i*7%5)*(.55+k%3*.2);return flo201(FC201[(i+(k/22|0)*2)%6],Math.cos(a)*r*X+Math.cos(b)*d,Math.sin(a)*r*Zz+Math.sin(b)*d,.3,1.5,k)}).flat());\n  /* Europa really has rust-coloured")
r('"#b48aff"];if(V.su){let s=V.su,','"#b48aff"];W201(i,t,c,see);if(V.su){let s=V.su,')
# no more portals in Adventure Village (Joe, 2 Jan 2027: "We don't need the portals in the adventure village to take them out of the game"). PORT201=1 before loading brings them back
r("...pt.flatMap(p=>[-1,1].map(s=>[p.x-Math.sin(p.a)*2.1*s,p.z+Math.cos(p.a)*2.1*s,.4,6]))","...(window.PORT201?pt:[]).flatMap(p=>[-1,1].map(s=>[p.x-Math.sin(p.a)*2.1*s,p.z+Math.cos(p.a)*2.1*s,.4,6]))")
r("{k:'lev',x:10.6,z:8.6,n:'Team Work levels',ic:'xAdor',T:.8},","...(window.PORT201?[{k:'lev',x:10.6,z:8.6,n:'Team Work levels',ic:'xAdor',T:.8}]:[]),")
r("const b=WV1.pt.find(p=>p.id===PF.vl1);V.at=b;","const b=window.PORT201&&WV1.pt.find(p=>p.id===PF.vl1);V.at=b;")
r("V.pt=WV1.pt.map(p=>({...p}));","V.pt=window.PORT201?WV1.pt.map(p=>({...p})):[];")
r("for(let q of W.pt){let k=typeof l_","for(let q of window.PORT201?W.pt:[]){let k=typeof l_")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('jade201.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
