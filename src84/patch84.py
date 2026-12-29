# Wander on Haumea: a whole island to walk around. usage: patch84.py in.html out.html (after patch83)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.roam' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r('var N76={','var N76={roam:["#a5dcfa","#c4e9fb"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx84.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="flap"){B82(e,g);return}','if(V.kd==="flap"){B82(e,g);return}if(V.kd==="roam"){B84(e,g,t);return}')
r('V.kd==="flap"?420:60,ball76)','V.kd==="flap"?420:V.kd==="roam"?160:60,ball76)')
r('else if(V.kd==="flap")R82(','else if(V.kd==="roam")R84(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="flap")R82(')
r("bird:9,flap:12}","bird:9,flap:12,roam:14}")
r("flap:bF82}","flap:bF82,roam:bR84}")
r("['flap','Pluto','Flap Flap','flap'],","['flap','Pluto','Flap Flap','flap'],['roam','Haumea','Wander','roam'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game84.js').read()+k)
# fairies come along on the walk, and they know where the lambs are
r("||S.st===6&&S.wh)&&!S.cn&&!S.ngt;if(!poster","||S.st===6&&S.wh||S.st===7&&S.vs?.kd==='roam')&&!S.cn&&!S.ngt;if(!poster")
r("S.st===6?S.wh.pl:S.st===8?S.td.pl:S.st===5||S.c4?all4():S.p,F=","S.st===6?S.wh.pl:S.st===7?S.vs.f:S.st===8?S.td.pl:S.st===5||S.c4?all4():S.p,F=")
r("if(!p||!poster&&!own45(i)","if(!p||S.st===7&&bt20(p.c)||!poster&&S.st!==7&&!own45(i)")
r("includes(ci45(i))||p.ai||p.wait>0","includes(ci45(i))||p.ai&&S.st!==7||p.wait>0")
r("const c=poster?S.pk??0:ci45(i),z=","const c=poster?S.pk??0:S.st===7?p.c:ci45(i),z=")
r("function near45(p,i){const S=TM;","function near45(p,i){const S=TM;if(S.st===7){const l=S.vs.lm?.filter(l=>l.st===0).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];return l&&{x:l.x,y:l.y+2,z:l.z,k:'way'}}")
r("function way45(p,i){const S=TM;if(S.st===8||S.st===6)return null;","function way45(p,i){const S=TM;if(S.st===8||S.st===6||S.st===7)return null;")
# Haumea really is egg shaped, and really has a ring
m=re.search(r'noodl:\{c:"#f0b050",s:\.86,l:\(\)=>\[([\w$]+)\(.*?\.\.\.([\w$]+)\("#fff1dc",\.2\),\.\.\.Array\.from\(\{length:6\},\(_,i\)=>([\w$]+)\(',s);J,G,B=m.groups()
pl='roam:{c:"#7fd07a",s:.8,l:()=>[%(B)s("#7fd07a",0,0,0,1.36,.98,1),%(B)s("#6cc8f0",-.55,-.25,.62,.45,.3,.38),%(B)s("#93e08a",.45,.35,.7,.5,.32,.35),%(B)s("#f7fbff",.75,.78,.1,.42,.4,.36),%(B)s("#ff8a3d",-.62,.72,.3,.24,.26,.24),%(B)s("#ffb02e",-.95,.55,.3,.2,.22,.2),%(B)s("#f0603f",-.32,.95,.2,.19,.2,.19),...%(G)s("#fff6e6",.12)],w:[["kcz1",.06,1.75,.32,.05,1]]},'%dict(G=G,B=B)
s=s[:m.start()]+pl+s[m.start():]
# every other game keeps its own mist
r('o.s.background.set(bg[0]);o.s.fog.color.set(bg[1]);if(!o.g)return;','o.s.background.set(bg[0]);o.s.fog.color.set(bg[1]);if(!o.g)return;o.s.fog.f84??=[o.s.fog.near,o.s.fog.far];')
r('Ps&&e.st!==6)for(','Ps&&e.st!==6)for(')
i=s.index('function R76(e,t,n,i,s,a){');s=s[:i]+'function mist84(e){let f=K75.zt?.s.fog;if(f?.f84&&!(e.st===7&&e.vs?.kd==="roam")&&f.far===112)[f.near,f.far]=f.f84}'+s[i:]
r('else if(e.st===7)Ox(e,n,s,l,c,o);','else if(e.st===7)Ox(e,n,s,l,c,o);',1)
r('(e.old77?y_:F77)(e,n),','mist84(e),(e.old77?y_:F77)(e,n),')
open(sys.argv[2],'w').write(s)
