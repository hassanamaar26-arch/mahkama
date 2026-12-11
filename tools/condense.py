import sys,re
for n in sys.argv[1:]:
    t=open(f'src/lessons/l{int(n):02d}.md').read()
    out=[]
    for ln in t.split('\n'):
        s=ln.strip()
        if not s or s.startswith('@@') or s.startswith('|---') or s.startswith('💡') or s.startswith('🔗'): continue
        s=s.replace('**','')
        out.append(s)
    print(f'=== L{n}'); print('\n'.join(out))
