// Build 466: 📣 오늘의 보스 특기 졸개 부르기 — 8초마다 졸개 3마리(최대 12), 금화 없음, 특기 14개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 13 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    G.enemies = G.enemies.filter(e => e.boss); B.callT = 0.05; await new Promise(q => setTimeout(q, 300)); const n1 = G.enemies.filter(e => e.called).length; for (let k = 0; k < 4; k++) { B.callT = 0.01; await new Promise(q => setTimeout(q, 120)); } const n2 = G.enemies.filter(e => e.called && !e.dead).length; const g0 = G.enemies.filter(e => e.called).every(e => e.gold === 0);
    return { th: !!B.callB, n1, n2, g0, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n1 === 3 && r.n2 === 12 && r.g0 && r.mods === 20, 'call body'); await page.screenshot({ path: `${OUT}/b466_call.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
