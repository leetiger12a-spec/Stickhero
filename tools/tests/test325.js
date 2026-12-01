// Build 444: 💚 오늘의 보스 특기 재생 몸 — 3초 안 맞으면 초당 3% 회복, 맞으면 멈춤, 특기 12개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.stageN = 6; G.dbossDay = 0; G.p.hp = G.p.maxHp = 1e9; window.__dboss = { n: 2, mod: 11 }; startDBoss(); G.st.t = 99;
    for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0;
    B.hp = B.maxHp * 0.5; B.hurtAt = G.t - 5; await new Promise(q => setTimeout(q, 600)); const up = B.hp > B.maxHp * 0.505; const h1 = B.hp; hurtEnemy(B, 1, B.x, B.y, 0); const h2 = B.hp; await new Promise(q => setTimeout(q, 500)); const still = B.hp <= h2 + 1;
    return { th: !!B.regenB, up, still, mods: DBOSS_MOD.length }; });
  console.log(JSON.stringify(r)); check(r.th && r.up && r.still && r.mods === 26, 'regen body'); await page.screenshot({ path: `${OUT}/b444_regen.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
