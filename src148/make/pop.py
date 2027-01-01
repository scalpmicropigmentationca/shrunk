# Kidmade's second set of tunes: fast, bouncy, big drums, hooks you can hum. All our own, made from numbers. usage: pop.py outdir [names]
import numpy as np,sys,os,subprocess,json
SR=44100;rng=np.random.default_rng(7)
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10]
def deg(root,sc,d):o,i=divmod(d,7);return root+12*o+sc[i]
hz=lambda m:440*2**((m-69)/12)
def env(n,a,d,s,r):
    a=max(1,int(a*SR));r=max(1,int(r*SR));t=np.arange(n)/SR;e=s+(1-s)*np.exp(-t/d);e[:a]*=np.linspace(0,1,a)[:min(a,n)][:len(e[:a])];k=min(r,n);e[-k:]*=np.linspace(1,0,k);return e
def lp(x,f0,f1=None,k=1):
    # one-pole low pass whose corner moves from f0 to f1, twice
    n=len(x);f=np.linspace(f0,f1 if f1 else f0,n) if k==1 else f0*(f1/f0)**np.linspace(0,1,n)
    from scipy.signal import lfilter,butter,sosfilt
    if not f1:return sosfilt(butter(2,min(.95,f0/(SR/2)),output='sos'),x)
    B=512;y=np.zeros(n);zi=None
    for i in range(0,n,B):
        so=butter(2,min(.95,f[i]/(SR/2)),output='sos')
        if zi is None:zi=np.zeros((so.shape[0],2))
        y[i:i+B],zi=sosfilt(so,x[i:i+B],zi=zi)
    return y
def saw(f,n,ph=0):t=np.arange(n)/SR;p=(f*t+ph)%1;return 2*p-1-blep(p,f/SR)
def blep(p,dt):
    y=np.zeros_like(p);a=p<dt;q=p[a]/dt;y[a]=q+q-q*q-1;b=p>1-dt;q=(p[b]-1)/dt;y[b]=q*q+q+q+1;return y
def sqr(f,n,w=.5):return (saw(f,n)-saw(f,n,w))*.5
# ---- instruments: (midi, seconds) -> mono
def lead(m,d):n=int((d+.08)*SR);t=np.arange(n)/SR;f=hz(m);v=1+.004*np.sin(2*np.pi*5.5*t)*np.clip(t*5-.6,0,1);ph=np.cumsum(f*v)/SR;x=sum(((ph*q)%1*2-1) for q in(1,1.006,.995))/3+.5*np.sign(np.sin(2*np.pi*ph));return lp(x,min(9000,f*9))*env(n,.004,.35,.55,.07)
def chip(m,d):n=int((d+.04)*SR);return lp(sqr(hz(m),n,.25),7000)*env(n,.002,.18,.35,.03)
def pluck(m,d):n=int((max(d,.18)+.12)*SR);x=saw(hz(m),n)+saw(hz(m)*1.007,n,.3);return lp(x*.5,7000,500,2)*env(n,.002,.16,.0,.05)
def bell(m,d):n=int(.9*SR);t=np.arange(n)/SR;f=hz(m);return np.sin(2*np.pi*f*t+2.2*np.exp(-t*9)*np.sin(2*np.pi*f*3.01*t))*np.exp(-t*4.2)
def mari(m,d):n=int(.45*SR);t=np.arange(n)/SR;f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*8)+.5*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*24)+.2*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))
def vox(m,d):
    # a little 'da': saw through two vowel peaks
    from scipy.signal import butter,sosfilt
    n=int((d+.06)*SR);t=np.arange(n)/SR;x=saw(hz(m)*1.0,n)+.6*saw(hz(m)*1.005,n,.4);y=sum(a*sosfilt(butter(2,[f*.85/(SR/2),f*1.15/(SR/2)],'band',output='sos'),x) for f,a in((820,1.5),(1250,1.1),(2700,.5)));return y*env(n,.012,.25,.6,.06)*1.6
def stab(ms,d):n=int((d+.1)*SR);x=np.zeros(n)
def chord(ms,d,f0=1400,f1=5200):
    n=int((d+.12)*SR);L=np.zeros(n);R=np.zeros(n)
    for m in ms:
        for k,dt in enumerate((-.011,-.006,-.002,.003,.007,.012)):
            s=saw(hz(m)*(1+dt),n,rng.random());(L if k%2 else R)[:]+=s
    e=env(n,.005,.4,.6,.1);k=.09/len(ms)*2;return np.stack([lp(L,f0,f1)*e*k*2,lp(R,f0,f1)*e*k*2])
def bass(m,d,g=.6):n=int((d+.02)*SR);t=np.arange(n)/SR;f=hz(m);x=.9*np.sin(2*np.pi*f*t)+.45*lp(saw(f,n)+saw(f*1.005,n,.3),900,260);return np.tanh(x*1.5)*.8*env(n,.003,.3,.7,.02)
def slide(m,d):n=int((d+.02)*SR);t=np.arange(n)/SR;f=hz(m)*(1+.9*np.exp(-t*28));return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2.4)*.75*env(n,.002,.6,.5,.04)
# ---- drums
def kick():n=int(.34*SR);t=np.arange(n)/SR;f=48+170*np.exp(-t*34);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9.5);x[:180]+=np.linspace(.8,0,180)*rng.uniform(-1,1,180);return np.tanh(x*2.1)
def clap():
    from scipy.signal import butter,sosfilt
    n=int(.26*SR);t=np.arange(n)/SR;x=rng.normal(0,1,n);e=np.exp(-t*19)
    for d in(.011,.022):k=int(d*SR);e[:k]*=np.exp(-((np.arange(k))%int(.011*SR))/SR*160)
    return np.tanh(sosfilt(butter(2,[900/(SR/2),6500/(SR/2)],'band',output='sos'),x)*e*1.3)+.25*np.sin(2*np.pi*190*t)*np.exp(-t*32)
def hat(o=0):
    from scipy.signal import butter,sosfilt
    n=int((.22 if o else .05)*SR);t=np.arange(n)/SR;return sosfilt(butter(3,7500/(SR/2),'high',output='sos'),rng.normal(0,1,n))*np.exp(-t*(16 if o else 75))*.55
def tom(f):n=int(.28*SR);t=np.arange(n)/SR;return np.tanh(np.sin(2*np.pi*np.cumsum(f*(1+.8*np.exp(-t*22)))/SR)*np.exp(-t*10)*1.8)*.8
def riser(d):n=int(d*SR);return lp(rng.normal(0,.6,n),300,9000,2)*np.linspace(0,1,n)**2
def crash():n=int(1.5*SR);t=np.arange(n)/SR;return (rng.normal(0,1,n)-lp(rng.normal(0,1,n),3000))*np.exp(-t*3.2)*.35
class Mix:
    def __init__(s,bpm,bars):s.b=60/bpm;s.n=int(round(bars*4*s.b*SR));s.bars=bars;s.y=np.zeros((2,s.n));s.d=np.zeros((2,s.n));s.w=np.zeros((2,s.n));s.ks=[]
    def put(s,x,beat,v,pan=0,wet=0,bus='y'):
        if x.ndim==1:x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)])*1.15
        i=int(beat*s.b*SR)%s.n;k=np.arange(i,i+x.shape[1])%s.n;B=getattr(s,bus);np.add.at(B[0],k,x[0]*v);np.add.at(B[1],k,x[1]*v)
        if wet:np.add.at(s.w[0],k,x[0]*v*wet);np.add.at(s.w[1],k,x[1]*v*wet)
    def out(s,duck=.72):
        # the whole band ducks under the kick: that is the bounce
        g=np.ones(s.n);r=int(.24*SR);c=1-duck*(1-np.linspace(0,1,r)**1.6)
        for b in s.ks:i=int(b*s.b*SR)%s.n;k=np.arange(i,i+r)%s.n;g[k]=np.minimum(g[k],c)
        # room: a few echoes and a soft tail, wrapped round so it loops
        d1=int(.75*s.b*SR);W=s.w;e=np.zeros_like(W)
        for j,a in enumerate((.5,.28,.15,.08)):e+=a*np.roll(W[::-1] if j%2 else W,d1*(j+1),axis=1)
        ir=rng.normal(0,1,(2,int(1.1*SR)))*np.exp(-np.arange(int(1.1*SR))/SR*5.2);F=np.fft.rfft(W,axis=1);h=np.zeros_like(W);h[:,:ir.shape[1]]=ir[:,:s.n];e+=np.fft.irfft(F*np.fft.rfft(h,axis=1),s.n,axis=1)*.018
        y=(s.y+e)*g+s.d;return np.tanh(y*1.25)
K=[kick(),clap(),hat(0),hat(1),tom(110),tom(160),tom(220)]
# ---- a song: tempo, root, scale, chords (one per bar, degrees), hook (bars of 'degree:length in 16ths', '.' rests), what it sounds like
def song(bpm,root,sc,ch,hook,hook2,ld='lead',ar='pluck',bs='off',kick4=1,cowbell=0,half=0):
    bars=24;M=Mix(bpm,bars);ins={'lead':(lead,.40),'chip':(chip,.42),'bell':(bell,.5),'mari':(mari,.8),'vox':(vox,.8),'pluck':(pluck,.5)}
    C=lambda b:ch[b%len(ch)]
    def mel(H,b0,I,v,o=0,pan=0,wet=.35):
        f,g=ins[I]
        for i,h in enumerate(H):
            t=0
            for q in h.split():
                p,_,l=q.partition(':');l=int(l or 2)
                if p!='.':
                    # long notes and notes on the heavy beats always belong to the chord under them
                    p=int(p);c=C(b0+i)
                    if (t%8==0 or l>=4) and (p-c)%7 not in(0,2,4):p=min((p+k for k in(-1,1,-2,2) if (p+k-c)%7 in(0,2,4)),key=lambda x:abs(x-p))
                    M.put(f(deg(root+o,sc,p),l*M.b/4*.92),(b0+i)*4+t/4,g*v,pan,wet)
                t+=l
            assert t==16,(h,t)
    dropA=range(8,16);dropB=range(16,24)
    for b in range(bars):
        c=C(b);r=deg(root-24,sc,c);r+=12 if r<33 else 0;tri=[deg(root-12,sc,c+k) for k in(0,2,4)]+[deg(root,sc,c)];full=b>=8 or b>=4
        # drums
        if b>=4:
            pat=[0,4,8,12] if kick4 else ([0,6,10] if b%2==0 else [0,3,8,10]);
            if half:pat=[0,7,10]
            if b in(7,15):pat=pat[:2]
            for k in pat:M.put(K[0],b*4+k/4,.47,0,0,'d');M.ks.append(b*4+k/4)
            for k in([8] if half else [4,12]):M.put(K[1],b*4+k/4,.4,0,.12,'d')
        else:
            for k in(0,8):M.put(K[0],b*4+k/4,.4,0,0,'d');M.ks.append(b*4+k/4)
        if b>=2:
            for k in range(16):
                if k%4==2:M.put(K[3 if b>=8 else 2],b*4+k/4,.34,.25)
                elif b>=4 and (k%2==0 or(b>=8 and k in(3,7,11,15) and rng.random()<.7)):M.put(K[2],b*4+k/4,.16+.06*(k%4==0),-.2)
        if b in(7,15,23):
            for j,(k,d) in enumerate(((8,6),(10,6),(11,5),(12,5),(13,5),(14,4),(15,4))):M.put(K[d],b*4+k/4,.42+.03*j,(j-3)*.15,0,'d')
        if b in(3,7,15):M.put(riser(4*M.b),b*4,.13,0)
        if b in(8,16):M.put(crash(),b*4,.4)
        # bass
        if b>=4:
            st={'off':[(2,2),(6,2),(10,2),(14,2)],'run':[(k,1.6) for k in(0,2,3,6,8,10,11,14)],'hop':[(0,3),(3,3),(6,2),(8,3),(11,3),(14,2)],'long':[(0,6),(6,4),(10,6)],'oct':[(k,1.7) for k in range(0,16,2)]}[bs]
            for j,(k,l) in enumerate(st):
                m=r+(12 if bs=='oct' and j%2 else 0)+(deg(0,sc,4) if bs=='hop' and j in(2,5) else 0);M.put((slide if half else bass)(m,l*M.b/4),b*4+k/4,.27 if b>=8 else .24)
        # chords: short stabs on the off beats in the drops, soft and long before
        if b>=8:
            for k,l in((0,3),(3,3),(6,2),(10,2),(12,3)) if b%2==0 else ((0,3),(3,3),(6,4),(12,2),(14,2)):M.put(chord(tri,l*M.b/4*.8),b*4+k/4,.72,0,.25)
        elif b<8:M.put(chord(tri,3.8*M.b,300 if b<4 else 500,1500 if b<4 else 4200),b*4,.42,0,.3)
        # a quick sparkling run of notes
        if b>=2:
            o=[0,2,4,7,4,2,7,4,0,2,4,7,9,7,4,2]
            for k in range(0,16,1 if b>=16 else 2):M.put(ins[ar][0](deg(root,sc,c+o[k]),M.b/4),b*4+k/4,ins[ar][1]*.34,.45 if k%2 else -.45,.4)
        if cowbell and b>=8:
            for k in(0,3,6,8,11,14):M.put(chip(root+12,.06),b*4+k/4,.05,.3)
    mel(hook[:4],0,'bell',.55,0,0,.6);mel(hook[:4],4,'mari' if ld!='mari' else 'bell',.8,0,0,.4)
    mel(hook,8,ld,1,0);mel(hook,8,'bell',.35,12,.3,.5);mel(hook2,16,ld,1,0);mel(hook2,16,'chip' if ld!='chip' else 'vox',.4,0,-.3);mel(hook2[:8],16,'bell',.4,12,.3,.5)
    return M
H=lambda s:[q.strip() for q in s.strip().split('/')]
S={}
S['hub']=lambda:song(128,60,MAJ,[0,4,5,3],H("4:3 4:3 7:2 8:2 7:2 4:4 / 6:3 6:3 8:2 8:4 6:4 / 7:3 7:3 9:2 8:2 7:2 4:4 / 5:3 4:3 2:2 4:4 .:4 / 4:3 4:3 7:2 8:2 7:2 4:4 / 6:3 6:3 8:2 10:4 8:4 / 9:3 8:3 7:2 8:4 4:4 / 7:6 .:2 4:2 6:2 7:4"),H("9:2 9:1 9:3 7:2 9:4 11:4 / 8:2 8:1 8:3 6:2 8:8 / 7:2 7:1 7:3 4:2 7:4 9:4 / 8:3 7:3 5:2 4:8 / 9:2 9:1 9:3 7:2 9:4 11:4 / 8:2 8:1 8:3 6:2 8:4 10:4 / 11:3 9:3 7:2 9:3 7:3 4:2 / 7:8 .:8"),'lead')
S['adv']=lambda:song(132,62,MIN,[0,5,2,6],H("0:3 2:3 4:2 7:4 4:4 / 5:3 4:3 2:2 5:4 7:4 / 4:3 6:3 8:2 9:4 8:4 / 6:3 8:3 6:2 4:4 .:4 / 0:3 2:3 4:2 7:4 9:4 / 5:3 7:3 9:2 12:4 9:4 / 11:3 9:3 8:2 9:4 6:4 / 8:6 6:2 4:4 .:4"),H("7:2 7:2 .:2 7:2 9:4 11:4 / 9:2 9:2 .:2 7:2 5:8 / 9:2 9:2 .:2 8:2 6:4 9:4 / 8:3 9:3 8:2 6:8 / 7:2 7:2 .:2 7:2 9:4 11:4 / 12:3 11:3 9:2 7:8 / 11:3 9:3 8:2 9:4 11:4 / 7:8 .:8"),'lead','pluck','run')
S['sunny']=lambda:song(124,65,MAJ,[0,3,4,3],H("2:2 4:2 4:2 2:2 7:4 4:4 / 5:2 7:2 7:2 5:2 7:8 / 8:2 6:2 4:2 6:2 8:4 6:4 / 7:2 5:2 3:2 5:2 7:4 .:4 / 2:2 4:2 4:2 2:2 7:4 9:4 / 10:2 9:2 7:2 5:2 7:8 / 8:3 8:3 6:2 8:4 11:4 / 9:3 7:3 5:2 7:4 .:4"),H("9:3 9:3 9:2 7:2 9:2 11:4 / 10:3 10:3 9:2 7:8 / 8:3 8:3 8:2 6:2 8:2 11:4 / 9:3 7:3 5:2 7:8 / 9:3 9:3 9:2 7:2 9:2 11:4 / 10:3 12:3 10:2 9:4 7:4 / 8:2 9:2 11:2 9:2 8:4 6:4 / 7:8 .:8"),'vox','mari','hop')
S['run']=lambda:song(150,64,MIN,[0,3,5,6],H("7:2 7:2 7:2 9:2 7:2 4:2 7:4 / 5:2 7:2 7:2 9:2 10:4 7:4 / 9:2 9:2 9:2 7:2 5:2 7:2 9:4 / 8:2 8:2 6:2 8:2 10:4 .:4 / 7:2 7:2 7:2 9:2 7:2 4:2 7:4 / 10:2 9:2 7:2 5:2 7:8 / 12:2 11:2 9:2 7:2 9:4 5:4 / 8:4 10:4 11:4 .:4"),H("11:3 9:3 7:2 9:2 7:2 4:4 / 10:3 9:3 7:2 5:8 / 12:3 11:3 9:2 7:2 9:2 12:4 / 13:3 11:3 10:2 8:8 / 11:3 9:3 7:2 9:2 7:2 4:4 / 10:3 9:3 7:2 10:4 12:4 / 14:3 12:3 11:2 9:4 7:4 / 8:4 6:4 7:4 .:4"),'chip','pluck','oct')
S['castle']=lambda:song(118,67,MAJ,[0,5,3,4],H("0:4 4:3 4:1 7:4 4:4 / 5:4 7:3 5:1 9:4 7:4 / 7:4 5:3 7:1 10:4 9:4 / 8:4 6:3 4:1 8:4 .:4 / 0:4 4:3 4:1 7:4 9:4 / 9:4 7:3 5:1 7:4 9:4 / 10:3 9:3 7:2 5:4 7:4 / 8:6 6:2 4:4 .:4"),H("7:2 7:1 7:1 11:4 9:4 7:4 / 9:2 9:1 9:1 7:4 5:8 / 10:2 10:1 10:1 12:4 10:4 7:4 / 8:3 9:3 8:2 6:8 / 7:2 7:1 7:1 11:4 9:4 11:4 / 12:3 11:3 9:2 7:8 / 10:3 9:3 7:2 9:4 8:4 / 7:8 .:8"),'lead','bell','off')
S['puzzle']=lambda:song(112,60,MAJ,[0,5,1,4],H("4:2 .:2 7:2 .:2 9:2 7:2 4:4 / 5:2 .:2 7:2 .:2 9:2 7:2 5:4 / 3:2 .:2 5:2 .:2 8:2 5:2 3:4 / 4:2 .:2 6:2 .:2 8:4 .:4 / 4:2 .:2 7:2 .:2 9:2 7:2 11:4 / 9:2 .:2 7:2 .:2 5:2 7:2 9:4 / 8:2 9:2 10:2 8:2 5:4 8:4 / 6:2 8:2 6:2 4:2 6:4 .:4"),H("9:1 9:1 .:2 7:2 9:2 11:4 9:4 / 9:1 9:1 .:2 7:2 5:2 7:8 / 8:1 8:1 .:2 10:2 8:2 5:4 8:4 / 8:2 6:2 4:2 6:2 8:8 / 9:1 9:1 .:2 7:2 9:2 11:4 14:4 / 12:2 11:2 9:2 7:2 9:8 / 10:2 8:2 5:2 8:2 10:4 8:4 / 8:4 6:4 7:4 .:4"),'mari','pluck','hop')
S['arcade']=lambda:song(140,62,MAJ,[0,4,5,3],H("7:1 7:1 .:2 4:2 7:2 9:2 11:2 9:4 / 8:1 8:1 .:2 6:2 8:2 11:4 8:4 / 9:1 9:1 .:2 7:2 9:2 12:2 11:2 9:4 / 7:2 5:2 3:2 5:2 7:4 .:4 / 7:1 7:1 .:2 4:2 7:2 9:2 11:2 14:4 / 13:1 13:1 .:2 11:2 8:2 11:8 / 12:2 11:2 9:2 7:2 9:2 11:2 12:4 / 10:2 9:2 7:2 5:2 7:4 .:4"),H("14:2 11:2 9:2 11:2 14:2 11:2 9:4 / 13:2 11:2 8:2 11:2 13:8 / 12:2 9:2 7:2 9:2 12:2 11:2 9:4 / 10:2 7:2 5:2 7:2 10:8 / 14:2 11:2 9:2 11:2 14:2 11:2 16:4 / 15:2 13:2 11:2 8:2 11:8 / 12:3 11:3 9:2 7:4 9:4 / 10:2 9:2 7:4 7:4 .:4"),'chip','chip','oct')
S['boss']=lambda:song(144,57,MIN,[0,0,5,6],H("0:2 0:1 0:1 3:2 0:2 4:2 3:2 2:4 / 0:2 0:1 0:1 3:2 0:2 7:4 4:4 / 5:2 5:1 5:1 7:2 5:2 9:2 7:2 5:4 / 6:2 6:1 6:1 8:2 6:2 10:4 .:4 / 7:2 7:1 7:1 9:2 7:2 11:2 10:2 9:4 / 7:2 4:2 7:2 9:2 11:4 7:4 / 12:2 11:2 9:2 7:2 9:4 5:4 / 8:2 10:2 11:2 13:2 11:4 .:4"),H("7:3 7:3 7:2 9:3 7:3 4:2 / 7:3 7:3 9:2 11:8 / 12:3 12:3 11:2 9:3 7:3 5:2 / 8:3 8:3 10:2 13:8 / 14:3 14:3 11:2 9:3 11:3 7:2 / 9:3 7:3 4:2 7:8 / 12:2 11:2 9:2 11:2 12:4 14:4 / 13:4 11:4 10:4 .:4"),'lead','chip','run',1,1)
S['sport']=lambda:song(130,65,MAJ,[0,3,5,4],H("4:2 4:2 7:4 4:2 4:2 7:4 / 5:2 5:2 7:4 10:4 7:4 / 9:2 9:2 7:4 9:2 9:2 12:4 / 11:3 9:3 8:2 6:4 .:4 / 4:2 4:2 7:4 4:2 4:2 9:4 / 10:2 9:2 7:4 5:4 7:4 / 9:2 11:2 12:4 11:2 9:2 7:4 / 8:3 8:3 9:2 11:4 .:4"),H("11:4 9:2 7:2 9:4 7:4 / 10:4 9:2 7:2 5:8 / 12:4 11:2 9:2 7:4 9:4 / 11:3 9:3 8:2 6:8 / 11:4 9:2 7:2 9:4 11:4 / 14:4 12:2 10:2 12:8 / 12:3 11:3 9:2 7:4 9:4 / 8:4 6:4 7:4 .:4"),'vox','pluck','off')
S['versus']=lambda:song(138,64,MIN,[0,6,5,6],H("7:2 .:2 7:2 6:2 4:2 6:2 7:4 / 8:2 .:2 8:2 6:2 4:2 6:2 8:4 / 9:2 .:2 9:2 7:2 5:2 7:2 9:4 / 10:2 8:2 6:2 8:2 10:4 .:4 / 7:2 .:2 7:2 6:2 4:2 6:2 11:4 / 10:2 .:2 8:2 10:2 13:4 10:4 / 12:2 11:2 9:2 7:2 9:4 12:4 / 10:2 11:2 10:2 8:2 6:4 .:4"),H("11:3 11:3 9:2 7:4 11:4 / 10:3 10:3 8:2 6:8 / 9:3 9:3 7:2 5:4 9:4 / 10:3 11:3 13:2 10:8 / 14:3 14:3 11:2 9:4 11:4 / 13:3 13:3 10:2 8:8 / 12:3 11:3 9:2 7:2 9:2 12:4 / 13:4 11:4 10:4 .:4"),'lead','pluck','run',0)
S['home']=lambda:song(100,62,MAJ,[0,2,3,4],H("4:4 7:4 9:6 7:2 / 6:4 8:4 9:8 / 7:4 5:4 9:6 7:2 / 8:4 6:4 4:4 .:4 / 4:4 7:4 11:6 9:2 / 8:4 9:4 11:8 / 10:4 9:4 7:4 5:4 / 6:4 8:4 7:4 .:4"),H("9:3 7:3 4:2 7:8 / 9:3 8:3 6:2 8:8 / 10:3 9:3 7:2 9:4 7:4 / 8:3 6:3 4:2 6:8 / 9:3 11:3 14:2 11:8 / 13:3 11:3 9:2 8:8 / 10:3 9:3 7:2 5:4 7:4 / 8:4 6:4 7:4 .:4"),'mari','bell','long',0)
S['seek']=lambda:song(116,57,MIN,[0,3,0,4],H("0:1 .:3 2:1 .:3 4:1 .:3 2:4 / 3:1 .:3 5:1 .:3 7:1 .:3 5:4 / 7:2 6:2 4:2 2:2 4:4 0:4 / 4:2 6:2 8:2 6:2 4:4 .:4 / 7:1 .:3 9:1 .:3 11:1 .:3 9:4 / 10:1 .:3 7:1 .:3 5:1 .:3 7:4 / 9:2 7:2 6:2 4:2 7:4 4:4 / 6:2 4:2 1:2 4:2 6:4 .:4"),H("7:2 9:2 7:2 4:2 7:4 11:4 / 10:2 12:2 10:2 7:2 5:8 / 11:2 9:2 7:2 9:2 7:4 4:4 / 8:2 6:2 4:2 6:2 8:8 / 14:2 11:2 9:2 11:2 14:4 11:4 / 12:2 10:2 7:2 10:2 12:8 / 11:3 9:3 7:2 9:4 7:4 / 8:4 6:4 7:4 .:4"),'mari','mari','hop',0)
S['drive']=lambda:song(134,61,MIN,[0,5,2,6],H("4:3 4:3 7:2 9:3 7:3 4:2 / 5:3 5:3 7:2 9:8 / 9:3 9:3 8:2 6:3 8:3 9:2 / 10:3 8:3 6:2 8:4 .:4 / 4:3 4:3 7:2 9:3 11:3 9:2 / 12:3 9:3 7:2 9:8 / 11:3 9:3 8:2 9:3 11:3 13:2 / 13:3 10:3 8:2 6:4 .:4"),H("11:6 9:2 7:4 9:4 / 12:6 11:2 9:8 / 11:6 9:2 8:4 6:4 / 10:6 8:2 6:8 / 11:6 9:2 7:4 11:4 / 14:6 12:2 9:8 / 13:3 11:3 9:2 11:4 8:4 / 10:4 8:4 6:4 .:4"),'lead','pluck','off')
S['moon']=lambda:song(106,66,MAJ,[3,4,5,0],H("7:6 9:6 10:4 / 8:6 10:6 11:4 / 9:6 11:6 12:4 / 11:4 9:4 7:4 .:4 / 12:6 10:6 9:4 / 11:6 10:6 8:4 / 9:4 7:4 11:4 9:4 / 9:6 7:6 .:4"),H("14:3 12:3 10:2 12:8 / 13:3 11:3 10:2 11:8 / 12:3 11:3 9:2 11:4 14:4 / 11:3 9:3 7:2 9:8 / 14:3 12:3 10:2 12:4 14:4 / 15:3 13:3 11:2 13:8 / 14:3 12:3 11:2 9:4 11:4 / 7:8 .:8"),'bell','bell','long',0,0,1)
S['fly']=lambda:song(136,60,MAJ,[3,4,0,5],H("7:2 9:2 10:4 9:2 7:2 5:4 / 8:2 10:2 11:4 10:2 8:2 6:4 / 9:2 11:2 14:4 11:2 9:2 7:4 / 9:3 11:3 9:2 7:4 .:4 / 7:2 9:2 10:4 12:2 10:2 9:4 / 8:2 10:2 11:4 13:2 11:2 10:4 / 14:3 11:3 9:2 11:4 9:4 / 12:3 11:3 9:2 11:4 .:4"),H("14:4 12:4 10:3 12:3 14:2 / 13:4 11:4 10:3 11:3 13:2 / 14:4 11:4 9:8 / 12:3 11:3 9:2 7:8 / 14:4 12:4 10:3 12:3 14:2 / 15:4 13:4 11:3 13:3 15:2 / 16:3 14:3 11:2 14:8 / 12:4 11:4 9:4 .:4"),'lead','pluck','oct')
S['lava']=lambda:song(146,59,MIN,[0,5,3,4],H("7:2 4:2 7:2 4:2 9:2 7:2 4:4 / 9:2 5:2 9:2 5:2 7:2 9:2 5:4 / 10:2 7:2 10:2 7:2 12:2 10:2 7:4 / 8:2 6:2 4:2 6:2 8:4 .:4 / 7:2 4:2 7:2 4:2 11:2 9:2 7:4 / 12:2 9:2 7:2 9:2 12:4 9:4 / 10:2 12:2 10:2 7:2 5:4 7:4 / 8:2 9:2 8:2 6:2 4:4 .:4"),H("14:2 .:2 14:2 11:2 9:4 11:4 / 12:2 .:2 12:2 9:2 7:8 / 10:2 .:2 10:2 12:2 14:4 10:4 / 11:2 .:2 8:2 11:2 13:8 / 14:2 .:2 14:2 11:2 9:4 14:4 / 16:2 14:2 12:2 9:2 12:8 / 14:2 12:2 10:2 7:2 10:4 12:4 / 11:4 8:4 7:4 .:4"),'chip','pluck','run')
S['blast']=lambda:song(140,63,MIN,[0,6,5,4],H("7:3 7:1 7:2 9:2 11:4 7:4 / 6:3 6:1 6:2 8:2 10:4 6:4 / 5:3 5:1 5:2 7:2 9:4 12:4 / 8:3 8:1 6:2 8:2 11:4 .:4 / 14:3 14:1 11:2 9:2 11:4 7:4 / 13:3 13:1 10:2 8:2 10:4 6:4 / 12:3 11:1 9:2 7:2 9:4 5:4 / 8:2 9:2 11:2 13:2 11:4 .:4"),H("14:3 11:3 9:2 11:3 9:3 7:2 / 13:3 10:3 8:2 10:8 / 12:3 9:3 7:2 9:3 7:3 5:2 / 11:3 8:3 6:2 8:8 / 14:3 11:3 9:2 14:3 16:3 14:2 / 15:3 13:3 10:2 13:8 / 12:2 11:2 9:2 7:2 9:4 12:4 / 11:4 8:4 7:4 .:4"),'lead','chip','hop',0,1)
def go(k,o):
    import wave
    np.random.seed(1);M=S[k]();y=M.out();y=np.roll(y,-int(8*4*M.b*SR),axis=1);y=y/np.abs(y).max()*.92;# it starts with the big part, the quiet part comes at the end of the circle
    pre=int(.25*SR);z=np.concatenate([y[:,-pre:],y,y[:,:pre]],1);f=f'{o}/{k}.wav'
    def wr(z):
        with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(z,-1,1).T*32767).astype('<i2').tobytes())
    for _ in range(3):
        wr(z);q=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(q.rsplit('I:',1)[1].split()[0]);z=z*10**((-14-L)/20);a=np.abs(z);z=np.where(a>.75,np.sign(z)*(.75+.22*np.tanh((a-.75)/.22)),z)
    wr(z);subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',f,'-c:a','libmp3lame','-b:a','96k','-joint_stereo','1',f'{o}/{k}.mp3'],check=True);os.remove(f);return k,round(M.n/SR,4),L
if __name__=='__main__':
    o=sys.argv[1];os.makedirs(o,exist_ok=True);r={}
    from multiprocessing import Pool
    with Pool(2) as p:
        for a in p.starmap(go,[(k,o) for k in(sys.argv[2:] or S)]):r[a[0]]=a[1];print(a,flush=True)
    json.dump(r,open(o+'/len.json','w'))
