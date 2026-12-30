# "Team Work" instead of Multiplayer, with easier goals, and glowing light swords. usage: patch90.py in.html out.html (after patch89)
import sys,re
s=open(sys.argv[1]).read()
if 'pull90' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
# ---- the name
r("['team','💞','Multiplayer',","['team','💞','Team Work',")
r("['team','Earth','Multiplayer','team']","['team','Earth','Team Work','team']")
# ---- easier: in the story levels everybody gets the gentle rules (slower baddies, longer warnings, floors that hold longer, no wind)
r("yR=()=>grade()<3,","yR=()=>grade()<3||TM?.st===4,")
r("lit=yR();\n if(q&&!e.al)","lit=1;\n if(q&&!e.al)")
# a bump costs two stars at most, you go on from the last safe floor, and then you glow and nothing can touch you for four seconds
r("n=Math.min(S.stars,p.st72||0);p.g72=1.15;","n=Math.min(2,S.stars,p.st72||0),b90=p.st72||0;p.g72=.8;")
r("S.stars-=n;p.st72=0;p.lost72=n;p.why72=why;for(const e of S.bt)if(e.off&&e.by===p){e.off=0;e.by=null}","S.stars-=n;p.st72=Math.max(0,b90-n);p.lost72=n;p.why72=why;")
r("p.iv72=S.t+1.6;p.k53=null;p.l72=0;","p.iv72=S.t+4;p.k53=null;p.l72=0;")
r("function back72(p){const S=TM,c=p.ck72||[0,0,4],","function back72(p){const S=TM,f9=p.ok90,c=f9&&!S.fl72&&f9[2]<(p.ck72?.[2]??4)?f9:p.ck72||[0,0,4],")
r("  if(p.g72>0){p.g72-=dt;p.vy=0;","  if(p.on&&!(p.g72>0)&&!(p.iv72>S.t+1)&&typeof p.on==='object'&&p.on.cl===undefined&&!p.on.sway&&p.on.w>3.4&&p.on.d>3.4&&!p.on.mv&&!p.on.m72)p.ok90=[clamp(p.x,p.on.cx-p.on.w/2+1.5,p.on.cx+p.on.w/2-1.5),p.y,clamp(p.z-1.2,p.on.cz-p.on.d/2+1.2,p.on.cz+p.on.d/2-1.4)];\n  if(p.g72>0){p.g72-=dt;p.vy=0;")
r("v:yR()?.95:1.5}","v:.55}")
r("Math.max(...H.map(p=>p.y))-F.y>9?1.7:1)","1)")
# any hit works on every baddie: no more waiting for the soft side
r("if(e.k==='pin'&&(e.st==='roll'||e.st==='curl'||e.st==='walk'&&!front)||e.k==='thump'&&(e.st==='up'||e.st==='down')||e.k==='zap'&&e.st==='buzz'){","if(e.k==='thump'&&e.st==='up'&&e.y>e.y0+2.6){")
r("'Hit her tummy, not the pins!'","'Tap to swing!'");r("'He sparks! Hold your shield!'","'Tap to swing!'");r("'Look up! He goes THUMP!'","'Tap to swing!'")
# pulling a friend out of the yarn is one short tug
r("B.pair({m:'help72',T:1.2,","B.pair({m:'help72',T:.5,")
# the first one there is enough: three seconds later the others hop over to you
r("if(S.p.every(p=>p.on&&p.z<g.z+.7))nxt(!g.big)}","if(S.p.every(p=>p.on&&p.z<g.z+.7))nxt(!g.big);else if(S.p.some(p=>p.on&&!p.gh&&p.z<g.z+.7)){if((R.h9=(R.h9||0)+dt)>3){R.h9=0;pull90(g.z-.6,g.y,p=>p.z<g.z+.7)}}else R.h9=0}")
r("tick(g,dt){const S=TM,R=S.R;if(!R.b){if([...S.p,","tick(g,dt){const S=TM,R=S.R;if(!R.b&&[...S.p,...(S.c4||[]).filter((p,j)=>hum4(j+2))].some(p=>!p.gh&&nearR(p,[0,g.z],2.8))){if((R.h9=(R.h9||0)+dt)>3){R.h9=0;pull90(g.z,g.y,p=>nearR(p,[0,g.z],2.8),1)}}if(!R.b){if([...S.p,")
i=s.index("function R0n(){return R()}")
s=s[:i]+"""// hop! whoever is still on the way lands right next to the friend who is already there
function pull90(z,y,ok,all){const S=TM;let n=0;[...S.p,...(all?(S.c4||[]).filter((p,j)=>hum4(j+2)):[])].forEach((p,i)=>{if(p.gh||p.g72>0||ok(p))return;GFX.yarnFx?.('poof',p.x,p.y+.6,p.z,'',2);Object.assign(p,{x:((i%4)-1.5)*.9,y:y+2.6,z,vy:0,on:0,fly:null,k53:null,sf:[0,y,z],iv72:S.t+4});GFX.yarnFx?.('conf',p.x,p.y,p.z,'',2);n++});if(n){note(659,.12,.06,'triangle');note(988,.2,.06,'triangle');S.tip72={s:'Hop! Together again!',t:1.8}}}
"""+s[i:]
# ---- light swords: a round grip and a long glowing blade, a different color for everybody
r('_=f("nd"+m,"ndl",()=>I(Np()));','q9=["#4dc3ff","#5dff8a","#ff6ad5","#b98cff","#ffd23d","#ff7a4d"][m%6],_=f("nd"+m,"ndl",()=>I(ls90h()));'
  'let _b=f("nb"+m,"nbl"+m%6,()=>I(ls90b(q9)),V["ls"+m%6]||(V["ls"+m%6]=new ei({vertexColors:!0,color:"#ffffff",emissive:q9,emissiveIntensity:.6,roughness:.3})));')
r("_.scale.setScalar(.92*x*(M?1.18:1));{let A=h.su72","_.scale.setScalar(.92*x*(M?1.18:1));_b.position.copy(_.position);_b.rotation.order=\"YXZ\";_b.rotation.copy(_.rotation);_b.scale.copy(_.scale);_b.castShadow=!1;for(let q=0;q<4;q++){let u=Rn(0,.75+q*.55,0).multiplyScalar(_.scale.x).applyEuler(_.rotation).add(_.position);k(i.glow,u.x,u.y,u.z,1.25*x*(1+Math.sin(t*22+m)*.05),1,1.25*x,1.57,0,0,q9)}{let A=h.su72")
r('"#ffe2a8",.5)}),a)','q9,.5)}),a)')
r("Np=()=>[",'ls90h=()=>[R("#c9ced8",0,.1,0,.1,.1,.62),...[-.12,0,.12,.24].map(q=>N("#3a3550",0,q,0,.105,.028,[P/2,0,0])),N("#ffd23d",0,.42,0,.13,.05,[P/2,0,0]),d("#ffd23d",0,-.23,0,.1),d("#ff5f7a",0,.14,.1,.045)],ls90b=c=>[R(c,0,1.5,0,.15,.15,2.1),d(c,0,2.55,0,.15,.17,.15),R("#ffffff",0,1.5,.1,.075,.075,2),R("#ffffff",0,1.5,-.1,.075,.075,2)],Np=()=>[')
i=s.index('var Vr={sword:()=>[I([');j=s.index('),null],shield:',i)
s=s[:i]+'var Vr={sword:()=>[I([R("#c9ced8",-.1,0,0,.05,.05,.26,[0,0,1.571]),...[-.18,-.1,-.02].map(q=>N("#3a3550",q,0,0,.052,.014,[0,1.571,0])),N("#ffd23d",.04,0,0,.062,.022,[0,1.571,0]),d("#ffd23d",-.24,0,0,.05)]),I([R("#c8f6ff",.42,0,0,.05,.05,.74,[0,0,1.571]),d("#c8f6ff",.79,0,0,.05)]),"#25b8ff"],shield:'+s[j+len('),null],shield:'):]
r("sword:'Toy sword'","sword:'Light sword'")
r("s:'Sword and shield!'","s:'Light sword and shield!'")
# zzzwumm: the swing hums
n=s.count("else if(k==='sword'){p.swd=.3;note(900,.12,.05,'triangle');")
assert n==1,n
hum="note(150,.26,.05,'sawtooth');setTimeout(()=>note(210,.16,.04,'sawtooth'),70);"
r("p.swd=.3;note(900,.12,.05,'triangle');","p.swd=.3;"+hum,2)
r("c.sw=.3;note(900,.12,.05,'triangle')","c.sw=.3;"+hum.rstrip(';'))
r("(PF.ns>=1?14:3)","14");r("(PF.ns>=1?PF.nsk||0:0)","PF.nsk||0")
r('A=f("cnd","ndl",()=>I(Np()))','A=f("cnd","ndc",()=>I([...ls90h(),...ls90b("#4dc3ff")]))')
# midnight blue all around, one warm pool of lamp light that grows and shrinks as you wind the lantern
r("s.hemi.intensity=h(1,u?.42:.34,g),s.l.intensity=h(2.2,.42,g),s.s.environmentIntensity=h(.6,.1,g)","s.hemi.intensity=h(1,u?.34:.28,g),s.l.intensity=h(2.2,.34,g),s.s.environmentIntensity=h(.6,.08,g)")
r("function hudN(x,w,h,g){const S=TM,R=S.R;","function hudN(x,w,h,g){const S=TM,R=S.R;{const c=GFX.spot(0,1,-1)||[w/2,h/2],q=h*(.3+R.a*.5),v=x.createRadialGradient(c[0],c[1],q*.35,c[0],c[1],q*1.5),k=Math.min(1,(S.nk90=Math.min(1,(S.nk90||0)+.02)));v.addColorStop(0,'#ffcf7a22');v.addColorStop(.3,'#10164a00');v.addColorStop(1,'#10164ab0');x.globalAlpha=k;x.fillStyle=v;x.fillRect(0,0,w,h);x.globalAlpha=1}")
# ---- Night Shift: a clean screen. No door sign, and the switch button is a small face up in the corner
r("if(S.st===4&&!CL72)hud72(x,w,h,F);","if(S.st===4&&!CL72&&!S.ngt)hud72(x,w,h,F);")
r("sw43.classList.toggle('now',!!h&&h.i!==S.me);","sw43.classList.toggle('now',!!h&&h.i!==S.me);sw43.classList.toggle('n90',!!S.ngt);")
i=s.index('</style>');s=s[:i]+'#sw43.n90{left:auto!important;right:calc(max(14px,var(--sr)) + 4px)!important;top:58px!important;bottom:auto!important;margin:0;height:52px!important;padding:4px!important;max-width:none}#sw43.n90 span{display:none}#sw43.n90 i{width:44px;height:44px}\n'+s[i:]
open(sys.argv[2],'w').write(s)
