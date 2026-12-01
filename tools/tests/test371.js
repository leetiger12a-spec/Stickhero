// Build 502: 💤 투기장 졸음 웨이브 — 적 절반이 잠든 채(안 움직임·Zzz), 자는 적은 2배로 아픔, 깨면 화남, 금화 1.5배, 웨이브 18종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'sleepw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.st.arenaRule = 'sleepw';
    const R = Math.random; Math.random = () => 0.3; const e = makeEnemy('grunt', p.x + 150, p.y); Math.random = () => 0.8; const f = makeEnemy('grunt', 0, 0); Math.random = R;
    e.hp = e.maxHp = 1e6; G.enemies.push(e); const x0 = e.x; await new Promise(q => setTimeout(q, 400)); const still = e.x === x0 && e.sleep;
    const R2 = Math.random; Math.random = () => 0.99; const h0 = e.hp; hurtEnemy(e, 100, 0, 1, 0); const d1 = h0 - e.hp; Math.random = R2;
    G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400));
    return { still, sleepF: !!f.sleep, d1, woke: !e.sleep, st: ST.sleepWaves || 0, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.still && !r.sleepF && r.d1 === 200 && r.woke && r.st === 1 && r.rules === 25, 'sleep wave');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
