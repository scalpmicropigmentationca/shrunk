# Cows, UFO, Bonkus, chests and capes, banana arms, hunger, magnet blocks, egg pan, sword and shield, ukulele sound. usage: patch191.py in.html out.html (after patch190)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'S191' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
g=rd('gfx191.js')
r("window.H143=H143;window.M171=(w,c)=>","window.H143=H143;window.M171=(w,c)=>MM191[w]?I(MM191[w]()):")
r(' S160(o,V,t,X);S163(o,V,t,X);',' S160(o,V,t,X);S191(o,V,t,X);S163(o,V,t,X);')
# pictures for the buttons, and the new weapons
r('Object.assign(K75.Nt,Object.fromEntries([...car173.map',g+'''Object.assign(K75.Nt,{hq9:()=>qh191(1),w9ray:()=>K75.I([so84("#8f7ff0",0,.95,0,.3,.3,.62),K75.C("#5a4fc0",0,.5,-.2,.13,.16,.75,[.3,0,0]),K75.N("#ffe04d",0,.95,.42,.24,.07),K75.N("#7fffd0",0,.95,.62,.19,.06),so84("#7fffd0",0,.95,.78,.16),so84("#ff6f9f",0,1.25,-.1,.13)]),w9bub:()=>K75.I([so84("#ff8fc4",0,1,0,.36,.34,.46),K75.C("#c0508a",0,.5,-.15,.14,.17,.75,[.3,0,0]),K75.C("#8fe0ff",0,1,.55,.34,.2,.4,[Math.PI/2,0,0]),so84("#a8e8ff",.1,1.15,1,.3),so84("#d8f6ff",-.2,1.45,.9,.17),so84("#ffe04d",0,1.38,-.1,.12)]),w9ban:()=>K75.I([so84("#ffe04d",0,.35,0,.2,.34,.2),so84("#ffe04d",.06,.8,0,.2,.3,.2),so84("#ffe04d",0,1.35,0,.44,.44,.42),...[-1,0,1].map(i=>so84("#ffe97a",i*.24,1.75,.08,.13,.24,.15)),so84("#ffe97a",-.45,1.3,.12,.2,.13,.15),K75.N("#e0a63f",0,1,0,.24,.08,[Math.PI/2,0,0])]),
 w9swd:()=>K75.I([K75.w("#cfdcf4",0,1.45,0,.28,1.3,.08,[0,0,0],.04),K75.w("#eef4ff",0,1.45,.04,.1,1.2,.08,[0,0,0],.03),K75.$("#cfdcf4",0,2.22,0,.17,.3),K75.w("#ffc93a",0,.76,0,.74,.15,.2,[0,0,0],.06),K75.C("#7a5cff",0,.48,0,.08,.08,.5),so84("#ffc93a",0,.18,0,.13)]),
 w9gua:()=>{let g=[K75.Nt.w9swd().rotateZ(-.12).translate(.52,0,0),shd191().scale(.8,.8,.8).translate(-.52,.95,.1)];return K75.I(g)},
 ...Object.fromEntries(Object.keys(CP9).map(k=>["cp9"+k,()=>K75.I(cap191(k)).rotateY(Math.PI+.35).scale(1.7,1.7,1.7).translate(0,1.95,0)])),
 ...Object.fromEntries([["cub","#ff8a8a"],["cub","#ffc86a"],["cub","#ffe98a"],["cub","#9fe0a0"],["cub","#9fd0ff"],["cub","#d0b4ff"],["cub","#ffffff"],["win","#ffe0c0"],["dor","#ffd0a0"],["rof","#ff7a6a"],["rof","#7aa8ff"],["stp","#ffd9a0"],["lmp","#ffffff"],["bed","#ffffff"],["ten","#ffffff"]].map(([k,c],i)=>["bk9"+i,()=>{let g=K75.I(BB191[k]()),a=g.attributes.color,C=new K75.O.toy.color.constructor(c);for(let j=0;j<a.count;j++)a.setXYZ(j,a.getX(j)*C.r,a.getY(j)*C.g,a.getZ(j)*C.b);return g.rotateY(.6).rotateX(.35).translate(0,-.1,0).scale(.86,.86,.86)}]))});
Object.assign(K75.Nt,Object.fromEntries([...car173.map''')
r('w9gua:()=>I([...tilt(-.55','w9gu0:()=>I([...tilt(-.55')
# the sword in one paw, the shield on the other arm
r('let A={cho:.5,bld:.5,coo:.55,sco:.62,fir:.5}[w],g=Nt["w9"+w]();return','let A={cho:.5,bld:.5,coo:.55,sco:.62,fir:.5}[w],g=Nt["w9"+(w==="gua"?"swd":w)]();return')
r('w==="gua"?g.translate(.24,0,-.16):g},','g},')
r('_.scale.setScalar(s);return 1},\n fly143','_.scale.setScalar(s);if(w==="gua"||w==="ban"){let q=f("ns"+m,w==="gua"?"shd9":"hwban",()=>w==="gua"?shd191():H143("ban")),z=Rn(-.42,.3,.24).applyMatrix4(y.o.matrixWorld);q.castShadow=!1;q.position.copy(z);q.rotation.order="YXZ";q.rotation.set(w==="ban"?.3:0,v-.2,0);q.scale.setScalar(s*.95)}return 1},\n fly143')
r('n.scale.setScalar((w==="sco"?.95:w==="ani"?.62:w==="cam"?.85:1.05))}','n.scale.setScalar((w==="sco"?.95:w==="ani"?.62:w==="cam"?.85:w==="ban"?.72:1.05));if(w==="ban"&&(window.TM9ban?.(p)))n.visible=!1;if(w==="gua"||w==="ban"){let q=i("ws"+g,w==="gua"?"shd9":"wpban",()=>w==="gua"?shd191():window.H143("ban")),z=.86,y=.42;q.castShadow=!1;q.visible=!0;q.position.set(p.x+C*z+S*y,p.y+(w==="gua"?.82:.55),p.z-S*z+C*y);q.rotation.order="YXZ";q.rotation.set(0,yw+.25,0);q.scale.setScalar(w==="gua"?.92:.72)}}')
r('I(w==="fir"?fla143():wav143({cho:"#8fd0ff",bld:"#ffb84d",coo:"#ff9fc4",gua:"#9fe0ff"}[w]||h.c,w==="bld"))','I(MM191[w]?MM191[w]():w==="fir"?fla143():wav143({cho:"#8fd0ff",bld:"#ffb84d",coo:"#ff9fc4",gua:"#9fe0ff"}[w]||h.c,w==="bld"))')
# the pan throws eggs
r("coo:{n9:'Magic Pan',d:'Bonk! Very fast',cd:.2,v:20,l:.42,r:1.1,m:1}","coo:{n9:'Magic Pan',d:'Shoots eggs!',cd:.2,v:34,l:.55,r:1.1,m:1}")
r("bag143(0)};wm143.addEventListener","bag143(0)};window.TM9ban=p=>(TM?.vs?.ar171||[]).some(a=>a.w==='ban'&&a.p===p);wm143.addEventListener")
r("function bag143(first){","var bag143=function(first){")
r("if(first)vo138('Pick your weapon!')}\nfunction shut143","if(first)vo138('Pick your weapon!')};\nfunction shut143")
r("function snd143(w){","var snd143=function(w){")
r("note(w==='cho'?240:420,.1,.05,'triangle')}}","note(w==='cho'?240:420,.1,.05,'triangle')}};")
r("function pl139(i,v=1,oct=1){","var pl139=function(i,v=1,oct=1){")
r("s.connect(f).connect(g).connect(mainBus());s.start();return s}catch{return null}}\n// ---- where are we","s.connect(f).connect(g).connect(mainBus());s.start();return s}catch{return null}};\n// ---- where are we")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('uke191.js')+rd('more191.js')+s[i:]
open(sys.argv[2],'w').write(s)
