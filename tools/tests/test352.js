// Build 477·479(업적 3개): 퀘스트 3종 — 🧲 자석 웨이브 · 🔥 불사조 정예(알 깨기도 됨) · 🔥 불사조 몸 보스
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__arenaRule = 'magw'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const q1 = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.nextBoss = 999; G.need = 1e9; G.quests = [{ id: 'phoenixel', goal: 1, prog: 0, done: false }, { id: 'phoenixb', goal: 1, prog: 0, done: false }];
    const h = makeEnemy('grunt', p.x + 200, p.y); makeElite(h, 'phoenix'); G.enemies.push(h); hurtEnemy(h, 1e12, 0, 1, 0); const g = G.eggs[0]; p.x = g.x; p.y = g.y; await new Promise(q => setTimeout(q, 200));
    G.stageN = 6; G.dbossDay = 0; window.__dboss = { n: 2, mod: 14 }; startDBoss(); G.st.t = 99; for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro();
    const B = G.boss; hurtEnemy(B, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 200)); hurtEnemy(B, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 300)); return G.quests.map(x => x.id + ':' + x.done); });
  const ctx2 = await b.newContext({ viewport: { width: 412, height: 860 } }); await ctx2.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__arenaRule = 'magw'; });
  const page2 = await ctx2.newPage(); page2.on('pageerror', e => errors.push(e.message));
  await page2.goto('http://localhost:8765/index.html'); await page2.waitForTimeout(900); await page2.click('#bStart'); await page2.waitForTimeout(400);
  await page2.evaluate(() => { const G = SH.G; G.quests = [{ id: 'magwq', goal: 1, prog: 0, done: false }]; G.stageN = 3; SH.openMap(); }); await page2.click('#bArena'); await page2.click('#bGoArena'); await page2.waitForTimeout(300);
  await page2.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arena = 3; G.st.arenaRule = 'magw'; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 500)); });
  const q2 = await page2.evaluate(() => SH.G.quests.map(x => x.id + ':' + x.done));
  console.log(q1.join(' '), q2.join(' ')); check(q1.join() === 'phoenixel:true,phoenixb:true' && q2.join() === 'magwq:true', 'quests 477');
  const ac = await page2.evaluate(() => ['egg10', 'magw5', 'phoenixb3'].map(k => ACH.find(a => a.id === k).p()[1]).join() + '|' + ACH.length); console.log(ac); check(ac === '10,5,3|133', 'ach 479');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
