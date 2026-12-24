# aproxima as fotografias da paleta: cinzas esverdeados escuros, sem perder o desgaste
from PIL import Image
import numpy as np
import os,sys
D=os.path.join(os.path.abspath(sys.argv[1]),'ph','')
def h(c):return np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
def tom(n,o,esc,cla,sat=.25,g=1.0):
    a=np.asarray(Image.open(D+f't/{n}/Diffuse.jpg').convert('RGB'),float);l=(a@[.3,.59,.11]);p,q=np.percentile(l,[2,98]);v=np.clip((l-p)/(q-p),0,1)**g
    b=h(esc)+(h(cla)-h(esc))*v[...,None];b=b+(a-l[...,None])*sat;os.makedirs(D+'x',exist_ok=True);Image.fromarray(np.clip(b,0,255).astype('uint8')).save(D+f'x/{o}.jpg',quality=92)
tom('green_metal_rust','estore','#343a37','#9aa19d',.32)
tom('green_metal_rust','chapa','#141817','#363e3a',.25)
tom('long_white_tiles','azulejo','#0d100e','#333b37',.06,.8)
tom('patterned_cobblestone','calcada','#1a1e1c','#a3aaa4',.25,.9)
tom('granite_tile','pedra','#4a514d','#9aa39d',.1)
tom('wood_cabinet_worn_long','madeira','#1a130d','#75583f',.25)
tom('wood_table_large','mesa','#15110d','#64503e',.18)
tom('painted_plaster_wall','reboco','#3f4541','#868c84',.12)
