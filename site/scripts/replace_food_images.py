import json, os, urllib.parse, urllib.request, re

OUT='public/img/food'
picks = {
 'lianou': ('File:Lotus root.jpg','CC BY-SA'),
 'fanqie': ('File:Ripe tomatoes in a tray.jpg','CC BY-SA 4.0'),
 'doufu': ('File:Japanese SilkyTofu (Kinugoshi Tofu).JPG','CC BY-SA 3.0'),
 'kugua': ('File:Bitter gourd cut.jpg','CC BY-SA 3.0'),
 'yutou': ('File:Taro root (taro corm).jpg','CC BY-SA 4.0'),
 'banli': ('File:Sweet Chestnut Fruits.jpg','CC BY-SA 3.0'),
 'nangua': ('File:Pumpkin.jpg','CC BY-SA'),
}
meta=json.load(open('data/images.json'))
for iid,(title,lic) in picks.items():
    name=title.replace('File:','')
    url='https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(name)+'?width=900'
    req=urllib.request.Request(url, headers={'User-Agent':'shiguang-hackathon/1.0'})
    try:
        data=urllib.request.urlopen(req, timeout=40).read()
        open(os.path.join(OUT,iid+'.jpg'),'wb').write(data)
        meta[iid]={'src':'/img/food/'+iid+'.jpg','title':name,'license':lic,'artist':'','source':'https://commons.wikimedia.org/wiki/'+urllib.parse.quote(title.replace(' ','_'))}
        print(iid,'OK',len(data)//1024,'KB')
    except Exception as e:
        print(iid,'ERR',e)
json.dump(meta,open('data/images.json','w'),ensure_ascii=False,indent=2)
