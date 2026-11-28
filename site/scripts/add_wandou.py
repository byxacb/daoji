import json
p='data/food.json'; d=json.load(open(p))
if not any(i['name']=='豌豆' for i in d['ingredients']):
    d['ingredients'].append({'id':'wandou','name':'豌豆','cat':'豆类','season':[4,5,6],'local':True,
      'per100g':{'kcal':111,'protein':7.4,'fat':0.3,'carb':21.2,'fiber':3.0,'calcium':21,'iron':1.7,'vc':14},
      'allergens':[],'avoid':[],'note':'鲜豌豆；老豌豆磨粉做豌豆粉。'})
# ensure allergens on existing
for i in d['ingredients']:
    if i['name'] in ('北豆腐','香干') and '大豆' not in i['allergens']: i['allergens'].append('大豆')
    if i['name']=='花生' and '花生' not in i['allergens']: i['allergens'].append('花生')
    if i['name']=='核桃' and '坚果' not in i['allergens']: i['allergens'].append('坚果')
json.dump(d,open(p,'w'),ensure_ascii=False,indent=2)
print(len(d['ingredients']))
print([i['name'] for i in d['ingredients'] if i['name']=='豌豆'])
