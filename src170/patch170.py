# The Golden Staff comes alive: real moves with trails of glowing yarn. usage: patch170.py in.html out.html (after patch162)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'MV170=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function R101(e,t,o,V,A,a,BL,model,i,cam,P){let c=V.c,',rd('gfx170.js')+'function R101(e,t,o,V,A,a,BL,model,i,cam,P){z170(o);let c=V.c,')
r('function R137(o,V,t,X){let L=V.W.big;if(!L)return;','function R137(o,V,t,X){let L=V.W.big;if(!L)return;if(V.kd!=="ville"&&V.kd!=="woods")z170(o);')
# ---- whoever carries it: the mallet stays as it was for everybody else
r('if(p.at>0&&!(p.wt>0)){let u=1-p.at/.34,','if(window.gs150?.(V)&&!(V.x9?.cave)&&hold170(o,t,V,p,g,m,BL,gl));else if(p.at>0&&!(p.wt>0)){let u=1-p.at/.34,')
# ---- the Monkey King on the mountain
r('m=i("mk","mk150",()=>K75.I(zh138("mking",3.1))),b=M.ch>0?','m=i("mk","mk170",king170),b=M.ch>0?')
r('m.scale.setScalar(1);gl(M.x,M.y+b-.1,M.z,5,"#fff6e6",1)}','m.scale.setScalar(1);if(M.ch>0)m.rotation.y=0;{let y0=M.y+b;show170(o,"mk",m,t,(x,y,z,s,c)=>put76(BL,M.x+x*1.15,y0+y*1.15,M.z+z*1.15,s,c),M.ch>0?0:3.2)}gl(M.x,M.y+b-.1,M.z,5,"#fff6e6",1)}')
# ---- and in the episodes: he comes down spinning it, and in the staff episode it does everything
r('{let z=put("mk51","king",()=>K75.I(zh138("mking",3.1)),g.e,g.o,g.y,1);face(z,g.r+g.sp);','{let z=put("mk51","king7",king170,g.e,g.o,g.y,1);face(z,g.r+(k==="staff"?0:g.sp));king51(o151(z),z,k,T,g);')
r('function E151(V,t,X,BM){','''// a big wheel at his side: the picture looks at him from there
var side170=s=>{let a=s*17;return{c:[0,1.75,.5],d:n170([.16,Math.cos(a),Math.sin(a)]),l:1.55,w:1.15}},
 o151=z=>({g:z.parent}),
 // the sweep: the staff reaches across the whole field, low, twice. Everybody has to hop
 swp170=s=>{let q=s<.95?sm170(.12,.62,s):1-sm170(.95,1.5,s),a=-1.25+2.5*q,l=1+3.6*sm170(0,.2,s)*(1-sm170(1.5,1.8,s)),h=1.25*l*.9;return{c:[Math.sin(a)*h,.55,.4+Math.cos(a)*h],d:[Math.sin(a),0,Math.cos(a)],l,w:1+.9*sm170(0,.2,s)*(1-sm170(1.5,1.8,s))}};
function king51(o,z,k,T,g){z.updateMatrix();let F={p:z.position,q:z.quaternion},go=(n,s)=>staff170(o,"k51",F,MV170[n].f,Math.min(s,MV170[n].d),1.15,MV170[n].c);
 if(T<3.1)staff170(o,"k51",F,side170,T-1.8,1.15,MV170.whirl.c);
 else if(k==="staff"&&T<5.1)T<3.3?staff170(o,"k51",F,REST170,0,1.15):staff170(o,"k51",F,swp170,T-3.3,1.15,MV170.slam.c,.2);
 else if(k==="staff"&&T<5.9)staff170(o,"k51",F,side170,T-5.13,1.15,MV170.wheel.c);
 else if(k==="staff"&&T<6.9)go("eight",Math.min(.78,(T-5.9)*.8));
 else if(T>6.9)staff170(o,"k51",F,side170,T-6.9,1.15,MV170.whirl.c);
 else staff170(o,"k51",F,REST170,0,1.15)}
function E151(V,t,X,BM){''')
# the button shows what is in your hand
r("const ic75=()=>Q76[KD75()]?.ic||","const ic75=()=>(Q76[KD75()]?.ic==='xAmal'&&window.gs150?.(TM.vs)&&!TM.vs.x9?.cave?'xAgst':Q76[KD75()]?.ic)||")
i=s.index('if(k==="staff"&&T>3.1&&T<5.6){');j=s.index('\n',i);s=s[:i]+'/* the staff grows in his own hands now: king51 */'+s[j:]
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('game170.js')+s[i:]
open(sys.argv[2],'w').write(s);print('ok')
