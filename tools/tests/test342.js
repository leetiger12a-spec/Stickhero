// Build 465: 💰 도둑 정예 — 닿으면 금화를 훔쳐 반대로 달아남, 잡으면 2배로 돌려받음, 8초 넘게 멀리 가면 도망, 정예 18종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.gold = 500;
    const e = makeEnemy('grunt', p.x + 10, p.y); makeElite(e, 'thief'); e.hp = e.maxHp = 1e9; e.awake = true; G.enemies.push(e); await new Promise(q => setTimeout(q, 300));
    const stole = e.stole || 0, g1 = G.gold, d0 = Math.hypot(e.x - p.x, e.y - p.y); await new Promise(q => setTimeout(q, 600)); const d1 = Math.hypot(e.x - p.x, e.y - p.y);
    e.hp = 1; hurtEnemy(e, 10, 0, 1, 0); await new Promise(q => setTimeout(q, 100)); const back = G.gold - g1;
    const t = makeEnemy('grunt', p.x + 10, p.y); makeElite(t, 'thief'); t.hp = t.maxHp = 1e9; t.awake = true; G.enemies.push(t); await new Promise(q => setTimeout(q, 300)); t.runT = 9; t.x = p.x + 600; await new Promise(q => setTimeout(q, 200));
    return { stole, lost: 500 - g1, ran: d1 > d0 + 20, back, escaped: t.dead && t.gone && !G.enemies.includes(t), st: ST.thiefElites || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.stole > 0 && r.lost === r.stole && r.ran && r.back === r.stole * 2 && r.escaped && r.st === 1 && r.kinds === 27, 'thief elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
