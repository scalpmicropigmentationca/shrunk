# ABC Garden on Vesta, Type Hop on Makemake, computer keys everywhere, and silly gravity on the island. usage: patch87.py in.html out.html (after patch86)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.abc' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={abc:["#8fd0f5","#d6f0fb"],type:["#8fd0f5","#d6f0fb"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx87.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="flap"){B82(e,g);return}','if(V.kd==="abc"||V.kd==="type"){B87(e,g,t);return}if(V.kd==="flap"){B82(e,g);return}')
r('else if(V.kd==="flap")R82(','else if(V.kd==="abc"||V.kd==="type")R87(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="flap")R82(')
r("flap:12,roam:14}","flap:12,roam:14,abc:15,type:16}")
r("['munch','Ceres','Munch Maze','maze'],","['abc','Vesta','ABC Garden','abc'],['munch','Ceres','Munch Maze','maze'],")
r("['roam','Haumea','Wander','roam'],","['roam','Haumea','Wander','roam'],['type','Makemake','Type Hop','type'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game87.js').read()+k)
m=re.search(r'noodl:\{c:"#f0b050",s:\.86,l:\(\)=>\[([\w$]+)\(.*?\.\.\.([\w$]+)\("#fff1dc",\.2\),\.\.\.Array\.from\(\{length:6\},\(_,i\)=>([\w$]+)\(',s);J,G,B=m.groups()
pl='abc:{c:"#ffc6d9",s:.78,l:()=>[...[["#ff5f7a",-.62,.5,.62],["#ffd23d",.05,.72,.72],["#5fb4ff",.66,.42,.66],["#5fd08a",-.4,-.3,.9],["#b48aff",.42,-.32,.88]].map(([c,x,y,z])=>K75.w(c,x,y,z,.42,.42,.34,[0,x*.5,0],.08)),...%(G)s("#fff6e6",.1)],w:[]},type:{c:"#d98a6a",s:.76,l:()=>[...Array.from({length:12},(_,i)=>K75.w(["#ff7fa8","#ffb02e","#5fd08a","#5fb4ff","#b48aff"][i%%5],((i%%4)-1.5)*.42,.42-Math.floor(i/4)*.4,.92-Math.abs((i%%4)-1.5)*.13,.34,.32,.24,[0,((i%%4)-1.5)*.25,0],.07)),...%(G)s("#fff6e6",.1)],w:[]},'%dict(G=G)
s=s[:m.start()]+pl+s[m.start():]
# the island: every place has its own gravity
r("snow:'Snowy Peak',wood:'Maple Woods',pump:'Pumpkin Hill'","snow:'Snowy Peak: slidey!',wood:'Moon Woods: giant slow jumps!',pump:'Bouncy Hill: BOING!'")
r("if(!p.on){p.vy-=25*dt;const was=p.gl;","const zz=bio84(p.x,p.z);if(!p.on){p.vy-=25*dt*(zz==='wood'?.26:1);const was=p.gl;")
r("p.y=g;p.vy=0;p.on=1;p.gl=0}}","p.y=g;if(zz==='pump'&&p.vy<-3&&V.ph==='go'){p.vy=Math.min(17,-p.vy*.94+2.2);p.sq=.8;p.on=0;p.gl=0;note(196+p.vy*14,.12,.05,'triangle')}else{p.vy=0;p.on=1;p.gl=0}}}")
r("k=1-Math.exp(-dt*(p.on||sw?11:5));","k=1-Math.exp(-dt*(bio84(p.x,p.z)==='snow'&&p.on?1.5:p.on||sw?11:5));")
# Run's old key listener ate every key in every other game
r("if(!D||!$('gu').hidden||D.home)return;e.stopImmediatePropagation();","if(!D||!$('gu').hidden||D.home||D.team)return;if(!D.seek)e.stopImmediatePropagation();")
open(sys.argv[2],'w').write(s)
