import json, sys
data=json.load(open('articles.json'))
arts=data if isinstance(data,list) else data.get('articles',[])
ids=set(); slugs=set()
for a in arts:
    for k in ['id','title','category','snippet','body']:
        if k not in a: raise SystemExit(f'Falta {k} en {a}')
    if a['id'] in ids: raise SystemExit('ID duplicado')
    ids.add(a['id'])
print(f'OK {len(arts)} cápsulas')
