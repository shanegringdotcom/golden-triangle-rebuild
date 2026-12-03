# Replace Unsplash stock with Golden Triangle's own photos (Shane, Dec 3: "use thier photos").
import json, re, os
here = os.path.dirname(os.path.abspath(__file__))
pool = json.load(open(os.path.join(here, '..', 'pool.json')))
TRIPS = os.path.join(here, '..', 'site', 'src', 'data', 'trips.json')
U = lambda i: f'https://hercules-cdn.com/cdn-cgi/image/w=1600,quality=72,fit=scale-down,format=auto/file_{pool[i]}'
hero = {
 'chiang-mai-dirt-bike-day':48,'chiang-dao-dirt-escape-2-days':12,'thai-dirt-taster-3-days':56,
 'pai-jungle-enduro-4-days':46,'mae-hong-son-1864-curves-4-days':15,'elephants-rafting-loop-5-days':24,
 'spirit-of-the-north-5-days':25,'northern-peaks-6-days':16,'golden-triangle-nan-6-days':17,
 'highlands-odyssey-8-days':57,'siam-overland-8-days':18,'lanna-kingdom-grand-tour-10-days':34,
 'unseen-thailand-12-days':27,'golden-triangle-express-3-days':9,'golden-triangle-chiang-kham-5-days':10,
 'pai-golden-triangle-epic-6-days':8,'extended-mekong-adventure-7-days':2,'chiang-rai-mekong-luang-prabang-7-days':4,
 'chiang-rai-golden-triangle-scooter-day':3,'chiang-rai-temples-waterfall-scooter-day':7,
 'chiang-rai-mae-kok-river-loop-day':45,'chiang-rai-phu-chi-fa-sunrise-scooter-2-days':28,
 'chiang-rai-doi-chang-wawee-scooter-2-days':52,'chiang-rai-highlands-golden-triangle-scooter-3-days':5,
}
pad = {
 'scooter':[2,3,4,5,8,9,10,52,58,0,7],
 'road':[13,14,15,16,17,18,26,27,57,7,34],
 'offroad':[12,25,35,44,45,46,47,48,49,53,54,55,56],
 'mixed':[13,2,12,15],
}
culture=[19,21,29,37,40,43,51,24,30,63]
t = json.load(open(TRIPS))
fid = lambda u: (re.search(r'file_([A-Za-z0-9_-]+)', u) or [None,None])[1]
for i,x in enumerate(t):
    if x['slug'] in hero: x['hero'] = U(hero[x['slug']])
    g = [u for u in x['gallery'] if 'unsplash' not in u and fid(u) != fid(x['hero'])]
    seen = {fid(u) for u in g} | {fid(x['hero'])}
    want = 6 if x['kind']=='multi' else 4
    cand = pad.get(x['style'],pad['road'])
    cand = cand[i % len(cand):] + cand[:i % len(cand)]
    if x['kind']=='multi': cand = cand[:3] + culture[i % len(culture):] + culture[:i % len(culture)] + cand[3:]
    for c in cand:
        if len(g) >= want: break
        if pool[c] not in seen: g.append(U(c)); seen.add(pool[c])
    x['gallery'] = g
json.dump(t, open(TRIPS,'w'), ensure_ascii=False, indent=1)
print('unsplash left:', sum('unsplash' in u for x in t for u in [x['hero']]+x['gallery']))
