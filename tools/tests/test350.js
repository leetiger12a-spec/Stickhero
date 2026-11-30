// Build 475: 🔥 오늘의 보스 특기 불사조 몸 — 처음 쓰러지면 체력 30%로 되살아남, 두 번째는 진짜 끝(보스 처치), 특기 15개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 14 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    hurtEnemy(B, 1e12, 0, 1, 0); const back = !B.dead && G.boss === B && Math.abs(B.hp / B.maxHp - 0.3) < 0.01; await new Promise(q => setTimeout(q, 200)); hurtEnemy(B, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 300));
    return { th: !!B.phoenixB, back, dead: B.dead, st: ST.phoenixBosses || 0, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.back && r.dead && r.st === 1 && r.mods === 15, 'phoenix body');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
