// Build 564: 🍄 오늘의 보스 특기 포자 구름 — 5초마다 영웅 자리에 독구름(경고 1초), 특기 27개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 24 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 0; B.x = G.p.x; B.y = G.p.y - 300; G.enemies = G.enemies.filter(x => x.boss); B.y = G.p.y - 200; B.venomT = 0.05; await new Promise(q => setTimeout(q, 120)); const vb = G.ebullets.filter(b => b.venom); const n = vb.length === 5 ? 1 : 0; G.p.inv = 0; await new Promise(q => setTimeout(q, 1200)); const hurt = G.p.venomT > 0; B.hp = 1; G.hitSrc = null; hurtEnemy(B, 99, 0, 0, 0); await new Promise(q => setTimeout(q, 300));
    return { th: !!B.venomB, n, hurt, st: ST.venomBosses || 0, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.n === 1 && r.hurt && r.st === 1 && r.mods === 27, 'spore boss');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
