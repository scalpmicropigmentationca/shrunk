# Chick Crossing on Callisto. usage: patch92.py in.html out.html (after patch91)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.chik=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={chik:["#8fd0f5","#cfeafc"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx92.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="pop"||V.kd==="swap"){B91(e,g,t);return}','if(V.kd==="chik"){B92(e,g,t);return}if(V.kd==="pop"||V.kd==="swap"){B91(e,g,t);return}')
r('else if(V.kd==="pop"||V.kd==="swap")R91(','else if(V.kd==="chik")R92(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="pop"||V.kd==="swap")R91(')
r("pop:17,swap:18}","pop:17,swap:18,chik:19}")
r("flap:bF82,roam:bR84}","flap:bF82,roam:bR84,chik:bX92}")
r("['wigl','Europa','Wiggle Worms','worm'],","['wigl','Europa','Wiggle Worms','worm'],['chik','Callisto','Chick Crossing','chik'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game92.js').read()+k)
r("HK={pop:","HK={chik:'arrows: hop &nbsp; <b>X</b> stop the cars &nbsp; <b>Esc</b> planets',pop:")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'chik:{c:"#9adf8a",s:.8,l:()=>[...[-.36,.36].map(y=>K75.N("#fff1dc",0,y,0,1.0,.05,[K75.P/2,0,0])),K75.N("#7a7090",0,0,0,.98,.2,[K75.P/2,0,0]),...Array.from({length:12},(_,i)=>K75.w("#fff1dc",Math.sin(i*.5236)*1.19,0,Math.cos(i*.5236)*1.19,.3,.08,.06,[0,i*.5236,0],.03)),...chk92().map(g=>g.scale(.62,.62,.62).translate(-.5,1,.42)),...chk92().map(g=>g.scale(.46,.46,.46).translate(-.98,.82,.5))],w:[["kboy",.2,1.3,.3,.1,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
