// Build 486: 🐱 쓰러진 동료가 화면 밖이면 가장자리에 초록 화살표 + 아이콘💫, 화면 안이면 화살표 없음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.need = 1e9;
    const a = makeAlly('archer', 2); a.dead = true; a.reviveT = 99; a.x = p.x + 30; a.y = p.y; G.allies = [a]; a.hudShown = false; await new Promise(q => setTimeout(q, 300)); const inView = a.hudShown;
    a.x = p.x + 900; a.y = p.y - 200; a.hudShown = false; await new Promise(q => setTimeout(q, 300)); return { inView, off: a.hudShown }; });
  await page.screenshot({ path: `${OUT}/b486_arrow.png` });
  console.log(JSON.stringify(r)); check(!r.inView && r.off, 'down ally arrow');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
