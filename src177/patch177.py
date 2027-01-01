# The Bike Aisle takes two. usage: patch177.py in.html out.html (after patch176)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'T177' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order
r("B.ride('tandem',150,{v:11,ev:[.2,.52,.85],pit:[.35,.68],ob:'roll',d1:","B.ride('tandem',190,{two177:1,bk:[.36,.8],v:12,ev:[.14,.58],ob:'roll',d1:")
r("B.ride('tandem',170,{v:12,ev:[.25,.5,.78],pit:[.4],ob:'roll',boss:1,lead:1,dr:1,d1:","B.ride('tandem',200,{two177:1,bk:[.38,.82],v:13,ev:[.16,.6],ob:'roll',boss:1,lead:1,dr:1,d1:")
r("const s0=g.two168?T168.steer(g,R,dt):","const s0=g.two168?T168.steer(g,R,dt):g.two177?T177.steer(g,R):")
r("g7.two168&&S.R.b===1","(g7.two168||g7.two177)&&S.R.b===1")
r("if(g.two168)T168.hud(x,w,h,g,R);","if(g.two168)T168.hud(x,w,h,g,R);if(g.two177)T177.hud(x,w,h,g,R);")
r("tandem:[[-.5,1.5,.2],[.5,1.5,.2]]","tandem:[[0,1.72,-.6],[0,1.74,1.3]]")
# pictures: a real bike again, the racetrack's curtains, the charging pads
r('tandem:"rc2",cape','tandem:"bk177",cape')
r("if(!s.two168||!s.gt||a.b!==1","if(!s.two168&&!s.two177||!s.gt||a.b!==1")
r("if(G168(s,a,i,t,k,c),","if(G168(s,a,i,t,k,c),G177(s,a,i,t,k,c),")
r("function Hb(e,t,n,i,s,a,o){",rd('gfx177.js')+"function Hb(e,t,n,i,s,a,o){")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('bike177.js')+s[i:]
r("ST104={","ST104={dys:2,mwp:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'dys',t:0,n:'Days of the week',g:'team',w:'The Bike Aisle, in the Adventure',h:'At breakfast, ask: what day is today? What is tomorrow? What was yesterday?'},\n {k:'mwp',t:1,n:'Money stories',g:'team',w:'The Bike Aisle, in the Adventure',h:'In a store, pick two things and ask: how much for both? How much comes back from a 20?'},")
r("const CT133={","const CT133={dys0:['Days of the Week','knows the order of the days of the week'],mwp1:['Money Stories','can solve word problems about money'],")
open(sys.argv[2],'w').write(s)
