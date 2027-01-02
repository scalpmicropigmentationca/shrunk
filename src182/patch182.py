# The ending, polished. usage: patch182.py in.html out.html (after patch181)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'E182' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# opening the game right at the Checkout: that place has no list of steps, and the friends who walk along asked for one on every frame
r("gR=()=>TM.R.mk?TM.W.mini[TM.R.mk-1]:TM.W.steps?.[TM.R.s]","gR=()=>/*E182*/TM.R?.mk&&TM.W.mini?TM.W.mini[TM.R.mk-1]:TM.W.steps?.[TM.R?.s]")
rd=lambda f:open(H+'/'+f).read()
# the partner in the Checkout does the other half
r("// the other plushie. Comes instead of hiding him\nfunction pal145",rd('end182.js')+"// the other plushie. Comes instead of hiding him\nfunction pal145")
r("if(D>13||Math.abs(p.y-o.y)>9||p.x<-800){","if(D>13&&!p.h182||Math.abs(p.y-o.y)>9||p.x<-800){")
r("else a=sd145(a,o,s);\n go145(p,a,dt,o);p.vy=0;p.on=o.on||p.on;","else a=sd145(a,o,s);\n const h182=spot182(i,o);p.h182=!!h182;if(h182)a=h182;\n go145(p,a,dt,o);p.vy=0;p.on=h182?S.box[[0,2,3][zoneOf(p)]]:o.on||p.on;")
r("function hint6(){","function hint6(){if(gh72(1-TM.me))return hint182();")
r("function start3(){const S=TM;","function start3(){const S=TM;S.up182=0;S.w182=null;")
r(" act4(dt,solo);\n for(const p of S.p)if(p.y<-1.6"," act4(dt,solo);auto182(dt);\n for(const p of S.p)if(p.y<-1.6")
# a friend with a code who fell asleep: their plushie still does its half
r("else{const s=IN4[i],[x,z]=toW(s.x,s.z,cv40(i));n={...s,x,z}}\n  if(S.sy2","else{const s=IN4[i],[x,z]=toW(s.x,s.z,cv40(i));n={...s,x,z};if(S.lv===9&&!hum4(i)&&!x&&!z){const o=S.p[1-i],a=spot182(i,o)||[o.x+1.5,o.y,o.z+1.5];let X=a[0]-p.x,Z=a[2]-p.z;if(a[1]>3&&p.y<5){if(Math.abs(p.x)>.8&&p.z<-64){X=-p.x;Z=0}else{X=-p.x;Z=-4}}const d=Math.hypot(X,Z);if(d>.5){n.x=X/d*.9;n.z=Z/d*.9}}}\n  if(S.sy2")
# there is no yarn door in the Checkout
r("else if(S.t>3.2&&S.t<8&&!(","else if(S.t>3.2&&S.t<8&&S.lv!==9&&!(")
# the photo: the star shines between the two who share it, not behind somebody's head. And the names are the names the kids have in the game
r("Object.assign(y,{s:.75,x:0,y:3.9,z:6.6,g:.3,f:1});Object.assign(c,{d:31,h:3.1})","Object.assign(y,{s:.8,x:0,y:1.5,z:9.5,g:.16,f:1});Object.assign(c,{d:31,h:3.1})")
r("x.fillText('♥ Jaxon & Jade and all our friends ♥'","x.fillText(`♥ ${raw69(1)} & ${raw69(0)} and all our friends ♥`")
open(sys.argv[2],'w').write(s)
