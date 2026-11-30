// Build 513: 💨 오늘의 보스 특기 질풍 돌진 — 6초마다 0.8초 빨간 줄 → 0.45초 동안 그쪽으로 아주 빠르게 돌진, 특기 19개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 18 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 10; B.x = G.p.x; B.y = G.p.y - 300; const y0 = B.y; B.dashCd = 0.05; await new Promise(q => setTimeout(q, 200)); const warn = B.dWarnT > 0; window.__dw = warn; await new Promise(q => setTimeout(q, 1400)); const moved = B.y - y0;
    return { th: !!B.dashB, warn, moved, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.warn && r.moved > 200 && r.mods === 19, 'dash body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
