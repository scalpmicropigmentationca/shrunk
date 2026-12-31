# Team Work on a round planet you run on. The old floating course stays as Sky Trail. usage: patch108.py in.html out.html (after patch131)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.globe=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
r('var N76={','var N76={globe:["#4aa8f0","#a5dcfa"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx108.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="cook"){B107(e,g,t);return}','if(V.kd==="globe"){B108(e,g,t);return}if(V.kd==="cook"){B107(e,g,t);return}')
r(' else if(V.kd==="roam")R84(',' else if(V.kd==="globe")R108(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="roam")R84(')
# its own lens and mist: every other game gets its old ones back on the very next picture
r('function mist84(e){lite101(e);','function mist84(e){lite101(e);{let c=K75.ft;if(c.f108!=null&&!(e.st===7&&e.vs?.kd==="globe")){c.fov=c.f108;c.f108=null;c.updateProjectionMatrix()}}')
r('(e.vs?.kd==="roam"||e.vs?.W?.col))&&(f.far===112','(e.vs?.kd==="roam"||e.vs?.kd==="globe"||e.vs?.W?.col))&&(f.far===112||f.far===120')
r("rush:31}","rush:31,globe:32}")
r("['team','Earth','Team Work','team']","['globb','Earth','Team Work','globe'],['team','Proteus','Sky Trail','team']")
r("['team','💞','Team Work',","['team','💞','Sky Trail',")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game108.js').read()+k)
r("HK={rush:" if "HK={rush:" in s else "HK={cook:","HK={globe:'<b>← ↑ ↓ →</b> run &nbsp; <b>Space</b> jump &nbsp; <b>Esc</b> planets',"+("rush:" if "HK={rush:" in s else "cook:"))
r("cook:'puzzle',","cook:'puzzle',globe:'sport',")
r("ST104={","ST104={dir:1,")
r("PT104=[","PT104=[\n {k:'dir',t:0,n:'North, south, east, west',g:'globe',w:'Team Work, on Earth',h:'Open the compass on a phone together. Which way is the front door? Which way is the park?'},\n {k:'dir',t:1,n:'Finding the way with a compass',g:'globe',w:'Team Work, on Earth',h:'Open a map of your town. Ask: if we go to school, do we go north, south, east or west?'},")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'globb:{c:"#7bd66e",s:.86,l:()=>[K75.u("#5fc4ee",.5,-.2,.68,.46,.4,.36),K75.u("#a5e47a",-.5,.32,.68,.42,.32,.36),K75.Nt.x9pom().clone().scale(.42,.42,.42).translate(-.36,.8,.52),K75.C("#fff1dc",.52,1.06,.1,.14,.2,.5),K75.$("#e0608f",.52,1.42,.1,.2,.26),K75.u("#ff8fb8",.02,.4,1,.22,.22,.2)],w:[["kcz1",.08,1.3,.1,.05,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
