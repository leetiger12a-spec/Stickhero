// Build 410: 🌪 오늘의 보스 특기 회오리 몸 — 보스 둘레의 영웅이 보스 쪽으로 끌려감, 멀면 안 끌림
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 8 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    G.p.x = B.x + 180; G.p.y = B.y; const d0 = Math.hypot(G.p.x - B.x, G.p.y - B.y); await new Promise(q => setTimeout(q, 600)); const d1 = Math.hypot(G.p.x - B.x, G.p.y - B.y);
    G.p.x = B.x + 400; await new Promise(q => setTimeout(q, 400)); const far = Math.abs(G.p.x - (B.x + 400)) < 2;
    return { whirl: !!B.whirlB, pulled: d1 < d0 - 10, far, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.whirl && r.pulled && r.far && r.mods === 16, 'whirl body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
