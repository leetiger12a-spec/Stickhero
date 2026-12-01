// Build 474: 🔥 불사조 정예 — 쓰러지면 불꽃 알, 3초 뒤 체력 50%로 다시 태어남(두 번째는 진짜 끝), 알을 밟으면 깨지고 금화, 정예 19종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.eggs = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x + 150, p.y); makeElite(e, 'phoenix'); e.awake = true; G.enemies.push(e); hurtEnemy(e, 1e9, 1, 0, 0); const egg1 = G.eggs.length;
    await new Promise(q => setTimeout(q, 3400)); const re = G.enemies.find(x => x.reborn && !x.dead); const reHp = re ? re.hp / re.maxHp : 0; if (re) { re.spd = 0; hurtEnemy(re, 1e9, 1, 0, 0); } const egg2 = G.eggs.length;
    const st1 = ST.phoenixElites || 0;
    const f = makeEnemy('grunt', p.x + 150, p.y); makeElite(f, 'phoenix'); G.enemies.push(f); hurtEnemy(f, 1e9, 1, 0, 0); const g = G.eggs[0]; p.x = g.x; p.y = g.y; await new Promise(q => setTimeout(q, 200));
    return { egg1, reborn: !!re, reHp, egg2, st1, broke: G.eggs.length === 0 && !G.enemies.some(x => x.reborn && !x.dead), st2: ST.eggsBroken || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.egg1 === 1 && r.reborn && Math.abs(r.reHp - 0.5) < 0.05 && r.egg2 === 0 && r.st1 === 1 && r.broke && r.st2 === 1 && r.kinds === 31, 'phoenix elite');
  await page.evaluate(() => { const G = SH.G, p = G.p; G.eggs = [{ x: p.x + 70, y: p.y - 30, t: 2, type: 'grunt' }]; }); await page.waitForTimeout(200); await page.screenshot({ path: `${OUT}/b474_egg.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
