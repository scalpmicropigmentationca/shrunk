# Planet screen and plushie picking: nothing touches the edge of the screen. Looks only. usage: patch132.py in.html out.html
import sys
s=open(sys.argv[1]).read()
if 'clr132' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
# the dot row sits clear of the bottom edge, and the name card moves up with it
r("width:max-content;bottom:calc(var(--sb) + 9px);gap:5px;border:0}","width:max-content;bottom:calc(var(--sb) + 26px);gap:5px;border:0}")
r("#dash #sk .sp9 .sg9{bottom:calc(var(--sb) + 19px);top:auto;","#dash #sk .sp9 .sg9{bottom:calc(var(--sb) + 40px);top:auto;")
# a rule for pressed buttons was pushing the gold dot 4px down, out of its row
r(".sp9 .bd9 i.on{width:11px;height:11px;background:#ffd04d;outline-width:1.5px}","#dash .sp9 .bd9 i.on{width:11px;height:11px;background:#ffd04d;outline-width:1.5px;transform:none}")
r("#dash #sk .ps9 .yr22{position:absolute;right:max(14px,var(--sr));top:72px;","#dash #sk .ps9 .yr22{position:absolute;right:max(16px,calc(var(--sr) + 6px));top:calc(78px + var(--st));")
# the gear is a whole knitted button, like the sound button beside it
r("#dash #sk .ps9 .st22{position:absolute;right:max(14px,var(--sr));top:12px;width:50px;height:50px;padding:11px;opacity:.8}","#dash #sk .ps9 .st22{position:absolute;right:max(16px,calc(var(--sr) + 6px));top:calc(16px + var(--st));width:50px;height:50px;padding:11px;border-radius:50%;background:var(--kn),#6b5aa8;outline:2px dashed #fff6e6c0;outline-offset:-5px;box-shadow:0 3px 0 #453a78}")
# the walking circle keeps a margin, resting and while a finger is on it
r("position:absolute;left:max(14px,calc(var(--sl) + 6px));bottom:calc(var(--sb) + 10px);width:var(--js)","position:absolute;left:max(24px,calc(var(--sl) + 14px));bottom:calc(var(--sb) + 24px);width:var(--js)")
r("j.style.left=clamp(g.x-r,0,w.clientWidth-2*r)+'px';j.style.top=clamp(g.y-r,0,w.clientHeight-2*r)+'px'","j.style.left=clamp(g.x-r,16,w.clientWidth-2*r-16)+'px';j.style.top=clamp(g.y-r,16,w.clientHeight-2*r-16)+'px'")
# the planet rides up with its card, and the little rocket stays inside a narrow screen
r("],_=.74,w=S=>(S%f+f)%f","],_=s?.74:.74-18/t.h*l,w=S=>(S%f+f)%f")
r("let C=-Math.min(c-.95,2.75),L=-.38+","let C=-Math.min(c-1.2,2.75),L=-.38-18/t.h*l+")
# stars shrink away before they drift behind a button or the dots
r("function m_(e,t,n){","function clr132(x,y,w,h){let d=(a,b,c,e)=>Math.hypot(Math.max(a-x,0,x-c),Math.max(b-y,0,y-e)),q=Math.min(d(w-330,-99,w+99,78),d(-99,-99,96,84),d(w/2-215,h-46,w/2+215,h+99));return Math.max(0,Math.min(1,(q-16)/34))}function m_(e,t,n){")
r("zi.scale.set(D*L,D*(L>1.6?.62:1)*(1+Math.sin(n*2+B)*.06),D),","(H=>{let k=clr132(((J-E/2)/(H*r)+1)/2*t.w,(1-(Z-C/2)/H)/2*t.h,t.w,t.h);zi.scale.set(D*L*k,D*k*(L>1.6?.62:1)*(1+Math.sin(n*2+B)*.06),D*k)})(l/2*(u-S.z)/u),")
open(sys.argv[2],'w').write(s)
