# Plush Mountain takes two. usage: patch178.py in.html out.html (after patch177)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'FE178' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order. Every climb starts with a hug
r("B.go({hi:[[0,'A mountain of plushies!']]});B.boost(4);B.hold(0,11);B.ck();B.say('steak'","B.go({hi:[[0,'A mountain of plushies!']]});B.hug();hide157(B,()=>B.boost(4));B.ck();B.hug();hide157(B,()=>B.hold(0,11));B.ck();B.say('steak'")
r("B.act({who:0,n:3,k:'whand',m:'steakp',each:['Wake up!','Jaaaxon!'],by:[[1,'Five more minutes...']]});B.boost(4);B.boss('teddy'","B.hug({one:1,n:3,len:11,each:['Wake up!','Jaaaxon!'],by:[[1,'Five more minutes...']]});B.hug();hide157(B,()=>B.boost(4));B.boss('teddy'")
r("B.ride('pillow',120,{v:12,ev:[.25,.5,.75],","B.ride('pillow',130,{two168:1,gf:[],v:12,ev:[.25,.5,.75],")
r("B.ride('rocket',160,{v:13,ev:[.2,.4,.62,.84],pit:[.5],","B.ride('rocket',200,{two168:1,gf:[.42,.88],v:13,ev:[.14,.26,.6,.72],")
r(" B.fish=(o={})=>{"," B.hug=(o={})=>{const p=B.plat(o.len||15),g=B.s('hug',{X:o.one?[-90,0,90]:[-4.9,0,4.9],z:p.zc-(o.one?0:1.5),an:shuf([0,1,2,3,4]).slice(0,3),bz:p.z0,...o});(B.hg178||=[]).push(g);return g};\n B.fish=(o={})=>{")
# two lean without any numbers: the pillow
r("g.d2='To the right number!';","g.d2=g.gf.length?'To the right number!':'Tap to hop!';")
r("'Lean with your friend!':'Lean together to the right number!'","'Lean with your friend!':g.gf.length?'Lean together to the right number!':'Lean together! Tap to hop!'")
# a rocket part is big: two pick it up
r("S.ch===5?two166(a)","S.ch===5||S.ch===9?two166(a)")
r("TM.ch===5&&g7.ty==='get'","(TM.ch===5||TM.ch===9)&&g7.ty==='get'")
r("talk(1,'It is heavy! Lift it with me!')","talk(1,S.ch===9?'It is big! Grab it with me!':'It is heavy! Lift it with me!')")
r("get:{pos(i,g){const S=TM,R=S.R,p=S.p[i];let b=null,m=1e9;const n=g.at.length;","get:{pos(i,g){const S=TM,R=S.R,p=S.p[i];let b=null,m=1e9;const n=g.at.length;if(S.ch===9){const q=S.p[P176.hum(0)?0:1];g.at.forEach((a,k)=>{const d=Math.hypot(q.x-a[0],q.z-a[1]);if(!(R.m>>k&1)&&d<m){m=d;b=a}});return b&&[b[0]+(i?1:-1),b[1]+.4]}")
r("x:R.x*.6,y:ry8(g,R)+1.6,z:R.z-5,f:1}","x:R.x*.6,y:ry8(g,R)+(g.two168&&g.sk==='rocket'?4.8:1.6),z:R.z-5,f:1}")
# the "yarn door" line never covers a question
r("else if(S.t>3.2&&S.t<8)say('Everybody","else if(S.t>3.2&&S.t<8&&!(S.ph==='play'&&!S.cn&&S.W?.steps&&S.R&&(gR()?.ty==='hug'||gR()?.q168)))say('Everybody")
# camera, pictures, words on the screen
r("'duo','beat','pick','drib'].includes(task)","'duo','beat','pick','drib','hug'].includes(task)")
r("x:task==='pick'||task==='beat'?x*.12","x:task==='pick'||task==='beat'||task==='hug'?x*.12")
r("function G176(",rd('gfx178.js')+"function G176(")
r('(f.ty==="beat"||f.ty==="pick"||f.ty==="drib")&&G176(','G178(e,i,t,k,y),f.ty==="hug"&&f.one&&m("sp178","steakp",0,f.y,f.z,1.15-(f.w||0)*.1),(f.ty==="beat"||f.ty==="pick"||f.ty==="drib")&&G176(')
r("||g.ty==='drib')RT[g.ty].hud(x,w,h,g);","||g.ty==='drib'||g.ty==='hug')RT[g.ty].hud(x,w,h,g);")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('hug178.js')+s[i:]
r("ST104={","ST104={fee:2,wpt:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'fee',t:0,n:'Feelings',g:'team',w:'Plush Mountain, in the Adventure',h:'Look at a picture book together: how does this one feel? How can you see it?'},\n {k:'wpt',t:1,n:'Word parts',g:'team',w:'Plush Mountain, in the Adventure',h:'Pick a word and change it: happy, unhappy. What does the new part do?'},")
r("const CT133={","const CT133={fee0:['Feelings','can see and name how somebody feels'],wpt1:['Word Parts','knows what small parts like un-, re- and -ful do to a word'],")
open(sys.argv[2],'w').write(s)
