// Build 578: 주간 2개 — 💊 해독(독·느려짐 시간 절반·적 체력 1.1배) · 🌵 가시 갑옷(맞으면 둘레 90 적에게 피해 3배 반격·적 공격 1.15배), 주간 44개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'antiw', 'thornw']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.weapons = {}; G.allies = []; G.need = 1e9;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R;
      p.slowT = 0; slowHero(2); const sl = p.slowT; p.venomT = 0; venomHero(5); const vn = p.venomT; p.venomT = 0;
      const a = makeEnemy('grunt', p.x + 40, p.y); a.hp = a.maxHp = 1000; a.spd = 0; a.dmg = 0; G.enemies.push(a); p.maxHp = p.hp = 1000; p.inv = 0; hurtPlayer(10);
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, sl, vn, aHp: a.hp }; } return { out, n: WEEKLY.length, tb: ST.thornBacks || 0 }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 44 && o.antiw.wk === 'antiw' && o.antiw.sl === 1 && o.none.sl === 2 && o.antiw.vn === 1.5 && o.none.vn === 3 && Math.abs(o.antiw.ehp / o.none.ehp - 1.1) < 0.01, 'anti week');
  check(o.thornw.wk === 'thornw' && o.thornw.aHp === 970 && o.none.aHp === 1000 && r.tb === 1 && Math.abs(o.thornw.dmg / o.none.dmg - 1.15) < 0.01, 'thorn week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
