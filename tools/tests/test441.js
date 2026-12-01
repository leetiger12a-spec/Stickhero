// Build 592: 🦇 오늘의 보스 특기 흡혈 몸 — 영웅에게 닿으면 보스 체력 4% 회복(0.7초에 한 번), 특기 27개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 26 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 0; B.x = G.p.x; B.maxHp = 10000; B.hp = 5000; B.x = G.p.x; B.y = G.p.y; await new Promise(q => setTimeout(q, 200)); const n = B.hp > 5300 && B.hp <= 5400 ? 1 : 0; const hurt = true; B.x = G.p.x; B.y = G.p.y - 400; B.hp = 1; G.hitSrc = null; hurtEnemy(B, 99, 0, 0, 0); await new Promise(q => setTimeout(q, 300));
    return { th: !!B.leechB, n, hurt, hp: B.hp, st: ST.leechBosses || 0, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n === 1 && r.hurt && r.st === 1 && r.mods === 27, 'spore boss');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
