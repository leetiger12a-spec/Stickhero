// Build 480: 주간 2개 — 🧲 자석 주간(줍는 범위 2배·적 체력 1.1배) · 🐾 펫 주간(펫 경험치 2배·적 공격 1.1배), 주간 24개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'magw', 'petw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, e = makeEnemy('grunt', 0, 0);
      const P = PETS.findIndex(x => x.id); const pt = G.pet || {}; ST.petXp = ST.petXp || {}; const id = PETS[P].id, x0 = ST.petXp[id] || 0; petGainOne(P, pt); const px = (ST.petXp[id] || 0) - x0;
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, mag: G.p.magnet, px }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 44 && o.magw.wk === 'magw' && Math.abs(o.magw.mag / o.none.mag - 2) < 1e-6 && Math.abs(o.magw.hp / o.none.hp - 1.1) < 0.01, 'magnet week');
  check(o.petw.wk === 'petw' && o.petw.px === 2 && o.none.px === 1 && Math.abs(o.petw.dmg / o.none.dmg - 1.1) < 0.01, 'pet week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
