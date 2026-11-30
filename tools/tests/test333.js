// Build 454: ⏳ 느림 정예 — 둘레 130 안이면 영웅이 느려짐(slowT), 멀면 안 느려짐, 정예 17종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9; G.weapons = {}; G.timers = {};
    const e = makeEnemy('grunt', G.p.x + 70, G.p.y); makeElite(e, 'slowa'); e.spd = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); G.p.slowT = 0;
    await new Promise(q => setTimeout(q, 150)); const near = G.p.slowT > 0; e.x = G.p.x + 400; await new Promise(q => setTimeout(q, 500)); const far = G.p.slowT > 0;
    e.hp = 0; killEnemy(e); return { near, far, st: ST.slowElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.near && !r.far && r.st >= 1 && r.kinds === 23, 'slow elite');
  await page.evaluate(() => { const G = SH.G, e = makeEnemy('grunt', G.p.x + 70, G.p.y - 40); makeElite(e, 'slowa'); e.spd = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); }); await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/b454_slow.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
