import sys,json
from playwright.sync_api import sync_playwright
from PIL import Image
JS=open('/home/claude/mongletalk/tools/work/check-overlap.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for z in ((390,844),(820,1180),(1440,900)):
        I=[];c=b.new_context(viewport={'width':z[0],'height':z[1]},service_workers='block',reduced_motion='reduce');pg=c.new_page();pg.on('pageerror',lambda e:print('!',e));sent=[]
        pg.expose_function('__sent',lambda x:sent.append(json.loads(x)))
        pg.add_init_script("const F=window.fetch;window.fetch=(u,o)=>String(u).startsWith('https://ntfy.sh')?(window.__keep=o.keepalive,__sent(o.body),window.__down?Promise.reject(Error('끊김')):Promise.resolve(new Response('{}'))):F(u,o)")
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
        pg.evaluate("""()=>{const K='mongle.daily.v1',o=JSON.parse(localStorage[K]),D=i=>{const t=new Date(Date.now()-i*864e5);return t.toLocaleDateString('sv')};o.learner='지우';o.school20.g=4;
         o.guard77={ok:{[D(1)]:'정말 잘했어!'},res:[{uid:'b',d:D(2),t:'초등 5학년 수학 시험',s:2,h:17,n:20,q:Array.from({length:20},(_,i)=>['3/4 + 1/'+(i+2)+' = ?',i<17?'1':'2','1','분모를 같게 맞춰요.'])},{uid:'a',d:D(0),t:'초등 5학년 지층과 화석 단원 평가',s:3,h:9,n:15,q:Array.from({length:15},(_,i)=>['다음 뜻을 가진 말은? '+(i+1),i<9?'퇴적암':'역암','퇴적암','퇴적물이 굳어서 된 암석이에요.'])}]};
         const L=(i,m,v)=>o.log[D(i)]={ms:m*6e4,rounds:1,en:2,ja:0,v58:v};L(0,32,['3|지층과 화석 · 개념 배우기','3|지층과 화석 · 탐구하기','0|상대가 바라는 것을 먼저 확인합니다','en|카페 포장 주문']);L(1,21,['2|자연수의 혼합 계산 · 개념 배우기']);L(2,40,['2|시험 17 / 20','5|우리 국토의 위치와 영역 · 핵심 내용 배우기']);L(5,12,['en|놀이터 인사']);
         const f=JSON.parse(JSON.stringify(o));delete f.family;f.learner='서준';f.guard77={ok:{},res:[]};o.family=[f];localStorage[K]=JSON.stringify(o)}""");pg.reload();pg.wait_for_timeout(1500)
        def s(full=True):
            pg.wait_for_timeout(300)
            for r in pg.evaluate(JS):print('  겹침검사',z[0],r)
            pg.screenshot(path='/tmp/x.png',full_page=full);I.append(Image.open('/tmp/x.png').convert('RGB'))
        ok=lambda n,v:print('O' if v else 'X <<<',z[0],n);J=lambda x:(pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x),pg.wait_for_timeout(300))
        pg.locator('[data-a=people]:visible').first.click();pg.click('#sheet .entry77');pg.fill('#new77','7391');pg.fill('#re77','7391');pg.click('#guard77 .primary');pg.wait_for_timeout(200);pg.click('#guard77 .primary');pg.wait_for_timeout(900)
        M=lambda:pg.inner_text('main');ok('보호자 페이지가 바로 열림','오늘 확인' in M() and '32분' in M() and '9 / 15' in M());s()
        pg.click('[data-a=tab77\\:1]');pg.wait_for_timeout(200);ok('평가 답안: 틀린 것만',len(pg.query_selector_all('.ans77 .ok77'))==0 and '9 / 15' in M());s()
        pg.click('[data-a=tab77\\:2]');pg.wait_for_timeout(200);ok('진도','과목별 진도' in M());s()
        pg.click('[data-a=tab77\\:3]');pg.wait_for_timeout(200);ok('설정','자동 저장 기록' in M());s()
        pg.click('[data-a=shelf78]');pg.wait_for_timeout(500);ok('자동 저장 목록','32분' in pg.inner_text('#sheet'));s(False)
        J('phone78');pg.click('[data-a=on78]');pg.wait_for_timeout(200);s(False);pg.click('[data-a=test78]');pg.wait_for_timeout(300);ok('시험 알림','보냈어요' in pg.inner_text('.msg78') and sent[-1]['topic'].startswith('mongle-'));J('dismiss')
        pg.click('[data-a=tab77\\:0]');pg.click('[data-a=all77]') if pg.query_selector('[data-a=all77]') else None;pg.wait_for_timeout(200);ok('한 번에 확인','밀린 확인이 없어요' in M())
        pg.click('[data-a^=view77]');pg.wait_for_timeout(2200);ok('다른 학습자로 바로 넘어감','서준' in M() and '지난 7일' in M())
        pg.click('[data-a=shut77]');pg.wait_for_timeout(500);J('shelf78');ok('잠근 뒤 보관함 안 열림',not pg.evaluate("!!document.querySelector('#sheet[open] .safe78')"))
        # 공부를 마치고 화면을 닫으면
        n=len(sent);pg.evaluate("()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}");pg.wait_for_timeout(500);ok('바꾸기 전 학습자 알림이 먼저 나감','지우' in pg.evaluate("localStorage['mongle.alert.v1']"));ok('화면을 닫으면 알림',len(sent)==n+1 and '지층과 화석' in sent[-1]['message'] and '서준' not in json.dumps(sent[-1],ensure_ascii=False))
        if z[0]==390:print(sent[-1]['title'],'|',sent[-1]['message'].replace('\n',' / '))
        pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))");pg.wait_for_timeout(300);ok('같은 내용은 다시 안 보냄',len(sent)==n+1)
        pg.evaluate("()=>{window.__down=1;const c=JSON.parse(localStorage['mongle.alert.v1']);c.sent={};localStorage['mongle.alert.v1']=JSON.stringify(c);document.dispatchEvent(new Event('visibilitychange'))}");pg.wait_for_timeout(300);pg.evaluate("()=>{window.__down=0;document.dispatchEvent(new Event('visibilitychange'))}");pg.wait_for_timeout(300);ok('끊겼으면 다음에 다시 보냄',len(sent)==n+3)
        # 되돌리기
        J('set77');pg.fill('#pin77','7391');pg.wait_for_timeout(900);J('shelf78');pg.wait_for_timeout(400);pg.click('#sheet [data-a^=back78]');pg.wait_for_timeout(400);ok('되돌리기 확인 창','덮어쓰고' in pg.inner_text('#sheet') and '읽지 못한' not in pg.inner_text('#sheet'))
        w=300 if z[0]<500 else 420 if z[0]<900 else 620;h=int(w*2.6) if z[0]<500 else int(w*1.6);W=Image.new('RGB',(6*(w+4),h),'gray')
        for k,i in enumerate(I):
            q=i.resize((w,int(w*i.height/i.width)));W.paste(q.crop((0,0,w,min(h,q.height))),(k*(w+4),0))
        W.save('/tmp/w/g80_%d.png'%z[0]);c.close()
