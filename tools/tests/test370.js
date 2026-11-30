// Build 501: 주간 2개 — 📖 도감 주간(정예 2배 자주·정예 도감 별 보상 2배·적 체력 1.1배) · 🎉 축제 주간(금화·구슬 1.3배·적 체력·공격 1.15배), 주간 28개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteChestP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'dexw', 'festw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('tank', 0, 0); Math.random = R;
      ST.ek = {}; const b0 = bankGold(), el = makeEnemy('grunt', p.x + 200, p.y); makeElite(el, 'shield'); G.enemies.push(el); hurtEnemy(el, 1e12, 0, 1, 0); const star = bankGold() - b0;
      G.xp = 0; G.gems.length = 0; G.gems.push({ x: p.x + 2, y: p.y, v: 10, bob: 0, age: 0, pull: true }); await new Promise(q => setTimeout(q, 300));
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, gold: e.gold, star, xp: G.xp }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 32 && o.dexw.wk === 'dexw' && o.dexw.star === o.none.star * 2 && o.none.star === 50 && Math.abs(o.dexw.hp / o.none.hp - 1.1) < 0.01, 'dex week');
  check(o.festw.wk === 'festw' && o.festw.gold === Math.ceil(o.none.gold * 1.3) && o.festw.xp === Math.ceil(o.none.xp * 1.3) && Math.abs(o.festw.hp / o.none.hp - 1.15) < 0.01 && Math.abs(o.festw.dmg / o.none.dmg - 1.15) < 0.01, 'festival week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
