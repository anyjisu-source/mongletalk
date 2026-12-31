import sys,os,time;sys.path.insert(0,'/tmp/sc')
import importlib
from school import *
import school
for m in ('s_kor','s_kor2','s_eng','s_sci','s_soc'):
    if os.path.exists('/tmp/sc/'+m+'.py'):importlib.import_module(m)
from bpy_extras.object_utils import world_to_camera_view as w2c
import json,s_sci
mode=sys.argv[1];keys=sorted(Q) if sys.argv[2]=='all' else [k for k in sorted(Q) if any(k==a or (a.endswith('*') and k.startswith(a[:-1])) for a in sys.argv[2].split(','))]
if len(sys.argv)>3:k,n=map(int,sys.argv[3].split('/'));keys=keys[k::n]
bpy.context.scene.render.threads_mode='FIXED';bpy.context.scene.render.threads=1
d='/tmp/sc/'+('qlow' if mode=='low' else 'qfull');os.makedirs(d,exist_ok=True)
for i in keys:
    out=d+'/'+i+'.png'
    if os.path.exists(out) and not os.environ.get('FORCE'):continue
    t=time.time();clear();s_sci.TAGS.clear()
    try:
        Q[i]();s=bpy.context.scene
        if mode=='low':s.render.resolution_x,s.render.resolution_y=400,200;s.cycles.samples=5
        else:s.render.resolution_x,s.render.resolution_y=960,480;s.cycles.samples=6;s.cycles.max_bounces=4;s.cycles.denoising_quality="FAST"
        bpy.context.view_layer.update();tg=[[a]+[round(v,3) for v in (lambda c:(c.x,1-c.y))(w2c(s,s.camera,Vector((x,y,z))))] for a,x,y,z in s_sci.TAGS]
        os.makedirs('/tmp/sc/qtag',exist_ok=True);json.dump(tg,open('/tmp/sc/qtag/'+i+'.json','w'),ensure_ascii=False)
        shot(out);print(i,round(time.time()-t,1),'초',flush=True)
    except Exception as e:
        import traceback;print(i,'실패',repr(e)[:160],[x[1] for x in traceback.extract_tb(e.__traceback__)][-3:],flush=True)
