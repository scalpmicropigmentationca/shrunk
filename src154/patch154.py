# Survival, first level (Pillow Woods, on Tethys). usage: patch154.py in.html out.html (after patch153)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.surv=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('var N76={','var N76={surv:["#6a4585","#93658f"],')
r('function R101(e,t,o,V,A,a,BL,model,i,cam,P){',rd('gfx154.js')+'function R101(e,t,o,V,A,a,BL,model,i,cam,P){')
r('if(V.kd==="mount"){B150(e,g,t);return}','if(V.kd==="surv"){Bsurv(e,g,t);return}if(V.kd==="mount"){B150(e,g,t);return}')
r(' else if(V.kd==="ville"||V.kd==="woods"||V.kd==="mount")R101(',' else if(V.kd==="surv")Rsurv(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="ville"||V.kd==="woods"||V.kd==="mount")R101(')
# the next free number in the list of games
m=re.search(r"snip:27,brawl:28[^}]*",s);N=max(map(int,re.findall(r":(\d+)",m[0])))+1;s=s[:m.end()]+f",surv:{N}"+s[m.end():]
# its own planet, right after the Moon (Star Catchers lives there and stays)
r("['night','The Moon','Star Catchers','moon'],","['night','The Moon','Star Catchers','moon'],['survp','Tethys','Survival','surv'],")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('surv154.js').replace('seed:29',f'seed:{N}')+s[i:]
r("'globe','woods','roam','ville','mount'","'globe','woods','roam','ville','mount','surv'")
r("HK={","HK={surv:'arrows: run &nbsp; <b>Space</b> jump, twice &nbsp; <b>E</b> bonk, hold to wind up &nbsp; <b>Esc</b> planets',")
r("brawl:'versus',","brawl:'versus',surv:'drive',")
r("if(g==='lava'&&!q.nap&&!NZ.on[q.c]){view74(q,e,dt,t);continue}","if(g==='lava'&&!q.nap&&!NZ.on[q.c]){view74(q,e,dt,t);continue}if(g==='vs'&&TM.vs?.kd==='surv'&&!q.nap&&!NZ.on[q.c]){vsurv(q,e,dt,t);continue}")
i=s.index('mtn:{c:"#8fd08a"')
s=s[:i]+'survp:{c:"#6f7fa8",s:.84,l:()=>[...slp154().map(g=>g.scale(.5,.5,.5).translate(-.42,.86,.32)),...arm154().map(g=>g.scale(.5,.5,.5).translate(-.66,1.42,.36)),...arm154().map(g=>g.scale(.5,.5,.5).translate(-.18,1.42,.36)),...lan154().map(g=>g.scale(.42,.42,.42).translate(.62,.8,.2)),K75.w("#b4532c",.42,.98,.62,.7,.24,.5,[.35,0,.1],.1),K75.w("#eeddce",.46,1.16,.56,.5,.2,.36,[.35,.2,.1],.08)]},'+s[i:]
# the notebook already has both skills. Say where else they are played
r("g:'brawl',w:'Plushie Brawl, on Titania',h:'Ask for a number of things","g:'brawl',w:'Plushie Brawl, on Titania, and Survival, on Tethys',h:'Ask for a number of things")
open(sys.argv[2],'w').write(s)
