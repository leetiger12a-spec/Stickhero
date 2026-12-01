// Build 553: 🧨 오늘의 보스 특기 자폭 졸개 — 7초마다 자폭 정예 졸개 2마리(금화 없음), 특기 24개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 22 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 0; B.x = G.p.x; B.y = G.p.y - 300; G.enemies = G.enemies.filter(x => x.boss); B.kamiT = 0.05; await new Promise(q => setTimeout(q, 200)); const ms = G.enemies.filter(x => x.called); const n = ms.length === 2 && ms.every(x => x.elite === "boom" && x.gold === 0) ? 1 : 0;
    return { th: !!B.kamiB, n, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n === 1 && r.mods === 24, 'kami minions');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
