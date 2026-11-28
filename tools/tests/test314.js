// Build 427·430(업적 3개): 📜 새 퀘스트 3종 — 폭탄비 웨이브 깨기·가시 정예 잡기·레전드 이상 보스 잡기 (레전드에서만 나옴)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9;
    G.diff = 2; const okN = QUESTS.find(q => q.id === 'legboss').ok(); G.diff = 4; const okL = QUESTS.find(q => q.id === 'legboss').ok();
    G.quests = [{ id: 'thornel', goal: 2, prog: 0, done: false }, { id: 'legboss', goal: 1, prog: 0, done: false }];
    for (let i = 0; i < 2; i++) { const e = makeEnemy('grunt', G.p.x + 200, G.p.y); makeElite(e, 'thorn'); G.enemies.push(e); killEnemy(e); }
    window.__bossN = 2; SH.spawnBoss(); G.boss.hp = 1; killEnemy(G.boss); G.diff = 2;
    const ac = ['rainw5', 'thorn10', 'myth_open'].map(k => ACH.find(a => a.id === k).p()[1]).join(); return { ac, okN, okL, q: G.quests.map(q => q.done), rain: !!QUESTS.find(q => q.id === 'rainwq') }; });
  console.log(JSON.stringify(r)); check(r.ac === '5,10,1', 'new ach'); check(!r.okN && r.okL && r.q.every(Boolean) && r.rain, 'new quests');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
