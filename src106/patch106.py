# Bedtime Book on Oberon: a random bedtime story to read. usage: patch106.py in.html out.html (after patch105)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.book=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r('var N76={','var N76={book:["#1f2862","#4a4a9c"],')
r("function R75(e,t,n,i,s,a){",open(H+'/gfx106.js').read()+"\nfunction R75(e,t,n,i,s,a){")
r('if(V.kd==="brawl"){B105(e,g,t);return}','if(V.kd==="book"){B106(e,g,t);return}if(V.kd==="brawl"){B105(e,g,t);return}')
r('else if(V.kd==="pop"||V.kd==="swap")R91(','else if(V.kd==="pop"||V.kd==="swap"||V.kd==="book")R91(')
r("snip:27,brawl:28}","snip:27,brawl:28,book:29}")
r("['abc','Vesta','ABC Garden','abc'],","['abc','Vesta','ABC Garden','abc'],['bookp','Oberon','Bedtime Book','book'],")
k="// ======== TUCKED IN: a cozy room"
r(k,open(H+'/game106.js').read()+k)
r("HK={brawl:","HK={book:'<b>←</b><b>→</b> turn the page &nbsp; <b>Space</b> next &nbsp; <b>Esc</b> planets',brawl:")
r("snip:'puzzle',brawl:'versus',","snip:'puzzle',book:'puzzle',brawl:'versus',")
r("ST104={cnt:2,","ST104={wrd:1,voc:1,main:1,cnt:2,")
r("PT104=[","PT104=[\n {k:'wrd',t:0,n:'Finding a word on the page',g:'book',w:'Bedtime Book, on Oberon',h:'Read a book tonight and put your finger under each word. Ask: can you find the word moon?'},\n {k:'voc',t:1,n:'What a new word means',g:'book',w:'Bedtime Book, on Oberon',h:'Pick one new word from the story and each use it once at dinner tomorrow.'},\n {k:'main',t:1,n:'What a whole story is about',g:'book',w:'Bedtime Book, on Oberon',h:'After any story or show, ask: tell me the whole thing in one sentence.'},")
# a picture that is ready is just used. Before, every draw of every picture built a spare canvas, every frame
r("src7=k=>{im7(k);return pics['vs'+k]},fc7=k=>{pic('fc'+k,()=>GFX.face(k,'#ff9dbb'));return pics['fc'+k]}","src7=k=>pics['vs'+k]||(im7(k),pics['vs'+k]),fc7=k=>pics['fc'+k]||(pic('fc'+k,()=>GFX.face(k,'#ff9dbb')),pics['fc'+k])")
i=s.index('noodl:{c:"#f0b050"')
s=s[:i]+'bookp:{c:"#6a6fc0",s:.8,l:()=>[K75.Nt.x9bok().clone().scale(.72,.72,.72).translate(0,.12,1.12),K75.u("#ffe9a8",-.78,1.02,.55,.2,.2,.12)],w:[["kcz5",.1,1.34,.1,.1,1]]},'+s[i:]
open(sys.argv[2],'w').write(s)
