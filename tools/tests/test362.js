// Build 491: 📖 정예 도감 별 보상 — 정예 한 종을 1·10·50마리째 잡을 때 금고 50·100·200 (그 사이에는 없음)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999; ST.ek = {}; const bank = () => bankGold(), out = [];
    for (let i = 1; i <= 11; i++) { const b0 = bank(), e = makeEnemy('grunt', p.x + 200, p.y); makeElite(e, 'shield'); G.enemies.push(e); hurtEnemy(e, 1e12, 0, 1, 0); out.push(bank() - b0); }
    ST.ek.shield = 49; const b0 = bank(), e = makeEnemy('grunt', p.x + 200, p.y); makeElite(e, 'shield'); G.enemies.push(e); hurtEnemy(e, 1e12, 0, 1, 0); out.push(bank() - b0);
    return { out, st: ST.eliteStars || 0 }; });
  console.log(JSON.stringify(r)); const o = r.out; check(o[0] === 50 && o[9] === 100 && o[11] === 200 && o.filter(v => v > 0).length === 3 && r.st === 3, 'elite star bank');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
