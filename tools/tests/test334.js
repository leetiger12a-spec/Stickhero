// Build 455: 🛡 오늘의 보스 특기 방패 몸 — 5초마다 1.5초 방패(맞아도 안 닳음), 특기 13개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 12 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.shCd = 0.05; await new Promise(q => setTimeout(q, 300)); const on = B.shieldT > 0; const h0 = B.hp; hurtEnemy(B, 50, B.x, B.y, 0); const blocked = B.hp === h0; await new Promise(q => setTimeout(q, 1700)); const off = !(B.shieldT > 0); hurtEnemy(B, 50, B.x, B.y, 0); const hit = B.hp < h0;
    return { th: !!B.shieldB, on, blocked, off, hit, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.on && r.blocked && r.off && r.hit && r.mods === 19, 'shield body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
