// Build 456·459(업적 3개): 퀘스트 3종 — 🩸 흡혈 웨이브 · ⏳ 느림 정예 · 🎲 탑 특별 층
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'vampw'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const okT = await page.evaluate(() => QUESTS.find(q => q.id === 'tfloorrule').ok());
  await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.nextBoss = 999; G.quests = [{ id: 'vampwq', goal: 1, prog: 0, done: false }, { id: 'slowel', goal: 2, prog: 0, done: false }, { id: 'tfloorrule', goal: 2, prog: 0, done: false }];
    for (let k = 0; k < 2; k++) { const h = makeEnemy('grunt', G.p.x + 200, G.p.y); makeElite(h, 'slowa'); G.enemies.push(h); hurtEnemy(h, 1e12, 0, 1, 0); }
    for (const r of ['bomb', 'whirl']) { window.__towerRule = r; SH.tower(12); G.p.hp = G.p.maxHp = 1e9; G.enemies.length = 0; stageClear(G.p.x, G.p.y); }
    G.stageN = 3; SH.openMap(); });
  await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arena = 3; G.st.arenaRule = 'vampw'; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 500)); });
  const q = await page.evaluate(() => SH.G.quests.map(x => x.id + ':' + x.done)); const nr = await page.evaluate(() => ST.newRuleClears || 0); console.log(q.join(' '), okT, nr); check(q.every(x => x.endsWith(':true')) && okT && nr === 2, 'quests 456');
  const ac = await page.evaluate(() => ['vampw5', 'newrule10', 'shieldb3'].map(k => ACH.find(a => a.id === k).p()[1]).join() + '|' + ACH.length); console.log(ac); check(ac === '5,10,3|130', 'ach 459');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
