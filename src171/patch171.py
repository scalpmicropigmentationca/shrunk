# Pick your weapon in place of the mallet: Adventure Village and Forest Nights. usage: patch171.py in.html out.html (after patch169)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'ML171' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# ---- drawing
r("function Pb(e,t,n){let i=Pt,s=e.W,a=e.st===4&&s?.d72",rd('mdl171.js')+"function Pb(e,t,n){let i=Pt,s=e.W,a=e.st===4&&s?.d72")
r("function R101(e,t,o,V,A,a,BL,model,i,cam,P){",rd('gfx171.js')+"function R101(e,t,o,V,A,a,BL,model,i,cam,P){")
r("if(window.gs150?.(V)&&!(V.x9?.cave)&&hold170(","let w171=window.gs150?.(V,p)?0:window.W171?.(p);if(w171){if(!V.ri&&!V.mv&&!V.cm159?.P||!V.ri&&!V.mv)P171(w171,g,p,m,i,t)}else if(window.gs150?.(V,p)&&!(V.x9?.cave)&&hold170(")
r("put76(window.gs150?.(V)?GSP:MA,","put76(window.gs150?.(V,p)?GSP:MA,")
r('if(V.kd==="woods")R110(e,t,o,V,A,i,gl,see,dk,BL,cam,P)}','if(V.kd==="ville"||V.kd==="woods")F171(V,i,t,gl);if(V.kd==="woods")R110(e,t,o,V,A,i,gl,see,dk,BL,cam,P)}')
# ---- the button shows what you hold
r("(Q76[KD75()]?.ic==='xAmal'&&window.gs150?.(TM.vs)&&!TM.vs.x9?.cave?'xAgst':Q76[KD75()]?.ic)","(Q76[KD75()]?.ic==='xAmal'&&window.ic171?window.ic171():Q76[KD75()]?.ic)")
r("if(g==='vs')return[c,'xab',ic7(vF(c))]","if(g==='vs')return[c,'xab',window.B171?.in()&&!B171.st({c})?'w9'+B171.w({c}):ic7(vF(c))]")
# ---- the bag of src143 opens here too
r("k143=p=>{const S=TM,i=","k143=p=>{if(TM?.st===7)return String(p?.c);const S=TM,i=")
r("my143=()=>{const p=TM?.p?.[myI()];","my143=()=>{if(window.B171?.in())return B171.w(B171.me());const p=TM?.p?.[myI()];")
r("{{const p=TM?.p?.[myI()];if(p)(PF.wq143??={})[k143(p)]=w}keep();face143();const S=TM,p=S?.p?.[myI()];","{{const p=window.B171?.in()?B171.me():TM?.p?.[myI()];if(p){(PF.wq143??={})[k143(p)]=w;if(PF.st171)PF.st171[p.c]=0}}keep();face143();const S=TM,p=window.B171?.in()?B171.me():S?.p?.[myI()];")
r("shut143()};g.append(b)}const h=document.createElement('h2')","shut143()};g.append(b)}if(window.B171?.in()){if(B171.st(B171.me()))for(const b of g.children)b.className='';if(PF.gs150){const b=document.createElement('button'),t=document.createElement('span'),c=pic143('',150);t.textContent='Golden Staff';b.append(c,t);if(B171.st(B171.me()))b.className='on';b.onclick=e=>{e.stopPropagation();(PF.st171??={})[B171.me().c]=1;keep();face143();shut143();note(784,.12,.05,'triangle');vo138('Golden Staff!')};g.append(b);g.style.gridTemplateColumns='repeat(5,minmax(0,1fr))'}}const h=document.createElement('h2')")
r("const q=src7(w==='cam'?'w9cam':'w9'+w);","const q=src7(w?w==='cam'?'w9cam':'w9'+w:'xAgst');")
r("function face143(){const a=pic143(my143(),112);","function face143(){const a=pic143(window.B171?.in()&&B171.st(B171.me())?'':my143(),112);")
r("setInterval(()=>{const S=TM,a=on143();","setInterval(()=>{const S=TM,z7=!!window.B171?.in(),a=on143()||z7&&B171.on();")
r("if(!a&&!wm143.hidden&&!(S?.st===4&&S.ph==='play'))shut143();if(a&&fr143&&S.t>.5){","if(!a&&!wm143.hidden&&!(S?.st===4&&S.ph==='play'))shut143();if(z7)fr143=1;if(z7&&a&&PF.wq143?.[String(B171.me()?.c)]===undefined&&!PF.gs150&&!S.as171){S.as171=1;bag143(1)}if(a&&!z7&&fr143&&S.t>.5){")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('bag171.js').replace("{const g0=k143;}\n","")+s[i:]
# keys: R and the left shoulder button swap here too
r("&&!e.repeat&&on143()){","&&!e.repeat&&(on143()||window.B171?.in()&&B171.on()&&TM.vs.kd==='ville')){")
# ---- a friend with a code swaps too
r("g.h,g.d,g.e,g.p]);if(s===g.s)return;","g.h,g.d,g.e,g.p,g.o]);if(s===g.s)return;")
r("e:g.e||0,p:g.p||0}).catch(()=>{})};g.rm.presence(","e:g.e||0,p:g.p||0,o:g.o||0}).catch(()=>{})};g.rm.presence(")
r("if(Number.isFinite(v.w))q.w=clamp(v.w|0,0,9999);","if(Number.isFinite(v.w))q.w=clamp(v.w|0,0,9999);if((v.o|0)!==(q.o|0)){q.o=v.o|0;window.swap171?.(q.c)}")
r("?1:0,5:q.nw|0})","?1:0,5:q.nw|0,6:window.wep171?.(q.c)||''})")
r("g.c=mk69(num(v[0],0,9999));pd21(","g.c=mk69(num(v[0],0,9999));window.face171?.(v[6]);pd21(")
open(sys.argv[2],'w').write(s)
