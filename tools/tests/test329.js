// Build 450: 주간 2개 — 🛡 철벽 주간(받는 피해 75%, 적 체력 1.2배) · 💥 필살 주간(필살 게이지 2배, 적 공격 1.15배), 주간 18개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'ironw', 'ultw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, e = makeEnemy('grunt', 0, 0);
      G.nextBoss = 999; G.p.hp = G.p.maxHp = 1000; G.p.inv = 0; hurtPlayer(100); const lost = 1000 - G.p.hp; G.ult = 0; ultGain(4); out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, lost, ult: G.ult }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 48 && o.ironw.wk === 'ironw' && Math.abs(o.ironw.lost / o.none.lost - 0.75) < 0.02 && Math.abs(o.ironw.hp / o.none.hp - 1.2) < 0.01, 'iron week');
  check(o.ultw.wk === 'ultw' && o.ultw.ult === o.none.ult * 2 && Math.abs(o.ultw.dmg / o.none.dmg - 1.15) < 0.01, 'ult week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
