# Junta em public/ o que o vídeo usa: letras, grão e as capturas reais (com os preços tapados)
import os,random,shutil
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__))+'/';K=A+'../../ecras/';O=A+'public/';os.makedirs(O,exist_ok=True)
shutil.copy(A+'../../../../../src/assets/fonts/geist-latin.woff2',O+'geist.woff2')
k=820/393
for n,o,t in(('barbearia-of-brothers','barbearia',[(20,155,290,46)]),('mimiart','mimiart',[(14,262,60,22),(14,711,60,22)]),('kromacar','kromacar',[])):
    i=Image.open(K+n+'.webp').convert('RGB')
    for x,y,w,h in t:i.paste(i.getpixel((int((x-6)*k),int(y*k))),(int(x*k),int(y*k),int((x+w)*k),int((y+h)*k)))
    if n=='kromacar':
        c=Image.new('RGB',(820,1633));c.paste(i.crop((0,0,820,1465)),(0,0));c.paste(i.crop((0,1607,820,1775)),(0,1465));i=c;o='kromacar2'
    i.save(O+o+'.jpg',quality=93)
random.seed(4);n=Image.new('L',(360,360));n.putdata([random.randint(90,165) for _ in range(360*360)]);n.save(O+'grao.png')
# fundos desfocados de antemão: em direto, cada fotograma demorava dez vezes mais
from PIL import ImageFilter
for a,b,r in(('fecha-059','fecha-desf',16),('aberto-069','aberto-desf',14)):
    if os.path.exists(O+f'3d/{a}.jpg'):Image.open(O+f'3d/{a}.jpg').filter(ImageFilter.GaussianBlur(r)).save(O+f'3d/{b}.jpg',quality=93)
