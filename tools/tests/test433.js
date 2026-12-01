// Build 582: 🪨 돌갑옷 정예 — 처음 5번은 피해 40%, 5번째에 갑옷이 깨지고(기록) 그 뒤는 보통, 정예 31종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.allies = []; G.need = 1e9; G.p.dmgMul = 1;
    const R = Math.random; Math.random = () => 0.9; const e = makeEnemy('grunt', p.x + 300, p.y); makeElite(e, 'armor'); e.hp = e.maxHp = 1e6; G.enemies.push(e); const L = [];
    for (let i = 0; i < 7; i++) { const h = e.hp; G.hitSrc = null; hurtEnemy(e, 100, 0, 0, 0); L.push(Math.round(h - e.hp)); } Math.random = R;
    G.hitSrc = null; hurtEnemy(e, 1e12, 0, 0, 0); return { L, br: ST.armorBreaks || 0, st: ST.armorElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.L.join() === '40,40,40,40,40,100,100' && r.br === 1 && r.st === 1 && r.kinds === 31, 'armor elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(' -', e)); process.exit(errors.length ? 1 : 0);
})();
