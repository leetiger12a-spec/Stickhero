// Build 460: 주간 2개 — 🗼 등반 주간(탑 보상 1.5배·탑 적 체력 1.2배) · 🏟 투기장 주간(웨이브 보상 1.5배·투기장 적 공격 1.15배), 주간 20개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; window.__towerRule = null; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'climbw', 'colw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G;
      const base = makeEnemy('grunt', 0, 0); SH.tower(12); G.p.hp = G.p.maxHp = 1e9; const te = makeEnemy('grunt', 0, 0); const g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); const tp = G.gold - g0;
      G.st.arena = 1; G.st.arenaRule = null; const ae = makeEnemy('grunt', 0, 0);
      out[w || 'none'] = { wk: G.weekly, bhp: base.maxHp, thp: te.maxHp, tp, adm: ae.dmg, ap: arenaPrize(4) }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 44 && o.climbw.wk === 'climbw' && o.climbw.tp === Math.round(o.none.tp * 1.5) && Math.abs(o.climbw.thp / o.none.thp - 1.2) < 0.01 && o.climbw.bhp === o.none.bhp && o.climbw.ap === o.none.ap, 'climb week');
  check(o.colw.wk === 'colw' && o.colw.ap === Math.round(o.none.ap * 1.5) && Math.abs(o.colw.adm / o.none.adm - 1.15) < 0.01 && o.colw.tp === o.none.tp, 'colosseum week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
