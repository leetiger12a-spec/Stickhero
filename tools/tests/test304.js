// Build 411·413(업적 3개): 🌪 회오리 정예 — 쓰러지면 회오리가 남아 주변 적을 끌어당기고 혼내 줌(바람 부채 기록에는 안 셈), 정예 13종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => {
    const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e6; G.weapons = {}; G.timers = {};
    const e = makeEnemy('grunt', G.p.x + 150, G.p.y - 40); makeElite(e, 'whirl'); G.enemies.push(e);
    const o = makeEnemy('tank', e.x + 60, e.y); o.spd = 0; o.dmg = 0; o.hp = o.maxHp = 1e6; G.enemies.push(o); const fk0 = (ST.wk || {}).fan || 0;
    killEnemy(e); const tor = (G.tornados || []).find(t => t.src === null); const d0 = Math.hypot(o.x - e.x, o.y - e.y);
    await new Promise(q => setTimeout(q, 1000)); const d1 = Math.hypot(o.x - e.x, o.y - e.y);
    const ac = ['snoww5', 'whirlw5', 'whirlel10'].map(k => { const A = ACH.find(a => a.id === k); return A ? A.p()[1] : 0; }); return { ac, tor: !!tor, pulled: d1 < d0 - 5, hurt: o.hp < o.maxHp, fan: ((ST.wk || {}).fan || 0) - fk0, kinds: Object.keys(ELITE_K).length, st: ST.whirlElites };
  });
  console.log(JSON.stringify(r)); check(r.ac.join() === '5,5,10' && r.tor && r.pulled && r.hurt && r.fan === 0 && r.kinds === 31 && r.st >= 1, 'whirl elite');
  await page.waitForTimeout(200); await page.screenshot({ path: `${OUT}/b411_whirlelite.png`, clip: { x: 60, y: 260, width: 300, height: 220 } });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
