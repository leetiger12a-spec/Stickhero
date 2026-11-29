// Build 440: 🛡 투기장 무피격 웨이브 — 한 대도 안 맞으면 웨이브 금화 2배·퀘스트·기록, 맞으면 보너스 없음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = ''; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.enemies = []; G.st.arenaRule = null; G.quests = [{ id: 'perfectw', goal: 1, prog: 0, done: false }];
    G.st.hitW = false; let g0 = G.gold; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400)); const d1 = G.gold - g0; G.enemies = [];
    G.p.inv = 0; hurtPlayer(1); G.st.nextRule = null; G.st.arenaRule = null; g0 = G.gold; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400)); const d2 = G.gold - g0;
    return { d1, d2, q: G.quests[0].done, pw: ST.perfectWaves }; });
  console.log(JSON.stringify(r)); check(r.q && r.pw >= 1 && r.d1 > r.d2 * 1.5, 'perfect wave bonus');
  await page.screenshot({ path: `${OUT}/b440_perfect.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
