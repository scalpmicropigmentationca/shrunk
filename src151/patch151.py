# The robots are out, the zodiac bosses are in: gold-ring scenes, Plushie Brawl, rocket bikes (Joe, 1 Jan 2027). usage: patch151.py in.html out.html
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__))
s=open(sys.argv[1]).read()
if 'RB151' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
# who: the bosses of this crew, one after the other. Never your own animal or your two friends. RB151=1 brings the robots back
k="window.Z138=k=>{"
r(k,"const RB151=0;window.Z151=i=>{try{const l=who138().l;return RB151?'':l[((i%l.length)+l.length)%l.length]}catch{return'snake'}};\n"+k)
# ---- the gold-ring scenes
r("go(S,V,W,L,k,cb,boss){const q=boss?BO137:SC137[k],","go(S,V,W,L,k,cb,boss){V.n151=(V.n151??ri(9))+1;const a1=i=>window.Z151?.(V.n151*3+i)||'',q=boss?BO137:say151(SC137[k],a1(1)),")
r("c:i,r:0,rx:0,st:0,w:i*1.7});","c:i,a:boss?'':a1(i),r:0,rx:0,st:0,w:i*1.7});")
r("const MV137={","// the first line of a scene names the boss in front: 'Snake and the gang want our tea!'\nconst say151=(q,a)=>{if(!a)return q;const n=cap138(a)+' and the gang';return q.map((l,i)=>i<3?l:l==='Snow robots!'?n+' in the snow!':l.replace(/^Robots/,n).replace('robots','everybody'))};\nconst MV137={")
r('"ast"+za138():"bot"+i,','"ast"+za138():b.a?"bz"+b.a:"bot"+i,')
r('zh138(za138(),3.6):bot137(','zh138(za138(),3.6):b.a?zh138(b.a,2.9):bot137(')
# ---- Plushie Brawl and the rocket bikes: same numbers, same sleep, new faces
n=s.count('"bot105",K75.Nt.bot105)');assert n>=1,n
s=s.replace('"bot105",K75.Nt.bot105)','...bz151(b))')
i=s.index("function R105(");s=s[:i]+'var bz151=b=>{let a=window.Z151?.(b.id);if(!a)return["bot105",K75.Nt.bot105];let k="bz5"+a;K75.Nt[k]||=()=>{let q=K75.Yt;K75.Yt=K75.Ls;try{return K75.I(zh138(a,2.95))}finally{K75.Yt=q}};return[k,K75.Nt[k]]};\n'+s[i:]
n=s.count("K75.tint105(m,col[b.c])");assert n>=1,n
s=s.replace("K75.tint105(m,col[b.c])",'K75.tint105(m,window.Z151?.(b.id)?"#ffffff":col[b.c])')
r("Tuck in the bots! Hold the button and count to their number!","Tuck in the bosses! Hold the button and count to their number!")
r("Tuck in the bots! Count up in","Tuck in the bosses! Count up in")
# ---- episodes: different versions of the scenes, and a different effect for every place
r("const MV137={",open(H+'/king151.js').read()+"const MV137={")
r("P:m.L(e,o),h:m.h+y,t:0,z,s:m.n++});V.sh98=.35;m.sk=.4*z;fx100('boom',Math.min(.75,.45+z*.2),1.15-z*.15);","P:m.L(e,o),h:m.h+y,t:0,z,s:m.n++,sd:m.s,k:m.fx});V.sh98=.35;m.sk=.4*z;{const q=SD151[m.fx]||['boom',1];fx100(q[0],Math.min(.75,.45+z*.2),q[1]*(1.1-z*.1))};")
r("bm:[],sh:[],b:[],n:0,ln:-1,slo:1};const m=V.mv,","bm:[],sh:[],b:[],n:0,ln:-1,slo:1};const m=V.mv;m.kg=boss||RB151?null:next151();m.fx=boss?'light':m.kg?m.kg.fx:FX151[k]||'boom';const ")
r(" tick(S,V,all,dt0){const m=V.mv,q=m.q,"," tick(S,V,all,dt0){if(V.mv.kg)return MK151.tick(S,V,all,dt0);const m=V.mv,q=m.q,")
i=s.index("/* ---- rides, robots and booms, in wool ---- */");s=s[:i]+open(H+'/gfx151.js').read()+s[i:]
r('BM=pool76(o,"bm7",170,ball76);BM.count=0;','BM=pool76(o,"bm7",320,ball76);BM.count=0;if(m.kg)E151(V,t,X,BM);')
r('m.b.forEach((b,i)=>{let g=m.boss?"ast"','m.b.forEach((b,i)=>{let g=b.dg?"bsk":m.boss?"ast"')
r('()=>K75.I(m.boss?zh138(','()=>K75.I(b.dg?bsk151():m.boss?zh138(')
r('z.rotateX(b.rx||0);z.rotateZ((b.r||0)+','if(b.yw)z.rotateY(b.yw);if(b.sc&&b.sc!==1)z.scale.multiplyScalar(b.sc);z.rotateX(b.rx||0);z.rotateZ((b.r||0)+(b.r0||0)+')
r('for(let b of m.bm){let u=b.t/1.3,','for(let b of m.bm){if(b.k&&b.k!=="boom"){let u=b.t/(b.d||1.3),n=b.z>.9?40:22;for(let i=0;i<n;i++){let q=FB151(b.k,i,n,u,b);if(q&&q[3]>.03)X.ball(BM,b.P,q[0],b.h+q[1],q[2],q[3],q[4])}if(u<.5)X.glowAt(b.P,b.h+.8,(5+14*u)*b.z*(1-u*1.6),FB151(b.k,0,40,.3,b)[4]);continue}let u=b.t/1.3,')
open(sys.argv[2],'w').write(s);print('ok')
