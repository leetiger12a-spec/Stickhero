// Build 420: 👹 레전드 — 적 체력 4.0배·공격 3.2배·15% 빠름·정예 2배, 어려움·레전드 보스 ×2.0
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, out = {};
    for (const d of [2, 3, 4]) { G.diff = d; const e = makeEnemy('grunt', 0, 0); out[d] = { hp: e.maxHp, spd: ETYPES.grunt.spd, k: BOSS_K() }; let s = 0; for (let i = 0; i < 200; i++) s += makeEnemy('grunt', 0, 0).spd; out[d].avg = s / 200; }
    return out; });
  console.log(JSON.stringify(r)); check(r[4].hp > r[2].hp * 2.9 && r[3].hp > r[2].hp * 1.8, 'hp up'); check(r[4].avg > r[2].avg * 1.1, 'legend faster'); check(r[3].k === 2 && r[4].k === 2 && r[2].k === 1.6, 'boss k');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
