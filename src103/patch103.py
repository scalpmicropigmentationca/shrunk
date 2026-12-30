# Sky Mail (Triton's neighbour, Hyperion) and Snip & Bridge (Miranda). usage: patch103.py in.html out.html (after patch102)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.mail=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r('var N76={','var N76={mail:["#58b4f2","#a5dcfa"],snip:["#7fd0e8","#c8f0e8"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx103.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="pop"||V.kd==="swap"){B91(e,g,t);return}','if(V.kd==="mail"||V.kd==="snip"){B103(e,g,t);return}if(V.kd==="pop"||V.kd==="swap"){B91(e,g,t);return}')
r('else if(V.kd==="pop"||V.kd==="swap")R91(','else if(V.kd==="mail"||V.kd==="snip")R103(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="pop"||V.kd==="swap")R91(')
r("ville:24,woods:25}","ville:24,woods:25,mail:26,snip:27}")
r("['popp','Pallas','Yarn Pop','pop'],","['popp','Pallas','Yarn Pop','pop'],['snipp','Miranda','Snip & Bridge','snip'],['mailb','Hyperion','Sky Mail','mail'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game103.js').read()+k)
r("HK={ville:","HK={mail:'<b>←</b><b>→</b> aim &nbsp; hold <b>Space</b> pull, let go: shoot &nbsp; <b>Esc</b> planets',snip:'<b>→</b> pull the yarn &nbsp; <b>Space</b> snip &nbsp; <b>Esc</b> planets',ville:")
r("pop:'puzzle',swap:'puzzle',","pop:'puzzle',swap:'puzzle',mail:'sunny',snip:'puzzle',")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'mailb:{c:"#8fc8f0",s:.8,l:()=>[K75.u("#5fc4d8",-.3,.74,.92,.3,.25,.22),K75.u("#5fc4d8",-.02,.9,.94,.17,.17,.16),K75.$("#ffb02e",.18,.88,.98,.06,.16,[0,0,-1.57]),K75.u("#2a1a2c",.03,.94,1.09,.035,.05,.03),K75.u("#d8f6fb",-.36,.9,1.08,.15,.24,.08,[0,0,.5]),K75.w("#d9a066",-.26,.34,1.18,.3,.26,.2,[0,0,0],.04),K75.w("#ff5f7a",-.26,.34,1.2,.06,.27,.2,[0,0,0],.02),K75.C("#8a5a3a",.62,.5,1,.03,.03,.7,[0,0,-.7]),K75.u("#ff5f8f",.86,.78,.86,.1)],w:[["kcz3",.04,1.34,.1,.1,1]]},snipp:{c:"#a5d8a0",s:.76,l:()=>[K75.w("#ffe08a",.05,.42,1.12,1.3,.26,.1,[0,0,.05],.04),...[-3,-2,-1,0,1,2,3].map(q=>K75.w("#5a2f58",.05+q*.17,.48+q*.009,1.2,.025,q%2?.09:.15,.04,[0,0,.05],.01)),K75.u("#ff7fa8",-.34,.84,.92,.24),K75.N("#ffc6d9",-.34,.84,.92,.24,.03,[.5,.3,0]),K75.N("#ffc6d9",-.34,.84,.92,.24,.03,[.1,-.6,0])],w:[["kcz7",.1,1.34,.1,-.1,1]]},'+s[i:]
# walking always wins in the thumb corner: things on the floor (store, claw, bath ...) no longer steal the stick
r("const o=find60(e.clientX,e.clientY);if(!o&&S.wh.hm.length>1&&!mk64()","if(e.target.closest?.('.fz')){const q=boxOf(DV&&$('dash'));if(e.clientX<q.left+q.width*.36&&e.clientY>q.top+q.height*.44)return}const o=find60(e.clientX,e.clientY);if(!o&&S.wh.hm.length>1&&!mk64()")
# buttons that lay under something else: Back in every room of the house (under the fairy), and home in Wander (under the invisible stick)
i=s.index('</style>');s=s[:i]+'#dash #hm{z-index:40!important}#dash #iv68{z-index:36}#dash:has(#hh:not([hidden])) #fb77{left:calc(max(12px,var(--sl)) + 74px)!important;right:auto!important}\n'+s[i:]
# the glowing sword gets a shape of its own: a twist of two yarns with a star on top
i=s.index('ls90b=c=>[');j=s.index(',Np=()=>[',i)
s=s[:i]+'ls90b=c=>[...Array.from({length:15},(_,i)=>d(i%2?"#fff6e6":c,Math.cos(i*.9)*.07,.56+i*.128,Math.sin(i*.9)*.07,.15,.12,.15)),at("#ffe04d",0,2.72,0,.36),d("#fffbe6",0,2.72,.1,.1)]'+s[j:]
r("sword:'Light sword'","sword:'Star wand'");r("s:'Light sword and shield!'","s:'Star wand and shield!'")
open(sys.argv[2],'w').write(s)
