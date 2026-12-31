import sys,os,time;sys.path.insert(0,'/tmp/sc')
from scenes2 import *
import lib
mode=sys.argv[1];ids=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2]!='all' else sorted(L)
if len(sys.argv)>3:k,n=map(int,sys.argv[3].split('/'));ids=ids[k::n]
bpy.context.scene.render.threads_mode='FIXED';bpy.context.scene.render.threads=1
for i in ids:
    out='/tmp/sc/'+('low' if mode=='low' else 'full')+'/%d.png'%i
    if os.path.exists(out) and not os.environ.get('FORCE'):continue
    t=time.time();clear()
    try:
        L[i]();s=bpy.context.scene
        if mode=='low':s.render.resolution_x,s.render.resolution_y=400,200;s.cycles.samples=6
        else:s.render.resolution_x,s.render.resolution_y=960,480;s.cycles.samples=6;s.cycles.max_bounces=4;s.cycles.denoising_quality="FAST"
        shot(out);print(i,round(time.time()-t,1),'초',flush=True)
    except Exception as e:
        import traceback;print(i,'실패',repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][:2],flush=True)
