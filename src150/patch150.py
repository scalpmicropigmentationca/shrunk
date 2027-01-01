# Flower Fruit Mountain, the first climb, with the Golden Staff. usage: patch150.py in.html out.html (after patch142)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.mount=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# ---- the picture
r('var N76={','var N76={mount:["#b4e0f8","#c4e8fa"],')
r('function R101(e,t,o,V,A,a,BL,model,i,cam,P){',rd('gfx150.js')+'function R101(e,t,o,V,A,a,BL,model,i,cam,P){')
r('if(V.kd==="ville"||V.kd==="woods"){B101(e,g,t);return}','if(V.kd==="mount"){B150(e,g,t);return}if(V.kd==="ville"||V.kd==="woods"){B101(e,g,t);return}')
r('else if(V.kd==="ville"||V.kd==="woods")R101(','else if(V.kd==="ville"||V.kd==="woods"||V.kd==="mount")R101(')
r('V.kd==="roam"?160:V.kd==="woods"?420','V.kd==="roam"||V.kd==="mount"?160:V.kd==="woods"?420')
r('let bg=V.kd==="ville"?["#b4e0f8"','let bg=V.kd==="ville"||V.kd==="mount"?["#b4e0f8"')
r('if(!V.x9?.cave&&!(c.x>1500))F137(','if(V.W.big&&!V.x9?.cave&&!(c.x>1500))F137(')
r(' if(V.kd==="ville"){for(let q of V.cn1)',' if(V.kd==="mount")R150(e,t,o,V,A,i,gl,see,PD1,BL,CO,P);else if(V.kd==="ville"){for(let q of V.cn1)')
# the Golden Staff swings in place of the mallet: always on the mountain, and everywhere once it is yours
r('let u=1-p.at/.34,sw=u<.35?-u*2.2:-.77+(u-.35)*4.2,yw=m.o.rotation.y;m.ar&&m.ar.rotation.set(-2.2+u*2.4,0,0);put76(MA,','let u=1-p.at/.34,sw=u<.35?-u*2.2:-.77+(u-.35)*4.2,yw=m.o.rotation.y;m.ar&&m.ar.rotation.set(-2.2+u*2.4,0,0);put76(window.gs150?.(V)?GSP:MA,')
r('MA=pool76(o,"ma1",12,()=>K75.I(mal101())),PD1=','MA=pool76(o,"ma1",12,()=>K75.I(mal101())),GSP=pool76(o,"gsp1",12,()=>K75.I(stf150())),PD1=')
r('for(let q of[TR,FL,PI,GR,FW,MU,CO,LE,MA,PD1])q.count=0;GR.castShadow','for(let q of[TR,FL,PI,GR,FW,MU,CO,LE,MA,GSP,PD1])q.count=0;GR.castShadow')
r('V.kd!=="ville"&&!(p.rl>0)&&Math.sin(t*30)','V.kd!=="ville"&&V.kd!=="mount"&&!(p.rl>0)&&Math.sin(t*30)')
# ---- the rules
r("corner:34},KD75","corner:34,mount:35},KD75")
r("ville:bW101,woods:(S,V,p,dt,L)","ville:bW101,mount:bW101,woods:(S,V,p,dt,L)")
r("['type','Makemake','Type Hop','type'],","['mtn','Sedna','Flower Fruit Mountain','mount'],['type','Makemake','Type Hop','type'],")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('game150.js')+s[i:]
r("'globe','woods','roam','ville'].includes(TM.vs?.kd)","'globe','woods','roam','ville','mount'].includes(TM.vs?.kd)")
r("HK={corner:","HK={mount:'<b>W</b><b>A</b><b>S</b><b>D</b> walk &nbsp; <b>Space</b> jump &nbsp; <b>E</b> swing the staff &nbsp; <b>Q</b><b>R</b> look &nbsp; <b>Esc</b> planets',corner:")
r("ville:'castle',","ville:'castle',mount:'adv',")
# ---- the planet: a green hill with a waterfall, a peach and the staff
r('wood:{c:"#4f8a5c"','mtn:{c:"#8fd08a",s:.8,l:()=>[K75.$("#c9a184",0,1.5,-.1,.72,1.3),K75.$("#fff6e6",0,1.96,-.1,.28,.46),K75.w("#8fdcff",0,1.34,.34,.2,.8,.1,[-.46,0,0],.05),...pch150().map(g=>g.scale(.34,.34,.34).translate(-.6,.72,.78)),...pch150().map(g=>g.scale(.26,.26,.26).translate(.3,.84,.92)),...stf150().map(g=>g.scale(.62,.46,.62).rotateZ(-.35).translate(.56,.72,.3))]},wood:{c:"#4f8a5c"')
# ---- the notebook, the grown-ups page, the certificates
r("ST104={pat:3","ST104={mor:2,cmp:3,pat:3")
r("PT104=[","PT104=[\n {k:'mor',t:0,n:'Which is more? (up to 10)',g:'mount',w:'Flower Fruit Mountain, on Sedna',h:'Put two small piles of snacks on the table. Ask: which pile has more? Count both to check.'},\n {k:'cmp',t:1,n:'Fractions: which one is more',g:'mount',w:'Flower Fruit Mountain, on Sedna',h:'Cut one sandwich into halves and the same kind into fourths. Ask: would you rather have 1/2 or 1/4? Why?'},")
r("pat0:['Patterns',","mor0:['More or Less','can tell which number is more, up to 10'],cmp1:['Comparing Fractions','can tell which fraction is more: same size pieces, same number of pieces, and by checking against one half'],pat0:['Patterns',")
open(sys.argv[2],'w').write(s)
