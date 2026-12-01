// Build 425: 🌵 가시 정예 — 맞으면 가시 8개를 사방으로 (1.5초에 한 번), 영웅이 맞으면 아픔, 정예 14종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e6; G.weapons = {}; G.timers = {};
    const e = makeEnemy('grunt', G.p.x + 60, G.p.y); makeElite(e, 'thorn'); e.spd = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); G.ebullets.length = 0;
    hurtEnemy(e, 10, 0, 0, 0); const n1 = G.ebullets.filter(b => b.thorn).length; hurtEnemy(e, 10, 0, 0, 0); const n2 = G.ebullets.filter(b => b.thorn).length;
    const hp0 = G.p.hp; await new Promise(q => setTimeout(q, 600)); return { n1, n2, hurt: G.p.hp < hp0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.n1 === 8 && r.n2 === 8 && r.hurt && r.kinds === 28, 'thorn elite');
  await page.waitForTimeout(100); await page.screenshot({ path: `${OUT}/b425_thorn.png`, clip: { x: 60, y: 260, width: 300, height: 220 } });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
