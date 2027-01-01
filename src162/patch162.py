# Holiday fireworks. usage: patch162.py in.html out.html (after patch161)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1]).read()
if 'F162' in s:sys.exit('already in')
i=s.rindex('}\n</script></body></html>');s=s[:i]+open(H+'/fire162.js').read()+s[i:]
open(sys.argv[2],'w').write(s)
