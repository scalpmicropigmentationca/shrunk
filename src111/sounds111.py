# makes the sound clips: 21 letter sounds and every word said slowly. Needs: apt install libttspico-utils ffmpeg; pip install numpy scipy praat-parselmouth
import subprocess,json,base64,sys,numpy as np,scipy.io.wavfile as W,parselmouth as P
from parselmouth.praat import call
WD='sun map net fan van log mug hat web nut cat bat dog bug pig bus bed cup cap hen pen pot pin bag bib wig'.split()
X={'s':'s','m':'m','n':'n','f':'f','v':'v','l':'l','h':'h','w':'w','c':'k','b':'b','d':'d','g':'g','p':'p','t':'t','a':'{','e':'E','i':'I','o':'A:','u':'V'}
def ph(x,sp):
    subprocess.run(['pico2wave','-l','en-US','-w','t.wav',f'<speed level="{sp}"><pitch level="130"><phoneme alphabet="xsampa" ph="{x}"/></pitch></speed>'],check=True);return W.read('t.wav')[1].astype(float)/32768
def trim(d,th=.012):
    w=np.where(np.abs(d)>min(th,.12*np.abs(d).max()))[0];return d[max(0,w[0]-160):w[-1]+320]
def fade(d,a,b):
    d=d.copy();a=min(a,len(d)//4);b=min(b,len(d)//2);d[:a]*=np.linspace(0,1,a);d[-b:]*=np.linspace(1,0,b)**1.5;return d
def norm(d,pk):return d/np.abs(d).max()*pk
def longer(d,s):  # hold a sound longer without changing its pitch
    k=s*16000/len(d)
    return d if k<=1.05 else call(P.Sound(d,16000),'Lengthen (overlap-add)',75,400,min(3,k)).values[0]
def even(d,p=.4):  # lift the quiet s, t, p so a phone speaker can play them
    e=np.convolve(np.abs(d),np.ones(320)/320,'same');m=e.max();return d*np.clip((e/m+.004)**-p,1,5)*(e>.002)
def sound(c):
    x=X[c]
    if c in 'bdg':      # these can not be held: the shortest bit of voice after them
        d=trim(ph(x+'@',100),.02);e=np.convolve(np.abs(d),np.ones(160)/160,'same');v=np.where(e>.5*e.max())[0][0];return fade(norm(d[:v+1300],.62),80,900)
    if c in 'cpt':      # the puff and a breath of voice, never a long "uh"
        d=trim(ph(x+'@',100),.004);e=np.convolve(np.abs(d),np.ones(160)/160,'same');v=np.where(e>.4*e.max())[0][0];return fade(norm(even(d[:v+500],.6),.6),40,560)
    if c=='v':          # vvv, buzzing, with the start of a vowel so a small speaker can play it
        d=trim(ph('v@',38),.01);e=np.convolve(np.abs(d),np.ones(160)/160,'same');v=np.where(e>.5*e.max())[0][0];return fade(norm(even(np.concatenate([longer(d[:v-300],.34),d[v-300:v+800]]),.7),.6),500,900)
    if c=='i':          # alone, this voice slides toward "ee": take the i out of "bit" and hold it
        d=ph('bIt',38);p=P.Sound(d,16000).to_pitch();t=[q for q in np.arange(0,len(d)/16000,.01) if (p.get_value_at_time(q) or 0)>50];l=t[-1]-t[0];return fade(norm(longer(d[int((t[0]+l*.3)*16000):int((t[0]+l*.72)*16000)],.46),.6),500,1800)
    if c=='h':return fade(norm(trim(ph(x,60)),.42),300,1500)
    if c=='w':return fade(norm(trim(ph('w',50)),.6),300,2500)
    d=trim(ph(x,38));return fade(norm(longer(d,.5)[:9600],.36 if c in 'sf' else .6),400,1800)
def slow(w):return fade(norm(even(trim(ph(''.join(X[c] for c in w),42),.006)),.68),40,400)
J={}
for k,d in [('s_'+c,sound(c)) for c in X]+[('l_'+w,slow(w)) for w in WD]:
    W.write(f'c_{k}.wav',16000,(np.concatenate([np.zeros(160),d,np.zeros(320)])*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'c_{k}.wav','-ac','1','-ar','16000','-c:a','libmp3lame','-b:a','24k','-write_xing','0','-map_metadata','-1','-id3v2_version','0',f'c_{k}.mp3'],check=True)
    J[k]=[round(len(d)/16000,2),base64.b64encode(open(f'c_{k}.mp3','rb').read()).decode()]
json.dump(J,open('clips.json','w'),separators=(',',':'))
