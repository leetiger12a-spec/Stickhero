// Build 483: 👯 쌍둥이 정예 — 짝이 함께 나옴(끈으로 이어짐), 하나를 잡으면 남은 쪽이 1.8배 빠르고 1.5배 아픔, 정예 20종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x + 120, p.y - 60); makeElite(e, 'twin'); e.awake = true; e.hp = e.maxHp = 1e9; G.enemies.push(e); await new Promise(q => setTimeout(q, 300));
    const tw = G.enemies.filter(x => x.elite === 'twin' && !x.dead); const o = e.twin; const s0 = o.spd, d0 = o.dmg; return { n: tw.length, linked: o && o.twin === e };
  });
  await page.screenshot({ path: `${OUT}/b483_twin.png` });
  const r2 = await page.evaluate(() => { const G = SH.G, e = G.enemies.find(x => x.twinA), o = e.twin, s0 = o.spd, d0 = o.dmg; hurtEnemy(e, 1e12, 0, 1, 0); return { rage: o.twinRage, spd: o.spd / s0, dmg: o.dmg / d0, st: ST.twinElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r), JSON.stringify(r2)); check(r.n === 2 && r.linked, 'twin pair'); check(r2.rage && Math.abs(r2.spd - 1.8) < 0.01 && Math.abs(r2.dmg - 1.5) < 0.01 && r2.st === 1 && r2.kinds === 21, 'twin rage');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
