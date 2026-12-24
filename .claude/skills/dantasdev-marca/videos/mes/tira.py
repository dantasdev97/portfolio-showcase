import os
import sys,glob;from PIL import Image,ImageDraw
O,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=[f for a in sys.argv[4:] for f in range(*map(int,a.split(':')))];h=w*16//9;W=Image.new('RGB',(c*(w+4),-(-len(L)//c)*(h+4)),(150,0,150));d=ImageDraw.Draw(W);A={int(p.split('/')[-1][:-5]):p for p in glob.glob(os.path.dirname(os.path.abspath(__file__))+'/q/*.jpeg')}
for i,f in enumerate(L):
    if f in A:x,y=i%c*(w+4),i//c*(h+4);W.paste(Image.open(A[f]).resize((w,h),1),(x,y));d.text((x+4,y+3),str(f),fill=(255,200,0))
W.save(O,quality=88)
