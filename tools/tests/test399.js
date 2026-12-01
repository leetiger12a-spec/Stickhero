// Build 539·540(퀘스트·업적·기록 칸): 🎯 오늘의 수배 정예 — 날마다 정예 1종, 처음 나오면 알림, 이름표 「🎯 수배」, 잡으면 금고 🏦100, 하루 3마리까지, 저장됨
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__eliteChestP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999; G.quests = [{ id: 'wanted', goal: 1, prog: 0, done: false }]; ST.ek = Object.fromEntries(Object.keys(ELITE_K).map(k => [k, 5])); const k = wantedElite(), other = Object.keys(ELITE_K).find(x => x !== k);
    const gains = []; for (const kind of [other, k, k, k, k]) { const b0 = bankGold(), e = makeEnemy('grunt', p.x + 200, p.y); makeElite(e, kind); e.bounty = 0; G.enemies.push(e); hurtEnemy(e, 1e12, 0, 1, 0); gains.push(bankGold() - b0); }
    saveGame(); const sv = JSON.parse(localStorage.getItem('stickhero_save') || '{}'); return { q: G.quests[0].done, ach: ACH.find(a => a.id === 'wanted30').p().join('/'), row: statRows().some(r => r[0].includes('수배 정예') && r[1] === '3마리'), k, gains, left: wantLeft(), saved: sv.wantN, st: ST.wantedKills || 0, day: G.day, k2: (G.day = G.day + 1, wantedElite()) }; });
  console.log(JSON.stringify(r)); check(r.q && r.ach === '3/30' && r.row && r.gains.join() === '0,100,100,100,0' && r.left === 0 && r.saved === 3 && r.st === 3 && r.k2 !== r.k, 'wanted elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
