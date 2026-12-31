import json,numpy as np,onnx,sys
from onnx import helper as H,numpy_helper as N,TensorProto as T
m=sys.argv[1];D=f'/tmp/up/{m}/package/models/x4/';d=json.load(open(D+'model.json'));L=d['modelTopology']['model_config']['config']['layers'];W={}
for g in d['weightsManifest']:
    b=b''.join(open(D+p,'rb').read() for p in g['paths']);o=0
    for w in g['weights']:
        q=w.get('quantization');dt=np.dtype(q['dtype'] if q else w['dtype']);n=int(np.prod(w['shape'])) if w['shape'] else 1
        a=np.frombuffer(b,dt,n,o).reshape(w['shape']);o+=n*dt.itemsize
        if q and 'scale' in q:a=a.astype('f4')*q['scale']+q['min']
        W[w['name']]=a.astype('f4')
nodes=[];init=[];ren={}
R=lambda l:[ren.get(x[0],x[0]) for x in l['inbound_nodes'][0]]
for l in L:
    c,n,cf=l['class_name'],l['name'] if 'name' in l else l['config']['name'],l['config']
    if c=='InputLayer':ren[n]='x';continue
    i=R(l)
    if c=='Conv2D':
        k=[x for x in W if x.startswith(n+'/')];K=next(W[x] for x in k if 'kernel' in x);B=next(W[x] for x in k if 'bias' in x)
        init+=[N.from_array(K.transpose(3,2,0,1).copy(),n+'_k'),N.from_array(B.copy(),n+'_b')]
        a=cf['activation'];o=n if a=='linear' else n+'_p'
        nodes.append(H.make_node('Conv',[i[0],n+'_k',n+'_b'],[o],auto_pad='SAME_UPPER',strides=cf['strides'],dilations=cf['dilation_rate']))
        if a!='linear':nodes.append(H.make_node({'relu':'Relu','tanh':'Tanh','sigmoid':'Sigmoid'}[a],[o],[n]))
    elif c=='Activation':nodes.append(H.make_node({'relu':'Relu'}[cf['activation']],i,[n]))
    elif c=='Concatenate':nodes.append(H.make_node('Concat',i,[n],axis=1))
    elif c=='Add':
        p=i[0]
        for j,q in enumerate(i[1:]):
            o=n if j==len(i)-2 else f'{n}_{j}';nodes.append(H.make_node('Add',[p,q],[o]));p=o
    elif c=='MultiplyBeta':
        init.append(N.from_array(np.array(cf['beta'],'f4'),n+'_c'));nodes.append(H.make_node('Mul',[i[0],n+'_c'],[n]))
    elif c.startswith('PixelShuffle'):nodes.append(H.make_node('DepthToSpace',i,[n],blocksize=4,mode='DCR'))
    elif c=='UpSampling2D':
        init.append(N.from_array(np.array([1,1,*cf['size']],'f4'),n+'_s'));nodes.append(H.make_node('Resize',[i[0],'',n+'_s'],[n],mode='nearest' if cf['interpolation']=='nearest' else 'linear',**({'coordinate_transformation_mode':'asymmetric','nearest_mode':'floor'} if cf['interpolation']=='nearest' else {})))
    else:raise SystemExit(c)
out=L[-1]['config']['name']
g=H.make_graph(nodes,'g',[H.make_tensor_value_info('x',T.FLOAT,[1,3,None,None])],[H.make_tensor_value_info(out,T.FLOAT,[1,3,None,None])],init)
mo=H.make_model(g,opset_imports=[H.make_opsetid('',13)]);mo.ir_version=8;onnx.save(mo,f'/tmp/up/{m}.onnx');print(len(nodes))
