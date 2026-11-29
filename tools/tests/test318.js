// Build 435·439(업적 3개): 📜 새 퀘스트 3종 — 해골 웨이브 깨기·저격 정예 잡기·신화 보스 잡기(신화에서만)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9;
    G.diff = 4; const okL = QUESTS.find(q => q.id === 'mythboss').ok(); G.diff = 5; const okM = QUESTS.find(q => q.id === 'mythboss').ok();
    G.quests = [{ id: 'sniperel', goal: 2, prog: 0, done: false }, { id: 'mythboss', goal: 1, prog: 0, done: false }];
    for (let i = 0; i < 2; i++) { const e = makeEnemy('grunt', G.p.x + 200, G.p.y); makeElite(e, 'sniper'); G.enemies.push(e); killEnemy(e); }
    window.__bossN = 2; SH.spawnBoss(); G.boss.hp = 1; killEnemy(G.boss); G.diff = 2;
    const ac = ['skelw5', 'sniper10', 'mythchest5'].map(k => ACH.find(a => a.id === k).p()[1]).join(); return { ac, okL, okM, q: G.quests.map(q => q.done), sk: !!QUESTS.find(q => q.id === 'skelwq') }; });
  console.log(JSON.stringify(r)); check(r.ac === '5,10,5', 'ach 439'); check(!r.okL && r.okM && r.q.every(Boolean) && r.sk, 'quests 435');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
