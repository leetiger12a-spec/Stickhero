// Build 549: 주간 2개 — 🎯 수배 주간(수배 정예 하루 6마리·🏦200·적 체력 1.1배) · 🗿 동상 세일 주간(동상 값 절반·적 공격 1.1배), 주간 38개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'wantw', 'statuew']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; m.ach = Object.fromEntries(ACH.map(a => [a.id, true])); writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999;
      ST.ek = Object.fromEntries(Object.keys(ELITE_K).map(k => [k, 5])); const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; const left = wantLeft();
      const b0 = bankGold(), el = makeEnemy('grunt', p.x + 200, p.y); makeElite(el, wantedElite()); G.enemies.push(el); hurtEnemy(el, 1e12, 0, 1, 0); const gain = bankGold() - b0;
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, left, gain, cost: statueCost(3) }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 46 && o.wantw.left === 6 && o.none.left === 3 && o.wantw.gain === 200 && o.none.gain === 100 && Math.abs(o.wantw.hp / o.none.hp - 1.1) < 0.01, 'wanted week');
  check(o.statuew.cost === o.none.cost / 2 && Math.abs(o.statuew.dmg / o.none.dmg - 1.1) < 0.01, 'statue week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
