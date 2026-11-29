// Build 457: 🛒 상인 새 물건 2개 — 🗺 보물 지도 한 장(바로 ❌), 💣 주변 적 모두 펑(300 안 적 80% 피해), 물건 10개
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9;
    const M = k => MERCH.find(o => o.k === k); const okMap = M('map').ok(); const n0 = tmapUsed(); M('map').buy(); const has = !!G.tmap, again = M('map').ok();
    const okNuke0 = M('nuke').ok(); for (let i = 0; i < 6; i++) { const e = makeEnemy('grunt', p.x + 60 + i * 20, p.y); e.spd = 0; G.enemies.push(e); } const far = makeEnemy('grunt', p.x + 600, p.y); far.spd = 0; G.enemies.push(far);
    const okNuke = M('nuke').ok(); M('nuke').buy(); const near = G.enemies.slice(0, 6), hurt = near.every(e => e.dead || e.hp <= e.maxHp * 0.21);
    return { n: MERCH.length, okMap, has, again, used: tmapUsed() - n0, okNuke0, okNuke, hurt, farOk: far.hp === far.maxHp }; });
  console.log(JSON.stringify(r)); check(r.n === 10 && r.okMap && r.has && !r.again && r.used === 0, 'map item'); check(!r.okNuke0 && r.okNuke && r.hurt && r.farOk, 'nuke item');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
