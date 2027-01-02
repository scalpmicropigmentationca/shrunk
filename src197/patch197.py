# The boutique. usage: patch197.py in.html out.html (after patch196 and patch165)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'SH197' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
r('function Bcastl(e,g,t){',rd('gfx197.js')+'function Bcastl(e,g,t){if(e.vs.sh){Bshop(e,g,t);return}')
r('function Bdress(e,g,t){','function Bdress(e,g,t){if(e.vs.sh){Bshop(e,g,t);return}')
r('function Rcastl(e,t,o,V,A,a,BL,model,i,cam,P){','function Rcastl(e,t,o,V,A,a,BL,model,i,cam,P){if(V.sh){Rshop(e,t,o,V,A,a,BL,model,i,cam,P);return}')
r('function Rdress(e,t,o,V,A,a,BL,model,i,cam,P){','function Rdress(e,t,o,V,A,a,BL,model,i,cam,P){if(V.sh){Rshop(e,t,o,V,A,a,BL,model,i,cam,P);return}')
# the old rack in the castle is archived with the rope
r('if(k==="ward"){V.wl.forEach(','if(k==="ward"&&!window.ROPE165)Rwd197(e,t,o,V,i,BL,P);if(k==="ward"&&window.ROPE165){V.wl.forEach(')
r('n(ch196("#ff8fb8"),4.2,0,4);n([C("#ff8fb8",0,.04,-.6','n(ch196("#ff8fb8"),4.2,0,4);if(window.ROPE165)n([C("#ff8fb8",0,.04,-.6')
r(' n([...[-9,9].flatMap(x=>[C(gd196,x,2.6,-4.5',' if(window.ROPE165)n([...[-9,9].flatMap(x=>[C(gd196,x,2.6,-4.5')
r("ward:'Stand under something to put it on!'","ward:'Touch the shelf to dress up!'")
r("(V.rm==='ward'||V.rm==='tow')){const[a,b]=V.rm==='ward'?P(0,.3,-.6)","(V.rm==='ward'||V.rm==='tow')){const[a,b]=V.rm==='ward'?P(0,.3,window.ROPE165?-.6:-3)")
r("if(TM===S&&S.vs===V&&!this.gb(V.f[0]))say87('Girl or boy?","if(window.ROPE165&&TM===S&&S.vs===V&&!this.gb(V.f[0]))say87('Girl or boy?")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('shop197.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
