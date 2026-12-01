// Build 591: 🦇 흡혈 정예 — 영웅에게 닿으면 자기 체력 15% 회복(기록 leechSips), 정예 31종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x, p.y); makeElite(e, 'leech'); e.maxHp = 1000; e.hp = 500; G.enemies.push(e); p.inv = 0; await new Promise(q => setTimeout(q, 150)); const hp1 = e.hp;
    e.dead = true; G.enemies = []; const k = makeEnemy('grunt', p.x + 300, p.y); makeElite(k, 'leech'); G.enemies.push(k); G.hitSrc = null; hurtEnemy(k, 1e12, 0, 0, 0);
    return { hp1, sips: ST.leechSips || 0, st: ST.leechElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.hp1 > 600 && r.hp1 <= 650 && r.sips === 1 && r.st === 1 && r.kinds === 31, 'leech elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(' -', e)); process.exit(errors.length ? 1 : 0);
})();
