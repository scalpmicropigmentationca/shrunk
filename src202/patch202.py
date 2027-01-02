# Zombie Garden, for Jaxon. usage: patch202.py in.html out.html (after patch201)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'Q76.gard=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function Bcastl(e,g,t){',rd('gfx202.js')+'function Bcastl(e,g,t){')
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)','Object.assign(K75.Nt,Object.fromEntries([...Object.keys(PL202).map(k=>["g2"+k,()=>K75.I(PL202[k]())]),...Object.keys(T202).map(k=>["g2"+k,()=>K75.I(T202[k]())]),["g2drop",()=>K75.I([K75.u("#5fc4ff",0,.5,0,.5,.5,.46),K75.$("#5fc4ff",0,1.05,0,.36,.7),K75.u("#e2f7ff",-.18,.6,.4,.09,.15,.06)])]]));\nObject.assign(K75.Nt,{hq9:()=>qh191(1)')
r('var N76={bout:','var N76={gard:["#8acb74","#a8dc90"],bout:')
r('if(V.kd==="bout"){Bshop(e,g,t);return}','if(V.kd==="gard"){Bgard(e,g,t);return}if(V.kd==="bout"){Bshop(e,g,t);return}')
r('else if(V.kd==="bout")Rshop(','else if(V.kd==="gard")Rgard(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="bout")Rshop(')
r("castl:40,bout:41}","castl:40,bout:41,gard:42}")
r("'dress','castl','bout']","'dress','castl','bout','gard']")
r("HK={bout:","HK={gard:'arrows: pick a place &nbsp; <b>Space</b> next plant &nbsp; <b>E</b> plant it &nbsp; <b>Esc</b> planets',bout:")
r("bout:'home',castl:'castle'","bout:'home',gard:'sunny',castl:'castle'")
r("['dresp','Iapetus','Dress-Up','dress'],","['gardp','Hygiea','Zombie Garden','gard'],['dresp','Iapetus','Dress-Up','dress'],")
i=s.index('dresp:{c:"#d58a97"');s=s[:i]+'gardp:{c:"#5fae52",s:.86,l:()=>[...zk198(0).map(g=>g.scale(.24,.24,.24).translate(.46,.8,.3)),...PL202.but().map(g=>g.scale(.34,.34,.34).translate(-.42,.82,.3)),...PL202.cac().map(g=>g.scale(.26,.26,.26).translate(-.02,.52,.84))]},'+s[i:]
r("ST104={","ST104={pln:2,plb:2,")
i=s.index("{k:'pos',t:0");s=s[:i]+"{k:'pln',t:0,n:'What a plant needs: water, light, room',g:'gard',w:'Zombie Garden, on Hygiea',h:'Let your child water one plant at home. Ask: how can you see that it is thirsty?'},\n {k:'plb',t:1,n:'Plants: what roots and leaves do',g:'gard',w:'Zombie Garden, on Hygiea',h:'Put two seedlings on the table, one in the light and one in a closet. Look again after a week and talk about it.'},\n "+s[i:]
r("const CT133={","const CT133={pln0:['What Plants Need','can see when a plant needs water, light or room'],plb1:['How Plants Live','knows what roots and leaves do, and can tell what a plant is missing'],")
# no more zooming (Joe, 2 Jan 2027: "Take out zooming looking around is ok"). One finger still tilts the view. ZOOM202=1 before loading brings it back
r("if(F.size>=2&&pz>20)CM145.z=clamp(","if(window.ZOOM202&&F.size>=2&&pz>20)CM145.z=clamp(")
r("e.preventDefault();CM145.z=clamp(CM145.z*Math.exp(e.deltaY*.0011),.45,1.9)","e.preventDefault();if(window.ZOOM202)CM145.z=clamp(CM145.z*Math.exp(e.deltaY*.0011),.45,1.9)")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('gard202.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
