# Flap Flap on Pluto. usage: patch82.py in.html out.html (after patch81)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.flap' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={flap:["#8fd0f5","#c4e8fb"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx82.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('try{\n if(V.kd==="maze"){','try{\n if(V.kd==="flap"){B82(e,g);return}\n if(V.kd==="maze"){')
r('V.kd==="bird"?320:60,ball76)','V.kd==="bird"?320:V.kd==="flap"?420:60,ball76)')
r('else if(V.kd==="worm"){cam.position.set(','else if(V.kd==="flap")R82(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="worm"){cam.position.set(')
r("maze:7,worm:8,bird:9}","maze:7,worm:8,bird:9,flap:12}")
r("worm:bW78,bird:bB78}","worm:bW78,bird:bB78,flap:bF82}")
r("['make','Neptune','My Town','town'],","['make','Neptune','My Town','town'],['flap','Pluto','Flap Flap','flap'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game82.js').read()+k)
# Pluto really has a big pale heart
m=re.search(r'noodl:\{c:"#f0b050",s:\.86,l:\(\)=>\[([\w$]+)\(.*?\.\.\.([\w$]+)\("#fff1dc",\.2\),\.\.\.Array\.from\(\{length:6\},\(_,i\)=>([\w$]+)\(',s);J,G,B=m.groups()
pl='flap:{c:"#d9b08c",s:.74,l:()=>[%(B)s("#fff3e2",-.25,.56,1.06,.34,.33,.2,[0,0,.5]),%(B)s("#fff3e2",.21,.56,1.07,.34,.33,.2,[0,0,-.5]),%(B)s("#fff3e2",-.02,.3,1.17,.33,.33,.18,[0,0,.785]),%(J)s("#b98a6a",.5,-.9,.3,.18,.08),%(J)s("#b98a6a",-.5,.95,.26,.16,.08),...%(G)s("#fff6e6",.1),...[[-.5,"#5fd08a",.62],[.62,"#ff7f9f",.9]].flatMap(([x,c,h])=>[%(B)s(c,x,1.1+h*.3,.1,.17,h*.62,.17),%(B)s("#ffd23d",x,1.12+h*.88,.1,.25,.1,.25)])],w:[["kcz1",.06,1.42,.3,.1,1]]},'%dict(J=J,G=G,B=B)
s=s[:m.start()]+pl+s[m.start():]
open(sys.argv[2],'w').write(s)
