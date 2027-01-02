# The Christmas Display takes two. usage: patch180.py in.html out.html (after patch179)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'T180' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order
r("B.push('snowb',{len:24,hw:2,hd:1.9,m2:'snowbase',stop:4,hi:","B.drib({snow:1,m2:'snowbase',hi:")
r("B.carry('orn',{hx:2.3,m2:'xtree',by:[[0,'So sparkly!']]});","B.trim({sx:-7,by:[[0,'So sparkly!']]});")
r("B.ride('sled',120,{v:12,","B.ride('sled',140,{two168:1,gf:[],v:12,")
r("B.boost(5,{say:'The star is on!',by:[[2,'I am a CHRISTMAS TREE!']]});","B.trim({sx:7});hide157(B,()=>B.boost(5,{say:'The star is on!',by:[[2,'I am a CHRISTMAS TREE!']]}));")
r(" B.fish=(o={})=>{"," B.trim=(o={})=>{const p=B.plat(18),g=B.s('trim',{z:p.zc+1.4,sx:-7,bz:p.z0,...o});(B.tr180||=[]).push(g);return g};\n B.fish=(o={})=>{")
r("return B.s('drib',{at,z1:at.at(-1)[1]+2.4,bz:p.z0,...o})","const g=B.s('drib',{at,z1:at.at(-1)[1]+2.4,bz:p.z0,...o});if(o.snow)(B.sn180||=[]).push(g);return g")
r("'Kick it together!'","g.snow?'Push it together!':'Kick it together!'")
r("'Run to the ball together!'","g.snow?'Run to the snowball together!':'Run to the ball together!'")
# a bell is big: two pick it up, like the rocket parts
r("S.ch===5||S.ch===9?two166(a)","S.ch===5||S.ch===9||S.ch===11?two166(a)")
r("(TM.ch===5||TM.ch===9)&&g7.ty==='get'","[5,9,11].includes(TM.ch)&&g7.ty==='get'")
r("S.ch===9?'It is big! Grab it with me!'","S.ch===9||S.ch===11?'It is big! Grab it with me!'")
r("if(S.ch===9){const q=S.p[P176.hum(0)?0:1]","if(S.ch===9||S.ch===11){const q=S.p[P176.hum(0)?0:1]")
# camera, pictures, words on the screen
r("'hug','suit'].includes(task)","'hug','suit','trim'].includes(task)")
r(" if(task==='suit'){"," if(task==='trim'){const g=gR();return{x:0,y:g.y+2.9,z:g.z-1,yw:0,pt:.4,d:25}}\n if(task==='suit'){")
r("['hug','suit'].includes(gR()?.ty)","['hug','suit','trim'].includes(gR()?.ty)")
r('else if(s.ty==="pick")Object.assign(p,{x:7.8,','else if(s.ty==="trim")Object.assign(p,{x:10.5,z:s.z-9.5,r:-.45});else if(s.ty==="pick")Object.assign(p,{x:7.8,')
r('if(f.ty==="drib"){let w=','if(f.ty==="drib"&&f.snow)return;if(f.ty==="drib"){let w=')
r("function G179(",rd('gfx180.js')+"function G179(")
r("G179(e,i,t,k,y),","G179(e,i,t,k,y),G180(e,i,t,k,y),")
r("||g.ty==='suit')RT[g.ty].hud(x,w,h,g);","||g.ty==='suit'||g.ty==='trim')RT[g.ty].hud(x,w,h,g);")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('trim180.js')+s[i:]
r("ST104={","ST104={nam:2,spl:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'nam',t:0,n:'Writing your name',g:'team',w:'The Christmas Display, in the Adventure',h:'Write the name on paper together, big letter first. Then cover it and try again.'},\n {k:'spl',t:1,n:'Spelling',g:'team',w:'The Christmas Display, in the Adventure',h:'Pick one word a day for the fridge. At dinner, spell it out loud together.'},")
r("const CT133={","const CT133={nam0:['My Name','can put the letters of their own name in order'],spl1:['Spelling','can spell words with silent and double letters'],")
open(sys.argv[2],'w').write(s)
