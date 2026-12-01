// Build 572: 🦂 독침 정예 — 닿으면 3초 동안 독(0.5초마다 공격의 25%), 다시 닿으면 3초로 새로, 정예 29종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e6; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x, p.y); makeElite(e, 'venom'); e.dmg = 40; e.hp = e.maxHp = 1e9; G.enemies.push(e); p.inv = 0; await new Promise(q => setTimeout(q, 150)); const pois = p.venomT > 2;
    e.dead = true; G.enemies = []; p.inv = 0; const h0 = p.hp; await new Promise(q => setTimeout(q, 1600)); const lost = h0 - p.hp;
    await new Promise(q => setTimeout(q, 2200)); const h1 = p.hp; await new Promise(q => setTimeout(q, 800)); const over = p.hp === h1;
    const k = makeEnemy('grunt', p.x + 300, p.y); makeElite(k, 'venom'); G.enemies.push(k); G.hitSrc = null; hurtEnemy(k, 1e12, 0, 0, 0);
    return { pois, lost, over, vh: ST.venomHits || 0, st: ST.venomElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.pois && r.lost >= 20 && r.lost <= 40 && r.over && r.vh === 1 && r.st === 1 && r.kinds === 29, 'venom elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(' -', e)); process.exit(errors.length ? 1 : 0);
})();
