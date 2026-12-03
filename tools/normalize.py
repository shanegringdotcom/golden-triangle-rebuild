import json, re, sys, glob, os
D='/tmp/claude-0/s/801954425304/scratchpad/gtm/data'
OUT='/tmp/claude-0/s/801954425304/scratchpad/gtm/site/src/data/trips.json'
order=[l.strip() for l in open(D+'/slugs.txt') if l.strip()]
raw={}
for f in sorted(glob.glob(D+'/trips-*.json')):
    for t in json.load(open(f)): raw[t['slug']]=t

def g(t,*ks,default=None):
    for k in ks:
        if k in t and t[k] not in (None,'',[]): return t[k]
    return default

def num(x):
    if x is None: return None
    if isinstance(x,(int,float)): return x
    m=re.search(r'[\d,]+',str(x).replace('≈',''))
    return int(m.group().replace(',','')) if m else None

def listify(x):
    if x is None: return []
    if isinstance(x,str): return [x]
    out=[]
    for i in x:
        if isinstance(i,dict):
            out.append(' : '.join(str(v) for v in i.values() if v) if 'name' not in i else (i['name']+(': '+str(i.get('price')) if i.get('price') else '')))
        else: out.append(str(i))
    return out

def meals(m):
    if m is None: return None
    if isinstance(m,list): return ', '.join(m)
    if isinstance(m,dict): return ', '.join(f'{k}' for k,v in m.items() if v)
    return str(m)

res=[]
for slug in order:
    t=raw.get(slug)
    if not t: continue
    name=re.sub(r'\s*[–-]\s*\d+\s*Days?$','',t['name']).strip()
    dur=g(t,'duration',default={})
    days=nights=None
    if isinstance(dur,dict): days=dur.get('days'); nights=dur.get('nights')
    elif isinstance(dur,str):
        m=re.search(r'(\d+)\s*day',dur,re.I); days=int(m.group(1)) if m else None
        m=re.search(r'(\d+)\s*night',dur,re.I); nights=int(m.group(1)) if m else None
    if slug=='custom-trip': days=days or 0
    itin=g(t,'itinerary',default=[]) or []
    if not days and itin: days=len(itin)
    price=g(t,'price',default={}) or {}
    if isinstance(price,dict):
        thb=num(g(price,'thb','THB','amount_thb'))
        unit=g(price,'per','basis','unit',default='per rider')
    else:
        thb=num(price); unit='per rider'
    if thb is None: thb=num(g(t,'price_thb'))
    unit=('per person' if 'person' in str(unit) else 'per rider') if thb else None
    types=' '.join(listify(g(t,'type',default=[]))+[g(t,'category',default='') or '', name]).lower()
    if slug=='custom-trip': style='mixed'
    elif re.search(r'off-road|offroad|enduro|dirt|trail|single track',types): style='offroad'
    elif 'scooter' in types: style='scooter'
    else: style='road'
    route=listify(g(t,'route',default=[]))
    alltext=' '.join(route+[name]).lower()
    laos=bool(re.search(r'laos|luang prabang|huay xai|houayxay|pak beng|xienghone|mekong wild',alltext)) and 'don sao' not in alltext
    base='Chiang Rai' if (slug.startswith('chiang-rai') or 'Chiang Rai' in str(g(t,'start',default=''))[:10]) else 'Chiang Mai'
    wps=[]
    for w in g(t,'waypoints',default=[]) or []:
        try: wps.append({'name':w['name'],'lat':round(float(w['lat']),4),'lng':round(float(w['lng']),4),'overnight':bool(w.get('overnight'))})
        except Exception: pass
    hero=g(t,'hero_image','hero','heroImage')
    if isinstance(hero,dict): hero=hero.get('url')
    gal=[x['url'] if isinstance(x,dict) else x for x in (g(t,'gallery','gallery_images',default=[]) or [])]
    it=[]
    for d in itin:
        it.append({
          'day': d.get('day'),
          'title': d.get('title'),
          'km': num(d.get('km')),
          'time': d.get('riding_time') or d.get('time'),
          'overnight': d.get('overnight'),
          'meals': meals(d.get('meals')),
          'terrain': d.get('terrain'),
          'body': d.get('description') or d.get('body'),
          'stops': [ {'time':s.get('time'),'title':s.get('title') or s.get('name'),'km':num(s.get('km')),'body':s.get('description')} for s in (d.get('stops') or []) if isinstance(s,dict)],
        })
    if not it and t.get('schedule'):
        it=[{'day':1,'title':name,'km':num(g(t,'distance_km')),'time':None,'overnight':None,'meals':None,'terrain':None,'body':None,
             'stops':[{'time':s.get('time'),'title':s.get('title') or s.get('name'),'km':num(s.get('km')),'body':s.get('description')} for s in t['schedule'] if isinstance(s,dict)]}]
    faqs=[{'q':f.get('q') or f.get('question'),'a':f.get('a') or f.get('answer')} for f in (g(t,'faqs',default=[]) or []) if isinstance(f,dict)]
    tags=[x for x in listify(g(t,'badges',default=[]))]
    if not tags and 'badges' not in t:
        tags=[x for x in listify(t.get('tags')) if x not in ('Multi-Day','Day Trip','Off-Road')]
    if slug=='northern-loop-adventure' and 'Best Seller' not in tags: tags=['Best Seller']+tags
    res.append({
      'slug':slug,'name':name,'tagline':g(t,'tagline','short_description',default=''),
      'kind':'custom' if slug=='custom-trip' else ('day' if (days or 0)<=1 else 'multi'),
      'style':style,'laos':laos,'base':base,
      'days':days or 0,'nights':nights,
      'distanceKm':num(g(t,'distance_km','distance')),
      'difficulty':g(t,'difficulty',default=None),
      'groupSize':re.sub(r'\s*\(.*?\)','',str(g(t,'group_size','groupSize',default='1–8 riders'))),
      'category':g(t,'category',default=None),
      'tags':tags,
      'priceThb':thb,'priceUnit':unit,
      'extras':listify(g(t,'extras',default=[])),
      'bikes':listify(g(t,'bike_options','bikes',default=[])),
      'highlights':listify(g(t,'highlights',default=[])),
      'route':route,
      'itinerary':it,
      'included':listify(g(t,'included',default=[])),
      'excluded':listify(g(t,'not_included','excluded',default=[])),
      'faqs':faqs,'hero':hero,'gallery':gal,'waypoints':wps,
    })
json.dump(res,open(OUT,'w'),ensure_ascii=False,indent=1)
print(len(res),'trips;', 'missing:',[s for s in order if s not in raw])
for r in res: print(f"{r['slug'][:40]:40} {r['kind']:6} {r['style']:8} d{r['days']} thb{r['priceThb']} wp{len(r['waypoints'])} it{len(r['itinerary'])} laos{int(r['laos'])} hero{'Y' if r['hero'] else 'N'}")
