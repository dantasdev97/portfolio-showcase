# Trata uma fotografia para o estilo da marca: preto e branco com um toque de verde.
# Uso: python3 foto.py <entrada> <saida.jpg> [largura altura]
import sys
from PIL import Image,ImageOps,ImageEnhance
e,s=sys.argv[1:3];a=ImageOps.exif_transpose(Image.open(e)).convert('L')
if len(sys.argv)>4:a=ImageOps.fit(a,(int(sys.argv[3]),int(sys.argv[4])),Image.LANCZOS)
ImageOps.colorize(ImageEnhance.Contrast(a).enhance(1.12),'#080b0a','#f3f7f5',mid='#7b8480').save(s,quality=92)
