// Build 541: ⏸ 일시정지 화면 「오늘의 정보」 — 이번 주 도전 · 오늘의 수배 정예(남은 수) · 오늘의 보스(열렸으면), 기존 칸(.ps) 순서는 그대로
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  await page.evaluate(() => { WEEKLY_FORCE = 'festw'; const m = readJSON(META_KEY) || {}; m.weeklyOn = true; writeJSON(META_KEY, m); startGame(); const G = SH.G; G.stageN = 6; G.need = 1e9; G.nextBoss = 999; });
  await page.waitForTimeout(400); await page.evaluate(() => togglePause()); await page.waitForTimeout(200);
  const r = await page.evaluate(() => { const d = document.querySelector('#pauseStats .pday'); return { txt: d && d.textContent, first: document.querySelector('#pauseStats .ps') && !document.querySelector('#pauseStats .ps').classList.contains('pday'), we: ELITE_K[wantedElite()][1] }; });
  await page.screenshot({ path: `${OUT}/b541_pause.png` });
  console.log(JSON.stringify(r)); check(r.txt && r.txt.includes('오늘의 정보') && r.txt.includes('축제 주간') && r.txt.includes('수배 정예') && r.txt.includes(r.we) && r.txt.includes('3마리 남음') && r.txt.includes('오늘의 보스') && r.first, 'today info');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
