# the sound effects again, with more snap: louder start, more bite, a low thump under the hits, a sparkle on the prizes. Same places in the file as before. usage: fx2.py old.mp3 new.mp3
import numpy as np,subprocess,sys,json
from scipy.signal import butter,sosfilt
SR=44100;FM=json.load(open('fm.json'));x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).T.copy().astype('f8')
# the decoder may add a little silence in front: measure where the first sound (boom at .1 s) really starts
OFF=int(np.abs(x[0,:int(.17*SR)]).argmax());print('len',x.shape[1]/SR,'tick at',OFF/SR,abs(x[0,OFF]))
T=lambda d:np.arange(int(d*SR))/SR
def thump(f0,f1,d,k):t=T(d);return np.tanh(np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*26))/SR)*np.exp(-t*k)*2)
def spark(ns,gap,d):
    y=np.zeros(int((gap*len(ns)+d)*SR))
    for i,n in enumerate(ns):t=T(d);f=440*2**((n-69)/12);s=(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.25*np.sign(np.sin(2*np.pi*f*t)))*np.exp(-t*9);i0=int(i*gap*SR);y[i0:i0+len(s)]+=s
    return y*.5
def click(d=.012):t=T(d);return np.random.default_rng(3).normal(0,1,len(t))*np.exp(-t*320)
def spring():t=T(.3);f=260+520*t/.3+90*np.sin(2*np.pi*19*t);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)*.8
def snare():t=T(.2);return sosfilt(butter(2,[900/(SR/2),7000/(SR/2)],'band',output='sos'),np.random.default_rng(5).normal(0,1,len(t)))*np.exp(-t*20)
ADD={'whack':[(thump(300,70,.2,15),.8),(snare(),.5)],'bonk':[(thump(420,110,.22,16),.7),(click(),.5)],'stomp':[(thump(190,42,.55,7),.9)],'boom':[(thump(240,38,1,4.5),.7),(snare(),.5)],'boomS':[(thump(260,55,.38,11),.7)],'cannon':[(thump(320,55,.45,10),.7),(click(),.5)],'kick':[(thump(260,80,.17,18),.7)],'land':[(thump(200,70,.11,24),.5)],'hop':[(spring()[:int(.1*SR)],.5)],'boing':[(spring(),.5)],'pop':[(thump(900,380,.07,40),.7)],'tap':[(click(),.35)],'coin':[(spark([88,93],.07,.4),.55)],'gotcha':[(spark([79,84,88,91],.06,.5),.5)],'upgrade':[(spark([72,76,79,84,88],.07,.6),.45)],'win':[(thump(240,45,.5,6),.6),(spark([72,76,79,84,79,84,88,91],.11,.7),.4)],'cheer':[(spark([84,88,91],.08,.6),.3)],'ready':[(thump(220,60,.3,10),.4)],'build':[(thump(260,70,.25,12),.5)],'laser':[(click(),.4)],'swish':[(click(.006),.2)],'shield':[(spark([86],.1,.5),.35)]}
y=x.copy()
for k,(a,d) in FM.items():
    i=int(a*SR)+OFF;n=int(d*SR);s=x[:,i:i+n].copy()
    if k[:3] in('ma_','ka_','sq_','br_','eng') :y[:,i:i+n]=np.tanh(s*1.15);continue
    for q,v in ADD.get(k,[]):
        q=q[:n];m=max(np.abs(s).max(),.25);s[:,:len(q)]+=q*v*m
    p=max(1e-3,np.abs(s).max());s=np.tanh(s/p*1.9)/np.tanh(1.9)*min(.97,p*1.25);f=min(200,n//8);s[:,-f:]*=np.linspace(1,0,f);y[:,i:i+n]=s
# the tick at the front tells the game where everything starts: it has to stay the loudest thing in the first .17 seconds
j=int(.17*SR)+40;k=OFF+300;y[:,k:j]=np.clip(y[:,k:j],-.7,.7);y[:,:k]=x[:,:k]/np.abs(x[:,:k]).max()*.99
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k',sys.argv[2]],input=np.clip(np.concatenate([y[:,:k],y[:,k:]*.82],1),-1,1).T.astype('f4').tobytes(),check=True)
