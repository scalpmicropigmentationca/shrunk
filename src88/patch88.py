# No more endless falling at the boost steps, and one 90s-cartoon color set for every Multiplayer level. usage: patch88.py in.html out.html (after patch87)
import sys
s=open(sys.argv[1]).read()
if 'far88' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
# the helper drops in at the bottom of the wall, on the floor that is really there. He used to aim for the top ledge's height, miss, and start over for ever
r("const a=g7.ty==='pair'?(i?g7.B:g7.A):[o.x>0?-3:3,o.z-1.5];p.x=a[0];p.z=a[1];p.y=g7.y+7;","const bo=g7.ty==='boost',y7=bo?g7.yb:g7.y,a=g7.ty==='pair'?(i?g7.B:g7.A):bo?[o.x>0?-3:3,g7.z1+2.4]:[o.x>0?-3:3,o.z-1.5];p.x=a[0];p.z=a[1];p.y=y7+7;")
r("p.fly=null;p.sf=[p.x,g7.y,p.z];p.k53=null;","p.fly=null;p.sf=[p.x,y7,p.z];safe73(p);p.k53=null;")
# and a net under everything: a come-back spot with no floor near it moves to the closest floor there is, however far
r("const o=near73(...p.sf);if(o)p.sf=o};","const o=near73(...p.sf)||far88(...p.sf);if(o)p.sf=o};\nfunction far88(x,y,z){let d=1e9,o=null;for(const q of TM.box||[]){if(q.mv||q.m72||q.bn||q.robo||q.dead||q.lf||q.hk!==undefined||q.ps!==undefined||q.w<3||q.d<3||!solid4(q,0))continue;const X=clamp(x,q.cx-q.w/2+1,q.cx+q.w/2-1),Z=clamp(z,q.cz-q.d/2+1,q.cz+q.d/2-1),e=Math.hypot(X-x,Z-z)+Math.abs(q.cy-y);if(e<d){d=e;o=[X,q.cy,Z]}}return o}")
# ---- one color set: yellow walls, teal checks, purple shelves, lavender floors with orange edges, lime blocks to climb. Floors no longer change color from piece to piece
r("function cb(e,t,n,i,s){let a=n.W.env,o=n.box.indexOf(e),r=a.cl[o%a.cl.length],f=a.tr[o%a.tr.length],",
  "var KT88={wall:\"#ffdc78\",floor:\"#7cc4b2\",chk:\"#5fae9d\",shelf:\"#8d62bd\",cl:\"#cbb4ea\",tr:\"#f0802f\",hi:\"#b4d863\",hit:\"#8d62bd\",sky:\"#f6d98a\",sf:\"#93dccb\",sea:\"#3fa9b0\",slat:[\"#f0802f\",\"#f8e3ae\"]};function cb(e,t,n,i,s){let a=n.W.env,o=n.box.indexOf(e),r=t===\"rl\"?KT88.hi:KT88.cl,f=t===\"rl\"?KT88.hit:KT88.tr,")
r("(u,h)=>T(Fe[h%6],0,-.3,-e.d/2+.95+h*1.9","(u,h)=>T(KT88.slat[h%2],0,-.3,-e.d/2+.95+h*1.9")
r("function Yr(e,t,n,i,s,a,o){","function Yr(e,t,n,i,s,a,o,K){")
r('Xe("#f7dfc2"));r.position.set(n,s,i)','Xe(K?K.floor:"#f7dfc2"));r.position.set(n,s,i)')
r('Xe("#ffb9b0"));M.position.set(n+p*12','Xe(K?K.chk:"#ffb9b0"));M.position.set(n+p*12')
r("let w=Fe[x%6],v=(S,E,C,L,U,z=1,D=0)","let w=K?K.shelf:Fe[x%6],v=(S,E,C,L,U,z=1,D=0)")
r('Xe(["#ffe3ef","#dff1ff","#fff0cc","#e9e0ff"][x%4])','Xe(K?K.wall:["#ffe3ef","#dff1ff","#fff0cc","#e9e0ff"][x%4])')
r("o.wat?58:52,Math.max(104,r/2+56)),o.wat)","o.wat?58:52,Math.max(104,r/2+56),KT88),o.wat)")
r("Xe(o.wat)","Xe(KT88.sea)")
r("s.s.background.set(o.sky).lerp(","s.s.background.set(KT88.sky).lerp(")
# San Francisco, in the same colors
r('i.s.background.set("#a5daf6"),i.s.fog.color.set("#cdeaf8"),i.s.fog.near=70,i.s.fog.far=215','i.s.background.set(a?KT88.sf:"#a5daf6"),i.s.fog.color.set(a?KT88.sf:"#cdeaf8"),i.s.fog.near=a?100:70,i.s.fog.far=a?300:215')
r('r.fillStyle="#9fd6f5";','r.fillStyle=KT88.sf;')
r("r.strokeStyle=`rgb(${150+u},${208+u},${240+u/2})`","r.strokeStyle=`rgb(${134+u},${210+u},${194+u})`")
r('Xe("#4aa6dc"),0,-34','Xe(KT88.sea),0,-34')
open(sys.argv[2],'w').write(s)
