# The rocket-bike rush, second stage of Plushie Brawl. usage: patch131.py in.html out.html (after patch105)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.rush=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r('var N76={','var N76={rush:["#27507f","#3a4f80"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx131.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="brawl"){B105(e,g,t);return}','if(V.kd==="brawl"){B105(e,g,t);return}if(V.kd==="rush"){B131(e,g,t);return}')
r('else if(V.kd==="brawl")R105(','else if(V.kd==="rush")R131(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="brawl")R105(')
# the next free number in the list of games
m=re.search(r"snip:27,brawl:28[^}]*",s);N=max(map(int,re.findall(r":(\d+)",m[0])))+1;s=s[:m.end()]+f",rush:{N}"+s[m.end():]
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game131.js').read().replace("seed:29",f"seed:{N}")+k)
r("HK={","HK={rush:'arrows: ride &nbsp; <b>Space</b> hop &nbsp; <b>E</b> bonk &nbsp; <b>Esc</b> planets',")
r("brawl:'versus',","brawl:'versus',rush:'drive',")
r("sat9=SP9.findIndex(q=>q[3]===(k75||(l?'lava':'vs')))","sat9=SP9.findIndex(q=>q[3]===(k75==='rush'?'brawl':k75||(l?'lava':'vs')))")
r("ST104={","ST104={add:2,div:3,")
i=s.index(" {k:'tim',t:1,n:'Dividing',nx:1,");j=s.index("},",i)+2
s=s[:i]+""" {k:'add',t:0,n:'Adding up to 5, then 10',g:'rush',w:'The rocket bikes, after the Plushie Brawl arena',h:'Put 5 crackers on a plate and cover some with your hand. How many are hiding?'},
 {k:'div',t:1,n:'Dividing into equal groups',g:'rush',w:'The rocket bikes, after the Plushie Brawl arena',h:'Share 12 grapes between 3 people. How many each? Then try 4 people.'},"""+s[j:]
open(sys.argv[2],'w').write(s)
