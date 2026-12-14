import glob,sys
from PIL import Image,ImageDraw
fs=sorted(glob.glob('rev/f_*.png')); cols=4; per=16
for p in range(0,len(fs),per):
    sh=Image.new('RGB',(540*cols,490*4)); d=ImageDraw.Draw(sh)
    for i,f in enumerate(fs[p:p+per]):
        im=Image.open(f); x=(i%cols)*540; y=(i//cols)*490; sh.paste(im,(x,y)); d.text((x+6,y+6),f"t={int(f[-6:-4])-1}s",fill='yellow')
    sh.save(f'rev_{p//per}.png')
