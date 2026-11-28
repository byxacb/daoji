import json
p='data/food.json'; d=json.load(open(p))
by_name={i['name']:i for i in d['ingredients']}
def add(rid,name,term,items,steps,culture):
    if any(r['id']==rid for r in d['recipes']): return
    d['recipes'].append({'id':rid,'name':name,'term':term,'items':[[by_name[n]['id'],g] for n,g in items],'steps':steps,'culture':culture,'refs':['CFCT6','DRI2023','GUIDE2022']})
add('r28','南瓜蒸百合','qiufen',[('南瓜',200),('百合（鲜）',80)],
    ['南瓜切厚片，铺碗底','百合掰瓣，铺在南瓜上','蒸 18 分钟，不加糖','出锅撒少许枸杞'],
    '秋分南瓜老熟，百合清甜；蒸出来的甜，不靠糖。')
add('r29','莲藕山药汤','hanlu',[('莲藕',150),('山药',100),('花生',30)],
    ['莲藕切块，山药去皮切段','花生提前泡 1 小时','水开下花生煮 20 分钟','下莲藕、山药再煮 20 分钟，盐少许'],
    '寒露前后，莲藕粉、山药绵；一锅汤，是秋天的底。')
add('r30','芋头板栗饭','shuangjiang',[('芋头',120),('板栗',60),('小米',60)],
    ['芋头切块，板栗去壳','小米淘净，加水没过一指','铺芋头、板栗，小火焖 25 分钟','关火焖 5 分钟'],
    '霜降前后，芋头与板栗都粉；一锅饭，是山里的秋收。')
json.dump(d,open(p,'w'),ensure_ascii=False,indent=2)
print(len(d['recipes']))
