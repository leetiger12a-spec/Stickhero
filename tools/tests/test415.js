// Build 560: 🗼 도감에 탑 특별 층 17종 — 그 층을 깨면 이름·설명·보상 배수·깬 수·별(1/5/20), 이번 판 새 도감에도 들어감
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { ST.rk = {}; window.__towerRule = 'gem'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.enemies.length = 0; stageClear(G.p.x, G.p.y);
    renderDex(); const els = [...document.querySelectorAll('#dexList .dex.trule')], g = els.find(d => d.dataset.k === 'gem'), o = els.find(d => d.dataset.k === 'bolt');
    return { n: els.length, total: Object.keys(TOWER_RULES).length, g: g.textContent, off: o.classList.contains('off'), nd: (G.newDex || []).join() }; });
  console.log(JSON.stringify(r)); check(r.n === r.total && r.total === 22 && r.g.includes('보석 층') && r.g.includes('1번 깸') && r.g.includes('×1.3') && r.off && r.nd.includes('보석 층'), 'tower rule dex');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
