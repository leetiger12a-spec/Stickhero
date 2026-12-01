// Build 487·489(업적 3개): 퀘스트 3종 — ❄ 서리 웨이브 · 👯 쌍둥이 정예 2마리 · 🐱 쓰러진 동료 일으키기
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; window.__bountyT = 999; window.__tmapT = 999; window.__arenaRule = 'frostw'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.nextBoss = 999; G.need = 1e9; G.quests = [{ id: 'frostwq', goal: 1, prog: 0, done: false }, { id: 'twinel', goal: 2, prog: 0, done: false }, { id: 'allyrv', goal: 1, prog: 0, done: false }];
    for (let k = 0; k < 2; k++) { const h = makeEnemy('grunt', p.x + 200, p.y); makeElite(h, 'twin'); h.twinDone = true; G.enemies.push(h); hurtEnemy(h, 1e12, 0, 1, 0); }
    const a = makeAlly('sword', 2); a.dead = true; a.reviveT = 99; a.x = p.x + 10; a.y = p.y; G.allies = [a]; await new Promise(q => setTimeout(q, 1900)); G.stageN = 3; SH.openMap(); });
  await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arena = 3; G.st.arenaRule = 'frostw'; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 500)); });
  const q = await page.evaluate(() => SH.G.quests.map(x => x.id + ':' + x.done)); console.log(q.join(' ')); check(q.every(x => x.endsWith(':true')), 'quests 487');
  const ac = await page.evaluate(() => ['elitedex', 'twin10', 'frostw5'].map(k => ACH.find(a => a.id === k).p()[1]).join() + '|' + ACH.length); console.log(ac); check(ac === '30,10,5|146', 'ach 489');   /* 정예 박사 목표 = 정예 종류 수 (Build 493: 21) */
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
