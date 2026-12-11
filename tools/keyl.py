import sys,re
for n in sys.argv[1:]:
    t=open(f'src/lessons/l{int(n):02d}.md').read().replace('**','')
    print(f'=== L{n}')
    for ln in t.split('\n'):
        s=ln.strip()
        if not s or s.startswith('|---') or s.startswith('@@'): continue
        if s.startswith(('#','|','⚠','🧠','📌')) or '⭐' in s or re.match(r'^\d+\.',s) or s.startswith('- '):
            print(s[:230])
