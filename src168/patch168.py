# The RC Racetrack takes two. usage: patch168.py in.html out.html (after patch167)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'T168' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
i=s.index("B.say('bird',[[2,'Welcome, racers!']");a=s.rindex('\n',0,i)+1;e=s.index('\n',i);L=s[a:e]
def q(x,y):
    global L
    assert L.count(x)==1,(L.count(x),x);L=L.replace(x,y)
q("B.ride('donk',150,{v:12,ev:[.18,.38,.58,.8],","B.ride('donk',190,{two168:1,gf:[.44,.9],v:12,ev:[.16,.6],")
q("B.ride('hauler',120,{v:13,ev:[.35,.7],","B.ride('hauler',170,{two168:1,gf:[.44,.9],v:13,ev:[.18,.62],")
q("B.ride('donk',210,{v:13,rival:1,boss:1,ev:[.15,.32,.5,.68,.85],","B.ride('donk',260,{two168:1,race168:1,gf:[.32,.62,.92],v:13,rival:1,boss:1,ev:[.13,.44,.74],")
s=s[:a]+L+s[e:]
r("const s0=inpR(R.dr)?.x||0,","const s0=g.two168?T168.steer(g,R,dt):inpR(R.dr)?.x||0,")
# alone, the partner stays in the seat beside you for the whole ride
r("here=need&&S.ngt||","here=need&&(S.ngt||g7.two168&&S.R.b===1)||")
r("if(R.mk)return hudM(x,w,h,g);","if(R.mk)return hudM(x,w,h,g);if(g.two168)T168.hud(x,w,h,g,R);")
r("function Hb(e,t,n,i,s,a,o){",rd('gfx168.js')+"function Hb(e,t,n,i,s,a,o){")
r('if(f.rx=a.x,f.tl=(f.tl||0)','if(G168(s,a,i,t,k,c),f.rx=a.x,f.tl=(f.tl||0)')
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('race168.js')+s[i:]
r("ST104={","ST104={c20:2,bgn:3,")
r("const MK167=window.MK167=0,AR167=[],PT104=[","const MK167=window.MK167=0,AR167=[],PT104=[\n {k:'c20',t:0,n:'Counting on: what comes next, to 20 and to 100',g:'team',w:'The RC Racetrack, in the Adventure',h:'Count the stairs, then stop halfway: 11, 12... Ask your kid to say the next one.'},\n {k:'bgn',t:1,n:'Adding and taking away big numbers',g:'team',w:'The RC Racetrack, in the Adventure',h:'Read a price together, like 2,400. Ask: what if it cost 300 more? What if it cost 300 less?'},")
r("const CT133={","const CT133={c200:['Counting On','can say which number comes next, up to 100'],bgn1:['Big Numbers','can add and take away with numbers up to 1,000,000'],")
open(sys.argv[2],'w').write(s)
