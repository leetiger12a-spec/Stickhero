// Build 484: 🧲 오늘의 보스 특기 끌어당기기 — 5초마다 영웅을 보스 쪽으로 끌어당김(무적이면 안 끌림), 특기 16개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 15 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.x = G.p.x; B.y = G.p.y - 300; G.p.inv = 0; const d0 = Math.hypot(B.x - G.p.x, B.y - G.p.y); B.pullT = 0.05; await new Promise(q => setTimeout(q, 200)); const d1 = Math.hypot(B.x - G.p.x, B.y - G.p.y); G.p.inv = 5; B.pullT = 0.05; await new Promise(q => setTimeout(q, 200)); const d2 = Math.hypot(B.x - G.p.x, B.y - G.p.y);
    return { th: !!B.pullB, d0, d1, d2, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.d1 < r.d0 - 80 && Math.abs(r.d2 - r.d1) < 30 && r.mods === 19, 'pull body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
