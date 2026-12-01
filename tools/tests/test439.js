// Build 590: 🏆 업적 2개 — 🗼 탑 박사(탑 특별 층 도감 완성) · 🏟 투기장 박사(투기장 웨이브 도감 완성), 금고 1000씩, 업적 151개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const A = id => ACH.find(a => a.id === id); const p0 = A('towerdex').p().join() + '|' + A('arenadex').p().join();
    ST.rk = { notreal: 3 }; for (const k in TOWER_RULES) ST.rk[k] = 1; ST.awk = {}; Object.keys(ARENA_RULES).slice(1).forEach(k => ST.awk[k] = 1);
    const p1 = A('towerdex').p(), p2 = A('arenadex').p(); return { p0, t: p1[0] === p1[1], a: p2[0] === p2[1] - 1, n: ACH.length, nt: Object.keys(TOWER_RULES).length, na: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.p0 === `0,${r.nt}|0,${r.na}` && r.t && r.a && r.n === 151, 'dex achievements');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
