# Lunar New Year: the lion dance. usage: patch161.py in.html out.html (after patch160)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.tet=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('function se158g(){',rd('gfx161.js')+'function se158g(){')
r('...se158g(),','...se158g(),...se161g(),')
r('var N76={','var N76={tet:["#3a2c66","#8a5a86"],')
r('if(V.kd==="cosw"){Bcosw(e,g,t);return}','if(V.kd==="tet"){Btet(e,g,t);return}if(V.kd==="cosw"){Bcosw(e,g,t);return}')
r(' else if(V.kd==="cosw")Rcosw(',' else if(V.kd==="tet")Rtet(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="cosw")Rcosw(')
r("surv:36,cosw:37","surv:36,cosw:37,tet:38")
r("['coswp','Dione','Costume Wall','cosw'],","['coswp','Dione','Costume Wall','cosw'],['tetp','Charon','Lion Dance','tet'],")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('tet161.js')+s[i:]
r("'mount','surv','cosw'","'mount','surv','cosw','tet'")
r("HK={","HK={tet:'arrows: dance &nbsp; <b>Space</b> jump, and lift the head &nbsp; <b>Esc</b> planets',")
r("cosw:'home',surv","cosw:'home',tet:'sunny',surv")
r("if(!q[3])return snore();","if(!q[3])return snore();if(wait161(q[3]))return snore();")
# a lion hat to win, on the Costume Wall
r("ycap:['b']};","ycap:['b'],nlio:['h']};")
r("ycap:'Festival cape',","ycap:'Festival cape',nlio:'Lion hat',")
r("'zmsh','ylan','ygot'],[","'zmsh','ylan','ygot','nlio'],[")
r("x:(i-(r.length-1)/2)*1.22,","x:(i-(r.length-1)/2)*1.17,")
r("w.k[0]==='y'?'Light","w.k[0]==='n'?'Win this one at the lion dance, from February 6!':w.k[0]==='y'?'Light")
i=s.index('coswp:{c:"#8a76a8"');s=s[:i]+'tetp:{c:"#b4432c",s:.86,l:()=>[...li161(...C161[0]).map(g=>g.scale(.62,.62,.62).translate(0,1.22,.2)),...[-1,1].flatMap(q=>M161[0]().map(g=>g.scale(.42,.42,.42).translate(q*.98,.5,.35)))]},'+s[i:]
r("ST104={","ST104={npt:3,ptn:3,")
r("const PT104=[","const PT104=[\n {k:'npt',t:0,n:'Patterns: what comes next',g:'tet',w:'The Lion Dance, on Charon (from February 6)',h:'Line up spoons and forks: spoon, fork, spoon, fork. Ask what comes next. Then try spoon, spoon, fork.'},\n {k:'ptn',t:1,n:'Number patterns: find the rule',g:'tet',w:'The Lion Dance, on Charon (from February 6)',h:'Say 4, 7, 10, 13 and ask for the next one. Then ask for the rule.'},")
r("const CT133={","const CT133={npt0:['Patterns','can tell what comes next in a pattern'],ptn1:['Number Patterns','can find the rule in a row of numbers'],")
# the season board: a door to the party once it is open
r("h.append(E('b','',s.n),","if(open161()){const b=E('button','ny161','Lion Dance');b.onclick=()=>{note(620,.1,.04);fly158(o,'tet')};h.append(b)}h.append(E('b','',s.n),")
r("`Happy New Year!`));","`Happy New Year!`));",1) if s.count("`Happy New Year!`));")==1 else None
open(sys.argv[2],'w').write(s)
