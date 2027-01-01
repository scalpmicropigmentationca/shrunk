# The Monkey King teaches. usage: patch164.py in.html out.html (after patch163)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'LS164' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r("S163(o,V,t,X);if(q?.rg","S163(o,V,t,X);S164(o,V,t,X);if(q?.rg")
r("var K137V={};","var K137V={};"+rd('gfx164.js'))
r("m.kg=boss||RB151?null:next151();","m.kg=null;")
# signs and fortune cookies wait while there is a lesson
r('if(!m&&!V.ri)(V.ck148||[])','if(!m&&!V.ri&&!V.ls)(V.ck148||[])')
r('if(!m&&!V.ri)(V.sg138||[])','if(!m&&!V.ri&&!V.ls)(V.sg138||[])')
r("S.vs?.W?.big&&!S.vs.mv&&!S.vs.ri){const V=S.vs","S.vs?.W?.big&&!S.vs.mv&&!S.vs.ri&&!S.vs.ls){const V=S.vs")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('king164.js')+s[i:]
r("ST104={","ST104={shr:2,rem:3,clu:2,clu2:2,")
w="w:'The Monkey King, at the gold rings in Team Work, Wander, Adventure Village and Forest Nights'"
r("const PT104=[","const PT104=[\n {k:'shr',t:0,n:'Sharing fairly',g:'roam',"+w+",h:'Give your kid 6 crackers and 3 cups: one for you, one for me, one for you... Is it fair?'},\n {k:'clu',t:0,n:'Putting two clues together',g:'roam',"+w+",h:'Play: I see something small and blue. What is it?'},\n {k:'rem',t:1,n:'Sharing with some left over',g:'roam',"+w+",h:'Share 14 grapes between 3 people. How many each? How many are left?'},\n {k:'clu2',t:1,n:'Working it out from clues',g:'roam',"+w+",h:'Hide a toy. Give three clues, and make one of them a not: it is not in the kitchen.'},")
r("const CT133={","const CT133={shr0:['Fair Sharing','can share things so everybody gets the same'],clu0:['Clue Finder','can put two clues together'],rem1:['Sharing with Leftovers','can divide and say what is left over'],clu21:['Detective','can work out an answer from three clues'],")
open(sys.argv[2],'w').write(s)
