// Build 433: 🎯 저격 정예 — 가까우면 0.6초 조준선 뒤 빠른 화살, 정예 15종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9; G.weapons = {}; G.timers = {};
    const e = makeEnemy('grunt', G.p.x + 250, G.p.y); makeElite(e, 'sniper'); e.spd = 0; e.hp = e.maxHp = 1e9; e.eT = 0; G.enemies.push(e); G.ebullets.length = 0;
    await new Promise(q => setTimeout(q, 150)); const aim = e.snAimT > 0; await new Promise(q => setTimeout(q, 800)); const shot = G.ebullets.some(b => b.snipe) || (ST.snipes || 0) > 0;
    return { aim, shot, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.aim && r.shot && r.kinds === 32, 'sniper');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
