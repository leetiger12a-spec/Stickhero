// Build 610: 🐝 오늘의 보스 특기 벌집 몸 — 6초마다 작은 벌 3마리(최대 6마리), 이기면 기록, 특기 28개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 27 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.maxHp = B.hp = 1e9; B.x = G.p.x; B.y = G.p.y - 400; const seen = new Set(); let mx = 0, bad = 0; for (let k = 0; k < 30 * 21; k++) { B.x = G.p.x; B.y = G.p.y - 400; update(1 / 30); const bees = G.enemies.filter(o => o.bee && !o.dead); bees.forEach(o => { o.hp = 1e9; seen.add(o.id); if (o.elite || o.golden || o.hiveId !== B.id) bad++; }); mx = Math.max(mx, bees.length); }
    B.hp = 1; G.hitSrc = null; hurtEnemy(B, 99, 0, 0, 0); await new Promise(q => setTimeout(q, 300));
    return { th: !!B.hiveB, mx, seen: seen.size, bad, st: ST.hiveBosses || 0, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.mx === 6 && r.seen === 6 && r.bad === 0 && r.st === 1 && r.mods === 28, 'hive boss');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
