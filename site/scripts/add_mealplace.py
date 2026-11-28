import json
p='data/routes.json'; rs=json.load(open(p))
meal={'gucheng':'无相颂','cangshan':'寂照庵','xizhou':'喜洲老街'}
for r in rs: r['mealPlace']=meal.get(r['id'], r['stops'][0]['place'])
json.dump(rs,open(p,'w'),ensure_ascii=False,indent=2)
print([(r['id'],r['mealPlace']) for r in rs])
