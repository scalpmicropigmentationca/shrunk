# The Twelve Celestial Melodies. usage: patch139.py in.html out.html (after patch138)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'M139={' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx139.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r("fr138=(e,t,m)=>{if(e.W?.hall)return hl138(e,t,m);","fr138=(e,t,m)=>{me139(e,t,m);if(e.W?.hall)return hl138(e,t,m);")
r("bossPic:Kb,",'bossPic:Kb,zod139:a=>Vn("zo9"+a,()=>{let o=new Ut,q=new q0139(I(zh138(a,.92)),V.toy);o.add(q);o.rotation.y=.25;return o},[.46,.56],220,220),zit139:()=>Vn("zt9",()=>{let o=new Ut,q=new q0139(I(zit139()),V.toy);q.scale.setScalar(.34);q.position.y=.42;q.rotation.set(.75,.4,0);o.add(q);return o},[.46,.56],220,220),')
r("zit139=()=>[T(","q0139=null,zit139=()=>[T(")
# the class name `q` is used as a local name above
r("window.GFX={fc45:","q0139=q;window.GFX={fc45:")
r(' if(!m&&!V.ri)(V.sg138||[])',' bg139(V,t,X,L);if(!m&&!V.ri)(V.sg138||[])')
# the guardian whose melody you play dances
r('let A=j*P/6,x=Math.sin(A)*14,z=-12-Math.cos(A)*11,k="zt"+a,on=e.R.hj===j','let A=j*P/6,x=Math.sin(A)*14,z=-12-Math.cos(A)*11,k="zt"+a,dn=window.Z139?.().dn?.a===a,on=e.R.hj===j||dn')
r('on?1.15:1,-Math.sin(A)*.35)','on?1.15:1,dn?t*5:-Math.sin(A)*.35)')
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/melody139.js').read()+s[i:]
r("ST104={clk:2","ST104={pat:3,clk:2")
r("PT104=[","PT104=[\n {k:'pat',t:0,n:'Patterns: hear it, then play it back',g:'globe',w:'The singing stone beside home in Team Work, Wander, Adventure Village and Forest Nights',h:'Clap a short pattern and let them clap it back. Make it one clap longer each time.'},")
r("clk0:['Reading the Clock',","pat0:['Patterns','can hear or see a pattern and repeat it in order'],clk0:['Reading the Clock',")
open(sys.argv[2],'w').write(s)
