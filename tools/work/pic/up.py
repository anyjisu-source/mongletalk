import numpy as np,onnxruntime as ort,time
from PIL import Image
S={}
def net(m):
    if m not in S:
        o=ort.SessionOptions();o.intra_op_num_threads=2;S[m]=ort.InferenceSession(f'/tmp/up/{m}.onnx',o,providers=['CPUExecutionProvider'])
    return S[m]
def rgb(a,m='thick',scale=1.0):
    s=net(m);x=(a.astype('f4')*scale).transpose(2,0,1)[None];y=s.run(None,{'x':x})[0][0].transpose(1,2,0);return np.clip(y/scale if m!='x' else y,0,255)
def big(im,m='thick',tile=160,pad=10,scale=1.0):
    """4배로 키운다. 투명도는 따로 부드럽게 키운다"""
    im4=im.convert('RGBA');a=np.array(im4);c=a[...,:3].copy();al=a[...,3]
    if al.min()<255:                       # 투명한 곳에 가까운 색을 채워 가장자리에 띠가 생기지 않게 한다
        from scipy import ndimage
        k=ndimage.distance_transform_edt(al<40,return_distances=False,return_indices=True);c=c[k[0],k[1]]
    h,w=c.shape[:2];o=np.zeros((h*4,w*4,3),'f4')
    for y in range(0,h,tile):
        for x in range(0,w,tile):
            y0,x0=max(0,y-pad),max(0,x-pad);t=c[y0:min(h,y+tile+pad),x0:min(w,x+tile+pad)];r=rgb(t,m,scale)
            yy,xx=(y-y0)*4,(x-x0)*4;H=min(tile,h-y)*4;W=min(tile,w-x)*4;o[y*4:y*4+H,x*4:x*4+W]=r[yy:yy+H,xx:xx+W]
    q=Image.fromarray(o.round().astype('u1'))
    if al.min()<255:
        A=Image.fromarray(al).resize((w*4,h*4),Image.LANCZOS);v=np.array(A).astype('f4');v=np.clip((v-60)*255/140,0,255);q.putalpha(Image.fromarray(v.astype('u1')))
    return q
