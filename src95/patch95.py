# Pop Parade on Enceladus. usage: patch95.py in.html out.html (after patch94)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.parad=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={parad:["#a8dcf5","#cfeafc"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx95.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="golf"){B93(e,g,t);return}','if(V.kd==="parad"){B95(e,g,t);return}if(V.kd==="golf"){B93(e,g,t);return}')
r('else if(V.kd==="golf")R93(','else if(V.kd==="parad")R95(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="golf")R93(')
r("golf:20}","golf:20,parad:22}")
r("golf:()=>{}}","golf:()=>{},parad:bX95}")
r("['drive','Saturn','Driving','drive'],","['drive','Saturn','Driving','drive'],['parad','Enceladus','Pop Parade','parad'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game95.js').read()+k)
r("HK={golf:","HK={parad:'mouse: pull helpers onto the grass &nbsp; arrows: walk &nbsp; <b>Space</b> toss &nbsp; <b>X</b> big breath &nbsp; <b>Esc</b> planets',golf:")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'parad:{c:"#a8dcf5",s:.8,l:()=>[...[-.36,.36].map(y=>K75.N("#ff9fbe",0,y,0,1.0,.045,[K75.P/2,0,0])),K75.N("#ffd9e6",0,0,0,.98,.2,[K75.P/2,0,0]),...[["#ff7fb0",-.62,1.5,.35],["#ffcf4a",.55,1.62,.3],["#a07cf0",.95,1.12,.42]].flatMap(([c,x,y,z])=>[so84(c,x,y,z,.27,.31,.27),K75.$(c,x,y-.33,z,.06,.08),K75.C("#fff6e6",x,y-.56,z,.012,.012,.4),so84("#2a1a2c",x-.08,y+.03,z+.25,.03,.04,.02),so84("#2a1a2c",x+.08,y+.03,z+.25,.03,.04,.02)])],w:[["kgirl",-.05,1.2,.3,.2,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
