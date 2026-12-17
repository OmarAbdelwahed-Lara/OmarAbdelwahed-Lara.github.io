"""Turn the Astro build into a folder that works from any sub-path (artifact preview):
rename _astro -> assets and rewrite root-absolute URLs to relative ones."""
import os, re, sys, shutil
src, out = sys.argv[1], sys.argv[2]
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out)
if os.path.isdir(os.path.join(out, '_astro')):
    os.rename(os.path.join(out, '_astro'), os.path.join(out, 'assets'))

def fix_url(u, prefix):
    if not u.startswith('/') or u.startswith('//'):
        return u
    path, frag = (u.split('#', 1) + [''])[:2]
    path = path.replace('/_astro/', '/assets/', 1) if path.startswith('/_astro/') else path
    if path.endswith('/'):
        path += 'index.html'
    r = prefix + path[1:]
    return r + ('#' + frag if frag else '')

for root, _, files in os.walk(out):
    for f in files:
        p = os.path.join(root, f)
        rel = os.path.relpath(p, out)
        depth = rel.count(os.sep)
        prefix = '../' * depth if depth else './'
        if f.endswith('.html'):
            s = open(p, encoding='utf-8').read()
            s = re.sub(r'(\s(?:href|src|action|poster|content))="(/[^"]*)"', lambda m: f'{m.group(1)}="{fix_url(m.group(2), prefix)}"', s)
            s = re.sub(r'srcset="([^"]*)"', lambda m: 'srcset="' + ', '.join(
                ' '.join([fix_url(part.strip().split(' ')[0], prefix)] + part.strip().split(' ')[1:]) for part in m.group(1).split(',')) + '"', s)
            s = s.replace('"/_astro/', '"' + prefix + 'assets/').replace("'/_astro/", "'" + prefix + 'assets/')
            open(p, 'w', encoding='utf-8').write(s)
        elif f.endswith('.css') or f.endswith('.js'):
            s = open(p, encoding='utf-8').read()
            here = os.path.dirname(rel)
            if here == 'assets':
                s = s.replace('url(/_astro/', 'url(./').replace('"/_astro/', '"./').replace("'/_astro/", "'./")
            open(p, 'w', encoding='utf-8').write(s)
