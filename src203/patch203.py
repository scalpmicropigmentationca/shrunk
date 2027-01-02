# The toy box: put things anywhere in the big lands. usage: patch203.py in.html out.html (after patch202)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'HD203' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function S192(o,V,t,X){',rd('gfx203.js')+'function S192(o,V,t,X){')
r('S201(o,V,t,X);S193','S201(o,V,t,X);S203(o,V,t,X);S193')
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)','Object.assign(K75.Nt,Object.fromEntries([...Object.keys(BX203).map(k=>["i3"+k,()=>fit203(K75.I(BX203[k]()).rotateY(-.45).rotateX(.15))]),["i3bx",()=>K75.I([K75.w("#8a5fd0",0,.5,0,1.7,1,1.3,[0,0,0],.1),K75.w("#a98af2",-.1,1.25,-.75,1.8,.16,1.2,[-1.1,0,0],.06),K75.u("#ff6f9f",-.45,1.15,.1,.36),K75.at("#ffd23d",.1,1.5,0,.45),K75.u("#8fe07a",.5,1.1,.15,.34),K75.w("#ffd23d",0,.55,.68,.34,.34,.08,[0,0,0],.05)]).rotateY(-.35).rotateX(.2)]]));\nObject.assign(K75.Nt,{hq9:()=>qh191(1)')
# the magnet blocks cost nothing in the village any more, in Forest Nights a log is still a log
r("if(!d.b&&wood9(V)<1){","if(!d.b&&V.kd!=='ville'&&wood9(V)<1){")
r("{if(wood9(V)<1){fx100('nope',.5);A137.say(V,'No logs left. Chop a tree!');return}const m=V.L1","{if(V.kd!=='ville'&&wood9(V)<1){fx100('nope',.5);A137.say(V,'No logs left. Chop a tree!');return}const m=V.L1")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('box203.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
