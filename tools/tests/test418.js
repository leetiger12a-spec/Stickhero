// Build 563: 🍄 포자 정예 — 쓰러지면 초록 독구름(반지름 70, 4초) · 안에 있는 영웅은 0.5초마다 아픔, 정예 30종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9; G.hazards.length = 0;
    const e = makeEnemy('grunt', p.x + 30, p.y); makeElite(e, 'spore'); e.hp = 1; G.enemies.push(e); G.hitSrc = null; hurtEnemy(e, 999, 0, 0, 0); await new Promise(q => setTimeout(q, 100));
    const hz = G.hazards.filter(h => h.spore).length; p.inv = 0; const h0 = p.hp; await new Promise(q => setTimeout(q, 1200)); const hurt = p.hp < h0;
    await new Promise(q => setTimeout(q, 3600)); return { hz, hurt, gone: G.hazards.filter(h => h.spore).length === 0, st: ST.sporeElites || 0, sh: ST.sporeHits || 0, kinds: Object.keys(ELITE_K).length }; });
  await page.waitForTimeout(10);
  console.log(JSON.stringify(r)); check(r.hz === 1 && r.hurt && r.gone && r.st === 1 && r.sh >= 1 && r.kinds === 30, 'spore elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(' -', e)); process.exit(errors.length ? 1 : 0);
})();
