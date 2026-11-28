import json, collections, pathlib
nodes = json.load(open('raw/api_nodes.json'))['data']
tasks = json.load(open('raw/api_tasks.json'))['data']
events = json.load(open('raw/api_events.json'))['data']
print('nodes', len(nodes))
bal = sum(n.get('grain_balance') or 0 for n in nodes)
fro = sum(n.get('grain_frozen_balance') or 0 for n in nodes)
print('balance', bal, 'frozen', fro, 'rmb', bal/10)
print('keys', sorted(nodes[0].keys()))
print('top5', [(n['name'][:12], n.get('grain_balance')) for n in sorted(nodes, key=lambda x: -(x.get('grain_balance') or 0))[:5]])
print('with members', sum(1 for n in nodes if n.get('node_member')), 'members total?', [k for k in nodes[0].keys() if 'member' in k])
print('tasks', len(tasks))
print('task keys', sorted(tasks[0].keys()))
print('rewards', sum(t.get('total_reward_amount') or 0 for t in tasks))
print('statuses', collections.Counter(t.get('my_status') for t in tasks))
print('events', len(events), [e.get('title','')[:20] for e in events[:5]])
