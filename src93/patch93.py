# Mini Golf on Ganymede. usage: patch93.py in.html out.html (after patch92)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.golf=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={golf:["#a8dcf5","#cfeafc"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx93.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="chik"){B92(e,g,t);return}','if(V.kd==="golf"){B93(e,g,t);return}if(V.kd==="chik"){B92(e,g,t);return}')
r('else if(V.kd==="chik")R92(','else if(V.kd==="golf")R93(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="chik")R92(')
r('V.kd==="flap"?420:','V.kd==="flap"?420:V.kd==="golf"?200:')
# the grid is written once and used by the rules and the picture
r("chik:19}","chik:19,golf:20}")
r("chik:bX92}","chik:bX92,golf:()=>{}}")
r("['chik','Callisto','Chick Crossing','chik'],","['chik','Callisto','Chick Crossing','chik'],['golf','Ganymede','Mini Golf','golf'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game93.js').read()+k)
r("HK={chik:","HK={golf:'arrows: aim &nbsp; hold <b>Space</b> and let go: putt &nbsp; <b>Space</b> while it rolls: hop &nbsp; <b>Esc</b> planets',chik:")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'golf:{c:"#6fcf7a",s:.8,l:()=>[K75.u("#8fe08a",.1,.98,.4,.62,.12,.5),K75.C("#fff1dc",.3,1.7,.3,.05,.05,1.5),K75.w("#ff5f7a",.66,2.18,.3,.7,.46,.09,[0,0,-.08],.05),K75.u("#ffffff",-.28,1.2,.62,.17),...K75.at?[K75.at("#ffd23d",.62,2.18,.37,.14)]:[],...Array.from({length:9},(_,i)=>K75.u(["#ff7fa8","#ffd23d","#ffffff"][i%3],Math.sin(i*.7)*1.12,-.15+Math.cos(i*2.1)*.45,Math.cos(i*.7)*.9+.25,.09,.09,.09))],w:[["kcz3",-.62,1.12,.35,.2,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
