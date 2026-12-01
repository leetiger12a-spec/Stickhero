// Build 538: 주간 2개 — 💪 튼튼 주간(최대 체력 1.3배·적 공격 1.2배) · 💨 데굴데굴 주간(구르기 쿨타임 절반·적 체력 1.1배), 주간 36개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'toughw', 'rollw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; recalcStats(); const mh = p.maxHp; G.dashCd = 0; p.ax = 1; p.ay = 0; doDash(); const cd = G.dashCd;
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, mh, cd }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 48 && o.toughw.wk === 'toughw' && o.toughw.mh === Math.round(o.none.mh * 1.3) && Math.abs(o.toughw.dmg / o.none.dmg - 1.2) < 0.01, 'tough week');
  check(o.rollw.wk === 'rollw' && o.none.cd > 0 && Math.abs(o.rollw.cd / o.none.cd - 0.5) < 0.01 && Math.abs(o.rollw.ehp / o.none.ehp - 1.1) < 0.01, 'roll week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
