// Build 445: 🌟 황금 보물 지도 — 파면 황금 상자 + 금화 35, 기록 goldTmaps
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 0.01; window.__tmapGold = true; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const a = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.t = 50; G.tmapT = 0.01; G.bountyT = 999;
    await new Promise(q => setTimeout(q, 200)); window.__tmapT = 999; G.tmapT = 999; const m = G.tmap; return { has: !!m, gold: !!(m && m.gold) }; });
  await page.evaluate(() => { const G = SH.G, m = G.tmap; m.x = G.p.x + 110; m.y = G.p.y; }); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/b445_goldmap.png` });
  const r = await page.evaluate(async () => { const G = SH.G, m = G.tmap; const calls = []; const o = dropChest; dropChest = (...a) => { calls.push(a); return o(...a); }; const oc = dropCoin; let nc = 0; dropCoin = (...a) => { nc++; return oc(...a); }; G.p.x = m.x; G.p.y = m.y; await new Promise(q => setTimeout(q, 3600));
    return { gone: !G.tmap, gch: calls.some(a => a[3]), coins: nc, st: ST.goldTmaps || 0 }; });
  console.log(JSON.stringify(a), JSON.stringify(r)); check(a.has && a.gold, 'gold map'); check(r.gone && r.gch && r.coins >= 35 && r.st >= 1, 'gold dig');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
