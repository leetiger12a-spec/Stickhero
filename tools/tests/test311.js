// Build 424: 💣 투기장 폭탄비 웨이브 — 빨간 원이 계속 떨어지고, 터지면 근처 적이 크게 다침, 금화 1.5배, 특별 웨이브 10종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'rainw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arenaRule = null; const g0 = makeEnemy('grunt', 0, 0).gold; G.st.arenaRule = 'rainw'; const g1 = makeEnemy('grunt', 0, 0).gold; G.enemies = [];
    const e = makeEnemy('tank', G.p.x + 40, G.p.y); e.spd = 0; e.dmg = 0; e.hp = e.maxHp = 1000; G.enemies.push(e); G.hazards.push({ x: e.x, y: e.y, r: 62, warn: 0.2, life: 0.3, max: 0.3, tick: 0, slam: true, rain: true, dmg: 1 });
    await new Promise(q => setTimeout(q, 1600)); return { g0, g1, rain: G.hazards.filter(h => h.rain).length + (G.st.rainT !== undefined ? 1 : 0), hurt: e.hp <= 400 || e.dead, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.rain >= 1 && r.hurt, 'bomb rain'); check(r.g1 === Math.ceil(r.g0 * 1.5) && r.rules === 16, 'gold 1.5x, 16 rules');
  await page.screenshot({ path: `${OUT}/b424_rain.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
