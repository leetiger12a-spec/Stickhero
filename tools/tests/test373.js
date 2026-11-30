// Build 504: ❄ 오늘의 보스 특기 얼음 숨결 — 4초마다 얼음 조각 5개 부채꼴, 맞으면 다치고 2초 느려짐, 특기 18개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 17 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 10; B.x = G.p.x; B.y = G.p.y - 150; G.ebullets.length = 0; B.iceT = 0.05; await new Promise(q => setTimeout(q, 100)); const n = G.ebullets.filter(b => b.breath).length; G.p.inv = 0; G.p.slowT = 0; await new Promise(q => setTimeout(q, 900)); const slow = G.p.slowT > 0;
    return { th: !!B.iceB, n, slow, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n === 5 && r.slow && r.mods === 18, 'ice breath');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
