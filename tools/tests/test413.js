// Build 558: 주간 2개 — 🔥 다시 일어서기 주간(한 판에 한 번 쓰러질 때 50%로 일어남·적 체력 1.15배) · 🛒 상인 주간(상인 2배 자주·적 공격 1.1배), 주간 40개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'rebirthw', 'merchw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.nextBoss = 999;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; const R2 = Math.random; Math.random = () => 0.5; G.merchant = null; G.merchT = 0; updMerchant(0.01, false); Math.random = R2; const mt = G.merchT;
      p.maxHp = 100; p.hp = 10; p.inv = 0; hurtPlayer(50); const d1 = p.dead, hp1 = p.hp; p.inv = 0; hurtPlayer(500); const d2 = p.dead;
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, d1, hp1, d2, mt }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 42 && !o.rebirthw.d1 && o.rebirthw.hp1 === 50 && o.rebirthw.d2 && o.none.d1 && Math.abs(o.rebirthw.ehp / o.none.ehp - 1.15) < 0.01, 'rebirth week');
  check(o.merchw.wk === 'merchw' && Math.abs(o.merchw.mt / o.none.mt - 0.5) < 0.02 && Math.abs(o.merchw.dmg / o.none.dmg - 1.1) < 0.01, 'merchant week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
