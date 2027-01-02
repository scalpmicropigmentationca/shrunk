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
# the Costume Wall: opens on the shelf, and the shelf stands in the sewing room instead of the rope and the wall
r('function Bcosw(e,g,t){','function Bcosw(e,g,t){if(e.vs.sh){Bshop(e,g,t);return}')
r('function Rcosw(e,t,o,V,A,a,BL,model,i,cam,P){','function Rcosw(e,t,o,V,A,a,BL,model,i,cam,P){if(V.sh){Rshop(e,t,o,V,A,a,BL,model,i,cam,P);return}if(!window.ROPE165)Rwc197(e,t,o,V,i,P);')
r('let r=V.rp;r=r*r*(3-2*r);let hu=V.f;for(let q of WL156){','let r=V.rp;r=r*r*(3-2*r);let hu=V.f;if(!window.ROPE165)WL156.forEach(q=>cwg197(q.k));else for(let q of WL156){')
r('for(let[x,z]of CW156.rope)n([N(','if(window.ROPE165)for(let[x,z]of CW156.rope)n([N(')
r('for(let[x,z]of CW156.rope){let h=','if(window.ROPE165)for(let[x,z]of CW156.rope){let h=')
r("else if(nw)t=V.hr.length?'Stand under one to try it on!':'Somebody hol","else if(nw&&!window.ROPE165)t='Stand on the gold ring to dress up!';else if(nw)t=V.hr.length?'Stand under one to try it on!':'Somebody hol")
r('Now hold the rope and dress up!',"Now let us dress up!")
# the two shops of Adventure Village
r('shop192(h.k,p)}}}','if(window.ROPE165||!Q76.bout.enter(h.k))shop192(h.k,p)}}}')
r('if(V.kd==="castl"){Bcastl','if(V.kd==="bout"){Bshop(e,g,t);return}if(V.kd==="castl"){Bcastl')
r('else if(V.kd==="castl")Rcastl','else if(V.kd==="bout")Rshop(e,t,o,V,A,a,BL,model,i,cam,P);else if(V.kd==="castl")Rcastl')
r('if(k==="ward"){V.wl.forEach(','if(k==="ward"&&!window.ROPE165)Rwd197(e,t,o,V,i,BL,P);if(k==="ward"&&window.ROPE165){V.wl.forEach(')
r('n(ch196("#ff8fb8"),4.2,0,4);n([C("#ff8fb8",0,.04,-.6','n(ch196("#ff8fb8"),4.2,0,4);if(window.ROPE165)n([C("#ff8fb8",0,.04,-.6')
r(' n([...[-9,9].flatMap(x=>[C(gd196,x,2.6,-4.5',' if(window.ROPE165)n([...[-9,9].flatMap(x=>[C(gd196,x,2.6,-4.5')
r("ward:'Stand under something to put it on!'","ward:'Touch the shelf to dress up!'")
r("(V.rm==='ward'||V.rm==='tow')){const[a,b]=V.rm==='ward'?P(0,.3,-.6)","(V.rm==='ward'||V.rm==='tow')){const[a,b]=V.rm==='ward'?P(0,.3,window.ROPE165?-.6:-3)")
r("if(TM===S&&S.vs===V&&!this.gb(V.f[0]))say87('Girl or boy?","if(window.ROPE165&&TM===S&&S.vs===V&&!this.gb(V.f[0]))say87('Girl or boy?")
r('var N76={castl:','var N76={bout:["#e6c8b8","#eeddce"],castl:')
r("'dress','castl']","'dress','castl','bout']")
r("castl:40}","castl:40,bout:41}")
r("castl:'castle'","bout:'home',castl:'castle'")
r("HK={castl:","HK={bout:'arrows: pick &nbsp; <b>E</b> put on &nbsp; <b>Space</b> done',castl:")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('shop197.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
