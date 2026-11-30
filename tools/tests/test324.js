// Build 443: 🔨 지진 정예 — 가까우면 3.5초마다 자기 둘레 빨간 원(0.9초) → 쿵, 원 안이면 다침, 정예 16종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9; G.weapons = {}; G.timers = {};
    const e = makeEnemy('grunt', G.p.x + 70, G.p.y); makeElite(e, 'quake'); e.spd = 0; e.hp = e.maxHp = 1e9; e.eT = 0; G.enemies.push(e); G.hazards.length = 0; G.p.inv = 0;
    await new Promise(q => setTimeout(q, 150)); const hz = G.hazards.filter(h => h.quake).length; const hp0 = G.p.hp; await new Promise(q => setTimeout(q, 1200)); const hurt = G.p.hp < hp0;
    e.hp = 0; killEnemy(e); return { hz, hurt, st: ST.quakeElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.hz === 1 && r.hurt && r.st >= 1 && r.kinds === 23, 'quake elite');
  await page.evaluate(() => { const G = SH.G, e = makeEnemy('grunt', G.p.x + 70, G.p.y - 40); makeElite(e, 'quake'); e.spd = 0; e.eT = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); }); await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/b443_quake.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
