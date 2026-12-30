# Yarn Pop on Pallas and Button Swap on Juno. usage: patch91.py in.html out.html (after patch90)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.pop=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={pop:["#8a7bf0","#f2a8d8"],swap:["#5fc4c8","#a8e6dc"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx91.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="abc"||V.kd==="type"){B87(e,g,t);return}','if(V.kd==="pop"||V.kd==="swap"){B91(e,g,t);return}if(V.kd==="abc"||V.kd==="type"){B87(e,g,t);return}')
r('else if(V.kd==="abc"||V.kd==="type")R87(','else if(V.kd==="pop"||V.kd==="swap")R91(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="abc"||V.kd==="type")R87(')
r("abc:15,type:16}","abc:15,type:16,pop:17,swap:18}")
r("['abc','Vesta','ABC Garden','abc'],","['abc','Vesta','ABC Garden','abc'],['popp','Pallas','Yarn Pop','pop'],['swpp','Juno','Button Swap','swap'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game91.js').read()+k)
r("HK={type:","HK={pop:'<b>←</b><b>→</b> aim &nbsp; <b>Space</b> shoot &nbsp; <b>Esc</b> planets',swap:'arrows: move &nbsp; <b>Space</b> pick, then an arrow to swap &nbsp; <b>Esc</b> planets',type:")
i=s.index('noodl:{c:"#f0b050"')
Y='[["#ff5f7a",-.55,.62,.86],["#ffc21f",.1,.86,.86],["#3f9bff",.68,.5,.84],["#46c26a",-.12,.2,1.18]]'
s=s[:i]+'popp:{c:"#b39af0",s:.8,l:()=>[...'+Y+'.flatMap(([c,x,y,z])=>[K75.u(c,x,y,z,.3,.3,.3),K75.N("#fff6e6",x,y,z,.3,.035,[.5,.4,0]),K75.N("#fff6e6",x,y,z,.3,.035,[.2,-.6,0])])],w:[["kcz3",.02,1.34,.2,.1,1]]},swpp:{c:"#7fd6cc",s:.8,l:()=>[...[["#ff4f6d",-.55,.76,1],["#ffc21f",.12,.42,1.22],["#9a5cf0",.62,.7,.9]].flatMap(([c,x,y,z])=>{let L=[K75.C(c,0,0,0,.3,.3,.14),...[-1,1].flatMap(a=>[-1,1].map(b=>K75.C("#4a2a4a",a*.08,.08,b*.08,.04,.04,.03)))];for(let g of L){g.rotateX(K75.P/2-.5);g.rotateY(x*.7);g.translate(x,y,z)}return L})],w:[["kcz7",.02,1.34,.2,-.1,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
