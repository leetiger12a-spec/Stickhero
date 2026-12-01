// Build 518: 주간 2개 — 🎯 명사수 주간(치명타 25%·적 체력 1.15배) · ⏩ 쑥쑥 주간(레벨업 경험치 0.8배·적 공격 1.15배), 주간 32개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'critw', 'lvlw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R; let c = 0; for (let i = 0; i < 2000; i++) { const t = makeEnemy('grunt', 0, 0); t.hp = t.maxHp = 1e6; hurtEnemy(t, 10, 0, 0, 0); if (1e6 - t.hp > 10.5) c++; }
      out[w || 'none'] = { wk: G.weekly, hp: e.maxHp, dmg: e.dmg, crit: c / 2000, need: xpNeed(5) }; } return { out, n: WEEKLY.length }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 38 && o.critw.crit > 0.2 && o.critw.crit < 0.3 && o.none.crit > 0.06 && o.none.crit < 0.14 && Math.abs(o.critw.hp / o.none.hp - 1.15) < 0.01, 'crit week');
  check(o.lvlw.need === Math.floor((5 + 20 + Math.pow(5, 1.6)) * 0.8) && Math.abs(o.lvlw.dmg / o.none.dmg - 1.15) < 0.01, 'level week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
