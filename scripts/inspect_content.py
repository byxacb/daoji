import json
nodes = json.load(open('raw/api_nodes.json'))['data']
tasks = json.load(open('raw/api_tasks.json'))['data']
events = json.load(open('raw/api_events.json'))['data']
for t in tasks:
    print('TASK', t.get('status'), t.get('reward_amount'), t.get('total_reward_amount'), '|', t.get('title'), '|', (t.get('node') or {}).get('name'))
print('--- events ---')
for e in events:
    print(e.get('title'), '|', (e.get('description') or '')[:120].replace('\n',' '))
print('--- nodes sample ---')
for n in nodes:
    d = (n.get('description') or '').replace('\n',' ')
    print(n['name'][:18], '|', n.get('grain_balance'), '|', d[:100])
