# Small chubby cars, helicopter and jet. usage: patch173.py in.html out.html (after patch172)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'car173' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('[...car137.map((f,i)=>["rk"+i,f])','[...car173.map((f,i)=>["rk"+i,f])')
r('["rk3",()=>[...hel137(),...rot137().map(g=>g.translate(0,4.75,-.95))]],["rk4",jet137]','["rk3",()=>[...hel173(),...rot173().map(g=>g.translate(...rp173()))]],["rk4",jet173]')
r('[...car137,hel137,jet137,ridev172][v.k]()','[...car173,hel173,jet173,ridev172][v.k]()')
r('K75.I(rot137())),K75.O.toy);z.r.position.set(0,4.75,-.95)','K75.I(rot173())),K75.O.toy);z.r.position.set(...rp173())')
r('K75.I(tro137())),K75.O.toy);z.q.position.set(.2,2.3,-6.5)','K75.I(tro173())),K75.O.toy);z.q.position.set(...tp173())')
r('X.fire(v,s,v.k===4?-5.1:-4,v.k===4?1.5:.55,','X.fire(v,s,v.k===4?window.BIG173?-5.1:-3.1:window.BIG173?-4:-2.5,v.k===4?1.6:.6,')
r('w=car?1.85:v.k===3?1.75:2.2,l=car?3.5:v.k===3?2.4:4.2,n=car?22:14','w=car?1.85:v.k===3?1.75:2.2,l=window.BIG173?car?3.5:v.k===3?2.4:4.2:car?2.2:v.k===3?2:2.6,n=car?18:14')
# the same small cars wherever these cars are used
r('var mini138=(c,k)=>K75.I(car137[k](c).map(','var mini138=(c,k)=>K75.I(car173[k](c).map(')
r('.map(g=>g.scale(.37,.37,.37)))','.map(g=>g.scale(...(window.BIG173?[.37,.37,.37]:[.43,.43,.43]))))')
r('rc0:()=>st138(car137[0](),.86),rc1:()=>st138(car137[1](),.86),rc2:()=>st138(car137[2](),.82),rc3:()=>st138([...hel137(),...rot137().map(g=>g.translate(0,4.75,-.95))],.72),rc4:()=>st138(jet137(),.72)','rc0:()=>st138(car173[0](),.86),rc1:()=>st138(car173[1](),.86),rc2:()=>st138(car173[2](),.82),rc3:()=>st138([...hel173(),...rot173().map(g=>g.translate(...rp173()))],.72),rc4:()=>st138(jet173(),.72)')
r('Object.assign(K75.Nt,Object.fromEntries([...car173.map',rd('gfx173.js')+'Object.assign(K75.Nt,Object.fromEntries([...car173.map')
# the camera comes a little closer
r("w=Math.max(car?17:22,0)","w=window.BIG173?car?17:22:car?14:18")
r('donk:[[-.54,1.05,.45],[.54,1.05,.45]],hauler:[[-.54,1.05,.45],[.54,1.05,.45]],tandem:[[-.52,1.05,.42],[.52,1.05,.42]]','donk:[[-.5,1.5,.2],[.5,1.5,.2]],hauler:[[-.5,1.5,.2],[.5,1.5,.2]],tandem:[[-.5,1.5,.2],[.5,1.5,.2]]')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('seats173.js')+s[i:]
open(sys.argv[2],'w').write(s)
