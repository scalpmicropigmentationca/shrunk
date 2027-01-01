# Nobody walks alone: the other plushie and the friends you found come along and help. usage: patch145.py in.html out.html (after patch144)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'pal145' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx145.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r("fr138=(e,t,m)=>{me139(e,t,m);","fr138=(e,t,m)=>{me139(e,t,m);pl145(e,t,m);")
# where he used to be hidden
r("else{if(p.gh===0){GFX.yarnFx?.('poof',p.x,p.y,p.z,'',2);GFX.yarnFx?.('conf',p.x,p.y+1,p.z,'',2)}p.gh=1;p.x=o.x;p.y=o.y;p.z=o.z+.01;p.vy=o.vy;p.on=o.on;p.sf=o.sf;p.fly=null;p.k53=null;p.g72=0}}","else pal145(p,i,o,g7,dt)}")
r("need=!!g7&&!S.cn&&!S.nx&&!['go','say','fin','get','bf']","need=!!g7&&!S.cn&&!S.nx&&!['go','say','fin','get','bf','hall','cavein']")
r("S.ph==='play'&&!S.W?.hall&&S.loc!==2&&!tnet?.peer","S.ph==='play'&&S.loc!==2&&!tnet?.peer")
r("if(TM?.st===4){friend138(dt);","if(TM?.st===4){friend138(dt);pals145(dt);")
# the camera: tilt and zoom around what it looks at
r("ct.lookAt(n.x+r,n.y+1.3+l,n.z+f),s?.r&&ct.rotateZ(s.r);","ct.lookAt(n.x+r,n.y+1.3+l,n.z+f),orb145(ct,[n.x+r,n.y+1.3+l,n.z+f]),s?.r&&ct.rotateZ(s.r);")
r("function cam137(V,at,cam){let k=V.mv?.cm;if(!k)return;","function orb145(cam,f,D){let C=window.CM145;if(!C||!C.p&&C.z===1)return;let p=cam.position;if(!f){let m=(cam.updateMatrixWorld(),cam.matrixWorld.elements);f=[p.x-m[8]*D,p.y-m[9]*D,p.z-m[10]*D]}let x=p.x-f[0],y=p.y-f[1],z=p.z-f[2],l=Math.hypot(x,y,z)||1,h=Math.hypot(x,z)||.001,a=Math.max(.05,Math.min(1.42,Math.atan2(y,h)+C.p)),L=l*C.z;p.set(f[0]+x/h*Math.cos(a)*L,f[1]+Math.sin(a)*L,f[2]+z/h*Math.cos(a)*L);cam.lookAt(f[0],f[1],f[2])}\nfunction cam137(V,at,cam){let k=V.mv?.cm;if(!k){if(V.W?.big)orb145(cam,0,V.c.d*1.05+1);return}")
# the plushie who comes along does not pull the camera away from you
r("o=S.p[1-myI()].gh?p:S.p[1-myI()],L=","o=S.p[1-myI()].gh||soloR()&&!S.p[1-myI()].ride?p:S.p[1-myI()],L=")
# the word left over from the opening movie is not a movie: the weapon menu and the ukulele stayed away in Sky Trail because of it
r("!S.hub&&!S.ngt&&!S.cut&&!S.cn","!S.hub&&!S.ngt&&!S.cn")
r("S.hub||S.cut||S.cn||S.nx||PZ9","S.hub||S.cut&&S.st===9||S.cn||S.nx||PZ9")
# Q always was 'be the other one'. The weapon bag listens to R
r("(e.key==='q'||e.key==='Q')&&!e.repeat&&on143()","(e.key==='r'||e.key==='R')&&!e.repeat&&on143()")
r("y:3.6,z:p.z-4,f:1}","y:3.1,z:p.z-2.6,f:1}")
# the ox used the tricks of a boss whose drawing is tiny
r("ox:'teddy',tiger:'mel'","ox:'lobster',tiger:'mel'")
# every plushie keeps a weapon of its own
r("my143=()=>W143[PF.wp143]?PF.wp143:'cam'","k143=p=>{const S=TM,i=Math.max(0,all4().indexOf(p));return String(id4(i)??i)},my143=()=>{const p=TM?.p?.[myI()];return p?wp143(p):'cam'}")
r("wp143=p=>{const S=TM,me=S?.p?.[myI()];return p===me?my143():p.w143??(p.w143=K143[(Math.max(0,all4().indexOf(p))*3+1)%8])}","wp143=p=>{const k=k143(p),w=PF.wq143?.[k];return W143[w]?w:K143[(Number(k)||0)*3%8]}")
r("PF.wp143=w;keep();face143();const S=TM,p=S?.p?.[myI()];","{const p=TM?.p?.[myI()];if(p)(PF.wq143??={})[k143(p)]=w}keep();face143();const S=TM,p=S?.p?.[myI()];")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game145.js').read()+s[i:]
open(sys.argv[2],'w').write(s)
