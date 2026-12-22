// Build 612: 🐝 투기장 벌집 웨이브 — 적의 약 30%가 벌집 정예, 금화 1.5배, 웨이브 30종 · 기록실 벌집 웨이브·벌집 층
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'hivew'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.st.arenaRule = 'hivew'; let n = 0; for (let i = 0; i < 400; i++) if (makeEnemy('grunt', 0, 0).elite === 'hive') n++;
    G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400)); return { ratio: n / 400, st: ST.hiveWaves || 0, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.ratio > 0.22 && r.ratio < 0.38 && r.st === 1 && r.rules === 30, 'hive wave');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
