# The Sports Aisle takes two. usage: patch176.py in.html out.html (after patch175)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'P176' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
# the level: same lines, same order. The dunk and the throw are for two now
r("B.hold(0,12,{hi:[[1,'Go long, Jade!']]});B.boss('mel'","B.pair({m:'pump',T:1.6,hi:[[1,'Go long! Pump the stones up with me!']],by:[[0,'Up they come!']]});hide157(B,()=>B.hold(0,12));B.boss('mel'")
r("B.push('ball',{len:28,hw:2.1,hd:2,boss:1,m2:'goal',stop:5,hi:[[1,'Push it in the goal!']],","B.drib({boss:1,m2:'goal',hi:[[1,'Kick it in the goal!']],")
r("B.boost(5,{sk:'hoop',boss:1,by:[[0,'SLAM DUNK!'],[2,'That is two!']],say:'Slam dunk!'});B.shoot({n:2,boss:1,m:'foot',kl:'whand',sl:'Here you go!',amp:6,th:4,hi:[[1,'Through the tire!']],by:[[2,'THREE! You did it!']]});","B.beat(5,{sk:'hoop',boss:1,hi:[[0,'Trampolines! Jump with me!']],by:[[0,'SLAM DUNK!'],[2,'That is two!']]});B.pick({n:2,boss:1,hi:[[1,'Through the tire!']],by:[[2,'THREE! You did it!']]});")
r(" B.fish=(o={})=>{"," B.drib=(o={})=>{const p=B.plat(34),at=[[0,7],[-3.8,12],[3.8,17.5],[-1.5,23],[0,28.5]].map(([x,z])=>[x,p.z0-z]);return B.s('drib',{at,z1:at.at(-1)[1]+2.4,bz:p.z0,...o})};\n B.beat=(h,o={})=>{const p=B.plat(15),z1=B.z;B.y+=h;B.box.push(WB(0,B.y,z1-6,B.w,12,h+1.2,'rl'));for(const x of[-4,0,4])B.st.push([x,B.y+1,z1-7]);B.z-=12;const z=p.zc-1;return B.s('beat',{A:[-3.6,z],B:[3.6,z],z,z1,h,yb:B.y-h,bz:p.z0,y:B.y,...o})};\n B.pick=(o={})=>{const p=B.plat(15);return B.s('pick',{z:p.zc+.5,tz:p.zc-4.6,n:2,bz:p.z0,...o})};\n B.fish=(o={})=>{")
r("const y=g.ty==='boost'?g.yb:g.y;S.p.forEach","const y=g.yb??g.y;S.p.forEach")
r("y7=bo?g7.yb:g7.y,a=g7.ty==='pair'?","y7=g7.yb??g7.y,a=g7.ty==='pair'||g7.ty==='beat'?")
r("&&!['hold','boost'].includes(g.ty)?S.offT","&&!['hold','boost','beat'].includes(g.ty)?S.offT")
r("'carry','get','push','act','cross','fish','duo'].includes(task)","'carry','get','push','act','cross','fish','duo','beat','pick','drib'].includes(task)")
# the camera stays in the middle at the nets and the tires, so all of them are in the picture
r(" return {x:x+clamp(A.vx*.18,-1.2,1.2),"," return {x:task==='pick'||task==='beat'?x*.12:x+clamp(A.vx*.18,-1.2,1.2),")
# pictures
r('s.ty==="boost")Object.assign(p,{x:s.sk','s.ty==="boost"||s.ty==="beat")Object.assign(p,{x:s.sk')
r('else if(s.ty==="chase")Object.assign(p,{x:a.x,','else if(s.ty==="drib")Object.assign(p,{x:6.6,z:s.z1-3,r:-.5});else if(s.ty==="chase")Object.assign(p,{x:a.x,')
r('else if(s.ty==="chase")Object.assign(p,{x:a.x,','else if(s.ty==="pick")Object.assign(p,{x:7.8,z:s.tz-1,r:-.5});else if(s.ty==="chase")Object.assign(p,{x:a.x,')
r("function Gb(e,t,n,i){",rd('gfx176.js')+"function Gb(e,t,n,i){")
r('f.ty==="shoot"){y(f.lp[0]','(f.ty==="beat"||f.ty==="pick"||f.ty==="drib")&&G176(f,r,i,t,k,y,e),f.ty==="shoot"){y(f.lp[0]')
r("if(g.ty==='fish'&&g.even)F166.hud(x,w,h,g);","if(g.ty==='fish'&&g.even)F166.hud(x,w,h,g);if(g.ty==='beat'||g.ty==='pick'||g.ty==='drib')RT[g.ty].hud(x,w,h,g);")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('sport176.js')+s[i:]
r("ring157=()=>TM.ch===4||TM.ch===5?","ring157=()=>[4,5,7].includes(TM.ch)?")
r("ST104={","ST104={bts:2,mlt:3,")
r("AR167=[],PT104=[","AR167=[],PT104=[\n {k:'bts',t:0,n:'Clap the beats in a word',g:'team',w:'The Sports Aisle, in the Adventure',h:'Say a name at dinner and clap it: ba-na-na. How many claps?'},\n {k:'mlt',t:1,n:'Multiplying bigger numbers',g:'team',w:'The Sports Aisle, in the Adventure',h:'Break it in two: 4 times 23 is 4 times 20 and 4 times 3. Then put the parts together.'},")
r("const CT133={","const CT133={bts0:['Beats in Words','can hear how many beats a word has'],mlt1:['Bigger Times','can multiply bigger numbers by breaking them into two parts'],")
open(sys.argv[2],'w').write(s)
