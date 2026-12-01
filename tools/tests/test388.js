// Build 524: 💥 오늘의 보스 특기 분노 폭발 — 체력 25% 아래가 되면 한 번 큰 빨간 원(반지름 220, 1.4초) → 펑, 특기 20개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 19 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 10; G.hazards.length = 0; await new Promise(q => setTimeout(q, 200)); const h0 = G.hazards.filter(h => h.blast).length; B.hp = B.maxHp * 0.2; await new Promise(q => setTimeout(q, 200)); const h1 = G.hazards.filter(h => h.blast).length; B.hp = B.maxHp * 0.1; await new Promise(q => setTimeout(q, 200)); const h2 = G.hazards.filter(h => h.blast).length + (G.hazards.some(h => h.blast) ? 0 : 1);
    return { th: !!B.blastB, h0, h1, once: !!B.blasted, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.h0 === 0 && r.h1 === 1 && r.once && r.mods === 21, 'blast body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
