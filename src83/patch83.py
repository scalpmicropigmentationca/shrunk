# As many fairies as you want. usage: patch83.py in.html out.html (after patch82)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'all77=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
i=s.index(" fz77=c=>{");j=s.index("\nfunction set77(",i);k=s.index("\n",j+1);assert k-i<1200
s=s[:i]+" fz77=c=>all77(c)[0];\n"+open(H+'/flock83.js').read().rstrip()+"\nconst set77=(c,k)=>{if(ok77(k)){sing83([784,988,1319]);put83(c,k)}};"+s[k:]
# the tray: every joined fairy is lit, and two quick buttons
r("function draw77(){const l=who77();if(!l.length)return;if(!l.includes(W77))W77=l[0];const f=fz77(W77),s=f+'|'+GFX.ok;if(fb77.dataset.s!==s){fb77.dataset.s=s;fb77.replaceChildren(pic77(f))}","function draw77(){const l=who77();if(!l.length)return;if(!l.includes(W77))W77=l[0];const L=all77(W77),f=L[0],s=f+'|'+L.length+'|'+GFX.ok;if(fb77.dataset.s!==s){fb77.dataset.s=s;const e=document.createElement('em');e.textContent=L.length;fb77.replaceChildren(pic77(f),...L.length>1?[e]:[])}")
r("const on=+b.dataset.f===f;","const on=L.includes(+b.dataset.f);")
r("if(n&&n.textContent!==FZ77[f][1])n.textContent=FZ77[f][1]}","const nt=L.length>1?L.length+' fairies':FZ77[f][1];if(n&&n.textContent!==nt)n.textContent=nt;for(const[q,on]of[['.al83',L.length===FZ77.length],['.on83',L.length<2]]){const b=ft77.querySelector(q);if(b)b.disabled=on}}")
r("hd.append(mk('b'));\n","{const a=mk('button','q83 al83'),o=mk('button','q83 on83');a.textContent='All';o.textContent='Just 1';a.onclick=()=>{sing83([523,659,784,988,1175,1319,1568],45);put83(W77,[...new Set([...all77(W77),...FZ77.keys()])])};o.onclick=()=>{sing83([784,587,440]);put83(W77,all77(W77)[0])};hd.append(a,mk('b'),o)}\n")
r("b.onclick=()=>set77(W77,i);","b.onclick=()=>tog83(W77,i);")
r("set77(W77,+b.dataset.f);return 1","tog83(W77,+b.dataset.f,1);return 1")
r("'Change your fairy'","'Pick your fairies'")
# flying and drawing
r("f.fs","f.fs",s.count("f.fs"))
r("if(!poster&&!live){S.fy=null;return}","if(!poster&&!live){S.fy=S.fx83=null;return}")
r("FC45[c],f.s)}});F.length=A.length}","FC45[ch9(c)%12],f.s)}});F.length=A.length;flock83(S,dt,A,F,poster)}")
r("function F77(e,t){let n=Pt,i=e.fy,","function F77(e,t){let n=Pt,i=e.fy&&e.fx83?.length?[...e.fy,...e.fx83]:e.fy,")
r("e:o(h.e,12),c:o(h.c,12),m:o(h.m,12),s:o(h.s,12),a:o(h.a,24),l:o(h.l,24),w:o(h.w,24)","e:o(h.e,48),c:o(h.c,48),m:o(h.m,48),s:o(h.s,48),a:o(h.a,96),l:o(h.l,96),w:o(h.w,96)")
r("if(!o||A>11||!K77[o.k])","if(!o||A>47||!K77[o.k])")
# a big flock is knitted from bigger stitches, so a phone can carry all of them
r("var B77=(c,x,y,z,a,b=a,k=a,r)=>nt(Qt,","var Q83=ps,k83=ki,L83g=new Te(1,12,8),l83g=new Te(1,5,3),lo83=(lo,f)=>{let a=Q83,b=k83;if(lo){Q83=L83g;k83=l83g}try{return f()}finally{Q83=a;k83=b}},B77=(c,x,y,z,a,b=a,k=a,r)=>nt(Q83,")
r("O77=(c,x,y,z,a,b=a,k=a,r)=>nt(ki,","O77=(c,x,y,z,a,b=a,k=a,r)=>nt(k83,")
r("{let g=ps.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){let Y=p.getY(i),w=f?","{let g=Q83.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){let Y=p.getY(i),w=f?")
r("let n=g.attributes.normal,W=23;","let n=g.attributes.normal,W=g.parameters.widthSegments+1;")
r("let u=j*W,v=u+22,q=","let u=j*W,v=u+W-1,q=")
r("geo77=k=>g77[k]||=(()=>{let v=K77[k];return{b:I(v.o()),t:I(v.t[1]())}})(),","geo77=(k,lo)=>g77[k+(lo?'_':'')]||=lo83(lo,()=>{let v=K77[k];return{b:I(v.o()),t:I(v.t[1]())}}),")
r("sh77=()=>g77._||=(()=>{","sh77=lo=>g77[lo?'__':'_']||=lo83(lo,()=>{")
r("...w(.2,-.09,.16,.09,-.5,11)])}})();","...w(.2,-.09,.16,.09,-.5,11)])}});")
r("for(let L of[s.B,s.T,s.h])for(let o of L)o.visible=!1;let A=0;","for(let L of[s.B,s.T,s.h])for(let o of L)o.visible=!1;{let h=sh77((i?.length||0)>7);for(let k of'ecmsalw')s[k].geometry=h[k]}let A=0;")
r("let v=K77[o.k],G=geo77(o.k),T=o.t","let v=K77[o.k],G=geo77(o.k,!!o.id),T=o.t")
# friends on their own phones bring their whole flock
r("if(ok77(v.f))q.f=v.f;","if(L83(v.f))q.f=v.f;")
r("f:fz77(i)}","f:all77(i)}",s.count("f:fz77(i)}"))
i=s.index("#ft77 .r77{position:relative")
s=s[:i]+"#dash #ft77 .q83{position:relative!important;inset:auto!important;margin:0;width:auto;min-width:0;height:34px;min-height:0;padding:0 15px;border:0;border-radius:17px;background:#fff1dc;color:#5a2f58;font:700 17px/34px 'Baloo 2',ui-rounded,sans-serif;box-shadow:0 3px 0 #c98a5e}#dash #ft77 .q83:disabled{opacity:.45;box-shadow:none}#ft77 .h77 b{min-width:92px;text-align:center;white-space:nowrap}#dash #fb77 em{position:absolute;right:-5px;bottom:-5px;min-width:24px;height:24px;padding:0 5px;box-sizing:border-box;border-radius:12px;background:#ff62b0;border:2px solid #fff;color:#fff;font:700 14px/20px 'Baloo 2',ui-rounded,sans-serif;text-align:center;pointer-events:none}\n"+s[i:]
open(sys.argv[2],'w').write(s)
