import re
OLD=open('old.html').read();s=open('base.html').read();g=open('gfx75.js').read();fl=open('fly75.js').read();j=open('game75.js').read()
tk=re.compile(r'"(?:[^"\\]|\\.)*"|[A-Za-z_$][\w$]*|\d[\w.]*|\.\d+|\S')
idt=re.compile(r'^[A-Za-z_$][\w$]*$')
M={}
def find(t,anchor):
    i=t.find(anchor);assert i>=0,anchor;return i
def align(anchor,n,back=0):
    # walk both bundles from the same landmark; same code, different short names
    a=[x for x in tk.findall(OLD[find(OLD,anchor)-back:][:n])];b=[x for x in tk.findall(s[find(s,anchor)-back:][:n+4000])]
    for x,y in zip(a[:-2],b):
        if x==y:M.setdefault(x,{}).setdefault(y,0);M[x][y]+=1;continue
        if idt.match(x) and idt.match(y):M.setdefault(x,{}).setdefault(y,0);M[x][y]+=1
        else:break
for a,n in [('pilw:()=>',9000),('a.addColorStop(0,"#7a4a9c")',5200),('ct' and '.set("#e88a9a")',5000),('gift:{c:"#8fe0dc"',1200),('bug:()=>',7000),('new mr("#7fccff",42,90)',3800),('kgirl' and 'toy.clone?',900)]:
    try:align(a,n)
    except AssertionError as e:print('no landmark',e)
def fn_after(t,pat):
    m=re.search(pat,t);assert m,pat;return m
names='Uo Bn nn Z Jt le Pe Te Oe Yt Ls Xe O P I w C u N at Bt nt $ Do Nt zt ft D ye'.split()
def rx(t,p):
    m=re.search(p,t);assert m,p;return m.group(1)
ID=r'([\w$]+)'
P={'Uo':r'function '+ID+r'\(e,t,n,i=1,s=1\)','Bn':r'let o=new '+ID+r'\(i\);o\.colorSpace','nn':r'let o=new [\w$]+\(i\);o\.colorSpace='+ID,'Z':r'let r=new '+ID+r'\(new [\w$]+\(64,32\)','le':r'new '+ID+r'\(64,32\)','Jt':r'new [\w$]+\(64,32\),new '+ID,
'Pe':r'new '+ID+r'\(1\.56,\.16,1\.42,3,\.07\)','Te':r'new '+ID+r'\(1\.35,24,18\)','O':r'\b'+ID+r'\.toy=[\w$]+\(\)','Xe':r'\.toy\.clone\?'+ID+r'\(','I':r'pilw:\(\)=>'+ID+r'\(','Nt':r'Object\.assign\('+ID+r',\{pilw:','Do':r'pilY:\(\)=>[\w$]+\('+ID+r'\(','Bt':r'vhrt:\(\)=>[\w$]+\(\['+ID+r'\(','nt':r'function '+ID+r'\(e,t,n=\[0,0,0\],i=\[1,1,1\],s=\[0,0,0\]\)','P':r'[,; ]'+ID+r'=Math\.PI,[\w$]+=\(e,t,n\)=>new','at':r'[\w$]+\("#dcebff",\.8,\.12\),'+ID+r'\("#ffd23d"','u':r'\[-1,1\]\.map\(e=>'+ID+r'\("#fff6e6",e\*\.62,1\.5,\.1,\.13\)','w':r'\(\['+ID+r'\("#fff1dc",0,-\.55,0,15\.4','C':r'\.map\([\w$]+=>'+ID+r'\("#ff8fb8",[\w$]+\*7\.75','N':r','+ID+r'\("#fff6e6",-13,13,-17,2\.2','Ls':r'new [\w$]+\(1,22,16\),'+ID+r'=new','Yt':r'new [\w$]+\(1,15,11\),'+ID+r'=','$':r',?'+ID+r'\("#ffd23d",-\.04,\.24,e\*\.09',
'zt':r'\.children,.{0,1}|s29:\(\)=>'+ID,'ft':r'spotR:\(e,t,n\)=>\([\w$]+\.set\(e,t,n\)\.project\('+ID,'D':r'[,;]'+ID+r'\([\w$]+\.glow,[\w$]+\.x,\.06,[\w$]+\.z,3,1,2\.4','ye':r'function '+ID+r'\(e,t,n=\{\}\)\{[\w$]+\(e,t,n\),[\w$]+\(e,t,n\)','Oe':r'\("#ffffff",-\.12\).*?new '+ID+r'\(1\.02,\.72,4\)','Vr0':r'()'}
P['zt']=r's29:\(\)=>'+ID
T={n:rx(s,P[n]) for n in names};T0={n:rx(OLD,P[n]) for n in names}
bad={n:T0[n] for n in names if T0[n]!=n};assert not bad,bad
print(' '.join(f'{k}>{v}' for k,v in T.items()))
def loc(t):
    return re.sub(r'(?<![\w$.#])('+'|'.join(map(re.escape,sorted(names,key=len,reverse=True)))+r')(?![\w$])',lambda m:'K75.'+m.group(1),t)
def code(t):
    # never touch text inside quotes
    return ''.join(p if i%2 else loc(p) for i,p in enumerate(re.split(r'("(?:[^"\\]|\\.)*")',t)))
KK='var K75={'+','.join(f'get {n}(){{return {T[n]}}}' for n in names)+f',set Yt(v){{{T["Yt"]}=v}}}};'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def rr(p,f):
    global s
    assert len(re.findall(p,s))==1,(len(re.findall(p,s)),p);s=re.sub(p,f,s)
rr(r'function ([\w$]+)\(e,t,n,i,s,a\)\{(let [\w$]+=[\w$]+,[\w$]+=e\.vs,)',lambda m:KK+code(g)+f'function {m[1]}(e,t,n,i,s,a){{if(e.vs&&e.vs.kd)return R75(e,t,n,i,s,a);'+m[2])
rr(r'else if\(e\.st===7\)([\w$]+)\(i,a\);',lambda m:f'else if(e.st===7)e.vs&&e.vs.kd?B75(e,i,a):{m[1]}(i,a);')
a,b,c,d=re.search(r'([\w$]+)\(c\*1\.14,-6\.85,([\w$]+),\.5\)',s).group(0,1,2,2);r(a,f'{b}(c*1.36,-6.85,{c},.5),l.r75=c')
rr(r'function ([\w$]+)\(e,t,n,i\)\{([\w$]+)\|\|([\w$]+)\(\),([\w$]+)\(n\);let s=Math\.min\(\.05,Math\.max\(\.001,n-[\w$]+\)\);([\w$]+)=n,',lambda m:code(fl)+m[0])
m=re.search(r'let ([\w$]+)=e\.p,([\w$]+)=\1\.hit>0&&Math\.floor\(n\*14\)%2,([\w$]+)=([\w$]+)\("pl",',s);assert m
o=re.search(r'let ([\w$]+)=[\w$]+,[\w$]+=e\.sc\|\|0;\1\.sea\.position',s)[1]
s=s[:m.start()]+f'life75({o},e,n,{m[4]});'+s[m.start():]
r("['night','The Moon','','']","['moon','The Moon','Star Catchers','moon']")
r("['sport','Jupiter','Sports','']","['sport','Jupiter','Sports','sport']");r("['drive','Saturn','Driving','']","['drive','Saturn','Driving','drive']")
r("if(k==='vs')return startVs();","if(k==='vs')return startVs();if(X75[k])return start75(k);")
r("k==='night'||k==='vs'||","k==='night'||k==='vs'||X75[k]||")
r("function crew7(S){const V=S.vs,","function crew7(S){if(S.vs.kd&&S.vs.kd!=='sport')return crew75(S);const V=S.vs,")
r("function vsTick(dt){","function vsTick(dt){if(TM.vs.kd)return tick75(dt);")
r("function vsHud(x,w,h){","function vsHud(x,w,h){if(TM.vs.kd)return hud75(x,w,h);")
r("const ic7=p=>","const ic7=p=>KD75()?ic75():")
rr(r"s\.hidden=!!j&&!two;const f=vF",lambda m:"s.hidden=!!j&&!two||!!V.kd;const f=vF")
i=s.index('again7=()=>');print(s[i:i+700])
r("['moon','The Moon','Star Catchers','moon']","['night','The Moon','Star Catchers','moon']")
r("const S=TM,V=S?.vs;if(!V)return;for(const p of V.f){p.tm=1-p.tm;p.gg=0}","const S=TM,V=S?.vs;if(!V)return;if(V.kd)return again75();for(const p of V.f){p.tm=1-p.tm;p.gg=0}")
r("space7=()=>{const l=TM.st===10;poster();TM.hub=1;sat9=l?6:4;","space7=()=>{const l=TM.st===10,k75=KD75();poster();TM.hub=1;sat9=k75?SP9.findIndex(q=>q[3]===k75):l?6:4;")
k="// ======== TUCKED IN: a cozy room"
r(k,j+k)
open('index.html','w').write(s)
import os
for f in os.listdir('.'):
    if f.startswith('chk'):os.remove(f)
for i,m in enumerate(re.findall(r'<script[^>]*>(.*?)</script>',s,re.S)):open(f'chk{i}.js','w').write(m)
