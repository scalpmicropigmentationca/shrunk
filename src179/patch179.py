# The Costume Aisle takes two. usage: patch179.py in.html out.html (after patch178)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'OR179' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order. Three fittings: behind the doors, before the vests meet the trampoline, before the Queen
r("[2,'Doors open!']],{give:'cap',vo:.9});B.ck();","[2,'Doors open!']],{give:'cap',vo:.9});B.ck();B.suit();B.ck();")
r("B.box.push(WB(-5.6,B.y+.9,B.z+3.4,3.6,3.4,.9,'rbn',{bn:1,ns:1}));B.boost(5,{hi:[[0,'His puff is a trampoline!']]});B.boss('queen'","B.box.push(WB(-5.6,B.y+.9,B.z+3.4,3.6,3.4,.9,'rbn',{bn:1,ns:1}));B.ck();B.suit();hide157(B,()=>B.boost(5,{hi:[[0,'His puff is a trampoline!']]}));B.ck();B.suit();B.boss('queen'")
r("B.ride('cape',190,{v:11,wind:1,boss:1,","B.ride('cape',190,{two168:1,gf:[],v:11,wind:1,boss:1,")
r("sev:'Whoosh!',mis:'Turn on the fan!',ek:'ifan',cam:[0,.3,15]","sev:'Whoosh!',mis:'Turn on the fan!',ek:'ifan',cam:[0,.34,20]")
r(" B.fish=(o={})=>{"," B.suit=(o={})=>{const p=B.plat(16),z=p.zc+.2,g=B.s('suit',{A:[-4.9,z],B:[4.9,z],z,mz:z-2.6,an:[0,2,3,4][B.nk179=((B.nk179??-1)+1)%4],bz:p.z0,...o});(B.st179||=[]).push(g);return g};\n B.fish=(o={})=>{")
r("'duo','beat','pick','drib','hug'].includes(task)","'duo','beat','pick','drib','hug','suit'].includes(task)")
r("||task==='hug'?x*.12","||task==='hug'||task==='suit'?x*.12")
r(" return {x:task==='pick'"," if(task==='suit'){const g=gR();return{x:0,y:g.y+3.6,z:g.z-.4,yw:0,pt:.4,d:24}}\n return {x:task==='pick'")
r("gR()?.ty==='hug'||gR()?.q168","['hug','suit'].includes(gR()?.ty)||gR()?.q168")
r("g7.ty==='pair'||g7.ty==='beat'?","g7.ty==='pair'||g7.ty==='beat'||g7.ty==='suit'?")
r("function G178(",rd('gfx179.js')+"function G178(")
r("G178(e,i,t,k,y),","G178(e,i,t,k,y),G179(e,i,t,k,y),")
r("||g.ty==='hug')RT[g.ty].hud(x,w,h,g);","||g.ty==='hug'||g.ty==='suit')RT[g.ty].hud(x,w,h,g);")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('suit179.js')+s[i:]
r("ST104={","ST104={wea:2,det:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'wea',t:0,n:'Weather and what we wear',g:'team',w:'The Costume Aisle, in the Adventure',h:'In the morning, look out of the window together: what do we need to wear today?'},\n {k:'det',t:1,n:'Reading: details',g:'team',w:'The Costume Aisle, in the Adventure',h:'After a page, ask one small thing: what color was it? Where does it say so?'},")
r("const CT133={","const CT133={wea0:['Weather','knows what to wear in sun, rain and snow'],det1:['Reading Details','can find small facts in a short text'],")
open(sys.argv[2],'w').write(s)
