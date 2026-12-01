// Build 493: 💤 잠꾸러기 정예 — 처음엔 잠들어 안 움직임(Zzz), 자는 동안 2배로 아픔, 맞으면 깨서 3초 동안 아주 빠름, 정예 21종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x + 160, p.y - 40); makeElite(e, 'sleepy'); e.awake = true; e.hp = e.maxHp = 1e6; G.enemies.push(e); await new Promise(q => setTimeout(q, 100)); const x0 = e.x, y0 = e.y; await new Promise(q => setTimeout(q, 500));
    const still = Math.hypot(e.x - x0, e.y - y0) < 1 && e.sleep; return { still }; });
  await page.screenshot({ path: `${OUT}/b493_sleepy.png` });
  const r2 = await page.evaluate(async () => { const G = SH.G, e = G.enemies.find(x => x.elite === 'sleepy'); const h0 = e.hp; hurtEnemy(e, 100, 0, 1, 0); const d1 = h0 - e.hp; const h1 = e.hp; hurtEnemy(e, 100, 0, 1, 0); const d2 = h1 - e.hp;
    const x0 = e.x, y0 = e.y; await new Promise(q => setTimeout(q, 400)); const moved = Math.hypot(e.x - x0, e.y - y0); return { d1, d2, awake: !e.sleep, haste: e.hasteT > 0, moved, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r), JSON.stringify(r2)); check(r.still, 'sleeping still'); check(r2.d1 === 2 * r2.d2 && r2.awake && r2.haste && r2.moved > 8 && r2.kinds === 26, 'woke angry');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
