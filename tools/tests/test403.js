// Build 544: ⚔ 오늘의 보스 특기 칼날 고리 — 보스 둘레(130)에 칼날 4개가 돌고 닿으면 다침, 특기 22개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 21 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 10; B.x = G.p.x + 130; B.y = G.p.y + 6; G.p.inv = 0; const h0 = G.p.hp; await new Promise(q => setTimeout(q, 2000)); const n = G.p.hp < h0 ? 1 : 0;
    return { th: !!B.bladeB, n, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n === 1 && r.mods === 27, 'blade ring');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
