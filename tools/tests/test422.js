// Build 569: 주간 2개 — 🌤 맑은 하늘(바닥 장판 피해 절반·적 체력 1.1배) · 🎆 폭죽(적 10%가 쓰러질 때 주변 적에 최대 체력 50% 피해·적 공격 1.1배), 주간 42개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'skyw', 'popw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.weapons = {}; G.allies = []; G.need = 1e9;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R;
      p.maxHp = p.hp = 1000; p.inv = 0; G.hazards.length = 0; G.hazards.push({ x: p.x, y: p.y, r: 60, warn: 0, w0: 1, life: 2, max: 2, tick: 0, dmg: 20 }); await new Promise(q => setTimeout(q, 150)); const lost = 1000 - p.hp; G.hazards.length = 0;
      window.__popP = 1; const a = makeEnemy('grunt', p.x + 200, p.y), c = makeEnemy('grunt', p.x + 240, p.y); a.hp = a.maxHp = c.hp = c.maxHp = 100; G.enemies.push(a, c); G.hitSrc = null; hurtEnemy(a, 1e6, 0, 0, 0); window.__popP = undefined;
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, lost, cHp: c.hp }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 42 && o.skyw.wk === 'skyw' && o.skyw.lost * 2 === o.none.lost && o.none.lost > 0 && Math.abs(o.skyw.ehp / o.none.ehp - 1.1) < 0.01, 'sky week');
  check(o.popw.wk === 'popw' && o.popw.cHp <= 50 && o.none.cHp === 100 && Math.abs(o.popw.dmg / o.none.dmg - 1.1) < 0.01, 'pop week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
