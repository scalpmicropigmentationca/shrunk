# One stick, always (Joe, 29 Dec 2026). usage: patch79.py in.html out.html  (after patch78)
import sys,os
H=os.path.dirname(os.path.abspath(__file__))
s=open(sys.argv[1]).read()
if 'SPLIT79' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
# the "2 kids" button is shelved, not deleted: SPLIT79=1 brings it back. Only two real controllers can split the controls, and unplugging one puts them back
r("var TWO20=0;","var TWO20=0,SPLIT79=0;")
r("setInterval(()=>{const g=game20(),on=!!g&&g!=='town'","setInterval(()=>{if(TWO20&&!SPLIT79&&(PD.g||[]).filter(Boolean).length<2)two20(0);const g=game20(),on=!!SPLIT79&&!!g&&g!=='town'")
# added plushies: only the round switch button (or the controller's own switch button) changes who you are. No tapping into them by accident
r("S.ph!=='play'||S.loc===2||tnet?.peer)return;{const a=S.p[S.me]","S.ph!=='play'||S.loc===2||tnet?.peer)return;if(loc20().length>1)return sw79();if((S.hm?.length||1)>1)return;{const a=S.p[S.me]")
r("<16&&hit(e))swap4();","<16&&loc20().length<2&&hit(e))swap4();")
r("s.hidden=two||!!tnet?.peer;const kk","s.hidden=two||!!tnet?.peer||(S.hm?.length||1)>1;const kk")
# board games: only you and friends with their own phone take turns
r("seats56=()=>TM.wh.hm.filter(c=>!NZ.on[c]);","seats56=()=>{const l=TM.wh.hm.filter(c=>!NZ.on[c]&&!bt20(c));return l.length?l:TM.wh.hm.slice(0,1)};")
r("['chess:v',TM.wh.hm.length>1?'👪':'🧸',TM.wh.hm.length>1?'With friends':'Two players']","['chess:v',seats56().length>1?'👪':'🧸',seats56().length>1?'With friends':'Two players']")
# with a friend on their own phone in the story, the stick you see is the one you hold
r("#w4:not(.two) #fs1,#w4.two:is(.r0,.r1) #fs1{display:none}","#w4:not(.two) #fs1,#w4.two.r1 #fs1,#w4.two.r0 #fs0{display:none}#w4.two.r0 #fs1{left:calc(var(--sl,0px) + 96px)}")
# a phone that still holds yesterday's game fetches today's, before anybody plays
r("const lull20=()=>","""{let bz=0;const fresh79=async()=>{if(bz||location.hostname!=='play.smpcaacademy.com'||game20()||PZ9)return;bz=1;try{const q=await fetch(location.pathname+'?f='+Date.now(),{method:'HEAD',cache:'no-store'}),n=Date.parse(q.headers.get('last-modified')),o=Date.parse(document.lastModified);let l='';try{l=sessionStorage.getItem('kd79')}catch{}if(q.ok&&n-o>9e4&&l!==''+n&&!game20()&&!PZ9&&!Object.keys(LK.pl).length){try{sessionStorage.setItem('kd79',''+n)}catch{return}const u=new URL(location.href);u.searchParams.set('v',n);location.replace(u)}}catch{}bz=0};
setTimeout(fresh79,1200);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(fresh79,400)})}
"""+open(H+'/switch79.js').read()+"const lull20=()=>")
open(sys.argv[2],'w').write(s)
