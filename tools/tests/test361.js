// Build 490: 주간 2개 — 🔥 불꽃 주간(불꽃 구슬·불꽃 망치 1.4배·적 체력 1.1배) · ❄ 느림보 주간(적 0.85배 느림·체력 1.15배), 주간 26개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'firew', 'chillw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; const hit = src => { const t = makeEnemy('grunt', 0, 0); t.hp = t.maxHp = 1e6; const R2 = Math.random; Math.random = () => 0.99; G.hitSrc = src; hurtEnemy(t, 100, 0, 0, 0); G.hitSrc = null; Math.random = R2; return 1e6 - t.hp; };   /* 무작위 치명타가 끼지 않게 고정 */
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, spd: e.spd, orb: hit('orb'), ham: hit('hammer'), pis: hit('pistol') }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 44 && o.firew.wk === 'firew' && Math.abs(o.firew.orb / o.none.orb - 1.4) < 0.01 && Math.abs(o.firew.ham / o.none.ham - 1.4) < 0.01 && o.firew.pis === o.none.pis && Math.abs(o.firew.hp / o.none.hp - 1.1) < 0.01, 'fire week');
  check(o.chillw.wk === 'chillw' && Math.abs(o.chillw.spd / o.none.spd - 0.85) < 0.01 && Math.abs(o.chillw.hp / o.none.hp - 1.15) < 0.01, 'chill week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
