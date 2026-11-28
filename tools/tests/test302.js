// Build 407: 📜 투기장 눈보라·회오리 웨이브 깨기 퀘스트 — 그 웨이브를 버티면 완료, 기록(snowWaves·whirlWaves)도 셈
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'whirlw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; const out = {};
    for (const R of ['snoww', 'whirlw']) { G.quests = [{ id: R === 'snoww' ? 'snowwq' : 'whirlwq', goal: 1, prog: 0, done: false }]; G.st.arenaRule = R; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 500)); out[R] = G.quests[0].done; }
    return { out, s: ST.snowWaves, w: ST.whirlWaves, ok: ['snowwq', 'whirlwq'].every(k => QUESTS.find(q => q.id === k)) }; });
  console.log(JSON.stringify(r)); check(r.ok && r.out.snoww && r.out.whirlw && r.s >= 1 && r.w >= 1, 'arena rule quests');
  await page.screenshot({ path: `${OUT}/b407_q.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
