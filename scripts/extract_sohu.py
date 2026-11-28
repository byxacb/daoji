import re, html, pathlib
s = pathlib.Path('raw/sohu.html').read_text(errors='ignore')
m = re.search(r'<article[^>]*>(.*?)</article>', s, re.S) or re.search(r'<div[^>]*class="article-text"[^>]*>(.*?)</div>\s*</div>', s, re.S)
t = m.group(1) if m else s
t = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', t, flags=re.S|re.I)
t = re.sub(r'<br\s*/?>', '\n', t, flags=re.I)
t = re.sub(r'</(p|div|h\d|li|section|tr|td)>', '\n', t, flags=re.I)
t = re.sub(r'<[^>]+>', '', t)
t = html.unescape(t)
t = re.sub(r'[ \t\u3000]+', ' ', t)
t = re.sub(r'\n\s*\n+', '\n\n', t)
pathlib.Path('raw/sohu.txt').write_text(t.strip())
print('chars', len(t.strip()))
