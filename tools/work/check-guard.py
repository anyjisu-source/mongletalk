import sys,json
from playwright.sync_api import sync_playwright
vw,vh=map(int,sys.argv[1].split('x'));tag=sys.argv[1];O='/tmp/w/g_'+tag+'_'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':vw,'height':vh},service_workers='block',reduced_motion='reduce',accept_downloads=True);pg=c.new_page()
    pg.on('pageerror',lambda e:print('!오류',str(e)[:300]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    J=lambda x:(pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x),pg.wait_for_timeout(250))
    T=lambda s:pg.evaluate("s=>document.querySelector(s)?.innerText||''",s)
    ok=lambda n,v:print('O' if v else 'X  <<<',n)
    pin=lambda v:(pg.fill('#pin77',v),pg.wait_for_timeout(350))
    J('parent21');ok('번호 없을 때 리포트 잠김','보호자만 볼 수 있어요' in T('main') and '과목별 진도' not in T('main'));pg.screenshot(path=O+'1.png')
    J('chart');ok('언어 기록 잠김','보호자만' in T('main') and '학습 시간' not in T('main'))
    pg.click('.gate77 [data-a=open77]');pg.wait_for_timeout(300);pg.screenshot(path=O+'2.png')
    pg.fill('#new77','1234');pg.fill('#re77','1234');pg.click('#guard77 .primary');ok('쉬운 번호 거절','너무 쉬운' in T('#guard77'))
    pg.fill('#new77','7391');pg.fill('#re77','7391');pg.click('#guard77 .primary');pg.wait_for_timeout(200);code=T('.code77').replace(' ','');ok('복구 번호 8자리',len(code)==8);pg.screenshot(path=O+'3.png')
    pg.click('#guard77 .primary');pg.wait_for_timeout(400);ok('기록 열림','학습 시간' in T('main'))
    J('home');J('parent21');ok('나갔다 오면 다시 잠김','보호자만' in T('main'))
    # 단원 평가
    J('me52:g4');J('school20');J('subject20:3');J('term27:0')
    pg.evaluate("()=>{const K='mongle.daily.v1',o=JSON.parse(localStorage[K]),k=o.school20.kor46??={};k.done??={};for(let u=0;u<1;u++)for(let l=0;l<6;l++)k.done['308.'+u+'-'+l]=new Date().toLocaleDateString('sv');localStorage[K]=JSON.stringify(o)}");pg.reload();pg.wait_for_timeout(1200);J('school20')
    J('subject20:3');J('test46:0');seen=''
    ok('단원 평가 열림','단원 평가' in T('#sheet'));n=0
    while pg.query_selector('#sheet .quiz46'):
        pg.click('#sheet .opt46 button >> nth=%d'%(n%2));pg.wait_for_timeout(120);t=T('#sheet');seen+=t
        if n==0:pg.screenshot(path=O+'4.png')
        J('next46');n+=1
        if n>60:break
    ok('푸는 동안 정답 표시 없음 (%d문제)'%n,'오답 풀이' not in seen and '정답' not in seen and pg.query_selector('.yes46') is None)
    t=T('#sheet');ok('결과에 가림판','보호자 확인하고 답 보기' in t and not pg.query_selector('.ans77'));pg.screenshot(path=O+'5.png')
    pg.click('.veil77 button');pg.wait_for_timeout(250);pin('1111');ok('틀린 번호','맞지 않아요' in T('#guard77'));pin('7391');ok('답 열림',pg.query_selector('#sheet .ans77') is not None);pg.screenshot(path=O+'6.png')
    # 오답 복습
    J('miss46');first=T('#sheet h3')
    for i in range(3):
        bs=pg.query_selector_all('#sheet .opt46 button:not([disabled])')
        if not bs:break
        bs[0].click();pg.wait_for_timeout(150);t=T('#sheet .side46')
        if '다시 생각해' in t:pg.screenshot(path=O+'7.png');ok('오답 복습: 정답 표시 없음',pg.query_selector('.yes46') is None);break
        J('next46')
    J('dismiss')
    # 시험(문제 은행)
    J('exam54:2');J('xgo54');n=0;pg.wait_for_timeout(300)
    while pg.query_selector('#sheet .play54') and n<40:
        o=pg.query_selector('#sheet .opt54 button')
        if o:o.click()
        else:J('key54:1')
        pg.wait_for_timeout(60);J('next54');n+=1
    ok('시험 결과 가림판 %d'%n,'보호자 확인하고 답 보기' in T('#sheet') and '정답' not in T('#sheet').replace('정답과 풀이는',''));pg.screenshot(path=O+'8.png');J('close54')
    # 학습지
    J('paper63:k|308.0');ok('학습지 답지 숨김','답지' in T('#sheet') and not pg.query_selector('#sheet .ans63'));pg.screenshot(path=O+'9.png')
    pg.evaluate("window.print=()=>{window.P1=!!document.querySelector('#paper63 .ans63')}");J('print63');pg.wait_for_timeout(2700);ok('학습자 인쇄에 답지 없음',pg.evaluate("window.P1")==False);pg.evaluate("dispatchEvent(new Event('afterprint'))")
    J('paper63:k|308.0');J('key63');pin('7391');ok('답지 보임',pg.query_selector('#sheet .ans63') is not None);J('print63');pg.wait_for_timeout(2700);ok('보호자 인쇄에 답지 있음',pg.evaluate("window.P1")==True);pg.evaluate("dispatchEvent(new Event('afterprint'))")
    # 리포트
    J('parent21');J('open77');pin('7391');ok('리포트 열림','보호자 확인' in T('main') and '평가 답안' in T('main'));pg.screenshot(path=O+'10.png',full_page=True)
    pg.click('.chk77 [data-a^=stamp77]');pg.wait_for_timeout(250);J('word77:0');pg.screenshot(path=O+'11.png');pg.click('#sheet [data-a^=mark77]');pg.wait_for_timeout(250);ok('도장','확인함' in T('.chk77'))
    J('home');pg.wait_for_timeout(500);print(T('main')[:80]);pg.screenshot(path=O+'16.png',full_page=True);ok('첫 페이지 한마디','정말 잘했어' in T('main'));J('month58');ok('달력 한마디','정말 잘했어' in T('main'));pg.screenshot(path=O+'12.png')
    # 학습자
    J('people');J('del77:0');ok('한 명이면 못 지움','지금은 지울 수 없어요' in T('#sheet'));J('people');pg.fill('#learner8','둘째');J('new8');pg.wait_for_timeout(1500);J('people');ok('두 명',len(pg.query_selector_all('.who77'))==2);pg.screenshot(path=O+'13.png')
    J('del77:1');pin('7391');ok('삭제 확인 창','되돌릴 수 없어요' in T('#sheet'));pg.screenshot(path=O+'14.png')
    with pg.expect_download() as d:pg.click('#sheet [data-a^=file77]')
    ok('파일로 받기',True);print('  ',d.value.suggested_filename)
    pg.click('#sheet [data-a^=erase77]');pg.wait_for_timeout(1800);ok('지워짐',pg.evaluate("(o=>[o.learner,o.family.length].join())(JSON.parse(localStorage['mongle.daily.v1']))")=='둘째,0');print('  ',T('#toast'))
    ok('서버 옛 기록 막기',pg.evaluate("n=>!window.gd77.alive({learner:n,t51:Date.now()-9e6})&&window.gd77.alive({learner:'둘째'})",'나'))
    d.value.save_as('/tmp/w/b77.json');J('storage8');pg.set_input_files('#load8','/tmp/w/b77.json');pg.wait_for_timeout(500);t=T('#sheet');ok('도장과 답안이 든 백업 불러오기','추가하고 전환' in t and '읽지 못한' not in t);J('dismiss')
    # 다섯 번 틀리면 기다림, 복구 번호
    J('parent21');J('open77')
    for i in range(5):pin('1112')
    ok('다섯 번 틀리면 기다리기','초 뒤에' in T('#guard77'))
    pg.evaluate("()=>{const c=JSON.parse(localStorage['mongle.guard.v2']);c.t=0;localStorage['mongle.guard.v2']=JSON.stringify(c)}");J('lost77');pg.fill('#lost77i',code);pg.click('#guard77 .primary');pg.wait_for_timeout(200);ok('복구 번호로 새 번호','만들기' in T('#guard77'));pg.screenshot(path=O+'15.png')
