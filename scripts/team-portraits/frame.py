# Frames the black-and-white team portraits (public/team/bw) for the 588 x 425 team cards so every face is about
# the same size with room above the head and above the name (Ntukwasi, 10 Dec). Face boxes in faces.json come
# from OpenCV's frontal-face Haar cascade. Usage (OpenCV 4 with its data files):
#   python scripts/team-portraits/frame.py 360 610 public/team/framed
# 360 = eyebrow-to-chin height and 610 = chin line, both in the 1176 x 850 (2x) output.
import cv2, json, numpy as np, sys
res=json.load(open(__file__.rsplit('/',1)[0]+'/faces.json')); d='public/team/bw/'
CW,CH=1176,850
F=float(sys.argv[1]); CHIN=float(sys.argv[2]); out=sys.argv[3]
for f,r in res.items():
    if f=='ameh-idoko.png': continue
    im=cv2.imread(d+f); H,W=im.shape[:2]
    x,y,w,h=r['faces'][0]
    s=F/h
    chin=CHIN
    ox=CW/2-(x+w/2)*s
    oy=chin-(y+h)*s
    M=np.float32([[s,0,ox],[0,s,oy]])
    sharp=cv2.warpAffine(im,M,(CW,CH),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    mask=cv2.warpAffine(np.full((H,W),255,np.uint8),M,(CW,CH),flags=cv2.INTER_NEAREST,borderValue=0)
    # backdrop: the reflected photo, heavily blurred and a little darker
    small=cv2.resize(sharp,(CW//8,CH//8),interpolation=cv2.INTER_AREA)
    small=cv2.GaussianBlur(small,(0,0),9)
    back=cv2.resize(small,(CW,CH),interpolation=cv2.INTER_CUBIC)
    back=back
    inner=cv2.erode(mask,np.ones((5,5),np.uint8))
    m=cv2.GaussianBlur(inner,(0,0),34).astype(np.float32)/255.0
    m=np.where(inner>0, np.maximum(m,0), 0)
    m=cv2.GaussianBlur(m,(0,0),10)
    comp=(sharp*m[...,None]+back*(1-m[...,None])).astype(np.uint8)
    cv2.imwrite(f'{out}/{f.rsplit(".",1)[0]}.jpg',comp,[cv2.IMWRITE_JPEG_QUALITY,86])
