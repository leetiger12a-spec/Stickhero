// Build 570: 🏆 게임 오버 요약에 「거의 다 왔어요」 — 70% 이상 채운 안 받은 업적 최대 2개 (받은 업적은 빠짐)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const s0 = runSummary().includes('거의 다 왔어요');
    ST.sporeElites = 8; ST.kamiWaves = 4; ST.sporeBosses = 1; const s1 = runSummary();
    const m = readJSON(META_KEY) || {}; m.ach = Object.assign(m.ach || {}, { spore10: true }); writeJSON(META_KEY, m); const s2 = runSummary();
    return { s0, a: s1.includes('버섯 청소부</b> 8/10') && s1.includes('불꽃 피하기</b> 4/5') && !s1.includes('맑은 공기'), b: !s2.includes('버섯 청소부') && s2.includes('불꽃 피하기') }; });
  console.log(JSON.stringify(r)); check(!r.s0 && r.a && r.b, 'near achievements');
  await page.evaluate(() => gameOver()); await page.waitForTimeout(800); await page.screenshot({ path: (process.env.OUT || '.') + '/b570_near.png' });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
