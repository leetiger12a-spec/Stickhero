// Build 441: 🗺 보물 지도 ❌ 위 안내 글씨 + 남은 시간 (30초 아래)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = [];
    const txt = []; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t, ...a) { txt.push(String(t)); return f.call(this, t, ...a); };
    G.tmap = { x: G.p.x + 120, y: G.p.y, dig: 0, t: TMAP_LIFE - 20 }; await new Promise(q => setTimeout(q, 300));
    CanvasRenderingContext2D.prototype.fillText = f; return { hint: txt.some(t => t.includes('여기 서서 파요')), left: txt.some(t => /⏳ \d+초/.test(t)) }; });
  console.log(JSON.stringify(r)); check(r.hint && r.left, 'tmap hint');
  await page.screenshot({ path: `${OUT}/b441_tmap.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
