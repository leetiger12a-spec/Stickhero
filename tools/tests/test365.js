// Build 494: 🌑 오늘의 보스 특기 어둠 부르기 — 체력 절반 아래면 화면이 깜깜(영웅 주변만), 특기 17개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 16 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.spd = 0; B.dmg = 0; const d0 = bossDark(); B.hp = B.maxHp * 0.4; await new Promise(q => setTimeout(q, 300)); const d1 = bossDark(); window.__dk = d1;
    return { th: !!B.darkB, d0, d1, told: !!B.darkTold, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && !r.d0 && r.d1 && r.told && r.mods === 25, 'dark body'); await page.waitForTimeout(2600); await page.screenshot({ path: `${OUT}/b494_dark.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
