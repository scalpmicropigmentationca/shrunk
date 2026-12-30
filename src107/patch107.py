# Plushie Kitchen on Rhea: eight real recipes. usage: patch107.py in.html out.html (after patch106)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.cook=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r('var N76={','var N76={cook:["#f7cdb4","#fbe0c4"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx107.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="book"){B106(e,g,t);return}','if(V.kd==="cook"){B107(e,g,t);return}if(V.kd==="book"){B106(e,g,t);return}')
r('||V.kd==="book")R91(','||V.kd==="book"||V.kd==="cook")R91(')
r("book:29}","book:29,cook:30}")
r("['bookp','Oberon','Bedtime Book','book'],","['bookp','Oberon','Bedtime Book','book'],['cookp','Rhea','Plushie Kitchen','cook'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game107.js').read()+open(H+'/hud107.js').read()+k)
r("HK={book:","HK={cook:'Use the mouse: tap, drag and stir &nbsp; <b>Esc</b> planets',book:")
r("book:'puzzle',","book:'puzzle',cook:'puzzle',")
r("ST104={wrd:1,","ST104={frc:1,gau:1,wrd:1,")
r("PT104=[","PT104=[\n {k:'frc',t:1,n:'Fractions with measuring cups',g:'cook',w:'Plushie Kitchen, on Rhea',h:'Cook something small together. Ask: we need 3/4 cup and only the 1/4 cup is clean. How many scoops?'},\n {k:'gau',t:1,n:'Reading a number line, like an oven dial',g:'cook',w:'Plushie Kitchen, on Rhea',h:'Find the numbers in the kitchen: the oven, a scale, a thermometer. What is halfway between 300 and 400?'},")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'cookp:{c:"#f2a06a",s:.8,l:()=>[K75.Nt.k8piz().clone().scale(.62,.62,.62).translate(-.42,.3,.98),K75.Nt.k8bob().clone().scale(.5,.5,.5).translate(.5,.34,.95)],w:[["kcz1",.05,1.3,-.1,-.1,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
