// Build 496: 🔍 정예 도감 카드 크게 보기 — 잡은 정예 칸을 누르면 큰 카드(이름·하는 일·잡은 수·다음 별 보상), 못 잡은 칸은 안 열림
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { ST.ek = { quake: 12 }; renderDex(); const q = document.querySelector('#dexList .dex.elite[data-k="quake"]'), s = document.querySelector('#dexList .dex.elite[data-k="shield"]');
    s.click(); const offOpen = $('dexCard').classList.contains('show'); q.click(); const c = $('dexCard'); return { offOpen, open: c.classList.contains('show'), txt: c.textContent }; });
  console.log(JSON.stringify(r)); check(!r.offOpen && r.open && r.txt.includes('지진 정예') && r.txt.includes('12마리 잡음') && r.txt.includes('50마리를 잡으면') && r.txt.includes('🏦200'), 'elite card');
  await page.screenshot({ path: `${OUT}/b496_card.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
