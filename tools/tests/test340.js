// Build 463: 🪃 부메랑 정리 — 한 번에 최대 2개(진화 2개), 화면에 최대 4개, 개수×힘(전체 세기)은 전과 같음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, old = l => (l >= 5 ? 3 : l >= 3 ? 2 : 1) * (14 + 5 * l), lv = [];
    for (let l = 1; l <= 5; l++) { G.weapons = { boomerang: l }; const s = wStat('boomerang'); lv.push({ l, c: s.count, tot: s.count * s.dmg, old: old(l) }); }
    G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e9; G.weapons = { boomerang: 5 }; G.timers = {}; G.passives = G.passives || {};
    for (let i = 0; i < 8; i++) { const e = makeEnemy('tank', G.p.x + 120 + i * 10, G.p.y); e.hp = e.maxHp = 1e9; e.spd = 0; e.dmg = 0; G.enemies.push(e); }
    let mx = 0; for (let k = 0; k < 40; k++) { await new Promise(q => setTimeout(q, 100)); mx = Math.max(mx, G.booms.length); } return { lv, mx }; });
  console.log(JSON.stringify(r)); check(r.lv.every(o => o.c <= 2 && Math.abs(o.tot - o.old) <= 1), 'same total power'); check(r.mx >= 2 && r.mx <= 4, 'on screen ' + r.mx);
  await page.screenshot({ path: `${OUT}/b463_boom.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
