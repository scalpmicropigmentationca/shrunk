# The Costume Wall, on Dione. usage: patch156.py in.html out.html (after patch155)
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'Q76.cosw=' in s:sys.exit('already in')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]);s=s.replace(a,b)
rd=lambda f:open(H+'/'+f).read()
r('var K75={','var K75={get zp(){return zp},get H(){return H},get fe(){return fe},get Jt3(){return q},')
r('zp={drag:()=>','zp={...cz156(),drag:()=>')
r('var N76={','var N76={cosw:["#3a2a58","#5d3c78"],')
r('function R101(e,t,o,V,A,a,BL,model,i,cam,P){',rd('gfx156.js')+'function R101(e,t,o,V,A,a,BL,model,i,cam,P){')
r('if(V.kd==="surv"){Bsurv(e,g,t);return}','if(V.kd==="cosw"){Bcosw(e,g,t);return}if(V.kd==="surv"){Bsurv(e,g,t);return}')
r(' else if(V.kd==="surv")Rsurv(',' else if(V.kd==="cosw")Rcosw(e,t,o,V,A,a,BL,model,i,cam,P);\n else if(V.kd==="surv")Rsurv(')
# the same plushie walks into every game: take the costume off again outside this room, the Adventure puts its own on
r('m.o.scale.set(M*(1+b*.28),M*(1-b*.34),M*(1+b*.28));K75.ye(m,t+g*1.3,pose);return m};','m.o.scale.set(M*(1+b*.28),M*(1-b*.34),M*(1+b*.28));if(V.kd!=="cosw"&&m.c156)dress156(m,{});K75.ye(m,t+g*1.3,pose);return m};')
m=re.search(r"snip:27,brawl:28[^}]*",s);N=max(map(int,re.findall(r":(\d+)",m[0])))+1;s=s[:m.end()]+f",cosw:{N}"+s[m.end():]
r("['make','Neptune','My Town','town'],","['make','Neptune','My Town','town'],['coswp','Dione','Costume Wall','cosw'],")
i=s.rindex('}\n</script></body></html>');s=s[:i]+rd('cos156.js').replace('seed:29',f'seed:{N}')+'window.Q76W=Q76.cosw;\n'+s[i:]
r("'globe','woods','roam','ville','mount','surv'","'globe','woods','roam','ville','mount','surv','cosw'")
r("HK={","HK={cosw:'arrows: walk &nbsp; <b>Space</b> jump &nbsp; <b>E</b> try it on, put it down &nbsp; <b>Esc</b> planets',")
r("brawl:'versus',","brawl:'versus',cosw:'home',")
# six new pieces, each with its place on the plushie
r("drag:['h'],sund:['h']};","drag:['h'],sund:['h'],zmsh:['h'],zbee:['h'],zflr:['h'],zbow:['n'],zwng:['b'],zsnl:['b']};")
# a second planet look
i=s.index('survp:{c:"#6f7fa8"')
s=s[:i]+'coswp:{c:"#8a76a8",s:.84,l:()=>[...K75.zp.wiz().map(g=>g.scale(1.5,1.5,1.5).translate(-.5,.9,.2)),...K75.zp.zmsh().map(g=>g.scale(1.35,1.35,1.35).translate(.5,.86,.3)),...K75.zp.zbow().map(g=>g.scale(1.6,1.6,1.6).translate(0,.4,.72)),...K75.zp.crown().map(g=>g.scale(1.5,1.5,1.5).translate(.02,1.2,-.1))]},'+s[i:]
# the notebook, the grown-ups page and the certificates
r("ST104={mor:2,","ST104={shp:2,fad:3,mor:2,")
r("const PT104=[","const PT104=[\n {k:'shp',t:0,n:'Shapes, and counting their corners',g:'cosw',w:'The Costume Wall, on Dione',h:'Go on a shape hunt at home: a clock, a window, a slice of pizza. Count the corners together.'},\n {k:'fad',t:1,n:'Adding fractions with the same bottom number',g:'cosw',w:'The Costume Wall, on Dione',h:'Cut a paper strip into 8 equal parts. Color 3 parts red and 2 parts blue. Ask: how many eighths have color?'},")
r("const CT133={","const CT133={shp0:['Shapes','knows circles, triangles, squares, pentagons and hexagons by their corners'],fad1:['Adding Fractions','can add fractions that have the same bottom number'],")
open(sys.argv[2],'w').write(s)
