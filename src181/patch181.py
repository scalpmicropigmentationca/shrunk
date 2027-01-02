# The Bay Bridges take two. usage: patch181.py in.html out.html (after patch180)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'T181' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order
r("B.cross(3,{fog:1,hi:[[0,'I have the light!'],[1,'I say when to go!']]});","B.lamp({hi:[[0,'I have the light!'],[1,'I say when to go!']]});")
r("B.bend();B.ck();B.boost(5,{say:'All aboard!'});B.ride('cable',120,{","B.bend();B.ck();B.pair({m:'bell2',hi:[[1,'Ring the bell with me! All aboard!']]});hide157(B,()=>B.boost(5,{say:'All aboard!'}));B.ride('cable',130,{two168:1,gf:[],")
r("B.ride('dragon',120,{","B.ride('dragon',130,{two168:1,gf:[],")
r("[2,'Wear my colors, friends!']],{give:'drag',vo:.6});B.ck();","[2,'Wear my colors, friends!']],{give:'drag',vo:.6});B.ck();B.lamp({lan:1,bk:1});B.ck();")
r("B.carry('ladder8',{hx:2.9,len:18,TX:0,boss:1,hi:[[0,'We need the ladder!'],[1,'Lift it with me!']]});B.boost(5,{m:'cherry',say:'Cherry on top!',by:[[2,'I am a real SUNDAE!']]});","B.pair({m:'bell2',hi:[[0,'We need the ladder!'],[1,'Ring for it with me!']]});hide157(B,()=>B.boost(5,{m:'cherry',say:'Cherry on top!',by:[[2,'I am a real SUNDAE!']]}));")
r("B.ride('paper',110,{","B.ride('paper',180,{two168:1,gf:[.42,.88],")
r("ring157=()=>[4,5,7].includes(TM.ch)?","ring157=()=>[4,5,7,12].includes(TM.ch)?")
r(" B.fish=(o={})=>{"," B.lamp=(o={})=>{const p=B.plat(50),g=B.s('lamp',{zs:[0,1,2,3,4,5].map(r=>p.z0-9.5-r*7),bz:p.z0,...o});(B.lm181||=[]).push(g);return g};\n B.fish=(o={})=>{")
r("Math.abs(o.z-(g7.A?.[1]??g7.bz-4))<19","Math.abs(o.z-(g7.zs?.[Math.min(5,g7.q181?.r||0)]??g7.A?.[1]??g7.bz-4))<19")
# camera, pictures, words on the screen
r("'hug','suit','trim'].includes(task)","'hug','suit','trim','lamp'].includes(task)")
r(" if(task==='trim'){"," if(task==='lamp'){const g=gR(),Q=g.q181,r=Math.min(5,Q?.r||0);return{x:0,y:g.y+1.9,z:g.zs[r]+1.3,yw:0,pt:.37,d:21.5}}\n if(task==='trim'){")
r("['hug','suit','trim'].includes(gR()?.ty)","['hug','suit','trim','lamp'].includes(gR()?.ty)")
r("function G180(",rd('gfx181.js')+"function G180(")
r("G180(e,i,t,k,y),","G180(e,i,t,k,y),G181(e,i,t,k,y),")
r("||g.ty==='trim')RT[g.ty].hud(x,w,h,g);","||g.ty==='trim'||g.ty==='lamp')RT[g.ty].hud(x,w,h,g);")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('lamp181.js')+s[i:]
r("ST104={","ST104={trn:2,cal:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'trn',t:0,n:'Taking turns',g:'team',w:'The Golden Gate, in the Adventure',h:'Play a board game and let your child say whose turn it is, every time.'},\n {k:'cal',t:1,n:'California: history and map',g:'team',w:'The Golden Gate, in the Adventure',h:'On a drive, ask: are we going north or south? What did this place look like long ago?'},")
r("const CT133={","const CT133={trn0:['Taking Turns','can take turns and wait for a friend'],cal1:['California','knows big moments of California in order, and its places from north to south'],")
open(sys.argv[2],'w').write(s)
