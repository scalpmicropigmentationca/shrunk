# The long cave: twelve paths in order, bosses in glass tanks, more powerful bosses. usage: patch144.py in.html out.html (after patch143)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'cave144=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
r("var Gd=(e,t,n,i,s)=>{{let z=zk138(t)",open(H+'/gfx144.js').read()+"var Gd=(e,t,n,i,s)=>{{let z=zk138(t)")
r("cv142(e,t,m);if(e.R.s!==0)return;","cv142(e,t,m);cave144(e,t,m);return;")
r('else{let zc=s===0?-12:g.zc;if(s===0)big("cvH","z142h",hal142,0,0);else','else if(s===1){let zc=g.zc;')
r("hk138=(e,t,m,y)=>{mk138(e,t,m,y);","hk138=(e,t,m,y)=>{")
r('s>0?"zfo1":"zfo2",s*9,y,-27.6,1.1)','s>0?"zfo1":"zfo2",-6+s*8.2,y,-25.6,1)');r('m("kp"+s,"zkp138",s*14.6,y,-25.6)','m("kp"+s,"zkp138",s*13,y,-7)');r('s*14.6+Math.cos(a)*r,y+.66+Math.sin(t*2+j)*.05,-25.6+Math.sin(a)*r','s*13+Math.cos(a)*r,y+.66+Math.sin(t*2+j)*.05,-7+Math.sin(a)*r')
# the movie scenes in the big lands: when one ends, the last booms go away with it (they stayed floating where they were)
r('if(!m)return;let BM=pool76(o,"bm7",170,ball76);','if(!m){let B7=o.g.userData.p76?.bm7;if(B7)B7.count=0;return}let BM=pool76(o,"bm7",170,ball76);')
# one floor under the whole cave, and a camera that walks along
r("WB(0,0,10,240,220,1.2,'rx')","WB(0,0,-60,240,360,1.2,'rx')")
r('["#6b6096",-42,200]','["#6b6096",-112,340]')
r("x:p.x*.7,y:3.4,z:p.z-4,f:1}","x:Math.abs(p.x)>9?p.x*1.06:p.x*.8,y:3.6,z:p.z-4,f:1}")
r("d:g.s>3?35:31.5,x:0,y:g.y+(g.s>3?4.6:3.9)","d:S.W.hall?37:g.s>3?35:31.5,x:0,y:g.y+(S.W.hall?5.6:g.s>3?4.6:3.9)")
r("#hb138{position:absolute;z-index:39;left:calc(max(12px,env(safe-area-inset-left,0px)) + 148px);top:calc(env(safe-area-inset-top,0px) + 12px)","#hb138{position:absolute;z-index:39;left:max(12px,env(safe-area-inset-left,0px));top:calc(env(safe-area-inset-top,0px) + 196px)")
r("#hb138{top:calc(env(safe-area-inset-top,0px) + 74px);left:156px}","#hb138{top:calc(env(safe-area-inset-top,0px) + 200px);left:12px}")
r("B.len=70;","B.len=230;")
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/game144.js').read()+s[i:]
open(sys.argv[2],'w').write(s)
