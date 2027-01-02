# Inside the castle. usage: patch196.py in.html out.html (after patch195 and patch183)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'S196' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function S195(o,V,t,X){',rd('gfx196.js')+'function S195(o,V,t,X){')
n=s.count('S195(o,V,t,X);');assert n>=1;s=s.replace('S195(o,V,t,X);','S195(o,V,t,X);S196(o,V,t,X);')
r('var N76={','var N76={castl:["#2a1740","#3a2450"],')
r('if(V.kd==="dress"){Bdress(e,g,t);return}','if(V.kd==="castl"){Bcastl(e,g,t);return}if(V.kd==="dress"){Bdress(e,g,t);return}')
r(' else if(V.kd==="dress")Rdress(',' else if(V.kd==="castl")Rcastl(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="dress")Rdress(')
r('dress:39','dress:39,castl:40')
r("'surv','cosw','tet','dress'","'surv','cosw','tet','dress','castl'")
r("HK={","HK={castl:'arrows: walk &nbsp; <b>Space</b> jump &nbsp; <b>E</b> look here, twirl &nbsp; <b>Esc</b> planets',")
r("cosw:'home',dress:'home'","cosw:'home',castl:'castle',dress:'home'")
r("ST104={","ST104={pos:1,")
r("const PT104=[","const PT104=[\n {k:'pos',t:0,n:'Place words: on, under, in, behind, next to',g:'ville',w:'Inside any castle, in Team Work, Wander, Adventure Village and Forest Nights',h:'Hide a small toy and say where: under the chair, behind the pillow. Then let them hide it and tell you.'},") if "const PT104=[" in s else r("PT104=[","PT104=[\n {k:'pos',t:0,n:'Place words: on, under, in, behind, next to',g:'ville',w:'Inside any castle, in Team Work, Wander, Adventure Village and Forest Nights',h:'Hide a small toy and say where: under the chair, behind the pillow. Then let them hide it and tell you.'},")
r("'Dress-Up, on Iapetus',h:'Hide a to","'Dress-Up, on Iapetus, and inside any castle',h:'Hide a to")
r("const CT133={","const CT133={pos0:['Place Words','can follow words like on, under, in, behind and next to'],")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('castle196.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
