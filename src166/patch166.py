# The Great Aquarium takes two. usage: patch166.py in.html out.html (after patch165)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'F166' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
i=s.index("hi:[[0,'Fish! So many fish!']]");a=s.rindex('\n',0,i)+1;e=s.index('\n',i);L=s[a:e]
def q(x,y):
    global L
    assert L.count(x)==1,(L.count(x),x);L=L.replace(x,y)
# the stairs rise when two pump, and the way up to the ship when two ring
q("B.boost(5,{bub:1,hi:[[1,'I blow. You float!']],say:'Up here, Jaxon!'});","B.pair({m:'pump',T:1.6,hi:[[1,'Pump the bubbles with me!']],by:[[0,'Bubbles up!']]});hide157(B,()=>B.boost(5,{bub:1}));")
q("B.boost(4.4,{hi:[[1,'A pirate ship!']],say:'Climb aboard!'});","B.pair({m:'bell2',hi:[[1,'A pirate ship!'],[0,'Ring the bell with me!']],by:[[1,'Climb aboard!']]});hide157(B,()=>B.boost(4.4));")
q("B.fish({hi:[[0,'Fishing time!'],[1,'Stand still. Shhh!']]","B.fish({even:1,hi:[[0,'Fishing time!'],[1,'The same in every bucket!']]")
q("B.fish({crab:1,n:6,","B.fish({crab:1,even:1,n:6,")
s=s[:a]+L+s[e:]
r("ring157=()=>TM.ch===4?","ring157=()=>TM.ch===4||TM.ch===5?")
r("(S.ch===14?two155(a):S.p.some(","(S.ch===14?two155(a):S.ch===5?two166(a):S.p.some(")
r("if(g.ty==='fish')for(let i=0;","if(g.ty==='fish'&&g.even)F166.hud(x,w,h,g);if(g.ty==='fish'&&!g.even)for(let i=0;")
r('if(f.ty==="fish"&&$v(','if(f.ty==="fish"&&f.even&&(m("mb166","bucket2",0,f.y,f.z-1.2,1.25),y(0,f.y,f.z+2.3,"#ffe04d",0,2.1)),f.ty==="fish"&&$v(')
# alone, the partner drops in for the locket too
r("||!['go','say','fin','get',","||TM.ch===5&&g7.ty==='get'||!['go','say','fin','get',")
# a hint never went away in the story levels after the first one: its clock only ran on level 1
r("if(!d72()||S.cn||S.nx)return;if(S.ln)S.ln.length=0;","if(!d72()||S.cn||S.nx){if(S.tip72)S.tip72.t-=dt;return}if(S.ln)S.ln.length=0;")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/aqua166.js').read()+s[i:]
r("ST104={","ST104={sam:2,")
r("const PT104=[","const PT104=[\n {k:'sam',t:0,n:'The same amount',g:'team',w:'The Great Aquarium, in the Adventure',h:'Put 4 grapes on your plate. Ask your kid to put the same on theirs, without telling the number.'},")
r("w:'Plushie Brawl, on Titania',h:'Skip count on the stairs","w:'Plushie Brawl, on Titania, and the Great Aquarium',h:'Skip count on the stairs")
r("const CT133={","const CT133={sam0:['The Same Amount','can make two groups that have the same amount'],")
open(sys.argv[2],'w').write(s)
