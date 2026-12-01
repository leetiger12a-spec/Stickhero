// Build 523: 🪞 반사 정예 (치명타면 60) — 맞으면(확률) 피해의 30%(최대 적 공격 1.2배)를 영웅에게 되돌림, 0.8초에 한 번, 정예 24종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__refP = 1; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.need = 1e9; p.maxHp = 1e6; p.hp = 1e6;
    const e = makeEnemy('grunt', p.x + 150, p.y); makeElite(e, 'reflect'); e.hp = e.maxHp = 1e9; e.dmg = 50; G.enemies.push(e); p.inv = 0;
    hurtEnemy(e, 100, 0, 1, 0); const lost1 = 1e6 - p.hp; p.inv = 0; hurtEnemy(e, 100, 0, 1, 0); const lost2 = 1e6 - p.hp; hurtEnemy(e, 1e12, 0, 1, 0);
    return { lost1, lost2, st: ST.reflectElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check((r.lost1 === 30 || r.lost1 === 60) && r.lost2 === r.lost1 && r.st === 1 && r.kinds === 26, 'reflect elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
