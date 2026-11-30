// Build 452: 🌪 탑 회오리 층 — 회오리 3개가 적을 빨아들이고 다치게 함, 보상 1.4배, 특별 층 8종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { window.__towerRule = 'whirl'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e6; G.weapons = {}; G.timers = {}; G.spawnAcc = -1e9; G.st.acc = -1e9; G.enemies.length = 0;
    await new Promise(q => setTimeout(q, 300)); const wt = G.st.wt ? G.st.wt.length : 0; const t = G.st.wt[0]; const e = makeEnemy('grunt', t.x + 90, t.y); e.spd = 0; e.hp = e.maxHp = 1e6; e.awake = true; G.enemies.push(e);
    const x0 = e.x, y0 = e.y; await new Promise(q => setTimeout(q, 600)); const moved = Math.hypot(e.x - x0, e.y - y0);   /* 속도 0인 적이 움직였으면 끌려간 것 (회오리도 떠돌아서 거리로는 못 잼) */ for (let k = 0; k < 20 && !(e.hp < e.maxHp); k++) await new Promise(q => setTimeout(q, 100));   /* 피해는 0.4초마다 + 가까이 끌려와야 해서 최대 2초 더 기다림 */
    const g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); await new Promise(q => setTimeout(q, 100)); return { rule: G.st.rule, wt, pulled: moved > 10, hurt: e.hp < e.maxHp, prize: G.gold - g0, after: G.st.wt, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.rule === 'whirl' && r.wt === 3 && r.pulled && r.hurt && r.prize === Math.round((15 + 12 * 6) * 1.4) && r.after === null && r.n === 12, 'whirl floor');
  await page.evaluate(() => { window.__towerRule = 'whirl'; SH.tower(12); SH.G.p.hp = SH.G.p.maxHp = 1e6; }); await page.waitForTimeout(2200); await page.screenshot({ path: `${OUT}/b452_whirl.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
