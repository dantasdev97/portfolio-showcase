# python3 baixa.py <pasta>: texturas e objetos CC0 (domínio público) da Poly Haven
import json,urllib.request as u
import os,sys
D=os.path.join(os.path.abspath(sys.argv[1]),'ph','')
from concurrent.futures import ThreadPoolExecutor as P
T='worn_shutter painted_metal_shutter rusted_shutter patterned_cobblestone cobblestone_floor_04 painted_plaster_wall plastered_wall_04 long_white_tiles interior_tiles granite_tile wood_cabinet_worn_long wood_table_large green_metal_rust metal_plate_02 hessian_230 brushed_concrete'.split()
M='industrial_wall_lamp potted_plant_02 potted_plant_04 standing_chalkboard_01 BarberShopChair_01 CashRegister_01 wooden_display_shelves_01 wooden_crate_01 CoffeeCart_01 rollershutter_window_01 tea_set_01 caged_hanging_light hanging_industrial_lamp wine_bottles_01 outdoor_table_chair_set_01 decorative_book_set_01'.split()
H='cobblestone_street_night hansaplatz'.split()
def g(x):
    for _ in range(3):
        try:return u.urlopen(u.Request(x,headers={'User-Agent':'asset-browser/1.0'}),timeout=25).read()
        except Exception as e:er=e
    raise er
def s(url,p):
    p=os.path.normpath(p);assert p.startswith(D) and url.startswith('https://dl.polyhaven.org/')
    if not os.path.exists(p):
        os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(g(url))
def f(a):
    k,n=a
    try:
        j=json.loads(g('https://api.polyhaven.com/files/'+n));o=[]
        if k=='t':
            for m in('Diffuse','nor_gl','arm','Rough'):
                if m in j and not(m=='Rough' and 'arm' in j):o.append((j[m]['2k']['jpg']['url'],f'{D}t/{n}/{m}.jpg'))
        elif k=='h':o.append((j['hdri']['2k']['hdr']['url'],f'{D}h/{n}.hdr'))
        else:
            r=j['gltf'].get('1k') or list(j['gltf'].values())[0];r=r['gltf'];o.append((r['url'],f'{D}m/{n}/m.gltf'));o+=[(v['url'],f'{D}m/{n}/{p}') for p,v in r['include'].items()]
        with P(4) as q:list(q.map(lambda z:s(*z),o))
        return n,'ok',len(o)
    except Exception as e:return n,repr(e)[:90]
with P(8) as p:
    for r in p.map(f,[('t',x) for x in T]+[('m',x) for x in M]+[('h',x) for x in H]):print(*r)
