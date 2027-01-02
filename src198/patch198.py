# The zombies from the cover, in Night Shift, Forest Nights and the lands with the dinosaurs and the cars. usage: patch198.py in.html out.html (after patch197 and patch192)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'ZM198' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f,encoding='utf8').read()
# drawing, before the shops and the village
r('function S192(o,V,t,X){',rd('gfx198.js')+'function S192(o,V,t,X){')
r('S192(o,V,t,X);S193','S192(o,V,t,X);S198(o,V,t,X);S193')
r('Object.assign(K75.Nt,{hq9:()=>qh191(1)','Object.assign(K75.Nt,Object.fromEntries([0,1,2,3].map(v=>["zb"+v,()=>K75.I(zk198(v)).rotateY(-.3)])));\nObject.assign(K75.Nt,{hq9:()=>qh191(1)')
# Night Shift: the same four, and their king with his crown. ZOMB198=2 brings the old ones back
i=s.index('...zom89,y0:()=>[...Bs(');s=s[:i]+'...zom89,...(window.ZOMB198===2?{}:Object.fromEntries([0,1,2,3].map(v=>["z"+v,()=>zo198({d,R,T,N},v)]))),'+s[i+len('...zom89,'):]
r('king:()=>[...zm89("#8fbf80","#7a4fd0","#ffb02e",[]),','king:()=>[...zo198({d,R,T,N},0),')
# the village at night: zombies instead of dust grumps
r('it("gr"+i,"grm",()=>I(GT192.grm),g.P,','it("gr"+i,"zb"+i%4,()=>I(()=>zk198(i%4)),g.P,')
r("'Dust grumps! Run home to the fire, or bonk them!'","'Zombies! Run home to the fire, or bonk them!'")
# Forest Nights: they walk to the camp at night, from the very first night
r('CR=pool76(o,"cr1",30,()=>K75.I(crab101()));for(let q of[MB,WL,WR,CR])q.count=0;','CR=pool76(o,"cr1",30,()=>K75.I(crab101())),ZP=[0,1].map(v=>pool76(o,"zp"+v,30,()=>K75.I(zk198(v))));for(let q of[MB,WL,WR,CR,...ZP])q.count=0;')
r('if(q.k==="crab"){put76(CR,','if(q.k==="crab"&&window.ZOMB198){put76(ZP[q.id%2],q.x,y+Math.abs(Math.sin(t*5+q.id))*.16,q.z,1.1*b,hc,q.yaw+Math.sin(t*5+q.id)*.12,1.1*(2-b));continue}if(q.k==="crab"){put76(CR,')
r("this.mk(V,D.n>1&&R()<.35?'crab':'moth',","this.mk(V,R()<(window.ZOMB198?.55:D.n>1?.35:0)?'crab':'moth',")
r("'Night '+n+'. Keep the fire burning!')","'Night '+n+(window.ZOMB198?'. The zombies are coming! Keep the fire burning!':'. Keep the fire burning!'))")
# far fewer bursts when a night zombie is chased off
r("fx100('pop',.5);tPuff(g.P[0],g.h+.7,g.P[1],18,1);S.stars++","fx100('pop',.4);tPuff(g.P[0],g.h+.7,g.P[1],5,1);S.stars++")
r("g.out=.01;tPuff(g.P[0],g.h+.7,g.P[1],12,1);continue","g.out=.01;tPuff(g.P[0],g.h+.7,g.P[1],3,1);continue")
# the planet says what is on it
r("['zomb','Eris','Night Shift','night']","['zomb','Eris','Zombie Night Shift','night']")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('zomb198.js')+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
