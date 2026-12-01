// Build 589: 주간 2개 — ⚡ 번쩍(레벨업 때 둘레 220 적 최대 8마리에 최대 체력 50%·적 체력 1.1배) · 🔥 콤보(콤보 시간 3.5초·콤보 선물 2배·적 공격 1.1배), 주간 46개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(async () => { const out = {}; for (const w of [null, 'zapw', 'combow']) { WEEKLY_FORCE = w; const m = readJSON(META_KEY) || {}; m.weeklyOn = !!w; writeJSON(META_KEY, m); startGame(); const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.weapons = {}; G.allies = []; p.hp = p.maxHp = 1e9;
      const R = Math.random; Math.random = () => 0.5; const e = makeEnemy('grunt', 0, 0); Math.random = R;
      const a = makeEnemy('grunt', p.x + 100, p.y); a.hp = a.maxHp = 1000; a.spd = 0; G.enemies.push(a); G.need = 5; G.xp = 6; await new Promise(q => setTimeout(q, 150)); const aHp = a.hp; G.need = 1e9;
      G.combo = 0; G.comboT = 0; const g0 = G.gold; for (let i = 0; i < 10; i++) addCombo(); const cg = G.gold - g0, ct = G.comboT;
      out[w || 'none'] = { wk: G.weekly, ehp: e.maxHp, dmg: e.dmg, aHp, cg, ct }; } return { out, n: WEEKLY.length, lz: ST.lvlZaps || 0 }; });
  console.log(JSON.stringify(r)); const o = r.out;
  check(r.n === 48 && o.zapw.wk === 'zapw' && o.zapw.aHp <= 500 && o.none.aHp === 1000 && r.lz >= 1 && Math.abs(o.zapw.ehp / o.none.ehp - 1.1) < 0.01, 'zap week');
  check(o.combow.wk === 'combow' && o.combow.cg === 2 * o.none.cg && o.none.cg === 10 && o.combow.ct === 3.5 && o.none.ct === 2.5 && Math.abs(o.combow.dmg / o.none.dmg - 1.1) < 0.01, 'combo week');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
