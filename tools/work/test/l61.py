# 회화, 학원 수업의 새 그림 화면 찍기: l61.py <보기> <회화 번호들|-> <학년:과목:학기.단원-차시,...|->
import sys
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'tabL':(1180,820),'pc':(1440,900)}
v,ts,us=sys.argv[1:4];w,h=V[v];mock=len(sys.argv)>4
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[];ctx=b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=ctx.new_page()
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    if mock:
        import json,urllib.parse
        def api(r):
            q=urllib.parse.parse_qs(urllib.parse.urlparse(r.request.url).query);t=q['titles'][0].split('|')
            r.fulfill(status=200,headers={'access-control-allow-origin':'*'},content_type='application/json',body=json.dumps({'query':{'pages':[{'title':x,'imageinfo':[{'thumburl':'https://upload.wikimedia.org/x.jpg','url':'x','descriptionurl':'https://commons.wikimedia.org/','extmetadata':{'Artist':{'value':'<a href="#">Basile Morin</a>'},'LicenseShortName':{'value':'CC BY-SA 4.0'}}}]} for x in t]}}))
        ctx.route('**commons.wikimedia.org/w/api**',api);ctx.route('**upload.wikimedia.org/**',lambda r:r.fulfill(path='/tmp/sc/tex/earth.jpg',content_type='image/jpeg'))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    if ts!='-':
        for i in ts.split(','):
            J('age:5');J('learn47:'+i);pg.wait_for_timeout(500);pg.screenshot(path=f'/tmp/l_{v}_t{i}_0.png');J('next47');pg.wait_for_timeout(400);pg.screenshot(path=f'/tmp/l_{v}_t{i}_1.png')
    if us!='-':
        for u in us.split(','):
            g,s,k=u.split(':');J(f'me52:g{g}');J('school20');J(f'go52:{s}');J('term27:'+str(int(k.split('.')[0])%2));pg.wait_for_timeout(200);pg.screenshot(path=f'/tmp/l_{v}_list{g}{s}.png')
            J('open46:'+k);J('auto46');J('begin46');
            for n in range(int(sys.argv[5]) if len(sys.argv)>5 else 2):
                pg.wait_for_timeout(500);pg.evaluate("()=>document.querySelectorAll('.wait46,.sleep46').forEach(x=>x.classList.remove('wait46','sleep46'))");pg.screenshot(path=f'/tmp/l_{v}_{k}_{n}.png')
                J('next46')
    print(set(er))
