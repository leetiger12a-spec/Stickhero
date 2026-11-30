// Build 446·449(업적 3개): 퀘스트 3종 — 👑 투기장 대장 · 🔨 지진 정예 · 💚 재생 몸 보스
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__arenaRule = 'captw'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.nextBoss = 999; G.quests = [{ id: 'captq', goal: 1, prog: 0, done: false }, { id: 'quakeel', goal: 2, prog: 0, done: false }, { id: 'regenb', goal: 1, prog: 0, done: false }];
    for (let k = 0; k < 2; k++) { const h = makeEnemy('grunt', G.p.x + 200, G.p.y); makeElite(h, 'quake'); G.enemies.push(h); hurtEnemy(h, 1e12, 0, 1, 0); }
    G.stageN = 6; G.dbossDay = 0; window.__dboss = { n: 2, mod: 11 }; startDBoss(); G.st.t = 99; for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro();
    const B = G.boss; window.__rb = [!!B.regenB, B.name]; hurtEnemy(B, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 300)); window.__rb.push(B.dead, ST.regenBosses); });
  console.log(JSON.stringify(await page.evaluate(() => window.__rb)));
  const q1 = await page.evaluate(() => SH.G.quests.map(x => x.id + ':' + x.done));
  const ctx2 = await b.newContext({ viewport: { width: 412, height: 860 } }); await ctx2.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__arenaRule = 'captw'; });
  const page2 = await ctx2.newPage(); page2.on('pageerror', e => errors.push(e.message)); page2.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page2.goto('http://localhost:8765/index.html'); await page2.waitForTimeout(900); await page2.click('#bStart'); await page2.waitForTimeout(400);
  await page2.evaluate(() => { const G = SH.G; G.quests = [{ id: 'captq', goal: 1, prog: 0, done: false }]; G.stageN = 3; SH.openMap(); });
  await page2.click('#bArena'); await page2.click('#bGoArena'); await page2.waitForTimeout(300);
  await page2.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arenaRule = 'captw'; G.st.captFor = 0; G.st.timer = ARENA_T - 2; await new Promise(q => setTimeout(q, 300)); const c = G.enemies.find(e => e.capt); c.hp = 0; killEnemy(c); });
  const q = await page2.evaluate(() => SH.G.quests.map(x => x.id + ':' + x.done)); console.log(q1.join(' '), q.join(' ')); check(q1.join() === 'captq:false,quakeel:true,regenb:true', 'quake/regen quests'); check(q[0] === 'captq:true', 'captain quest');
  const ac = await page2.evaluate(() => ['capt10', 'quake10', 'goldmap3'].map(k => { const p = ACH.find(a => a.id === k).p(); return p[1]; }).join() + '|' + ACH.length); console.log(ac); check(ac === '10,10,3|114', 'ach 449');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
