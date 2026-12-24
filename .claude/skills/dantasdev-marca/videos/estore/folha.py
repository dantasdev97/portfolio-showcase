import sys;from PIL import Image
o,ts,c,w,s=sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];h=w*16//9;W=Image.new('RGB',(c*(w+6),-(-len(ts)//c)*(h+6)),'#a0a')
for i,t in enumerate(ts):W.paste(Image.open(f'{o}/{t}.jpg').resize((w,h),1),(i%c*(w+6),i//c*(h+6)))
W.save(s,quality=92)
