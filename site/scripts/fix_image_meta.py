import json, shutil, os
meta=json.load(open('data/images.json'))
shutil.copyfile('public/img/food/banli_roast.jpg','public/img/food/banli.jpg')
for f in ['banli_roast.jpg','banli_nuts.jpg']:
    p='public/img/food/'+f
    if os.path.exists(p): os.remove(p)
fix={
 'lianou':('Lotus root.jpg','CC BY-SA 2.0','FotoosRobin','https://commons.wikimedia.org/wiki/File:Lotus_root.jpg'),
 'fanqie':('Ripe tomatoes in a tray.jpg','CC BY-SA 4.0','Queen Asali','https://commons.wikimedia.org/wiki/File:Ripe_tomatoes_in_a_tray.jpg'),
 'doufu':('Japanese SilkyTofu (Kinugoshi Tofu).JPG','CC BY-SA 3.0','DryPot','https://commons.wikimedia.org/wiki/File:Japanese_SilkyTofu_(Kinugoshi_Tofu).JPG'),
 'kugua':('Bitter gourd cut.jpg','CC BY-SA 3.0','Sengai Podhuvan','https://commons.wikimedia.org/wiki/File:Bitter_gourd_cut.jpg'),
 'yutou':('Taro root (taro corm).jpg','CC BY-SA 4.0','Susan Slater','https://commons.wikimedia.org/wiki/File:Taro_root_(taro_corm).jpg'),
 'banli':('Roasted chestnuts.jpg','CC0','Fumikas Sagisavas','https://commons.wikimedia.org/wiki/File:Roasted_chestnuts.jpg'),
 'nangua':('Pumpkin.jpg','CC BY-SA 3.0','Fredde 99','https://commons.wikimedia.org/wiki/File:Pumpkin.jpg'),
}
for k,(title,lic,artist,source) in fix.items():
    meta[k]={'src':'/img/food/'+k+'.jpg','title':title,'license':lic,'artist':artist,'source':source}
json.dump(meta,open('data/images.json','w'),ensure_ascii=False,indent=2)
print(len(meta))
