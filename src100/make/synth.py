# toy orchestra: every instrument is made from scratch with numpy. No samples, no recordings, nothing borrowed.
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
SR=44100;rng=np.random.default_rng(7)
def T(d):return np.arange(int(d*SR))/SR
def lp(x,f,o=2):return sosfilt(butter(o,min(f,SR*.45),'low',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,min(b,SR*.45)],'band',fs=SR,output='sos'),x)
def nz(d):return rng.standard_normal(int(d*SR))
def hz(m):return 440*2**((m-69)/12)
def fade(x,a=.004,r=.02):
    x=x.copy();n=max(1,int(a*SR));m=max(1,int(r*SR));n=min(n,len(x)//2);m=min(m,len(x)//2);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
def norm(x,p=1):return x/(np.abs(x).max()+1e-9)*p
def modal(f,parts,d,strike=.0):
    t=T(d);y=sum(a*np.sin(2*np.pi*f*r*t+i)*np.exp(-t/q) for i,(r,a,q) in enumerate(parts) if f*r<16000)
    if strike:n=nz(.012);y[:len(n)]+=lp(n,5000)*np.linspace(1,0,len(n))**2*strike
    return fade(norm(y),.001,.03)
def saw(f,t,det=0,ph=0):
    p=(f*2**(det/1200)*t+ph);y=np.zeros_like(t);K=min(24,int(11000/f)) or 1
    for k in range(1,K+1):y+=np.sin(2*np.pi*k*p)/k
    return y*.6
def adsr(n,a,d,s,r,hold):
    e=np.zeros(n);A=int(a*SR);D=int(d*SR);H=int(hold*SR)
    t=np.arange(n);e=np.where(t<A,t/max(1,A),s+(1-s)*np.exp(-(t-A)/max(1,D)));rel=np.where(t>H,np.exp(-(t-H)/max(1,r*SR)),1);return e*rel
def ks(f,d,bright=.5,damp=.996):
    N=int(SR/f);b=lp(rng.uniform(-1,1,N),1500+bright*9000);b-=b.mean();n=int(d*SR);x=np.zeros(n);x[:N]=b
    a=np.zeros(N+2);a[0]=1;a[N]=-damp*.5;a[N+1]=-damp*.5;y=lfilter([1],a,x);frac=SR/(N+.5)/f
    y=np.interp(np.arange(n)/frac,np.arange(n),y,right=0) if abs(frac-1)>1e-4 else y;return fade(norm(y),.001,.04)
def I(name,m,d):
    f=hz(m)
    if name=='marimba':return modal(f,[(1,1,.34),(3.93,.28,.09),(9.2,.09,.03),(2,.06,.2)],max(.5,min(1.4,d+.5)),.25)
    if name=='kalimba':return modal(f,[(1,1,.7),(2,.12,.4),(5.4,.13,.08),(8.2,.05,.04)],1.5,.18)
    if name=='box':return modal(f,[(1,1,1.0),(2,.22,.6),(3,.1,.35),(5.02,.12,.18),(8.1,.05,.08)],2.2,.06)
    if name=='bell':return modal(f,[(1,1,1.3),(2.76,.32,.6),(5.4,.12,.25),(.5,.15,1.2)],2.6,.05)
    if name=='uke':return lp(ks(f,max(.5,min(1.3,d+.35)),.35,.990),5200)
    if name=='pizz':
        y=ks(f,.5,.25,.975);return lp(y,2600)
    if name=='harp':return lp(ks(f,1.8,.3,.997),4500)
    n=int((d+.35)*SR);t=np.arange(n)/SR
    if name=='bass':
        y=np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t/.25)+.2*np.sin(6*np.pi*f*t)*np.exp(-t/.1);return fade(np.tanh(y*1.2)*adsr(n,.006,.5,.55,.05,d*.9),.002,.03)
    if name=='funk':
        y=saw(f,t)+.5*np.sin(2*np.pi*f*t);y=lp(y,900)*.8+bp(y,500,2600)*np.exp(-t/.07)*.9;return fade(np.tanh(y*1.3)*adsr(n,.003,.2,.5,.035,d*.75),.002,.03)
    if name=='sub':return fade(np.sin(2*np.pi*f*t)*adsr(n,.01,.8,.8,.08,d),.005,.05)
    if name=='pad':
        n=int((d+1.0)*SR);t=np.arange(n)/SR;y=sum(saw(f,t,q,rng.random()) for q in(-7,0,8));return fade(lp(y,900)*.35*adsr(n,min(.5,d*.35),9,1,.35,d),.01,.05)
    if name=='str':
        n=int((d+.5)*SR);t=np.arange(n)/SR;v=1+.003*np.sin(2*np.pi*5.3*t)*np.clip(t*3,0,1);y=sum(saw(f,np.cumsum(v)/SR,q,rng.random()) for q in(-6,5));return fade(lp(y,2600)*.45*adsr(n,min(.07,d*.3),.8,.85,.12,d),.004,.05)
    if name=='stac':return fade(lp(saw(f,t,-4)+saw(f,t,5,.3),2300)*.5*adsr(n,.01,.09,.25,.05,min(d,.16)),.003,.04)
    if name=='brass':
        y=saw(f,t,-3)+saw(f,t,4,.2);e=adsr(n,.035,.25,.75,.06,d*.92);y=lp(y,900)*.55+lp(y,3000)*.45*np.clip(e*1.3-.3,0,1);return fade(np.tanh(y*1.1)*e*.7,.004,.04)
    if name=='tuba':
        y=saw(f,t)*.7+np.sin(2*np.pi*f*t);return fade(lp(y,620)*adsr(n,.025,.2,.7,.05,d*.8),.004,.04)
    if name=='flute':
        v=1+.005*np.sin(2*np.pi*5.2*t)*np.clip(t*4-.6,0,1);p=2*np.pi*f*np.cumsum(v)/SR;y=np.sin(p)+.18*np.sin(2*p)+.05*np.sin(3*p)+bp(rng.standard_normal(n),f*.9,f*2.2)*.12;return fade(y*adsr(n,.05,.5,.85,.07,d*.95)*.75,.005,.04)
    if name=='whis':
        g=np.exp(-t/.035)*-.35;v=1+.007*np.sin(2*np.pi*5.8*t)*np.clip(t*4-.4,0,1);p=2*np.pi*f*np.cumsum(v*2**(g/12))/SR;y=np.sin(p)+bp(rng.standard_normal(n),f*.8,f*1.3)*.08;return fade(y*adsr(n,.03,.6,.85,.06,d*.95)*.7,.005,.04)
    if name=='clar':
        p=2*np.pi*f*t;y=np.sin(p)+.42*np.sin(3*p)+.2*np.sin(5*p)+.08*np.sin(7*p)+.05*np.sin(2*p);return fade(lp(y,3200)*adsr(n,.025,.4,.8,.05,d*.9)*.6,.004,.04)
    if name=='toy8':
        p=f*t;y=np.where((p%1)<.5,1.,-1.);v=lp(y,4200);return fade(v*adsr(n,.003,.16,.4,.03,d*.85)*.55,.002,.02)
    if name=='lead':
        v=1+.004*np.sin(2*np.pi*5.5*t)*np.clip(t*4-.6,0,1);c=np.cumsum(v)/SR;y=saw(f,c,-5)+saw(f,c,6,.4)+.5*np.sin(np.pi*2*f*c);return fade(lp(y,3600)*adsr(n,.012,.3,.7,.07,d*.92)*.5,.003,.04)
    if name=='wub':
        w=.5+.5*np.sin(2*np.pi*t/d*3-np.pi/2);y=saw(f,t)+saw(f,t,9,.4);return fade((lp(y,320)+bp(y,300,1700)*w)*adsr(n,.01,.5,.8,.04,d)*.7,.003,.03)
    raise KeyError(name)
def D(k):
    if k=='k':t=T(.32);return fade(np.sin(2*np.pi*(48*t+7.2*(1-np.exp(-t/.028))))*np.exp(-t/.11)+.12*lp(nz(.32),3000)*np.exp(-t/.004),.001,.03)
    if k=='K':t=T(.55);return fade(np.tanh(1.7*np.sin(2*np.pi*(42*t+10*(1-np.exp(-t/.035))))*np.exp(-t/.18)),.001,.05)
    if k=='s':t=T(.24);return fade(.55*np.sin(2*np.pi*185*t)*np.exp(-t/.05)+.6*bp(nz(.24),900,7000)*np.exp(-t/.06),.001,.03)
    if k=='b':t=T(.2);return fade(.6*bp(nz(.2),1800,8000)*np.exp(-t/.045),.004,.03)
    if k=='c':
        t=T(.25);e=sum(np.where(t>=q,np.exp(-(t-q)/.012),0) for q in(0,.011,.023))*.5+np.where(t>.03,np.exp(-(t-.03)/.055),0);return fade(bp(nz(.25),900,4200)*e,.001,.03)
    if k=='h':t=T(.07);return fade(hp(nz(.07),7500)*np.exp(-t/.016)*.5,.001,.01)
    if k=='H':t=T(.3);return fade(hp(nz(.3),7000)*np.exp(-t/.09)*.45,.001,.03)
    if k=='x':t=T(.1);return fade(bp(nz(.1),4500,11000)*np.sin(np.pi*np.clip(t/.09,0,1))**2*.5,.004,.01)
    if k=='w':t=T(.12);return modal(980,[(1,1,.022),(1.51,.5,.014)],.12,.1)
    if k=='W':return modal(720,[(1,1,.026),(1.51,.5,.016)],.12,.1)
    if k=='t':t=T(.3);return fade(np.sin(2*np.pi*(135*t+2.4*(1-np.exp(-t/.05))))*np.exp(-t/.1),.001,.03)
    if k=='T':t=T(.42);return fade(np.sin(2*np.pi*(84*t+2.6*(1-np.exp(-t/.06))))*np.exp(-t/.15)+.1*lp(nz(.42),900)*np.exp(-t/.03),.001,.04)
    if k=='j':t=T(.18);return fade(sum(np.sin(2*np.pi*f*t+f) for f in(5300,6700,8100,9400))*.13*np.exp(-t/.05)+hp(nz(.18),8000)*np.exp(-t/.03)*.2,.002,.02)
    if k=='g':return modal(2350,[(1,1,.35),(1.41,.5,.25),(2.7,.3,.15)],.9)*.5
    if k=='C':t=T(2.2);return fade(hp(nz(2.2),3800)*np.exp(-t/.55)*.45,.002,.2)
    raise KeyError(k)
class Mix:
    def __init__(s,bpm,beats,bars):
        s.b=60/bpm;s.bt=beats;s.bars=bars;s.n=int(round(s.b*beats*bars*SR));s.d=np.zeros((2,s.n));s.w=np.zeros((2,s.n));s.c={}
    def put(s,y,t,v,pan=0,wet=.2):
        i=int(round(t*SR))%s.n;l=np.cos((pan+1)*np.pi/4)*1.2;r=np.sin((pan+1)*np.pi/4)*1.2
        while len(y):
            k=min(len(y),s.n-i);q=y[:k]*v
            for c,g in((0,l),(1,r)):s.d[c,i:i+k]+=q*g;s.w[c,i:i+k]+=q*g*wet
            y=y[k:];i=0
    def note(s,inst,m,beat,d,v,pan=0,wet=.2):
        k=(inst,m,round(d,3))
        if k not in s.c:s.c[k]=I(inst,m,d*s.b)
        s.put(s.c[k],beat*s.b,v*(1+rng.uniform(-.07,.07)),pan,wet)
    def drum(s,k,beat,v,pan=0,wet=.08):
        if k not in s.c:s.c[k]=D(k)
        s.put(s.c[k],beat*s.b,v*(1+rng.uniform(-.1,.1)),pan,wet)
    def out(s,room=1.4,amt=1):
        n=int(room*1.6*SR);t=np.arange(n)/SR;o=np.zeros_like(s.d)
        for c in(0,1):
            ir=lp(rng.standard_normal(n),5200)*np.exp(-t/(room/5.5))*np.clip(t/.006,0,1);ir=hp(ir,220);ir/=np.sqrt((ir**2).sum())
            I2=np.zeros(s.n);np.add.at(I2,np.arange(n)%s.n,ir);o[c]=s.d[c]+amt*np.fft.irfft(np.fft.rfft(s.w[c])*np.fft.rfft(I2),s.n)
        # keep the very low rumble out of tiny phone speakers' way
        F=np.fft.rfftfreq(s.n,1/SR);o=np.fft.irfft(np.fft.rfft(o,axis=1)*(1/(1+(38/np.maximum(F,1e-6))**4)),s.n,axis=1)
        # made for phone speakers: ease the deep end down and lift the tune until the balance is right
        Z=np.fft.rfft(o,axis=1);P=(np.abs(Z)**2).sum(0);sl=1/(1+(F/170)**3);sh=1/(1+(900/np.maximum(F,1))**2)
        sh_=lambda a,b,G:(P*G**2)[(F>=a)&(F<b)].sum()/((P*G**2).sum())
        lo=hi=0.
        for _ in range(40):
            G=10**((lo*sl+hi*sh)/20)
            if sh_(30,160,G)>.36 and lo>-11:lo-=.5
            elif sh_(600,2600,G)<.24 and hi<7:hi+=.5
            else:break
        return np.fft.irfft(Z*G,s.n,axis=1)
