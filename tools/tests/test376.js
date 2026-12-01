// Build 509: 주간 2개 — 💤 낮잠 주간(마을 적 20% 잠든 채·적 공격 1.1배) · 🗡 힘센 주간(영웅 공격 1.25배·맞으면 0.5초 느려짐), 주간 30개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'napw', 'strongw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p;
      let sl = 0, d = 0; for (let i = 0; i < 500; i++) { const e = makeEnemy('grunt', 0, 0); if (e.sleep) sl++; d = e.dmg; } p.hp = p.maxHp = 1e6; p.inv = 0; p.slowT = 0; hurtPlayer(1);
      out[w || 'none'] = { wk: G.weekly, sl: sl / 500, d, mul: p.dmgMul, slow: p.slowT }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 48 && o.napw.sl > 0.13 && o.napw.sl < 0.27 && o.none.sl === 0 && Math.abs(o.napw.d / o.none.d - 1.1) < 0.01, 'nap week');
  check(Math.abs(o.strongw.mul / o.none.mul - 1.25) < 1e-6 && o.strongw.slow >= 0.5 && !(o.none.slow > 0), 'strong week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
