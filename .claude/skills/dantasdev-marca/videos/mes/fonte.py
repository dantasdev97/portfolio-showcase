# Funnel Display 600 com o «b» sem o pé esquerdo, que em títulos se lê como um ponto
import os
import sys;A=os.path.dirname(os.path.abspath(__file__))+'/'
from fontTools.ttLib import TTFont;from fontTools.varLib import instancer as I
f=TTFont(A+'../../carrosseis/pecas/funnel-display.woff2');f=I.instantiateVariableFont(f,{'wght':600})
n=f.getBestCmap()[ord('b')];g=f['glyf'][n];c=g.coordinates;print(n,g.numberOfContours,sorted({x for x,y in c})[:5])
for i,(x,y) in enumerate(c):c[i]=(max(x,108)-40,y)
g.recalcBounds(f['glyf']);a,l=f['hmtx'][n];f['hmtx'][n]=(a-40,g.xMin);f.flavor='woff2';f.save(A+'public/titulos.woff2')
