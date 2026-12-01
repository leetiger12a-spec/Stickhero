// Build 561: 🏟 도감에 투기장 특별 웨이브 23종 — 그 웨이브를 깨면 열림·깬 수·별, 새 도감 목록·전체 막대에도 들어감
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'giant'; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; ST.awk = {}; G.st.arena = 3; G.st.arenaRule = 'giant'; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400));
    renderDex(); const els = [...document.querySelectorAll('#dexList .dex.awave')], g = els.find(d => d.dataset.k === 'giant'), o = els.find(d => d.dataset.k === 'swift');
    return { n: els.length, total: Object.keys(ARENA_RULES).length, g: g.textContent, off: o.classList.contains('off'), nd: (G.newDex || []).join(), sub: $('dexSub').textContent }; });
  console.log(JSON.stringify(r)); check(r.n === r.total && r.total === 28 && r.g.includes('거인 웨이브') && r.g.includes('1번 깸') && r.off && r.nd.includes('거인 웨이브') && r.sub.includes('/150 ·'), 'arena wave dex');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
