// Build 512: 🌬 밀치기 정예 — 가까우면 3.5초마다 영웅을 130 밀어냄(무적이면 안 밀림), 정예 23종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x + 100, p.y); makeElite(e, 'push'); e.spd = 0; e.dmg = 0; e.hp = e.maxHp = 1e9; e.eT = 0; G.enemies.push(e); p.inv = 0; const d0 = Math.hypot(p.x - e.x, p.y - e.y);
    await new Promise(q => setTimeout(q, 150)); const d1 = Math.hypot(p.x - e.x, p.y - e.y); p.x = e.x - 100; p.y = e.y; p.inv = 5; e.eT = 0; await new Promise(q => setTimeout(q, 150)); const d2 = Math.hypot(p.x - e.x, p.y - e.y);
    hurtEnemy(e, 1e12, 0, 1, 0); return { d0, d1, d2, st: ST.pushElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.d1 > r.d0 + 100 && Math.abs(r.d2 - 100) < 20 && r.st === 1 && r.kinds === 26, 'push elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
