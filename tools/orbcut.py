# 🔥 Build 471: 불꽃 구슬 시트(2×2) → img/w_orb·w_orb_evo·pj_fireball·pj_fireball_evo (높이 128)
# 검은 테두리 안은 그대로(불투명), 테두리 밖 빛은 흰색에서 덜어 낸 만큼만 반투명으로 남김. 사용: python3 tools/orbcut.py
import numpy as np
from PIL import Image
from scipy import ndimage
A=np.asarray(Image.open('art/w_orb_sheet_src.png').convert('RGB')).astype(float); H,W=A.shape[:2]
names=['w_orb','w_orb_evo','pj_fireball','pj_fireball_evo']
for i,nm in enumerate(names):
    r,c=divmod(i,2); a=A[r*H//2:(r+1)*H//2, c*W//2:(c+1)*W//2]
    mn=a.min(-1)
    line=ndimage.binary_dilation(mn<110,iterations=1)
    solid=ndimage.binary_fill_holes(ndimage.binary_closing(line,iterations=3))
    lab,k=ndimage.label(solid); sz=ndimage.sum(solid,lab,range(1,k+1)); solid=np.isin(lab,[j+1 for j,v in enumerate(sz) if v>60])
    wh=solid&(mn>236); wl,wk=ndimage.label(wh); wsz=ndimage.sum(wh,wl,range(1,wk+1)); solid=solid&~np.isin(wl,[j+1 for j,v in enumerate(wsz) if v<1500 and i==2])   # 꼬리 사이 작은 흰 틈은 배경
    al=np.clip((255-mn)/255*1.6,0,1)          # 바깥 빛: 흰색에서 덜어 낸 만큼만 보이게
    al[mn>248]=0
    al=np.where(solid,1.0,al)
    al=ndimage.gaussian_filter(al,0.5); al=np.where(solid,1.0,al)
    col=np.where(al[...,None]>0.01, np.clip((a-(1-al[...,None])*255)/np.maximum(al[...,None],0.01),0,255), a)
    col=np.where(solid[...,None],a,col)
    keep=al>0.03; ys,xs=np.nonzero(keep); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    im=Image.fromarray(np.dstack([col,al*255]).astype(np.uint8)[y0:y1,x0:x1],'RGBA')
    s=128/im.height; im=im.resize((max(1,round(im.width*s)),128),Image.LANCZOS)
    im.save(f'img/{nm}.webp',quality=92); print(nm,im.size)
