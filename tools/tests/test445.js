// Build 598: 주간 2개 — 🪶 깃털 발(영웅 1.15배 빠름·적 공격 1.1배) · 🧊 얼음 무기(때린 적 10%가 1.5초 느려짐·적 체력 1.1배), 주간 48개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'featherw', 'frostbw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.weapons = {}; G.allies = []; G.need = 1e9;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R;
      window.__frostP = 1; const a = makeEnemy('grunt', p.x + 300, p.y); a.hp = a.maxHp = 1e6; G.enemies.push(a); G.hitSrc = null; hurtEnemy(a, 1, 0, 0, 0); window.__frostP = undefined;
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, spd: heroWkSpd(), sl: a.slowT || 0 }; } return { out, n: WEEKLY.length, fh: ST.frostHits || 0 }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 48 && o.featherw.wk === 'featherw' && o.featherw.spd === 1.15 && o.none.spd === 1 && Math.abs(o.featherw.dmg / o.none.dmg - 1.1) < 0.01, 'feather week');
  check(o.frostbw.wk === 'frostbw' && o.frostbw.sl === 1.5 && o.none.sl === 0 && r.fh === 1 && Math.abs(o.frostbw.ehp / o.none.ehp - 1.1) < 0.01, 'frost weapon week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
