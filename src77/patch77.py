# Floor is Lava: added plushies play by themselves, and player one's controls never change. usage: patch77.py in.html out.html
import sys,os
s=open(sys.argv[1]).read();H=os.path.dirname(os.path.abspath(__file__))
if 'function bot74(' in s:sys.exit('already in')
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r("function crew74(S){const V=S.lv74,H=awake20().slice(0,12);if(H.join()===V.hj)return;V.hj=H.join();","function crew74(S){const V=S.lv74,H=awake20().slice(0,12),hj=H.map(c=>c+(rem21(c)?'r':'')).join()+(V.two?'+2':'');if(hj===V.hj)return;V.hj=hj;")
i=s.index("function crew74(S)");a="const L=H.filter(c=>!rem21(c));S.loc=L.length>1?2:1;V.lc=L}";k=s.index(a,i)
s=s[:k]+"const L=H.filter(c=>!rem21(c));V.sm=L;V.lc=L.slice(0,V.two?2:1);S.loc=V.lc.length>1?2:1;V.bt=L.slice(V.lc.length);V.i0=V.i1=null}\n"+open(H+'/bot77.js').read().rstrip()+s[k+len(a):]
r("const p=lF74(c);if(p)p.ix=p.iz=0}\n // in a hurry?","const p=lF74(c);if(p)p.ix=p.iz=0}bots74(S,V,dt);\n // in a hurry?")
r("const a=p.T;p.T=Math.min(WIN74,p.T+dt);","const a=p.T;p.T=Math.min(WIN74,p.T+dt*(isB74(p)?(yR()?.35:.6)*(p.T>20?.25:1):1));")
r("for(const o of V.f){if(o===p||o.fl||o.iv>0)continue;const dx=o.x-p.x;","for(const o of V.f){if(o===p||o.fl||o.iv>0||isB74(p)&&!isB74(o)&&p.m74?.at!==o.c)continue;const dx=o.x-p.x;")
r("o.vx=s*13;o.vy=8.6;","const sf=isB74(p)&&!isB74(o)?yR()?.4:.62:1;o.vx=s*13*sf;o.vy=sf<1?7.2:8.6;")
r("const two=S.loc===2;if(e.dataset.m!==(two?'2':'1')){e.dataset.m=two?'2':'1';e.className=two?'two':''}for(const j of[0,1]){const b=$('ca'+j);b.hidden=!!j&&!two;b.classList.remove('hot','big7');","kid74(S,V);const two=S.loc===2;if(e.dataset.m!==(two?'2':'1')){e.dataset.m=two?'2':'1';e.className=two?'two':''}for(const j of[0,1]){const b=$('ca'+j);b.hidden=!!j&&!two;b.classList.remove('hot','big7');")
r("S.loc=2;teamUI()}const n=IN4[S.loc===2?i:0];","S.loc=2;teamUI()}if(S.st===10&&i===1&&any&&S.lv74?.sm?.length>1)S.lv74.two=1;const n=IN4[S.loc===2?i:0];")
open(sys.argv[2],'w').write(s)
