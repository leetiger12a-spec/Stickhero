// Build 552: 🧨 자폭 정예 — 영웅이 80 안에 오면 멈추고 빨간 원(85, 1초) → 펑! 스스로 쓰러짐(기록), 원 안 영웅은 다침, 정예 27종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9; G.hazards.length = 0;
    const e = makeEnemy('grunt', p.x + 60, p.y); makeElite(e, 'boom'); e.hp = e.maxHp = 1e9; e.dmg = 10; G.enemies.push(e); await new Promise(q => setTimeout(q, 200)); const fuse = e.fuse > 0, hz = G.hazards.filter(h => h.kami).length;
    p.inv = 0; const h0 = p.hp; await new Promise(q => setTimeout(q, 1300)); return { fuse, hz, dead: e.dead, hurt: p.hp < h0, st: ST.boomElites || 0, kb: ST.kamiBooms || 0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.fuse && r.hz === 1 && r.dead && r.hurt && r.st === 1 && r.kb === 1 && r.kinds === 29, 'kamikaze elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
