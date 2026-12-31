import sys,time;sys.path.insert(0,'/tmp/sc')
from scenes2 import *
bpy.context.scene.render.threads_mode='FIXED';bpy.context.scene.render.threads=1
clear();L[44]();s=bpy.context.scene;s.render.resolution_x,s.render.resolution_y=960,480;s.cycles.samples=5;s.cycles.max_bounces=3;s.cycles.diffuse_bounces=2
def go(n):
    a=time.time();shot(f'/tmp/sc/tq_{n}.png');print('R',n,round(time.time()-a,1),flush=True)
go('base');s.cycles.denoising_quality='FAST';go('fast');s.cycles.denoising_prefilter='NONE';go('noprefilter')
s.cycles.use_adaptive_sampling=False;go('noadapt');s.cycles.use_denoising=False;go('nodenoise');s.cycles.debug_use_spatial_splits=False
