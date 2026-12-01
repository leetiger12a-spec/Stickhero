// Build 532: 🐌 끈적이 정예 — 0.8초마다 지나간 자리에 웅덩이(4초), 밟으면 느려짐, 정예 25종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9; G.goo = [];
    const e = makeEnemy('grunt', p.x + 160, p.y - 80); makeElite(e, 'goo'); e.hp = e.maxHp = 1e9; e.dmg = 0; e.awake = true; G.enemies.push(e); await new Promise(q => setTimeout(q, 1800)); const n = G.goo.length;
    const g = G.goo[0]; p.slowT = 0; p.x = g.x; p.y = g.y; await new Promise(q => setTimeout(q, 150)); const slow = p.slowT > 0; hurtEnemy(e, 1e12, 0, 1, 0);
    return { n, slow, st: ST.gooElites || 0, kinds: Object.keys(ELITE_K).length }; });
  await page.screenshot({ path: `${OUT}/b532_goo.png` });
  console.log(JSON.stringify(r)); check(r.n >= 2 && r.slow && r.st === 1 && r.kinds === 28, 'goo elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
