import json, os, re, urllib.parse, urllib.request

OUT = 'public/img/food'
os.makedirs(OUT, exist_ok=True)
queries = {
  'wandouxian': 'pea shoots',
  'qingcandou': 'broad bean pods',
  'bailuobo': 'daikon radish',
  'xianggu': 'shiitake mushroom',
  'doufu': 'tofu block',
  'lianou': 'lotus root',
  'chunsun': 'bamboo shoots',
  'fanqie': 'tomato',
  'kugua': 'bitter melon',
  'yutou': 'taro',
  'banli': 'chestnut',
  'nangua': 'pumpkin',
}
bad = ('salmon','meat','fish','chicken','pork','beef','egg','cheese','milk','diagram','map','logo','illustration','drawing')
allowed = ('CC0','CC BY','CC BY-SA','Public domain','PD')
meta = {}

def api(q):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action':'query','generator':'search','gsrsearch':q,'gsrnamespace':6,'gsrlimit':10,
        'prop':'imageinfo','iiprop':'url|extmetadata|mime|size','iiurlwidth':900,'format':'json'})
    req = urllib.request.Request(url, headers={'User-Agent':'shiguang-hackathon/1.0 (local demo)'})
    return json.load(urllib.request.urlopen(req, timeout=25))

for iid, q in queries.items():
    try:
        j = api(q)
    except Exception as e:
        print(iid, 'API ERR', e); continue
    picked = None
    for p in j.get('query',{}).get('pages',{}).values():
        ii = p.get('imageinfo',[{}])[0]
        md = ii.get('extmetadata',{})
        lic = md.get('LicenseShortName',{}).get('value','')
        title = p.get('title','')
        if ii.get('mime') != 'image/jpeg' or (ii.get('width') or 0) < 800: continue
        if not any(x in lic for x in allowed): continue
        if any(b in title.lower() for b in bad): continue
        picked = (p, ii, md, lic)
        break
    if not picked:
        print(iid, 'no match'); continue
    p, ii, md, lic = picked
    src = ii.get('thumburl') or ii.get('url')
    path = os.path.join(OUT, iid + '.jpg')
    try:
        req = urllib.request.Request(src, headers={'User-Agent':'shiguang-hackathon/1.0 (local demo)'})
        open(path,'wb').write(urllib.request.urlopen(req, timeout=30).read())
    except Exception as e:
        print(iid, 'DL ERR', e); continue
    artist = re.sub('<[^>]+>','', md.get('Artist',{}).get('value','')).strip()
    meta[iid] = {
      'src': '/img/food/' + iid + '.jpg',
      'title': p.get('title','').replace('File:',''),
      'license': lic,
      'artist': artist[:120],
      'source': ii.get('descriptionurl',''),
      'query': q,
    }
    print(iid, 'OK', p.get('title','')[:50], lic, os.path.getsize(path)//1024, 'KB')

json.dump(meta, open('data/images.json','w'), ensure_ascii=False, indent=2)
print('total', len(meta))
