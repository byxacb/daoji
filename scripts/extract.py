import re, html, pathlib

def strip(p):
    s = pathlib.Path(p).read_text(errors='ignore')
    if 'wx.html' in p:
        m = re.search(r'<div class="rich_media_content[^"]*" id="js_content"[^>]*>(.*?)</div>\s*<script', s, re.S)
        if m:
            s = m.group(1)
    s = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<br\s*/?>', '\n', s, flags=re.I)
    s = re.sub(r'</(p|div|h\d|li|section|tr|td)>', '\n', s, flags=re.I)
    s = re.sub(r'<[^>]+>', '', s)
    s = html.unescape(s)
    s = re.sub(r'[ \t\u3000]+', ' ', s)
    s = re.sub(r'\n\s*\n+', '\n\n', s)
    return s.strip()

for name in ['wx.html', 'hack.html', 'xjdao.html']:
    t = strip('raw/' + name)
    pathlib.Path('raw/' + name.replace('.html', '.txt')).write_text(t)
    print(name, 'chars=', len(t))
