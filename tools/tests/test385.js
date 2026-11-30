// Build 521: 📖 게임 오버 요약에 「이번 판 새로 도감에 올림」 — 처음 잡은 정예만 (두 번째부터는 안 셈)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999; ST.ek = { shield: 3 }; const s0 = runSummary().includes('새로 도감');
    for (const k of ['quake', 'quake', 'shield', 'thief']) { const e = makeEnemy('grunt', p.x + 200, p.y); makeElite(e, k); G.enemies.push(e); hurtEnemy(e, 1e12, 0, 1, 0); }
    return { s0, nd: G.newDex, sum: runSummary() }; });
  console.log(JSON.stringify(r.nd)); check(!r.s0 && r.nd.length === 2 && r.sum.includes('새로 도감에 올림 <b>2</b>') && r.sum.includes('지진 정예') && r.sum.includes('도둑 정예') && !r.sum.includes('방패 정예'), 'new dex in summary');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
