import json
p='data/food.json'; d=json.load(open(p))

profiles = {
 'lichun': (['困倦','口干','过敏'], ['vc','fiber','betaCarotene'], ['芽菜','绿叶菜','少油']),
 'yushui': (['湿冷','乏力','胃口差'], ['vc','fiber','potassium'], ['荠菜','春笋','汤水']),
 'jingzhe': (['口干','过敏','上火感'], ['betaCarotene','vc','water'], ['梨','春笋','汤水']),
 'chunfen': (['困倦','过敏','口干'], ['vc','fiber','betaCarotene'], ['香椿','绿叶菜','豆腐']),
 'qingming': (['湿重','胃口差','困'], ['fiber','vc','potassium'], ['春笋','荠菜','清淡']),
 'guyu': (['湿热','困','口干'], ['potassium','vc','water'], ['莴笋','芹菜','汤水']),
 'lixia': (['出汗','胃口差','口干'], ['water','potassium','vc'], ['蚕豆','黄瓜','汤水']),
 'xiaoman': (['湿热','口干','食欲差'], ['water','potassium','vc'], ['苦瓜','黄瓜','少油']),
 'mangzhong': (['出汗多','乏力','口干'], ['potassium','water','vc'], ['毛豆','番茄','汤水']),
 'xiazhi': (['口干','出汗','食欲差'], ['water','potassium','vc'], ['番茄','绿豆','汤水']),
 'xiaoshu': (['口干','出汗多','食欲差'], ['water','potassium','betaCarotene'], ['冬瓜','胡萝卜','汤水']),
 'dashu': (['湿热','乏力','口干'], ['water','potassium','fiber'], ['冬瓜','薏米','汤水']),
 'liqiu': (['秋燥','口干','皮肤干'], ['betaCarotene','water','fiber'], ['梨','莲藕','汤水']),
 'chushu': (['燥','乏力','口干'], ['betaCarotene','potassium','fiber'], ['百合','银耳','汤水']),
 'bailu': (['凉燥','口干','便秘'], ['betaCarotene','fiber','vc'], ['红薯','山药','粥']),
 'qiufen': (['秋燥','便秘','胃口好'], ['fiber','betaCarotene','potassium'], ['板栗','芋头','根菜']),
 'hanlu': (['凉燥','皮肤干','口干'], ['betaCarotene','fiber','potassium'], ['核桃','莲藕','汤水']),
 'shuangjiang': (['燥','胃口好','口干'], ['betaCarotene','fiber','potassium'], ['柿子','萝卜','根菜']),
 'lidong': (['冷','蔬果少','皮肤干'], ['vc','fiber','calcium'], ['白菜','萝卜','热食']),
 'xiaoxue': (['干冷','蔬果少','皮肤干'], ['vc','fiber','calcium'], ['豌豆尖','豆腐','热汤']),
 'daxue': (['冷','便秘','蔬果少'], ['fiber','vc','calcium'], ['根菜','木耳','热食']),
 'dongzhi': (['冷','日照少','便秘'], ['calcium','fiber','potassium'], ['莲藕','山药','汤水']),
 'xiaohan': (['冷','口干','蔬果少'], ['betaCarotene','vc','fiber'], ['南瓜','小米','热粥']),
 'dahan': (['冷','年节油腻','便秘'], ['fiber','vc','potassium'], ['酸腌菜','豆腐','清淡']),
}
for t in d['terms']:
    if t['id'] in profiles:
        body,gaps,strategy=profiles[t['id']]
        t['body']=body; t['gaps']=gaps; t['strategy']=strategy

# add carrot
if not any(i['name']=='胡萝卜' for i in d['ingredients']):
    d['ingredients'].append({'id':'huluobo','name':'胡萝卜','cat':'根菜','season':[5,6,7,8,9,10,11],'local':True,
      'per100g':{'kcal':39,'protein':1.0,'fat':0.2,'carb':8.8,'fiber':2.8,'calcium':32,'iron':0.5,'vc':13,'betaCarotene':4130,'potassium':193},
      'allergens':[],'avoid':[],'note':'本地胡萝卜；β-胡萝卜素是脂溶性，少油同烹更好吸收。','tags':['β-胡萝卜素','补钾','耐存']})

nut = {
 '冬瓜':(78,0),'番茄':(163,550),'南瓜':(145,890),'菠菜':(311,2920),'豌豆尖':(220,2700),
 '莲藕':(243,20),'雪梨':(92,10),'洋芋':(342,0),'毛豆':(478,130),'板栗':(442,190),'芋头':(378,20),
 '红薯':(130,750),'小米':(284,100),'北豆腐':(125,0),'香菇（鲜）':(304,0),'木耳（干）':(757,0),
 '白菜':(130,120),'白萝卜':(173,0),'紫萝卜':(230,0),'儿菜':(280,500),'青蚕豆':(391,300),
 '酸腌菜':(200,0),'饵丝':(20,0),'苦荞粉':(300,0),'核桃':(385,30),'花生':(587,5),'枸杞（干）':(434,0),
 '荸荠':(306,0),'薄荷':(390,0),'香干':(140,0),'百合（鲜）':(510,0),'银耳（干）':(1588,0),'莲子':(846,0),
 '菱角':(437,0),'柿子':(151,0),'石榴':(231,0),'绿豆':(787,0),'薏米':(238,0),'玉米':(238,0),
 '豇豆':(145,0),'空心菜':(243,0),'苋菜':(340,0),'苦瓜':(256,0),'丝瓜':(115,0),'黄瓜':(102,0),
 '茄子':(142,0),'韭菜':(247,0),'香椿':(172,0),'春笋':(389,0),'荠菜':(280,0),'莴笋':(212,0),
 '芹菜':(206,0),'豌豆':(332,0),'腐竹':(553,0),'藜麦':(563,0),'燕麦':(214,0),'青梅':(0,0),'艾草':(0,0),
}
for i in d['ingredients']:
    if i['name'] in nut:
        k,b=nut[i['name']]
        i['per100g']['potassium']=k; i['per100g']['betaCarotene']=b

by={i['name']:i for i in d['ingredients']}
def add(rid,name,term,items,steps,culture):
    if any(r['id']==rid for r in d['recipes']): return
    d['recipes'].append({'id':rid,'name':name,'term':term,'items':[[by[n]['id'],g] for n,g in items],'steps':steps,'culture':culture,'refs':['CFCT6','DRI2023','GUIDE2022']})
add('r31','冬瓜胡萝卜汤','xiaoshu',[('冬瓜',200),('胡萝卜',100),('番茄',80),('香菇（鲜）',30)],
    ['冬瓜连皮切块，胡萝卜切滚刀','番茄切块，香菇切片','水开下冬瓜、胡萝卜煮 15 分钟','下番茄、香菇再煮 8 分钟，盐少许'],
    '小暑湿热，冬瓜补水、胡萝卜补 β-胡萝卜素；一碗汤，把出汗丢掉的钾和水分补回来。')
add('r32','胡萝卜炒香干','lichun',[('胡萝卜',150),('香干',80)],
    ['胡萝卜切丝，香干切条','少油先炒胡萝卜 2 分钟','下香干，盐少许，翻炒出锅'],
    '立春前后，胡萝卜耐存、香干补蛋白；少油同炒，帮 β-胡萝卜素吸收。')

json.dump(d,open(p,'w'),ensure_ascii=False,indent=2)
print('terms',len(d['terms']),'ingredients',len(d['ingredients']),'recipes',len(d['recipes']))
print('bodies',sum(1 for t in d['terms'] if t.get('body')),'carrot',by.get('胡萝卜',{}).get('id'))
