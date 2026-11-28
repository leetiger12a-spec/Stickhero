// Build 403·404: 빨간 점(등급이 오르면 기록실·카드 버튼) + 🎴 영웅 카드 등급 보상 — 처음 오른 등급까지 금고 보너스 합산(카드를 열 때 C 200 → 그다음 B 400 · S까지 오르면 A 800+S 1500), 같은 등급 다시는 없음, 업적 2개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2, acceptDownloads: true });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ bestFloor: 23, maxStage: 12, ach: { boss1: 1 }, title: 'boss1' })); });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(1500);
  const dot0 = await page.evaluate(() => $('bStats').classList.contains('new')); check(dot0, 'title red dot before');
  await page.click('#bStats'); await page.waitForTimeout(300); await page.click('#bHeroCard', { force: true }); await page.waitForTimeout(400);
  check(!(await page.evaluate(() => $('bHeroCard').classList.contains('new') || $('bStats').classList.contains('new'))), 'dot cleared after opening');
  const r = await page.evaluate(() => { const bank = () => (readJSON(META_KEY) || {}).bank || 0; const b0 = bank();
    window.heroGrade = () => ['B', '#6bd6ff']; const a1 = checkGrade(), b1 = bank(); const a2 = checkGrade();
    window.heroGrade = () => ['S', '#ffd23f']; const a3 = checkGrade(); const A = ACH.find(x => x.id === 'gradeS').p(), B = ACH.find(x => x.id === 'gradeA').p();
    const px = gr => { window.heroGrade = () => [gr, '#fff']; drawHeroCard(); return [...$('hcCv').getContext('2d').getImageData(16, 520, 1, 1).data].slice(0, 3).join(); }; const fS = px('S'), fD = px('D');
    return { fS, fD, a1, d1: b1 - b0, a2, a3, A, B, best: readJSON(META_KEY).hcBest }; });
  console.log(JSON.stringify(r)); check(r.fS !== r.fD, 'border color by grade'); check(r.a1 === 400 && r.d1 === 400 && r.a2 === 0 && r.a3 === 2300 && r.best === 4 && r.A[0] === 1 && r.B[0] === 1, 'grade bonus');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
