// Build 453: 🩸 투기장 흡혈 웨이브 — 잡으면 체력 3% 회복, 적 공격 1.3배, 웨이브 13종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'vampw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.st.arenaRule = null; const d0 = makeEnemy('grunt', 0, 0).dmg; G.st.arenaRule = 'vampw'; const e = makeEnemy('grunt', p.x + 40, p.y); G.enemies.push(e);
    p.maxHp = 1000; p.hp = 500; killEnemy(e); const hp = p.hp; G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400));
    return { ratio: e.dmg / d0, hp, st: ST.vampWaves || 0, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(Math.abs(r.ratio - 1.3) < 0.01 && r.hp === 530 && r.st === 1 && r.rules === 16, 'vamp wave');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
