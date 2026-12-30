# the sound effects: soft, round and funny. All made here
import numpy as np,json,wave,subprocess
from synth import *
def sw(f0,f1,d,c=1):t=np.linspace(0,1,int(d*SR))**c;return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**t)/SR)
def E(d,k):t=T(d);return np.exp(-t/k)
def J(*l):
    n=max(int(a*SR)+len(x) for a,x in l);y=np.zeros(n)
    for a,x in l:i=int(a*SR);y[i:i+len(x)]+=x
    return y
def sweepn(d,a,b,q=.35,c=1):
    y=np.zeros(int(d*SR));x=nz(d+.1);N=24;L=len(y)//N+1
    for i in range(N):
        f=a*(b/a)**((i/N)**c);z=bp(x[:len(y)],f*(1-q),f*(1+q));w=np.clip(1-abs(np.arange(len(y))/L-i-.5),0,1);y+=z*w
    return norm(y)
X={}
X['boom']=J((0,np.tanh(2.2*sw(120,34,.9,.5)*E(.9,.24))),(0,lp(nz(1.1),900)*E(1.1,.2)*.9),(0,bp(nz(.2),1200,5000)*E(.2,.03)*.5),(.12,lp(nz(.9),350)*E(.9,.3)*.7))
X['boomS']=J((0,np.tanh(1.8*sw(170,55,.4,.5)*E(.4,.1))),(0,lp(nz(.4),1500)*E(.4,.08)*.6))
X['cannon']=J((0,np.tanh(2.4*sw(210,48,.5,.45)*E(.5,.12))),(0,bp(nz(.3),500,3200)*E(.3,.05)*.7),(.03,sweepn(.35,1400,300)*E(.35,.12)*.25))
X['gun']=J((0,np.tanh(2*sw(420,130,.09,.5)*E(.09,.025))),(0,bp(nz(.08),1200,5500)*E(.08,.016)*.8))
X['laser']=J((0,(sw(1900,320,.24,.7)+.35*sw(3800,640,.24,.7))*E(.24,.09)),(0,sw(1930,330,.24,.7)*E(.24,.09)*.6))
X['ice']=J(*[(i*.028,modal(f,[(1,1,.12),(2.76,.4,.06)],.35)*.6) for i,f in enumerate((2093,2637,3136,2349))],(0,hp(nz(.25),5000)*E(.25,.06)*.2))
X['flame']=lp(bp(nz(.45),180,1900),2200)*np.sin(np.pi*np.linspace(0,1,int(.45*SR))**.6)*(1+.4*np.sin(2*np.pi*23*T(.45)))
X['rocket']=J((0,sweepn(.6,400,2600)*np.linspace(.3,1,int(.6*SR))*E(.6,.4)),(0,sw(180,520,.55)*E(.55,.3)*.35))
X['zap']=J((0,np.sign(sw(900,260,.18))*np.sign(np.sin(2*np.pi*61*T(.18)))*E(.18,.07)*.4),(0,hp(nz(.15),3500)*E(.15,.035)*.5))
X['zap']=lp(X['zap'],6500)
X['pop']=J((0,sw(420,1150,.07,.8)*E(.07,.028)),(0,bp(nz(.03),1500,6000)*E(.03,.006)*.6))
X['splash']=J((0,sweepn(.55,900,2600)*E(.55,.16)),(.02,lp(nz(.3),700)*E(.3,.07)),*[(.12+i*.06,sw(500+i*170,900+i*230,.06)*E(.06,.03)*.35) for i in range(5)])
t=T(.5);X['boing']=np.sin(2*np.pi*np.cumsum(190+230*t/.5+90*np.sin(2*np.pi*13*t)*np.exp(-t/.25))/SR)*np.exp(-t/.2)
X['boing']=X['boing']+.3*np.sin(4*np.pi*np.cumsum(190+230*t/.5+90*np.sin(2*np.pi*13*t)*np.exp(-t/.25))/SR)*np.exp(-t/.12)
X['whack']=J((0,sw(260,85,.2,.5)*E(.2,.06)),(0,lp(nz(.16),1800)*E(.16,.03)*1.1),(.012,sw(900,1500,.09)*E(.09,.04)*.25))
X['swish']=sweepn(.24,700,2600)*np.sin(np.pi*np.linspace(0,1,int(.24*SR)))**1.5
X['bonk']=J((0,modal(330,[(1,1,.07),(2.4,.5,.03),(4.1,.2,.015)],.25,.2)),(0,sw(200,120,.14)*E(.14,.05)*.6))
X['bounce']=J((0,sw(150,105,.13,.5)*E(.13,.04)),(0,bp(nz(.05),700,2500)*E(.05,.01)*.4),(0,sw(430,390,.06)*E(.06,.02)*.35))
X['kick']=J((0,np.tanh(1.8*sw(240,70,.18,.45)*E(.18,.05))),(0,bp(nz(.06),900,3500)*E(.06,.012)*.7))
t=T(.42);X['whistle']=J((0,np.sin(2*np.pi*(2350*t)+9*np.sin(2*np.pi*34*t))*np.clip(t/.02,0,1)*np.clip((.42-t)/.05,0,1)),(0,hp(nz(.42),4000)*.05))*.7
def crowd(d,seed):
    y=np.zeros(int(d*SR));g=np.random.default_rng(seed);t=T(d)
    for i in range(34):
        f=g.uniform(260,720);s=g.uniform(0,.25);v=1+.07*np.sin(2*np.pi*g.uniform(3,6)*t+i)+.18*np.exp(-((t-s-.25)/.3)**2);p=2*np.pi*np.cumsum(f*v)/SR;z=np.sin(p)+.6*np.sin(2*p)+.45*np.sin(3*p)+.2*np.sin(4*p);y+=z*np.clip((t-s)/.12,0,1)*np.exp(-np.clip(t-s-.7,0,9)/.35)*g.uniform(.4,1)
    y=norm(bp(y,350,2800))
    for i in range(70):
        s=g.uniform(.05,d-.1);n=int(.03*SR);j=int(s*SR);y[j:j+n]+=bp(g.standard_normal(n),900,3500)*np.exp(-np.arange(n)/SR/.006)*.2*(1-s/d)
    return y*np.clip((d-t)/.4,0,1)
X['cheer']=crowd(1.9,3)
t=T(.32);X['honk']=lp(sum(np.sign(np.sin(2*np.pi*f*t)) for f in(392,494)),1900)*np.clip(t/.012,0,1)*np.clip((.32-t)/.05,0,1)
X['honk']=J((0,X['honk'][:int(.13*SR)]*np.linspace(1,.5,int(.13*SR))),(.17,X['honk']))
X['cheep']=J(*[(a,sw(f,f*1.35,.05)*np.sin(np.pi*np.linspace(0,1,int(.05*SR)))) for a,f in((0,2500),(.09,2800))])
X['hop']=sw(330,720,.1,.8)*E(.1,.05)
X['land']=J((0,sw(130,70,.12,.5)*E(.12,.035)),(0,lp(nz(.09),900)*E(.09,.02)*.7))
X['munch']=J(*[(a,bp(nz(.06),500,2800)*E(.06,.014)*g) for a,g in((0,1),(.075,.75),(.15,.5))],(0,sw(300,220,.06)*E(.06,.02)*.5))
X['coin']=J((0,modal(1568,[(1,1,.08),(3,.2,.03)],.15)),(.065,modal(2093,[(1,1,.22),(3,.2,.06)],.5)))
X['twinkle']=J(*[(i*.05,modal(523.25*2**(n/12),[(1,1,.35),(2.76,.25,.12)],.8)*.7) for i,n in enumerate((12,16,19,24,28))])
X['build']=J(*[(a,modal(f,[(1,1,.03),(2.6,.5,.015)],.12,.6)) for a,f in((0,520),(.09,620),(.18,780))],(.26,modal(1046.5,[(1,1,.2),(2,.3,.1)],.5)*.6))
X['upgrade']=J(*[(i*.06,lp(np.sign(np.sin(2*np.pi*523.25*2**(n/12)*T(.14)))*E(.14,.05),4200)*.45) for i,n in enumerate((0,4,7,12,16))],(.3,modal(1318.5,[(1,1,.4),(2.76,.3,.2)],.9)*.7))
X['place']=J((0,sw(300,150,.09,.5)*E(.09,.03)),(0,modal(700,[(1,1,.025)],.08,.4)*.5))
X['nope']=J((0,lp(np.sign(np.sin(2*np.pi*196*T(.11))),1300)*E(.11,.09)*.6),(.13,lp(np.sign(np.sin(2*np.pi*155.6*T(.18))),1100)*E(.18,.09)*.6))
X['tap']=J((0,modal(1046.5,[(1,1,.03),(2.4,.3,.012)],.09,.15)),(0,sw(500,350,.03)*E(.03,.012)*.4))
X['swipe']=J((0,sweepn(.32,500,1900)*np.sin(np.pi*np.linspace(0,1,int(.32*SR)))**1.3*.8),(.05,sw(392,784,.2)*np.sin(np.pi*np.linspace(0,1,int(.2*SR)))*.16))
def horn(ns,d=.16,l=.55):return J(*[(i*d,I('brass',m,l if i==len(ns)-1 else d*.9)) for i,m in enumerate(ns)])
X['ready']=J((0,horn((60,64,67),.11,.4)),(.22,D('C')[:int(.8*SR)]*.4))
X['win']=J((0,horn((67,67,67,72),.12,.9)),(.36,I('brass',76,.9)*.7),(.36,I('brass',79,.9)*.6),(.36,D('C')*.7),(.36,X['twinkle']*.5),(.02,D('T')*.5),(.36,D('K')*.7))
X['lose']=J(*[(i*.2,I('brass',m,.5 if i==3 else .18)*.8) for i,m in enumerate((67,66,65,64))])
X['flap']=J(*[(a,lp(nz(.09),1300)*np.sin(np.pi*np.linspace(0,1,int(.09*SR)))*g) for a,g in((0,1),(.075,.55))])
X['putt']=J((0,modal(880,[(1,1,.03),(2.3,.5,.012)],.12,.5)),(0,sw(240,160,.06)*E(.06,.02)*.7))
X['clack']=modal(620,[(1,1,.035),(2.7,.5,.015),(4.6,.2,.008)],.15,.3)
X['cup']=J(*[(a,modal(f,[(1,1,.05),(2.1,.4,.03)],.2,.2)*g) for a,f,g in((0,480,1),(.09,430,.7),(.16,400,.5),(.21,385,.35))])
X['gotcha']=J((0,sw(300,980,.13,.8)*E(.13,.12)*.7),(.13,X['pop']),(.17,X['twinkle']*.5))
X['stomp']=J((0,np.tanh(2.6*sw(105,30,.6,.5)*E(.6,.15))),(0,lp(nz(.4),500)*E(.4,.08)),(.05,bp(nz(.3),900,3000)*E(.3,.05)*.18))
t=T(.75);w=np.sin(2*np.pi*np.cumsum(120+55*np.sin(np.pi*t/.75)+9*np.sin(2*np.pi*21*t))/SR);X['roar']=lp(np.tanh(3*w)*.6+np.tanh(2*np.sin(2*np.pi*np.cumsum(61+27*np.sin(np.pi*t/.75))/SR))*.5,1300)*np.sin(np.pi*t/.75)**.6
X['shield']=J((0,modal(1174.7,[(1,1,.3),(1.5,.5,.2),(2.8,.3,.1)],.6,.2)),(0,sw(300,200,.07)*E(.07,.03)*.5))
X['cry']=J(*[(i*.24,sw(780-i*60,520-i*50,.2)*np.sin(np.pi*np.linspace(0,1,int(.2*SR)))*(1+.4*np.sin(2*np.pi*14*T(.2)))) for i in range(3)])
X['engine']=None
t=T(1.0);X['engine']=lp(sum(np.sin(2*np.pi*48*k*t+k)/k**.8*(1+.3*np.sin(2*np.pi*12*t)) for k in range(1,14)),650)
# the instruments that every little beep now plays on
for n,k in((48,'lo'),(72,'mid'),(96,'hi')):
    X['ma_'+k]=I('marimba',n,.6);X['ka_'+k]=I('kalimba',n,.6)
for n,k in((48,'lo'),(72,'mid')):X['sq_'+k]=I('toy8',n,.7);X['br_'+k]=I('brass',n,.8)
gap=int(.05*SR);y=[np.zeros(int(.1*SR)),np.ones(3)*.98,np.zeros(int(.1*SR)-3)];p=sum(map(len,y));mp={}
for k,x in X.items():
    x=np.asarray(x,float);x=norm(fade(x,.0008 if k!='engine' else .002,.012 if k!='engine' else .002),.85);mp[k]=[round((p-int(.1*SR))/SR,4),round(len(x)/SR,4)];y+=[x,np.zeros(gap)];p+=len(x)+gap
y=np.concatenate(y)
with wave.open('out/fx.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
subprocess.run('ffmpeg -hide_banner -loglevel error -y -i out/fx.wav -c:a libmp3lame -b:a 112k out/fx.mp3',shell=True,check=True)
json.dump(mp,open('out/fx.json','w'),separators=(',',':'));print(len(X),'effects',round(p/SR,1),'s')
