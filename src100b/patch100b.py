# After picking a player the worlds open right away again: the village planet had no list of little friends, crashed, and was rebuilt on every frame. usage: patch100b.py in.html out.html
import sys
s=open(sys.argv[1]).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
r("for(let[f,l,c,u,h,m]of n.w)","for(let[f,l,c,u,h,m]of n.w||[])")
# one broken planet can never stop the picture again: it becomes a plain ball
r("function s5(e,t){let n=l_[e],","function s5(e,t){try{return s5a(e,t)}catch(x){console.warn('planet',e,x);let k=l_[e]||{};l_[e]={c:k.c||'#b39af0',s:k.s||.8,l:()=>[],w:[]};return s5a(e,t)}}function s5a(e,t){let n=l_[e],")
open(sys.argv[2],'w').write(s)
