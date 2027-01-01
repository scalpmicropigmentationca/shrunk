# Dress-Up: dresses, hair bows, hats, overalls. usage: patch165.py in.html out.html (after patch164)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.dress=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function se163g(){',rd('gfx165.js')+'function se163g(){')
r('...se163g(),','...se163g(),...cz165(),')
r('var N76={','var N76={dress:["#e6c8b8","#eeddce"],')
r('if(V.kd==="tet"){Btet(e,g,t);return}','if(V.kd==="dress"){Bdress(e,g,t);return}if(V.kd==="tet"){Btet(e,g,t);return}')
r(' else if(V.kd==="tet")Rtet(',' else if(V.kd==="dress")Rdress(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="tet")Rtet(')
m=re.search(r"cosw:37,tet:38[^}]*",s);N=max(map(int,re.findall(r":(\d+)",m[0])))+1;s=s[:m.end()]+f",dress:{N}"+s[m.end():]
r("['coswp','Dione','Costume Wall','cosw'],","['dresp','Iapetus','Dress-Up','dress'],['coswp','Dione','Costume Wall','cosw'],")
r("'surv','cosw','tet'","'surv','cosw','tet','dress'")
r("HK={","HK={dress:'arrows: walk &nbsp; <b>Space</b> jump &nbsp; <b>E</b> try it on, twirl &nbsp; <b>Esc</b> planets',")
r("cosw:'home',tet","cosw:'home',dress:'home',tet")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('dress165.js').replace('seed:39',f'seed:{N}')+s[i:]
# worn everywhere: a plushie's clothes come along into the other planet games, and into the Adventure
r('if(V.kd!=="cosw"&&m.c156)dress156(m,{});','if(V.kd!=="cosw"&&V.kd!=="dress"){let d=dr165(p.c);if(d||m.c156)dress156(m,d||{})}')
r("?TM.cw:PF.cw||[{},{}];","?TM.cw:mix165();")
r("cw:PF.cw||[],tl:","cw:mix165(),tl:")
r("PF.cw.forEach((c,i)=>{if(o===undefined||o===i)c[s]=k});keep()","PF.cw.forEach((c,i)=>{if(o===undefined||o===i){c[s]=k;off165(i,s)}});keep()")
# overalls have legs
r('if(!K75.zp[k])continue;if(s==="g")','if(!K75.zp[k])continue;if(K75.zp[k+"L"]){put(k+"L",m.ll);put(k+"L",m.lr)}if(s==="g")')
r('r.v&&l(r.v,o.inr),','r.v&&l(r.v,o.inr),r.v&&zp[r.v+"L"]&&(l(r.v+"L",o.ll),l(r.v+"L",o.lr)),')
i=s.index('tetp:{c:"#b4432c"');s=s[:i]+'dresp:{c:"#d58a97",s:.84,l:()=>[...cl165("d",3).map(g=>g.scale(2.1,2.1,2.1).translate(-.45,.78,.3)),...cl165("h",2).map(g=>g.scale(1.5,1.5,1.5).translate(.52,.8,.25)),...cl165("b",0).map(g=>g.scale(1.7,1.7,1.7).translate(-.25,.05,.7))]},'+s[i:]
r("ST104={","ST104={srt:2,")
r("const PT104=[","const PT104=[\n {k:'srt',t:0,n:'Sorting by pattern and by kind',g:'dress',w:'Dress-Up, on Iapetus',h:'Sort the clean socks together: stripes here, dots there. Then ask for a striped sock that is small.'},")
r("w:'The Monkey King, at the gold rings in Team Work, Wander, Adventure Village and Forest Nights',h:'Hide a toy.","w:'The Monkey King, at the gold rings in Team Work, Wander, Adventure Village and Forest Nights, and Dress-Up',h:'Hide a toy.")
r("const CT133={","const CT133={srt0:['Sorting','can sort things by pattern and by kind'],")
open(sys.argv[2],'w').write(s)
