// Build 470: 주간 2개 — 🐱 동료 주간(동료 공격 1.5배·적 체력 1.1배) · 🍀 카드 주간(레벨업 카드 늘 4장·적 공격 1.15배), 주간 22개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'allyw', 'cardw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, e = makeEnemy('grunt', 0, 0);
      G.nextBoss = 999; const am = allyMul({ lvl: 1 }); G.xp = G.need + 1; await new Promise(q => setTimeout(q, 400)); const cards = document.querySelectorAll('#cards .card').length; showOv(null); state = 'play';
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, am, cards }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 28 && o.allyw.wk === 'allyw' && Math.abs(o.allyw.am / o.none.am - 1.5) < 1e-6 && Math.abs(o.allyw.hp / o.none.hp - 1.1) < 0.01, 'ally week');
  check(o.cardw.wk === 'cardw' && o.cardw.cards === 4 && o.none.cards === 3 && Math.abs(o.cardw.dmg / o.none.dmg - 1.15) < 0.01, 'card week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
