import json, urllib.parse, urllib.request, re
name='Carrots.jpg'
url='https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(name)+'?width=900'
req=urllib.request.Request(url, headers={'User-Agent':'shiguang-hackathon/1.0'})
data=urllib.request.urlopen(req, timeout=40).read()
open('public/img/food/huluobo.jpg','wb').write(data)
api='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','titles':'File:'+name,'prop':'imageinfo','iiprop':'url|extmetadata','format':'json'})
j=json.load(urllib.request.urlopen(urllib.request.Request(api, headers={'User-Agent':'shiguang-hackathon/1.0'}), timeout=30))
p=list(j['query']['pages'].values())[0]; md=p['imageinfo'][0].get('extmetadata',{})
lic=md.get('LicenseShortName',{}).get('value','')
artist=re.sub('<[^>]+>','',md.get('Artist',{}).get('value',''))[:100]
source=p['imageinfo'][0].get('descriptionurl','')
meta=json.load(open('data/images.json'))
meta['huluobo']={'src':'/img/food/huluobo.jpg','title':name,'license':lic,'artist':artist,'source':source}
json.dump(meta,open('data/images.json','w'),ensure_ascii=False,indent=2)
print('ok',len(data)//1024,lic,artist,source)
