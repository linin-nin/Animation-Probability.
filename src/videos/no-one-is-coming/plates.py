import numpy as np,sys
from PIL import Image
W,H=1920,1080;y,x=np.mgrid[0:H,0:W].astype(np.float32);rng=np.random.default_rng(4)
def plate(p,gx):
    top=np.array([9,12,15.]);hor=np.array([26,33,37.]);k=np.clip(y/900,0,1)[...,None]**2.2
    im=top+(hor-top)*k
    d=np.sqrt(((x-gx)/1.9)**2+((y-905)*1.25)**2)
    for amp,r,c in [(.75,430,[150,112,78]),(.7,190,[185,135,90])]:
        im=im+p*amp*np.exp(-(d/r)**2*1.1)[...,None]*np.array(c)
    im+=rng.normal(0,1.5,(H,W))[...,None]+rng.uniform(-.5,.5,im.shape)
    return Image.fromarray(np.clip(im,0,255).round().astype(np.uint8))
plate(.22,1500).save(sys.argv[1]+'/night.png');plate(.95,1500).save(sys.argv[1]+'/dawn.png')
