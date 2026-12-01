// Build 472: 🔥 불꽃 구슬 퀘스트(불꽃 구슬로 적 N마리) · 업적 2개(태양의 주인·불덩이 300) · 기록 칸(불꽃 구슬 처치)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G; G.nextBoss = 999; G.quests = [{ id: 'orbq', goal: 2, prog: 0, done: false }];
    for (let i = 0; i < 2; i++) { const e = makeEnemy('grunt', G.p.x + 100, G.p.y); G.enemies.push(e); G.hitSrc = 'orb'; hurtEnemy(e, 1e9, 1, 0, 0); G.hitSrc = null; }
    const rows = statRows().map(r => r.join(':')); return { q: G.quests[0].done, wk: (ST.wk || {}).orb || 0, ach: ['sunorb', 'orb300'].map(k => ACH.find(a => a.id === k).p()[1]).join(), row: rows.some(t => t.includes('불꽃 구슬 처치') && t.endsWith(':2')), n: ACH.length }; });
  console.log(JSON.stringify(r)); check(r.q && r.wk === 2 && r.ach === '1,300' && r.row && r.n === 154, 'orb quest/ach/stat');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
