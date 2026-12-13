"""Copy dist/ to preview/ with relative links, for a private shareable preview."""
import re, glob, shutil
shutil.rmtree('preview', ignore_errors=True)
shutil.copytree('dist', 'preview')
pages = {p.split('/')[-1][:-5] for p in glob.glob('preview/*.html')}
for f in glob.glob('preview/*.html'):
    s = open(f).read()
    def href(m):
        path, rest = m.group(1), m.group(2) or ''
        if path == '': return f'href="index.html{rest}"'
        if path in pages: return f'href="{path}.html{rest}"'
        return m.group(0)
    s = re.sub(r'href="/([a-z\-]*)([?#][^"]*)?"', href, s)
    s = re.sub(r'(src|srcset)="/', r'\1="', s)
    s = re.sub(r'(srcset="[^"]*)', lambda m: m.group(1).replace(', /', ', '), s)
    s = s.replace('href="/_astro', 'href="_astro').replace('href="/favicon', 'href="favicon')
    s = s.replace('action="/thanks"', 'action="thanks.html"')
    s = s.replace('<body>', '<body><div style="background:#2a211b;color:#f1e6d8;text-align:center;font:500 13px/1.4 system-ui;padding:8px 12px">Private preview. The booking form and videos switch on once the site is live.</div>', 1)
    open(f, 'w').write(s)
# The preview host reserves names starting with "_", so move Astro's assets folder.
import os
if os.path.isdir('preview/_astro'):
    os.rename('preview/_astro', 'preview/assets')
    for f in glob.glob('preview/*.html'):
        s = open(f).read().replace('"_astro/', '"assets/')
        open(f, 'w').write(s)

# Scripts that point at /img/ need relative paths in the preview too.
for f in glob.glob('preview/assets/*.js'):
    s = open(f).read()
    open(f, 'w').write(s.replace('`/img/', '`img/').replace('"/img/', '"img/'))

# Optional: show a snapshot of the gig feed in the preview (the preview can't call the live feed).
# Usage: SHOWS_SNAPSHOT=/path/to/shows.json python3 scripts/make-preview.py
snap = os.environ.get('SHOWS_SNAPSHOT')
if snap and os.path.exists(snap):
    data = open(snap).read().replace('</', '<\\/')
    f = 'preview/index.html'
    s = open(f).read().replace('</head>', f'<script>window.SHOWS_SNAPSHOT={data}</script></head>', 1)
    open(f, 'w').write(s)
