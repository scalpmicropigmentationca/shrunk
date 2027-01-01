# The Monkey King is hidden, the twelve zodiac plushies are the stars (Joe, 1 Jan 2027). Nothing is deleted: MK167=1 brings him back.
# usage: patch167.py in.html out.html (after patch166)
import sys,re
s=open(sys.argv[1]).read()
if 'MK167' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
# gold rings: every ring plays the place's own scene. His lessons (src164) wait here, like the old episodes (src151)
r("if(!boss&&next151())return LS164.go(","if(window.MK167&&!boss&&next151())return LS164.go(")
# Flower Fruit Mountain: he does not float ahead any more
r('b=M.ch>0?Math.abs(Math.sin(t*8))*.6:Math.sin(t*1.7)*.18;m.visible=!0;','b=M.ch>0?Math.abs(Math.sin(t*8))*.6:Math.sin(t*1.7)*.18;m.visible=!!window.MK167;if(window.MK167){')
r('M.ch>0?0:3.2)}gl(M.x,M.y+b-.1,M.z,5,"#fff6e6",1)}','M.ch>0?0:3.2)}gl(M.x,M.y+b-.1,M.z,5,"#fff6e6",1)}}')
# Boss Fights: his tank at the end of the path, his ring, his fight and the hint about him
r("const KG138=window.KG138=()=>Object","const KG138=window.KG138=()=>!!window.MK167&&Object")
r("for(let i=0;i<13;i++){const a=spot144(i);","for(let i=0;i<(window.MK167?13:12);i++){const a=spot144(i);")
r("tank144(e,t,m,12,0,END144-4,on);","window.MK167&&tank144(e,t,m,12,0,END144-4,on);")
# the ukulele
r("tip139('The Monkey King gives you his magic ukulele! Win to learn melodies.')","tip139(window.MK167?'The Monkey King gives you his magic ukulele! Win to learn melodies.':'You found a magic ukulele! Win to learn melodies.')")
# signs and fortune cookies: one more zodiac line in place of his sayings
r("[MK138[Math.floor(i/12)%MK138.length]]]","[window.MK167?MK138[Math.floor(i/12)%MK138.length]:z.q[Math.floor(i/12)%z.q.length]]]")
# the grown-ups page: his three skills are not listed while he is away. A certificate that was earned stays on the shelf
r("const PT104=[","const MK167=window.MK167=0,AR167=[],PT104=[")
w="'The Monkey King, at the gold rings in Team Work, Wander, Adventure Village and Forest Nights, and Dress-Up'"
r("g:'roam',w:"+w,"g:MK167?'roam':'dress',w:MK167?"+w+":'Dress-Up, on Iapetus'")
r("let gu104=[null,null];","if(!MK167)for(let i=PT104.length;i--;)if(['shr','clu','rem'].includes(PT104[i].k))AR167.unshift(PT104.splice(i,1)[0]);\nlet gu104=[null,null];")
open(sys.argv[2],'w').write(s)
