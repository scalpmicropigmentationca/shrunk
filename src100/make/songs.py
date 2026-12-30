# sixteen original tunes for Kidmade. Degrees 1-7 in the key, ' up an octave, , down. - holds, . rests. One string is one bar.
import numpy as np,sys,subprocess
from synth import *
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10];DOR=[0,2,3,5,7,9,10]
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'M':(0,4,7,11),'n':(0,3,7,10),'s':(0,5,7),'9':(0,4,7,14)}
R0={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11,'Eb':3,'Bb':10,'Ab':8}
def ch(c):
    r=c[:2] if c[:2] in R0 else c[0];return R0[r],Q[c[len(r):]]
def deg(tok,root,sc):
    a=0
    if tok[0] in'#b':a=1 if tok[0]=='#' else -1;tok=tok[1:]
    d=int(tok[0])-1;o=tok.count("'")-tok.count(',');return root+sc[d]+12*o+a
def mel(M,inst,bars,start,root,sc,v,pan=0,wet=.25,leg=1):
    for i,b in enumerate(bars):
        if not b:continue
        tk=b.split();st=M.bt/len(tk);j=0
        while j<len(tk):
            if tk[j] in'.-':j+=1;continue
            k=j+1
            while k<len(tk) and tk[k]=='-':k+=1
            for x in tk[j].split('+'):M.note(inst,deg(x,root,sc),(start+i)*M.bt+j*st,(k-j)*st*leg,v*(1.08 if j==0 else 1),pan,wet)
            j=k
def drums(M,pat,a,b,v=1,sw=0):
    for bar in range(a,b):
        for k,(p,g) in pat.items():
            n=len(p);st=M.bt/n
            for j,c in enumerate(p):
                if c=='.':continue
                M.drum(k[0],bar*M.bt+j*st+(sw*st if j%2 else 0),g*v*(1 if c=='x' else .5 if c=='o' else 1.3),{'h':.3,'H':.3,'x':-.35,'j':.4,'w':-.4,'W':.35,'c':.1,'t':-.25,'T':.2,'g':-.3}.get(k[0],0),{'c':.25,'s':.18,'C':.3,'w':.25,'W':.25,'T':.2,'K':.12}.get(k[0],.06))
def fill(M,bar,ks='ttTT',v=.5):
    for j,k in enumerate(ks):M.drum(k,(bar+1)*M.bt-len(ks)*.25+j*.25,v*(.75+.1*j),(-.3,.3)[j%2],.2)
def bass(M,cs,a,pat,inst='bass',v=.5,lo=36):
    # pat: tokens per bar: r root, 5 fifth, 8 octave, 3 third, . rest, - hold
    for i,c in enumerate(cs):
        r,q=ch(c);m=lo+r;m-=12 if m>lo+8 else 0;tk=pat.split();st=M.bt/len(tk);j=0
        while j<len(tk):
            if tk[j] in'.-':j+=1;continue
            k=j+1
            while k<len(tk) and tk[k]=='-':k+=1
            M.note(inst,m+{'r':0,'5':7,'8':12,'3':q[1],'4':5,'6':9,'7':10}[tk[j]],(a+i)*M.bt+j*st,(k-j)*st,v,0,.04);j=k
def comp(M,cs,a,pat,inst,v,oct=60,pan=0,wet=.2,strum=.012):
    for i,c in enumerate(cs):
        r,q=ch(c);ns=sorted(((r+x-(oct%12)+3)%12)+oct-3 for x in q);tk=pat.split();st=M.bt/len(tk);j=0
        while j<len(tk):
            if tk[j] in'.-':j+=1;continue
            k=j+1
            while k<len(tk) and tk[k]=='-':k+=1
            for z,m in enumerate(ns if tk[j]!='u' else ns[::-1]):M.note(inst,m,(a+i)*M.bt+j*st+z*strum/M.b,(k-j)*st,v*(1 if tk[j]=='x' else .65),pan+(z-1)*.12,wet)
            j=k
def arp(M,cs,a,pat,inst,v,oct=60,pan=0,wet=.3):
    for i,c in enumerate(cs):
        r,q=ch(c);ns=sorted(((r+x-(oct%12)+3)%12)+oct-3 for x in q);ns=ns+[n+12 for n in ns];tk=pat.split();st=M.bt/len(tk)
        for j,t in enumerate(tk):
            if t!='.':M.note(inst,ns[int(t)%len(ns)],(a+i)*M.bt+j*st,st*1.5,v,pan+(int(t)-2)*.08,wet)
S={}
def song(f):S[f.__name__]=f;return f

@song
def hub():# drifting between knitted planets
    M=Mix(88,4,16);A=['CM','Am','FM','G'];B=['F','G','Em','Am','F','G','C','G'];p=A*2+B
    comp(M,p,0,'x - - - - - - -','pad',.2,55,0,.5);bass(M,p,0,'r - - - - - 5 -','sub',.3)
    arp(M,p,0,'0 2 4 2 3 1 4 2','kalimba',.17,60,-.3,.45)
    mel(M,'box',["5 - 3' - 2' - 7 -","1' - - - 5 - 6 -","1' - 6 - 5 - 3 -","2 - 3 - 5 - - -","5 - 3' - 2' - 5' -","3' - - - 1' - 2' -","1' - 6 - 1' - 3' -","2' - - - - - . ."],0,72,MAJ,.27,.2,.55)
    mel(M,'flute',["4 - - 5 6 - 1' -","7 - - 6 5 - 2 -","3 - - 5 7 - 5 -","6 - - - - - 5 6","4 - - 5 6 - 1' -","2' - - 1' 7 - 5 -","1' - - - - - - -","7 - 5 - 2 - - -"],8,72,MAJ,.2,-.1,.5)
    drums(M,{'k':('x.......x.......',.32),'x':('o.o.o.o.o.o.o.o.',.16)},4,16);drums(M,{'b':('....x.......x...',.16)},8,16);drums(M,{'g':('x...............',.12)},0,16);return M.out(2.6,1.2)
@song
def fly():# up, up, over the clouds
    M=Mix(138,4,24);A=['C','G','Am','F'];B=['F','G','Em','Am','F','G','C','C'];p=A*2+B+A*2
    comp(M,p,0,'x - - - - - - -','str',.13,60,0,.35);bass(M,p,0,'r . r r 8 . r 5','bass',.42)
    arp(M,p,0,'0 1 2 3 4 3 2 1 0 1 2 3 4 3 2 1','stac',.1,60,.3,.2)
    m=["1' - - 5 - - 3' -","2' - - 7 - - 5 -","1' - - 3' - - 5' -","4' - 3' - 1' - - -","1' - - 5 - - 3' -","2' - - 5' - - 4' 3'","3' - 1' - 6 - 1' -","2' - - - 1' - - -"]
    mel(M,'lead',m,0,67-7,MAJ,.24,.05,.3);mel(M,'brass',["4 - 4 5 6 - - -","5 - 5 6 7 - - -","7 - 6 5 3 - 5 -","6 - - - . . 5 6","4 - 4 5 6 - 1' -","2' - 1' 7 5 - 7 -","1' - - - 5 - 3 -","1 - - - . . . ."],8,60,MAJ,.24,-.1,.3)
    mel(M,'lead',m,16,60,MAJ,.24,.05,.3);mel(M,'bell',m,16,72,MAJ,.1,.3,.4)
    drums(M,{'k':('x...x...x...x...',.5),'s':('....x.......x...',.3),'h':('..x...x...x...x.',.26),'j':('x.x.x.x.x.x.x.x.',.1)},0,24);
    for b in(7,15,23):fill(M,b)
    drums(M,{'C':('x...............',.3)},0,1);drums(M,{'C':('x...............',.3)},8,9);drums(M,{'C':('x...............',.3)},16,17);return M.out(1.6)
@song
def seek():# tippy toes
    M=Mix(112,4,16);p=['Am','Am','Dm','Em','Am','Am','F','E']+['Dm','Am','Dm','E','F','C','Dm','E']
    bass(M,p,0,'r . . . 5 . . .','pizz',.6,45);comp(M,p,0,'. . x . . . x .','pizz',.26,60,.3,.3,0)
    mel(M,'clar',["1 . 3 . 5 . . 4","3 . 2 . 1 . . .","4 . 6 . 1' . . 6","5 . . 4 3 . 2 .","1 . 3 . 5 . . 4","3 . 5 . 1' . . .","6 - 5 4 3 - 1 -","2 . #7, . 2 . . ."],0,57,MIN,.3,-.15,.3)
    mel(M,'marimba',["4 . 4 6 1' . 6 .","5 . 3 . 1 . . .","4 . 4 6 1' . 2' .","7 . 5 . . . 3 5","6 . 6 1' 3' . 1' .","5 . 3 . 5 . . .","4 . 6 . 4 . 2 .","2 . . #7, 2 . . ."],8,69,MIN,.3,.15,.3)
    drums(M,{'w':('x...x...x...x...',.16),'W':('......x.......x.',.16),'x':('..x...x...x...x.',.18)},0,16);drums(M,{'k':('x.........x.....',.35),'b':('........x.......',.2)},8,16);return M.out(1.7)
@song
def adv():# the big adventure, bouncing along
    M=Mix(124,4,24);A=['C','C','F','G','C','Am','F','G'];B=['Am','F','C','G','Am','F','G','G'];p=A+B+A
    bass(M,p,0,'r . 5 . r . 5 .','tuba',.36);comp(M,p,0,'. x . x . x . u','uke',.24,60,-.3,.15)
    m=["5 - 3 5 1' - - 5","6 - 5 3 5 - - -","4 - 6 1' 4' - 3' 1'","5 - 7 2' 2' - - -","5 - 3 5 1' - - 2'","3' - 1' 6 1' - - -","6 - 1' - 4' - 3' 1'","7 - 1' - 2' - 5 -"]
    mel(M,'marimba',m,0,72,MAJ,.36,.12,.25);mel(M,'whis',m,16,72,MAJ,.24,-.05,.35);mel(M,'marimba',m,16,72,MAJ,.24,.2,.25)
    mel(M,'str',["1' - - - 3' - 2' -","1' - - - 6 - - -","5 - - - 1' - 3' -","2' - - - - - 7 -","1' - - - 3' - 5' -","4' - 3' - 1' - 6 -","7 - - - 2' - - -","5' - 4' - 2' - 7 -"],8,60,MAJ,.24,0,.35);arp(M,p[8:16],8,'0 2 4 3 2 4 3 2','kalimba',.14,72,.35)
    drums(M,{'k':('x.......x.......',.48),'c':('....x.......x...',.24),'x':('x.o.x.o.x.o.x.o.',.2),'w':('......x...x.....',.1)},0,24);drums(M,{'j':('..x...x...x...x.',.12),'T':('x...............',.3)},8,24)
    for b in(7,15,23):fill(M,b,'tTtT',.45)
    return M.out(1.5)
@song
def moon():# catching stars before bed
    M=Mix(92,4,16);A=['FM','Em','Am','C'];p=['FM','G','Em','Am','FM','G','C','C','Dm','Em','F','C','Dm','Em','F','G']
    comp(M,p,0,'x - - - - - - -','pad',.19,55,0,.55);bass(M,p,0,'r - - 5 - - 8 -','sub',.28);arp(M,p,0,'4 . 2 . 3 . 5 .','box',.13,72,.35,.6)
    mel(M,'kalimba',["3' - 1' 5 - - 6 -","5 - 2' - 7 - - -","5 - 7 3' - - 2' -","1' - - - 5 - 6 -","3' - 1' 5 - - 6 -","5 - 2' - 5' - 4' -","3' - - - 1' - - -",". . . . 5 - 1' -"],0,72,MAJ,.36,-.1,.5)
    mel(M,'flute',["2' - - 1' 6 - - -","7 - - 5 3 - - -","6 - 1' - 4' - 3' -","3' - - - - - - -","2' - - 1' 6 - 4 -","3 - 5 - 7 - 2' -","1' - - - 6 - 1' -","2' - - - 5 - - -"],8,72,MAJ,.18,.1,.5)
    drums(M,{'k':('x.......o.......',.3),'b':('....x.......x...',.17),'x':('..o...o...o...o.',.15)},2,16);drums(M,{'g':('........x.......',.1)},0,16);return M.out(2.8,1.25)
@song
def versus():# pillow fight!
    M=Mix(152,4,24);A=['Am','Am','F','G'];B=['F','G','Am','Am','F','G','E','E'];p=A*2+B+A*2
    bass(M,p,0,'r r . r r . r 8','funk',.4);comp(M,p,0,'x . . x . . x .','brass',.13,57,-.2,.2,0)
    m=["1 . 1 3 . 5 . 4","3 . 1 . 5, . 1 .","6, . 1 3 . 6 . 5","5 . 4 . 2 . 7, .","1 . 1 3 . 5 . 4","3 . 5 . 1' . 7 .","6 . 6 5 . 3 . 5","5 - 4 - 2 - . ."]
    mel(M,'toy8',m,0,69,MIN,.2,.2,.18);mel(M,'brass',m,16,57,MIN,.24,.05,.2);mel(M,'toy8',m,16,69,MIN,.15,.25,.18)
    mel(M,'brass',["1' - - 6 - - 3 -","2' - - 7 - - 5 -","1' - 7 1' 3' - - -","1' - - - . . 7 1'","1' - - 6 - - 3' -","2' - - 7 - - 2' -","5 - - #7 - - 2' -","#7 - - - . . . ."],8,57,MIN,.24,-.05,.25)
    drums(M,{'k':('x..x..x.x..x....',.5),'s':('....x.......x..o',.34),'h':('x.x.x.x.x.x.x.x.',.22),'c':('............x...',.14)},0,24)
    for b in(3,7,15,19,23):fill(M,b,'ttTT',.5)
    drums(M,{'C':('x...............',.3)},0,1);drums(M,{'C':('x...............',.3)},8,9);drums(M,{'C':('x...............',.3)},16,17);return M.out(1.1,.8)
@song
def boss():# somebody BIG is stomping, and he is a bit silly
    M=Mix(144,4,16);p=['Am','Am','Bb','Am','Am','F','E','E']+['Dm','Dm','Am','Am','F','Dm','E','E']
    bass(M,p,0,'r . r . 5 . r .','tuba',.5);comp(M,p,0,'. x . x . x . x','stac',.16,57,.25,.2,0)
    mel(M,'brass',["1 - - 1 3 - 1 -","5 - - #4 5 - . .","b2 - - b2 4 - b2 -","1 - 5, - 1 - . .","1' - - 7 5 - 3 -","6 - 5 - 4 - 3 -","2 - - 3 2 - #7, -","5, - 5, 5, 5, - . ."],0,57,MIN,.36,-.05,.25)
    mel(M,'str',["4' - - 1' 6 - 1' -","4' - 3' - 2' - 1' -","3' - - 1' 5 - 1' -","3' - 2' - 1' - 7 -","6 - 1' - 3' - 1' -","4' - 3' - 2' - 1' -","#7 - 2' - 5' - 2' -","5' - - - . . . ."],8,69,MIN,.25,.1,.3);mel(M,'clar',["1 . 1 . . . . .","","3 . 1 . . . . .","","6 . 1 . . . . .","","5 5 5 . 5 . . ."],8,45,MIN,.3,-.2,.2)
    drums(M,{'K':('x.......x..x....',.5),'s':('....x.......x...',.3),'T':('x.x...x.x.x...x.',.24),'h':('..x...x...x...x.',.2)},0,16)
    for b in(3,7,11,15):fill(M,b,'TTTT',.55)
    drums(M,{'C':('x...............',.35)},0,1);drums(M,{'C':('x...............',.35)},8,9);return M.out(1.5)
@song
def puzzle():# thinking cap on
    M=Mix(104,4,16);p=['C','Em','F','G','C','Am','Dm','G','F','C','F','C','Dm','Am','F','G']
    bass(M,p,0,'r - . . 5 - . .','bass',.32);arp(M,p,0,'0 . 2 3 . 2 4 .','pizz',.3,60,-.3,.3)
    mel(M,'kalimba',["3' - 5 - 1' 2' 3' -","2' - 7 - 5 - - -","1' - 6 - 4 5 6 -","5 - 2' - 7 - - -","3' - 5 - 1' 2' 3' -","5' - 3' - 1' - - -","4' - 2' - 6 - 4' -","3' - 2' - 7 - 5 -"],0,60,MAJ,.4,.1,.35)
    mel(M,'whis',["6 - - 1' 4' - 3' -","3' - - - 5 - - -","6 - - 1' 4' - 5' -","3' - - - . . . .","2' - - 4' 6' - 5' 4'","3' - 1' - 6 - - -","4' - 3' - 1' - 6 -","7 - 2' - 5 - - -"],8,60,MAJ,.24,-.05,.35);arp(M,p[8:],8,'5 . . 4 . . 3 .','box',.1,72,.35,.5)
    drums(M,{'k':('x.....o.x.......',.34),'c':('....x.......x...',.13),'x':('o.x.o.x.o.x.o.x.',.18),'w':('..........x..x..',.09)},0,16);return M.out(1.6)
@song
def arcade():# nibble, nibble, zoom
    M=Mix(142,4,24);A=['C','Am','F','G'];B=['Am','Em','F','C','Dm','Am','F','G'];p=A*2+B+A*2
    bass(M,p,0,'r . 8 . r . 8 8','toy8',.3,48);bass(M,p,0,'r - r - r - 5 -','bass',.28)
    m=["1' 5 3 5 1' - 2' 3'","1' - 6 3 6 - - .","6 1' 4' - 3' 1' 6 -","5 - 7 - 2' - - .","1' 5 3 5 1' - 3' 5'","6' - 5' 3' 1' - - .","4' - 3' 2' 1' - 6 -","7 - 2' - 2' - . ."]
    mel(M,'toy8',m,0,60,MAJ,.24,.12,.2);mel(M,'toy8',m,16,60,MAJ,.2,.12,.2);mel(M,'marimba',m,16,72,MAJ,.2,-.2,.2)
    mel(M,'marimba',["3' - 1' 6 - 1' 3' -","2' - 7 5 - 7 2' -","1' - 6 4 - 6 1' -","5 - - 3 5 - - -","4' - 2' 6 - 2' 4' -","3' - 1' 6 - 1' 3' -","4' 3' 2' 1' 6 - 1' -","2' - - - 5 - - -"],8,60,MAJ,.38,-.1,.25);arp(M,p[8:16],8,'0 1 2 1 3 2 1 2','toy8',.07,72,.4,.2)
    drums(M,{'k':('x...x...x...x...',.42),'c':('....x.......x...',.24),'h':('..x...x...x...x.',.24),'x':('xoxoxoxoxoxoxoxo',.11)},0,24)
    for b in(7,15,23):fill(M,b,'wWwW',.3)
    return M.out(1,.8)
@song
def sport():# the crowd is clapping along
    M=Mix(126,4,16);p=['C','C','F','F','C','C','G','G','Am','F','C','G','Am','F','G','G']
    bass(M,p,0,'r . . r . 8 . r r . . r . 5 7 8','funk',.42);comp(M,p,0,'. . x . . . x . . . x . . x . .','uke',.2,60,-.35,.12)
    mel(M,'brass',["5 . 5 . 3' - 1' .","5 . 5 . 1' - - .","6 . 6 . 4' - 1' .","6 . 1' . 6 - - .","5 . 5 . 3' - 1' .","3' . 2' . 1' - - .","7 . 2' . 5' - 4' .","2' . 7 . 5 - - ."],0,60,MAJ,.3,.05,.2)
    mel(M,'brass',["3' - - - 1' - 6 -","1' - - - . 4 6 1'","5' - - - 3' - 1' -","2' - - - . 5 7 2'","3' - - - 1' - 3' -","4' - 3' - 1' - 6 -","7 . 7 . 2' . 2' .","5' - - - . . . ."],8,60,MAJ,.28,.05,.25);mel(M,'whis',["","6' 5' 4' 3' 1' . . .","","5' 4' 2' 7 5 . . .","","","",""],8,72,MAJ,.18,.3,.3)
    drums(M,{'K':('x.....x...x.....',.42),'c':('....x..x....x..x',.3),'h':('x.xxx.xxx.xxx.xx',.18),'j':('....x.......x...',.16)},0,16);
    for b in(7,15):fill(M,b,'tttTTT',.5)
    return M.out(1.3)
@song
def lava():# climb, climb, it is right behind you
    M=Mix(148,4,16);p=['Am','Am','F','G','Am','Am','F','E','Dm','Am','Dm','Am','F','G','E','E']
    bass(M,p,0,'r r 8 r r 8 r 8','bass',.42);arp(M,p,0,'0 2 1 2 3 2 1 2 0 2 1 2 3 2 1 2','marimba',.2,57,-.3,.2)
    mel(M,'str',["1' - - - 5 - - -","3' - - 2' 1' - - -","6 - - - 1' - 3' -","2' - - - 7 - 5 -","1' - - - 5' - - -","3' - - 4' 5' - - -","6' - 5' - 3' - 1' -","2' - - - #7 - - -"],0,57,MIN,.3,.05,.3)
    mel(M,'brass',["4' - 4' - 6 - 1' -","3' - - - 1' - - -","4' - 4' - 6' - 4' -","5' - - - - - 3' -","6 - 1' - 3' - 1' -","7 - 2' - 5' - 2' -","#7 - - 2' 5' - 2' -","#7 - 7 - #7 - . ."],8,57,MIN,.26,-.05,.25)
    drums(M,{'K':('x...x...x...x...',.36),'T':('x..x..x.x..x..x.',.3),'w':('..x..x....x..x..',.13),'x':('x.x.x.x.x.x.x.x.',.2),'s':('............x...',.24)},0,16)
    for b in(3,7,11,15):fill(M,b,'tTtT',.5)
    return M.out(1.3)
@song
def sunny():# a walk outside with a sandwich
    M=Mix(108,4,20);A=['C','F','C','G','Am','F','G','C'];p=A+['F','C','Dm','G']+A
    bass(M,p,0,'r - . . 5 - . .','bass',.38);comp(M,p,0,'x . x u . u x u','uke',.27,60,-.25,.12,.018)
    m=["5 - 1' 2' 3' - 1' -","6 - 1' - 4' - 3' 2'","3' - 1' - 5 - - -","2' - 1' - 7 - 5 -","1' - 2' 3' 5' - 3' -","4' - 3' 1' 6 - 1' -","2' - 3' 2' 7 - 5 -","1' - - - . . . ."]
    mel(M,'whis',m,0,72,MAJ,.28,.08,.35);mel(M,'clar',["1' - 6 - 4 - 6 1'","5 - 1' - 3' - - -","2' - 6 - 4' - 2' -","7 - 2' - 5' - 4' 2'"],8,60,MAJ,.28,-.1,.3);mel(M,'whis',m,12,72,MAJ,.24,.08,.35);mel(M,'marimba',m,12,72,MAJ,.2,.25,.25)
    drums(M,{'k':('x.......x.......',.4),'c':('....x.......x...',.17),'x':('x.o.x.o.x.o.x.o.',.18)},0,20);drums(M,{'w':('......x.......x.',.1),'j':('....x.......x...',.1)},8,20);return M.out(1.4)
@song
def drive():# windows down
    M=Mix(116,4,16);p=['Dm','G','C','Am','Dm','G','C','C','F','G','Em','Am','F','G','C','C']
    bass(M,p,0,'r . . r . . 8 . . r . 8 7 . 5 .','funk',.46);comp(M,p,0,'. . . . x . . . . . . . x . . .','uke',.26,60,-.3,.15);comp(M,p,0,'x - - - - - - -','pad',.1,60,.1,.3)
    mel(M,'lead',["2' - 4' - 6' - 5' 4'","5' - - 4' 2' - 7 -","1' - 3' - 5' - 3' -","1' - - - . . . .","2' - 4' - 6' - 5' 4'","5' - 7' - 5' - 2' -","3' - - 2' 1' - - -",". . . . 5 6 1' 2'"],0,60,MAJ,.24,.05,.25)
    mel(M,'brass',["1' . 1' . 4' - 3' 1'","2' . 2' . 5' - - -","3' . 3' . 5' - 3' 2'","1' - - - 6 - - -","1' . 1' . 4' - 6' 4'","5' - 4' - 2' - 7 -","1' . 1' . 3' - 1' .","1' - - - . . . ."],8,60,MAJ,.24,-.1,.2)
    drums(M,{'k':('x.....x..x......',.46),'s':('....x.......x...',.32),'h':('x.x.x.x.x.x.x.x.',.22),'x':('.o.o.o.o.o.o.o.o',.13),'c':('............x...',.12)},0,16)
    for b in(7,15):fill(M,b)
    return M.out(1.2,.9)
@song
def run():# go go go
    M=Mix(160,4,24);A=['C','G','Am','F'];B=['F','G','C','Am','F','G','Am','G'];p=A*2+B+A*2
    bass(M,p,0,'r . 5 . r . 5 .','bass',.45);comp(M,p,0,'. x . x . x . x','uke',.24,60,-.3,.12)
    m=["5 1' 3' - 1' - 5 -","7 - 2' - 5' - - -","3' 1' 6 - 1' - 3' -","4' - 3' - 1' - - -","5 1' 3' - 1' - 5' -","4' - 2' - 7 - 5 -","1' 3' 6' - 5' - 3' -","4' - 2' - 1' - . ."]
    mel(M,'marimba',m,0,60,MAJ,.42,.1,.2);mel(M,'lead',m,16,60,MAJ,.18,-.05,.25);mel(M,'marimba',m,16,60,MAJ,.34,.15,.2)
    mel(M,'brass',["6 - - 1' - - 4' -","5' - - 2' - - 7 -","3' - - 1' - - 5 -","6 - 1' - 3' - - -","4' - - 1' - - 6 -","5' - - 4' - - 2' -","3' - 1' - 6 - 1' -","2' - - - 5' - - -"],8,60,MAJ,.24,0,.2)
    drums(M,{'k':('x...x...x...x...',.46),'s':('..x...x...x...x.',.2),'x':('xxxxxxxxxxxxxxxx',.14),'j':('....x.......x...',.14)},0,24)
    for b in(7,15,23):fill(M,b,'ttTT',.5)
    return M.out(1.1,.85)
@song
def blast():# cannons ready
    M=Mix(132,4,24);A=['Am','F','C','G'];B=['Dm','Am','F','E','Dm','F','G','E'];p=A*2+B+A*2
    bass(M,p,0,'r . r r . r r .','bass',.44);comp(M,p,0,'x . x x . x x .','stac',.15,57,.25,.2,0)
    m=["1 - - 1 5 - 4 3","1' - 7 5 6 - 3 -","5 - - 3 1' - 7 5","7 - 5 - 2 - - .","1 - - 1 5 - 4 3","1' - 2' 3' 1' - 6 -","5 - 5 6 7 - 1' -","2' - - - 7 - - ."]
    # tune in A minor over the C family
    mel(M,'brass',m,0,57,MIN,.32,-.05,.25);mel(M,'brass',m,16,57,MIN,.28,-.05,.25);mel(M,'str',m,16,69,MIN,.2,.15,.3)
    mel(M,'str',["4' - - - 6 - 1' -","3' - - 2' 1' - 5 -","6 - - 1' 3' - 1' -","#7 - 2' - 5' - - -","4' - - - 6' - 4' -","3' - 1' - 6 - 1' -","2' - - 7 5 - 7 -","#7 - - 2' 5' - - -"],8,57,MIN,.32,.05,.3)
    drums(M,{'K':('x.....x.x.......',.44),'s':('....x..o....x.oo',.3),'T':('x..x..x...x.x...',.26),'h':('x.x.x.x.x.x.x.x.',.17)},0,24)
    for b in(3,7,11,15,19,23):fill(M,b,'ssss' if b%8==3 else 'tTTT',.42)
    drums(M,{'C':('x...............',.32)},0,1);drums(M,{'C':('x...............',.32)},8,9);drums(M,{'C':('x...............',.32)},16,17);return M.out(1.6)
@song
def castle():# building the kingdom, brick by brick
    M=Mix(100,4,16);p=['C','G','F','C','Am','Em','F','G','C','G','Am','F','C','G','C','C']
    bass(M,p,0,'r - 5 - r - 5 -','bass',.34);arp(M,p,0,'0 2 3 4 3 2 3 2','harp',.24,60,-.3,.3)
    m=["1' - - 2' 3' - 1' -","2' - - 3' 2' - 5 -","6 - - 1' 4' - 3' 2'","3' - 1' - 5 - - -","1' - 6 - 3' - 2' 1'","7 - 5 - 3 - 5 -","6 - 1' - 4' - 3' 2'","2' - - - 5' - - -"]
    mel(M,'flute',m,0,72,MAJ,.24,.05,.35);mel(M,'brass',["5 - - 5 1' - 3' -","2' - - 1' 7 - 5 -","6 - - 1' 3' - 1' -","4' - 3' - 1' - 6 -","5 - - 1' 3' - 5' -","4' - 2' - 7 - 2' -","1' - - - 5 - 3 -","1 - - - . . . ."],8,60,MAJ,.26,.05,.3);mel(M,'flute',["","","","","5' - 3' - 1' - 3' -","2' - 5' - 4' - 2' -","1' - - - - - - -",""],8,72,MAJ,.15,.2,.4)
    drums(M,{'T':('x.......x...x...',.32),'b':('....x..o....x..o',.22),'j':('x...x...x...x...',.12)},0,16);drums(M,{'k':('x.......x.......',.32)},8,16);return M.out(1.9)
@song
def home():# slippers and cocoa, in three
    M=Mix(100,3,24);p=['C','Em','F','C','F','C','Dm','G']+['Am','Em','F','C','Dm','Am','G','G']+['C','Em','F','C','F','G','C','C']
    bass(M,p,0,'r - . . . .','bass',.34);comp(M,p,0,'. . x . x .','uke',.24,60,-.25,.2,.02)
    m=["5 - 1' - 3' -","2' - 7 - 5 -","6 - 1' - 4' -","3' - - - 1' -","6 - 4' - 3' -","5 - 3' - 1' -","2' - 1' - 6 -","7 - - - 5 -"]
    mel(M,'box',m,0,72,MAJ,.32,.15,.45);mel(M,'clar',["3' - - - 1' -","7 - - - 5 -","6 - 1' - 3' -","5 - - - - -","4' - - - 2' -","3' - 1' - 6 -","7 - 1' - 2' -","5' - 4' - 2' -"],8,60,MAJ,.26,-.05,.35);mel(M,'box',m[:5]+["7 - 2' - 5' -","1' - - - 5 -","1' - - - - -"],16,72,MAJ,.28,.15,.45)
    drums(M,{'k':('x.....',.3),'b':('..x.x.',.13),'x':('o.o.o.',.12)},8,24);return M.out(1.9)
if __name__=='__main__':
    import wave,json
    from concurrent.futures import ProcessPoolExecutor
    want=sys.argv[1:] or list(S)
    def go(k):
        y=S[k]();y=y/np.abs(y).max()*.9;pre=int(.25*SR);z=np.concatenate([y[:,-pre:],y,y[:,:pre]],1)
        # loudness: measure, set to -17, soft limit
        def wr(z,f):
            with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(z,-1,1).T*32767).astype('<i2').tobytes())
        f=f'out/{k}.wav'
        for _ in range(3):
            wr(z,f);q=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(q.rsplit('I:',1)[1].split()[0]);z=z*10**((-17-L)/20);a=np.abs(z);z=np.where(a>.7,np.sign(z)*(.7+.27*np.tanh((a-.7)/.27)),z)
        wr(z,f);subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',f,'-c:a','libmp3lame','-b:a','96k','-joint_stereo','1',f'out/m-{k}.mp3'],check=True)
        return k,y.shape[1]/SR,L
    r={}
    for k in want:
        a=go(k);r[k]=a[1];print(a,flush=True)
    json.dump(r,open('out/len.json','w'))
