// Build 462: 🐱 쓰러진 동료 — 자리에 💫 표시, 영웅이 옆에 1.5초 서면 체력 50%로 일어남 (모험·탑에서도)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; window.__towerRule = null; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.allies = [makeAlly('sword', 3)]; SH.tower(12); G.p.hp = G.p.maxHp = 1e9; G.spawnAcc = -1e9; G.st.acc = -1e9; G.enemies = []; });
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p, a = G.allies[0]; a.x = p.x - 90; a.y = p.y - 60; a.dead = true; a.reviveT = 12; a.hp = 0;
    await new Promise(q => setTimeout(q, 1600)); const still = a.dead; window.__shot = 1; p.x = a.x + 30; p.y = a.y + 10; await new Promise(q => setTimeout(q, 700)); const mid = a.rvHold > 0 && a.dead;
    return { still, mid, mode: G.mode }; });
  await page.screenshot({ path: `${OUT}/b462_revive.png` });
  const r2 = await page.evaluate(async () => { const G = SH.G, a = G.allies[0], p = G.p; for (let i = 0; i < 20; i++) { p.x = a.x + 20; p.y = a.y; await new Promise(q => setTimeout(q, 100)); } return { up: !a.dead, hp: a.hp / a.maxHp, st: ST.allyRevives || 0 }; });
  console.log(JSON.stringify(r), JSON.stringify(r2)); check(r.mode === 'stage' && r.still && r.mid, 'down ally'); check(r2.up && r2.hp >= 0.5 && r2.st === 1, 'ally revived');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
