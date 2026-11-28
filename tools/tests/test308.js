// Build 419: 🗼 무한 탑 화면 — 탭 2개(탑 오르기/보스 도전), 정보판이 화면의 45% 이하, 층 표시 메달 그림
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ bestFloor: 23, maxStage: 12, tips: { rush: 1 } })); });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(1200); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { SH.G.stageN = 12; SH.openMap(); }); await page.waitForTimeout(300); await page.click('#bTower'); await page.waitForTimeout(500);
  const a = await page.evaluate(() => ({ h: $('mapCard').getBoundingClientRect().height / innerHeight, go: !!$('bGoTower'), rush: !!$('bGoRush'), med: /ui2_node/.test(getComputedStyle(document.querySelector('.tfl'), '::before').backgroundImage) }));
  await page.click('#bTwTab2'); await page.waitForTimeout(300);
  const c = await page.evaluate(() => ({ go: !!$('bGoTower'), rush: !!$('bGoRush'), db: !!$('bGoDBoss') }));
  await page.click('#bTwTab1'); await page.waitForTimeout(200); const back = await page.evaluate(() => !!$('bGoTower'));
  console.log(JSON.stringify({ a, c, back })); check(a.h <= 0.45 && a.go && !a.rush && a.med, 'tab 1'); check(!c.go && c.rush && c.db && back, 'tab 2');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
