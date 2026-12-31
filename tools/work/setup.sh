# 새 작업 공간(새 대화)에서 한 번만 실행: 도구를 /tmp 로 옮기고 시험용 서버를 켠다
# 사용법: 저장소를 /home/claude/mongletalk 에 받은 뒤  bash tools/work/setup.sh
R=/home/claude/mongletalk; cd $R || { echo "저장소를 $R 에 받아 주세요"; exit 1; }
mkdir -p /tmp/w /tmp/sc /tmp/lint
cp tools/work/test/* /tmp/w/; cp tools/work/scene/* /tmp/sc/; cp tools/work/scene/build61.py /tmp/w/
cp tools/work/lint/.eslintrc.json tools/work/lint/package.json /tmp/lint/
(cd /tmp/lint && npm i --silent)
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright pillow
curl -s -o /dev/null http://localhost:8765/ || (nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
echo "준비 끝. 화면 모아 보기: python3 /tmp/w/rev.py pc g4 a5  → /tmp/r1.png"
echo "3D 그림을 새로 그릴 때만: pip install --break-system-packages bpy  (약 360MB)"
