# Wider paths in Multiplayer, and the first level climbs over San Francisco instead of space. usage: patch86.py in.html out.html (after patch85)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Vm86' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
r("function Bb(e,t,n,i){var f;",open(H+'/sf86.js').read()+"function Bb(e,t,n,i){var f;")
r("a.d72?Vm(t,n,r):","a.d72?Vm86(t,n,a):")
# daylight
r("i.hemi.color.set(Fc.fill),i.hemi.groundColor.set(Fc.earth),i.hemi.intensity=.95,i.l.color.set(Fc.lamp),i.l.intensity=3,i.s.environmentIntensity=.42,i.s.background.set(Fc.navy),i.s.fog.color.set(\"#1d3c63\"),i.s.fog.near=48,i.s.fog.far=175",
  "i.hemi.color.set(\"#ffffff\"),i.hemi.groundColor.set(\"#ffe0bd\"),i.hemi.intensity=1,i.l.color.set(\"#fff0d6\"),i.l.intensity=2.5,i.s.environmentIntensity=.6,i.s.background.set(\"#a5daf6\"),i.s.fog.color.set(\"#cdeaf8\"),i.s.fog.near=70,i.s.fog.far=215")
r("0:['The Workshop','clomp']","0:['San Francisco','clomp']")
# ---- wider: every floor, step and spring, and the side rooms move out with them
r("function lvlR(k){if(k===10)return lvlN();const B=mkR({...RENV[k]});RL[k](B);","""function wide86(B){const f=B.d72?1.7:1.36,out=x=>Math.abs(x)>=7.4?x+Math.sign(x)*4.6:x;for(const b of B.box){if(b.ps!==undefined)continue;if(b.ar!==undefined){b.w=4.5;b.x=b.cx=Math.sign(b.x)*8.7}else if(b.w===8.6&&B.d72)b.w=13;else if(b.se||Math.abs(b.x)>=7.4)b.x=b.cx=out(b.x);else if(b.w>=11.5)b.w=+(b.w*f).toFixed(1);else if(b.w>=3.2&&!b.hk&&b.w<8&&(B.d72||b.sty==='rb'||b.sty==='rp'))b.w=+(b.w*(b.bn?1.3:1.45)).toFixed(1)}
 if(B.d72){for(const l of[B.bd72,B.dec])for(const e of l){if(Array.isArray(e))e[1]=out(e[1]);else e.x=out(e.x)}for(const l of[B.se72])for(const e of l)e[0]=out(e[0])}else for(const e of B.dec)if(Math.abs(e[1])>4.5&&Math.abs(e[1])<9)e[1]+=Math.sign(e[1])*2.6;for(const e of B.ty)if(Math.abs(e[1])>5)e[1]+=Math.sign(e[1])*(B.d72?4.4:2.8);B.w86=1}
function lvlR(k){if(k===10)return lvlN();const B=mkR({...RENV[k]});RL[k](B);if(k!==10)wide86(B);""")
r("else p.x=clamp(p.x,-9.5,9.5);","else p.x=S.W.w86?clamp(p.x,-17.8,17.8):clamp(p.x,-9.5,9.5);")
open(sys.argv[2],'w').write(s)
