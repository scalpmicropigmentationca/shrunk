# Plushie Brawl on Titania, one arena. usage: patch105.py in.html out.html (after patch104)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.brawl=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r('var N76={','var N76={brawl:["#1f4672","#2b4a78"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx105.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="mail"||V.kd==="snip"){B103(e,g,t);return}','if(V.kd==="brawl"){B105(e,g,t);return}if(V.kd==="mail"||V.kd==="snip"){B103(e,g,t);return}')
r('else if(V.kd==="mail"||V.kd==="snip")R103(','else if(V.kd==="brawl")R105(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="mail"||V.kd==="snip")R103(')
r("mail:26,snip:27}","mail:26,snip:27,brawl:28}")
r("['fight','Mars','Plushie Versus','vs'],","['fight','Mars','Plushie Versus','vs'],['braw','Titania','Plushie Brawl','brawl'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game105.js').read()+k)
r("HK={mail:","HK={brawl:'arrows: run &nbsp; <b>Space</b> jump &nbsp; <b>E</b> bonk, hold it to count &nbsp; <b>Esc</b> planets',mail:")
r("mail:'sunny',snip:'puzzle',","mail:'sunny',snip:'puzzle',brawl:'versus',")
r('get N(){return N}','get N(){return N},get tg105(){return ze}')
# the notebook: two new skills
r("ST104={rhy:3,","ST104={cnt:2,mul:3,rhy:3,")
r("PT104=[","PT104=[\n {k:'cnt',t:0,n:'Counting out how many, to 10',g:'brawl',w:'Plushie Brawl, on Titania',h:'Ask for a number of things: \"Bring me four spoons.\" Count them together as they land on the table.'},")
r(" {k:'tim',t:1,n:'Times tables to 10 × 10, then dividing',nx:1,"," {k:'mul',t:1,n:'Times tables: 2, 5, 10, then 3, 4, then 6 to 9',g:'brawl',w:'Plushie Brawl, on Titania',h:'Skip count on the stairs: every step is 3 more. Then ask: which step was 12?'},\n {k:'tim',t:1,n:'Dividing',nx:1,")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'braw:{c:"#8a5a9c",s:.84,l:()=>[...["#b4532c","#e0a63f","#eeddce"].map((c,q)=>K75.N(c,0,1.0-q*.02,.12,.2+q*.17,.09,[K75.P/2+.12,0,0])),...[-1,1].flatMap(q=>[...[0,1].map(j=>K75.C("#c98c5f",q*.62,1.06,j*.5-.2,.035,.04,.34)),K75.C("#b4532c",q*.62,1.2,.05,.03,.03,.5,[K75.P/2,0,0])]),...K75.mt105("#d9764a").map(g=>g.scale(.44,.44,.44).rotateZ(.5).translate(-.95,.55,.8)),...K75.mt105("#4fb3bd").map(g=>g.scale(.44,.44,.44).rotateZ(-.5).translate(.95,.55,.8))],w:[["kgirl",-.24,1.12,.12,.35,.9],["kboy",.28,1.12,.1,-.35,.9]]},'+s[i:]
r("K75.tint105=(m,c)=>","K75.mt105=c=>[K75.u(c,0,0,0,.5,.52,.46),K75.u(c,-.42,-.06,.1,.17,.27,.19,[0,0,.5]),K75.C('#eeddce',0,-.5,0,.34,.4,.3),K75.N('#ffd98a',0,-.38,0,.36,.06,[K75.P/2,0,0])];K75.tint105=(m,c)=>")
open(sys.argv[2],'w').write(s)
