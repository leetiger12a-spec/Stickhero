// Build 608: 🔨 무너진 다음 날 — 울타리 자리 이름 「울타리 다시 세우기」 · 안내 · 수리비 숫자가 음수로 안 나옴(남는 금화 돌려줌) · 부서진 울타리엔 전구 없음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__winter = true; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const lit0 = await page.evaluate(() => SH.G.xmasLights);
  // 첫날: 망루 2개 짓고, 두 번째 망루 다음 단계에 금화 80을 반쯤 냄 → 마을이 무너짐
  await page.evaluate(() => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = [];
    const t0 = G.pads.find(q => q.kind === 'tower' && q.idx === 0), t1 = G.pads.find(q => q.kind === 'tower' && q.idx === 1);
    G.towers[0].lvl = 2; t0.built = true; G.towers[1].lvl = 3; t1.built = true; t1.pg = 80; G.gold = 500; SH.killBase(); });
  await page.waitForTimeout(2600); await page.click('#bRetry'); await page.waitForTimeout(500);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e6;
    const neg = G.pads.filter(q => { const c = padCost(q); return c && ((c.g || 0) - q.pg < 0 || (c.w || 0) - q.pw < 0 || (c.s || 0) - (q.ps || 0) < 0); }).length;
    const t1 = G.pads.find(q => q.kind === 'tower' && q.idx === 1), wp = G.pads.find(q => q.kind === 'wall');
    await new Promise(q => setTimeout(q, 300));
    const lit = G.xmasLights; G.broken.hall = false; await new Promise(q => setTimeout(q, 300));
    return { day: G.day, down: G.walls.filter(w => w.hp <= 0).length, neg, t1pg: t1.pg, t1g: padCost(t1).g, label: padLabel(wp), cost: !!padCost(wp), lit, hint: G.hint ? G.hint.text : '' }; });
  console.log('day2', lit0, JSON.stringify(r));
  check(lit0 === 40, 'lights on day 1'); check(r.day === 2 && r.down === 16, 'fence broken on day 2');
  check(r.neg === 0 && r.t1pg <= r.t1g, 'no negative pad cost'); check(r.cost && r.label.includes('다시 세우기'), 'wall pad label'); check(r.lit === 0, 'no bulbs on broken fence'); check(r.hint.includes('울타리'), 'wall hint ' + r.hint);
  // 울타리 자리에 나무·금화를 내면 다시 섬
  const w = await page.evaluate(async () => { const G = SH.G, p = G.p, wp = G.pads.find(q => q.kind === 'wall'); p.logs = p.cap; G.gold = 2000; G.stone = 50; p.x = wp.x; p.y = wp.y;
    for (let i = 0; i < 30 && G.walls.some(w => w.hp <= 0); i++) { p.logs = p.cap; p.x = wp.x; p.y = wp.y; await new Promise(q => setTimeout(q, 200)); }
    return { up: G.walls.filter(w => w.hp > 0).length, lit: G.xmasLights }; });
  console.log('rebuilt', JSON.stringify(w)); check(w.up === 16, 'fence rebuilt');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
