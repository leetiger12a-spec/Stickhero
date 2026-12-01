// Build 529: 주간 2개 — ⏳ 빨리빨리 주간(탑 버티기 시간 0.8배·적 공격 1.15배) · 💖 회복 주간(레벨업마다 체력 20%·적 체력 1.1배), 주간 34개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; window.__towerRule = null; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'quickw', 'healw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; p.maxHp = 1000; p.hp = 100; G.xp = G.need + 1; await new Promise(q => setTimeout(q, 150)); const hp = p.hp; showOv(null); state = 'play';
      SH.tower(3); const t = G.st.timer; SH.returnBase && SH.returnBase(true);
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, hp, t }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 42 && o.quickw.wk === 'quickw' && o.quickw.t === Math.round(o.none.t * 0.8) && Math.abs(o.quickw.dmg / o.none.dmg - 1.15) < 0.01, 'quick week');
  check(o.healw.wk === 'healw' && o.healw.hp === o.none.hp + 200 && Math.abs(o.healw.ehp / o.none.ehp - 1.1) < 0.01, 'heal week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
