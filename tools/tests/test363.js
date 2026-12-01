// Build 492: 👯 투기장 쌍둥이 웨이브 — 적이 둘씩 나옴, 체력 0.6배, 금화 1.5배, 웨이브 17종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'twinw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; const R = Math.random; Math.random = () => 0.5; G.st.arenaRule = null; const e0 = makeEnemy('grunt', 0, 0); G.st.arenaRule = 'twinw'; const e1 = makeEnemy('grunt', 0, 0); Math.random = R;
    G.enemies = []; G.st.acc = 3.5; await new Promise(q => setTimeout(q, 60)); const n = G.enemies.length; G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400));
    return { hp: e1.maxHp / e0.maxHp, g0: e0.gold, g1: e1.gold, n, st: ST.twinWaves || 0, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(Math.abs(r.hp - 0.6) < 0.01 && r.g1 === Math.ceil(r.g0 * 1.5) && r.n >= 6 && r.n % 2 === 0 && r.st === 1 && r.rules === 24, 'twin wave');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
