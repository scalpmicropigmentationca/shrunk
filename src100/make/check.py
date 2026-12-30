import songs,synth
from collections import defaultdict
NM='C C# D Eb E F F# G Ab A Bb B'.split()
class Rec(synth.Mix):
    def note(s,inst,m,beat,d,v,pan=0,wet=.2):s.L.append((inst,m,beat,d))
    def drum(s,*a,**k):pass
    def out(s,*a,**k):return s
    def __init__(s,*a):s.L=[];s.bt=a[1];s.b=60/a[0];s.bars=a[2]
songs.Mix=Rec;ch=songs.ch;log={}
ob=songs.bass
def bass(M,cs,a,*k,**q):
    M.ch=getattr(M,'ch',{});[M.ch.__setitem__(a+i,c) for i,c in enumerate(cs)];ob(M,cs,a,*k,**q)
songs.bass=bass;om=songs.mel
def mel(M,inst,bars,start,root,sc,v,*a,**k):
    n=len(M.L)
    for b in bars:
        if b and len(b.split())not in(3,4,6,8,16):print('   token count',inst,b)
    om(M,inst,bars,start,root,sc,v,*a,**k)
    lo=[m for _,m,_,_ in M.L[n:]]
    for i,m,bt,d in M.L[n:]:
        if bt%(2 if M.bt==4 else 3) and d<1.4:continue
        c=M.ch[int(bt//M.bt)];r,q=ch(c);T={(r+x)%12 for x in q};p=m%12
        if p not in T and any((p-t)%12 in(1,11) for t in T) and d>=.9:print('  ',M.nm,'bar',int(bt//M.bt),'beat',bt%M.bt,inst,NM[p],'over',c,'len',d)
    if max(lo)>93 or min(lo)<40:print('   range',M.nm,inst,min(lo),max(lo))
songs.mel=mel
for k,f in songs.S.items():
    Rec.nm=k;m=f();b=sum(1 for x in m.L);print(k,round(m.b*m.bt*m.bars,1),'s',b,'notes')
