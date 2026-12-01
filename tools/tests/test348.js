// Build 473: 🧲 투기장 자석 웨이브 — 금화·구슬이 저절로 끌려옴, 금화 1.5배, 적 1.3배 빠름, 웨이브 15종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'magw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; const R = Math.random; Math.random = () => 0.5; G.st.arenaRule = null; const e0 = makeEnemy('grunt', 0, 0); G.st.arenaRule = 'magw'; const e1 = makeEnemy('grunt', 0, 0); Math.random = R;
    const gm = { x: p.x + 150, y: p.y - 150, v: 1, bob: 0, age: 0 }; G.gems.push(gm); await new Promise(q => setTimeout(q, 1200)); const got = !G.gems.includes(gm);
    G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400));
    return { spd: e1.spd / e0.spd, g0: e0.gold, g1: e1.gold, got, st: ST.magWaves || 0, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(Math.abs(r.spd - 1.3) < 0.01 && r.g1 === Math.ceil(r.g0 * 1.5) && r.got && r.st === 1 && r.rules === 22, 'magnet wave');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
