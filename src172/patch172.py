# The big cannon in place of the ride over the map. usage: patch172.py in.html out.html (after patch171)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'CN172' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r("var clo159=()=>{",rd('gfx172.js')+"var clo159=()=>{")
r('["rk5",ride169]','["rk5",ridev172],["rk9",ride169]')
r('[...car137,hel137,jet137,ride169][v.k]()','[...car137,hel137,jet137,ridev172][v.k]()')
r('z.b.scale.setScalar(on?1.7:window.CLD169?1:.5);if(!window.CLD169)z.b.rotateY(on?t*1.5:t*.35);if(on&&!v.B)z.b.visible=!1','z.b.scale.setScalar(window.BUS172?on?1.7:window.CLD169?1:.5:on?v.cs||.74:.45);if(window.BUS172&&!window.CLD169)z.b.rotateY(on?t*1.5:t*.35);if(on&&!v.B&&window.BUS172)z.b.visible=!1;if(on&&!window.BUS172&&v.cn?.ph>0&&v.cn.ph<3&&v.cn.lit.length){let q=L.at(v.P,0,0),y=v.h+1.2;X.glowAt(q,y,3+Math.sin(t*31)*.8,"#ffb04d")}')
# the ride itself
r("if(v.st===0){v.sp+=((v.t>.5","if(v.st===0&&!BUS172)CN172.tick(S,V,W,v,all,dt,x,A169);\n  else if(v.st===0){v.sp+=((v.t>.5")
r("else{const B=v.B;if(B){v.bt+=dt;","else{const B=v.B;if(B&&BUS172){v.bt+=dt;")
r("let P,h;if(v.st===0){const q=s[i%s.length];","let P,h;if(v.st===0&&!BUS172)[P,h]=CN172.seat(W,V,v,p,i,n,rt);else if(v.st===0){const q=s[i%s.length];")
r("p.on=v.st===1?0:1;p.run=p.wet=p.swm=p.cb=0;p.gl=0;p.rl=-.3;p.ds=0});\n  for(const b of W.objs(v.P,'C',6))","const c172=!BUS172&&v.st===0&&v.cn.ph===3;p.on=v.st===1||c172?0:1;p.run=p.wet=p.swm=p.cb=0;p.gl=0;p.rl=c172&&v.cn.t<1.7?.42*(1-(v.cn.t/.85+i*.15)%1):-.3;p.ds=0});\n  for(const b of W.objs(v.P,'C',6))")
r("const w=D160.c[v.st],k=","const w=CN172.cam(v),k=")
r("m.up=clamp((v.h-this.gr(W,v.P)-14)/52,0,1)}","m.up=!BUS172&&v.st===0&&v.cn.ph<3?0:clamp((v.h-this.gr(W,v.P)-14)/52,0,1)}")
# it stands on clear ground, and stays there
r("v=V.cl159=RI137.mk(W,'cloud',CL159,W.at(P,-7.5,3));v.pk=v.P;","v=V.cl159=RI137.mk(W,'cloud',CL159,BUS172?W.at(P,-7.5,3):RI137.spot(W,W.at(P,-9,4)));v.pk=v.P;")
r("say87('Pick a town, then jump!')","say87(BUS172?'Pick a town, then jump!':'Turn the cannon, then boom!')")
r("const t=bus?v.t>1.6?'Press the arrow to jump!':'':","const t=bus?BUS172&&v.t>1.6?'Press the arrow to jump!':'':")
r("if(!CLD169)P169.hud(x,w,h,v,u);","if(!CLD169)P169.hud(x,w,h,v,u);if(!BUS172&&bus){const q=CN172.tip(V,v);if(q)tip91(x,w,h-20*u,u,q)}")
r("(CLD169?V.ri.st===1:V.ri.st)?'rk5':'dn136'","BUS172?(CLD169?V.ri.st===1:V.ri.st)?'rk9':'dn136':V.ri.st?'rk9':'rk5'")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('cannon172.js')+s[i:]
open(sys.argv[2],'w').write(s)
