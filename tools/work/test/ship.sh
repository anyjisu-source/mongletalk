# 사용법: ship.sh "메시지"  · 검사 통과 후 main 에 바로 적용
cd /home/claude/mongletalk || exit 1
for f in *.js; do node --check $f || exit 1; done
cp *.js /tmp/lint/ && (cd /tmp/lint; npx eslint --no-ignore --format unix *.js 2>/dev/null | grep "is not defined" | grep -v "azure60\|save51\|pic61" && { echo "정의 안 된 이름 있음, 중단"; exit 1; } || true)
[ -n "$(cd /tmp/lint; npx eslint --no-ignore --format unix *.js 2>/dev/null | grep "is not defined" | grep -v "azure60\|save51\|pic61")" ] && exit 1
node tools/release.mjs || exit 1; node /tmp/w/val.js | tail -2
git fetch -q origin main
if ! git merge-base --is-ancestor origin/main HEAD; then echo "main 에 새 커밋 있음:"; git log --oneline HEAD..origin/main; exit 2; fi
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1"
git push -q origin HEAD:main HEAD:claude/korean-1-1 2>&1 | tail -2; git log -1 --format='적용: %h %s' origin/main
