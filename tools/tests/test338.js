// Build 461: 🤝 합동 필살기 — 영웅 필살기 때 함께 다니는 동료(살아 있는)도 차례로 필살기
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; p.x = 0; p.y = 330;
    G.allies = []; const a1 = makeAlly('sword', 5), a2 = makeAlly('golem', 2), a3 = makeAlly('archer', 3); a3.dead = true; a3.reviveT = 99; for (const a of [a1, a2, a3]) { a.x = p.x + 30; a.y = p.y; a.slot = G.allies.length; G.allies.push(a); }
    for (let i = 0; i < 6; i++) { const e = makeEnemy('grunt', p.x + 520 + i * 10, p.y); e.spd = 0; e.hp = e.maxHp = 1e7; e.awake = true; G.enemies.push(e); }
    const u0 = [a1.ults || 0, a2.ults || 0, a3.ults || 0]; G.ult = ULT_MAX; castUlt(); for (const e of G.enemies) { e.x = a1.x + 60; e.y = a1.y; } await new Promise(q => setTimeout(q, 1200));
    return { u: [a1.ults || 0, a2.ults || 0, a3.ults || 0].map((v, i) => v - u0[i]).join(), st: ST.teamUlts || 0 }; });
  console.log(JSON.stringify(r)); check(r.u === '1,1,0' && r.st === 1, 'team ult');
  await page.screenshot({ path: `${OUT}/b461_team.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
