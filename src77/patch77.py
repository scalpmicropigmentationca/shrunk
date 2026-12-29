# fruit and veggie fairies, joined to any index.html that has Jade's fairy: python3 patch77.py index.html index.html
import sys
p=sys.path[0];s=open(sys.argv[1]).read()
if 'fz77=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
G=open(p+'/gfx77.js').read();J=open(p+'/game77.js').read();C=open(p+'/style77.css').read()
r("function M_(e,t){let n=Pt",G+"function M_(e,t){let n=Pt")
r("y_(e,n),","(e.old77?y_:F77)(e,n),")
r("rocket9:()=>","fruit77:P77,rocket9:()=>")
k="// ======== THE LITTLE KNITTED FAIRY"
r(k,J+k)
r("if(f.ci!==c){f.ci=c;f.lp=.9}","if(f.ci!==c){f.ci=c;f.lp=.9;f.k=0}S.old77=OLD77;live77(f,p,c,dt);")
r("r=(tall?.62:poster?1.22:1.05)*z","r=(tall?.9:poster?1.75:1.42)*z")
r("closest('.s66,.sl66,.tray","closest('.r77,.s66,.sl66,.tray")
r("g.sv=s;","g.sv=s;g.z77=v[4]?1:0;")
r("cr[p.peer]=q?pad21(q)","cr[p.peer]=q?Object.assign(['','','','',0],pad21(q),{4:['team','tidy','walk'].includes(game20())?1:0})")
r("const n=clean21(v.n);if(n)LK.nm[q.c]=n;","const n=clean21(v.n);if(n)LK.nm[q.c]=n;if(ok77(v.f))q.f=v.f;")
r("n:typeof PF.nm9?.[i]==='string'?clean21(PF.nm9[i]):''}","n:typeof PF.nm9?.[i]==='string'?clean21(PF.nm9[i]):'',f:fz77(i)}",2)
r("T=E(3),","T=E(3),V8=E(8),")
r("const S=TM,ad=document.getElementById('ad9')","if(V8)nx77(i);const S=TM,ad=document.getElementById('ad9')")
i=s.rfind('</style>',0,s.find('<div id="dash"') if '<div id="dash"' in s else len(s));assert i>0;s=s[:i]+C+s[i:]
open(sys.argv[2],'w').write(s)
