import os,json;A=os.path.dirname(os.path.abspath(__file__))+'/'
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer as I
from fontTools.pens.basePen import BasePen
f=TTFont(A+'../../carrosseis/pecas/funnel-display.woff2');f=I.instantiateVariableFont(f,{'wght':600},overlap=I.OverlapMode.REMOVE)
gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm
class P(BasePen):
    def __init__(s,g):super().__init__(g);s.o=[]
    def _moveTo(s,p):s.o+=['m',*p]
    def _lineTo(s,p):s.o+=['l',*p]
    def _qCurveToOne(s,c,p):s.o+=['q',*p,*c]
    def _curveToOne(s,a,b,p):s.o+=['b',*p,*a,*b]
G={}
for ch in sorted(set(' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzáàâãéêíóôõúç0123456789º–')):
    if ord(ch) not in cm:print('falta',ch);continue
    n=cm[ord(ch)];p=P(gs);gs[n].draw(p);G[ch]={'ha':f['hmtx'][n][0],'o':' '.join(str(round(v)) if not isinstance(v,str) else v for v in p.o)}
json.dump({'glyphs':G,'familyName':'FD','resolution':U,'boundingBox':{'xMin':0,'xMax':U,'yMin':-200,'yMax':900},'underlineThickness':50},open(A+'fd600.json','w'));print(len(G),'letras',U)
