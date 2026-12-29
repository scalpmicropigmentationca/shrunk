# Puts folk76.js, bay76.js (3D) and talk76.js, bayui76.js (rules) into ../index.html. Run it once, on an index.html that does not have them yet.
import re,os
d=os.path.dirname(os.path.abspath(__file__));P=os.path.join(d,'..','index.html');s=open(P).read()
names='Uo Bn nn Z Jt le Pe Te Oe Yt Ls Xe O P I w C u N at Bt nt $ Do Nt zt ft D ye'.split()
def loc(t):return re.sub(r'(?<![\w$.#])('+'|'.join(map(re.escape,sorted(names,key=len,reverse=True)))+r')(?![\w$])',lambda m:'K75.'+m.group(1),t)
def code(t):return ''.join(p if i%2 else loc(p) for i,p in enumerate(re.split(r'("(?:[^"\\]|\\.)*")',t)))
def rd(f):
    f=os.path.join(d,f);return open(f).read() if os.path.exists(f) else ''
assert '/*76<*/' not in s,'already patched'
def once(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
a='/* ---- FLYING: small living things';assert s.count(a)==1
s=s.replace(a,'/*76<*/'+code(rd('folk76.js')+rd('bay76.js')+rd('ball76.js'))+'/*>76*/'+a)
once('life75(o,e,n,l);let c=e.p','life75(o,e,n,l);folk77(o,e,n,l);let c=e.p')
exec(rd('hooks76.py'))
open(P,'w').write(s)
