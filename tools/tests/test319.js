// Build 436: 🏆 게임 오버 화면 MVP 무기 — 이번 판에 가장 많이 잡은 무기와 마리 수·비율
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.weapons = { pistol: 3, sword: 6 }; G.runWk = {};
    for (let i = 0; i < 5; i++) { const e = makeEnemy('grunt', G.p.x + 300, G.p.y); G.enemies.push(e); e.lastSrc = 'sword'; killEnemy(e); }
    const e = makeEnemy('grunt', G.p.x + 300, G.p.y); G.enemies.push(e); e.lastSrc = 'pistol'; killEnemy(e);
    const h = runSummary(); return { mvp: /MVP/.test(h) && h.includes(EVO.sword.name) && h.includes('5마리') && h.includes('83%') }; });
  console.log(JSON.stringify(r)); check(r.mvp, 'mvp');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
