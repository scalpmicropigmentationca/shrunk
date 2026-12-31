# Certificates of completion, earned from the learning notebook. usage: patch133.py in.html out.html (after patch132)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
if 'CT133=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
k="// ======== PLUSHIE BRAWL, first arena"
r(k,open(H+'/game133.js',encoding='utf8').read()+k)
# money and directions: the little and the big version each have their own record
r("ST104={bln:3,","ST104={mny2:1,dir2:1,bln:3,")
r("{k:'mny',t:1,","{k:'mny2',t:1,");r("{k:'dir',t:1,","{k:'dir2',t:1,")
r("if(c==null||rem21(c))return;const s=bk104(c).s[k]||=","if(c==null||rem21(c))return;mig133();if((k==='mny'||k==='dir')&&!yR())k+='2';const s=bk104(c).s[k]||=")
# after every try, and after a typing lesson, look if a skill was just finished
r("sum(s.q.slice(-6))<3){s.L--;s.p=[];s.q=[]}}keep()}","sum(s.q.slice(-6))<3){s.L--;s.p=[];s.q=[]}}keep();chk133(c)}")
r("setTimeout(()=>TM===S&&fw14(4),200)}},\n next(S,V){if(V.up)V.l=","setTimeout(()=>TM===S&&fw14(4),200);chk133(me104())}},\n next(S,V){if(V.up)V.l=")
r("function page104(){const g=$('gu'),","function page104(){mig133();const g=$('gu'),")
r("r2.append(b)});box.append(row,r2);\n","r2.append(b)});box.append(row);shelf133(box,c,E);box.append(r2);\n")
open(sys.argv[2],'w',encoding='utf8').write(s)
