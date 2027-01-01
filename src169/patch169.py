# The fidget spinner in place of the clouds. usage: patch169.py in.html out.html (after patch168)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'P169' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r("var clo159=()=>{",rd('gfx169.js')+"var clo159=()=>{")
r('["rk5",clo159]','["rk5",ride169]')
r('[...car137,hel137,jet137,clo159][v.k]()','[...car137,hel137,jet137,ride169][v.k]()')
r('if(v.k===5){z.b.scale.setScalar(on?1.7:1);','if(v.k===5){z.b.scale.setScalar(on?1.7:window.CLD169?1:.5);if(!window.CLD169)z.b.rotateY(on?t*1.5:t*.35);')
r('if(v.st===2){let k=Math.min(1,v.gt*3.5);k=k*(1.6-.6*k);','if(v.st===2&&!window.CLD169){let k=Math.min(1,v.gt*3.5);k=k*(1.6-.6*k);[...V.f,...(V.pal?[V.pal]:[])].forEach((p,i)=>{let P=L.ball?p.n:[p.x,p.z],h=L.ball?p.h:p.y,q={P,h:h-.4,f:L.ball?p.fw:v.f,pi:0,ro:v.ro},a=(v.an||0)*(i%2?-1:1)+i,m=X.item("mc"+i,"s",()=>K75.I(spi169()),P,0,1);X.veh(m,q);m.rotateY(a);m.scale.setScalar(.36*k);if(v.sn>.75){let b=X.item("mt"+i,"s",()=>K75.I(spt169()),P,0,1);b.castShadow=!1;X.veh(b,q);b.rotateY(a);if(i%2)b.scale.set(-.36*k,.36*k,.36*k);else b.scale.setScalar(.36*k);let y=Math.min(1,(v.sn-.75)*2);b.scale.multiplyScalar(.9+.1*y)}})}\n if(v.st===2&&window.CLD169){let k=Math.min(1,v.gt*3.5);k=k*(1.6-.6*k);')
# the button: flick, not out and away
r("let x=0,z=0,pr=0;for(const p of all){const hu=p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c];if(hu){x+=p.ix||0;z+=p.iz||0;pr|=p.ja||p.bo?1:0}","let x=0,z=0,pr=0;const A169=[];for(const p of all){const hu=p!==V.pal&&!bt20(p.c)&&!NZ.on[p.c];if(hu){x+=p.ix||0;z+=p.iz||0;pr|=p.ja||p.bo?1:0;if(p.ja||p.bo)A169.push(p.c)}")
r("if(pr&&up>D160.low+4){v.st=v.st===1?2:1;","if(!CLD169)P169.tick(S,V,v,all,dt,z,up,A169);if(CLD169&&pr&&up>D160.low+4){v.st=v.st===1?2:1;")
r("if(v.st===1&&up<D160.low){v.st=2;v.gt=0;","if(v.st===1&&up<D160.low){v.st=2;v.gt=0;v.sn=1;")
r("v.vy+=((gl?-9:-31)-v.vy)","v.vy+=((gl?CLD169?-9:-(13-5.4*Math.min(2,v.sn||1)):-31)-v.vy)")
r("(gl?15-z*9:8-z*11)*dt)","(gl?(15-z*9)*(CLD169?1:.8+.25*(v.sn||1)):8-z*11)*dt)")
r("nz52(gl?.012:.03,.13,gl?500:900)","nz52(gl?.012:.03,.13,gl?CLD169?500:320+(v.sn||1)*330:900)")
r("v.B=null;v.st=0;if(p&&!p.home","v.B=null;v.st=0;PF.sp9=(PF.sp9||0)+1;keep();if(p&&!p.home")
r("V.ri.st===1?'rk5':'dn136'","(CLD169?V.ri.st===1:V.ri.st)?'rk5':'dn136'")
r("if((PF.cl9||0)<4){","if(!CLD169)P169.hud(x,w,h,v,u);if((CLD169?PF.cl9||0:PF.sp9||0)<4){")
r("v.st===1?'Cloud out: glide!':'Cloud away: dive!'","v.st===1?CLD169?'Cloud out: glide!':'Tap: spinner out!':CLD169?'Cloud away: dive!':v.fk>2?'Pull the stick down to dive!':'Tap, tap, tap! Spin it!'")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('spin169.js')+s[i:]
open(sys.argv[2],'w').write(s)
