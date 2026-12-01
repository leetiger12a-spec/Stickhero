// Build 550: 🆕 정예 첫 만남 설명 — 처음 보는(도감에 없는) 정예가 나오면 하는 일 알림, 이미 본 정예·잡아 본 정예는 안 알림, 6초에 한 번
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G; G.seenElite = true; ST.ek = { quake: 3 }; ST.eseen = {}; window.__wanted = 'goo'; const txt = [];
    const ob = bannerSoft; bannerSoft = (t, s) => { txt.push(t + '|' + s); }; for (const k of ['quake', 'blade', 'blade', 'twin']) { const e = makeEnemy('grunt', 0, 0); makeElite(e, k); } bannerSoft = ob;
    return { txt, seen: Object.keys(ST.eseen) }; });
  console.log(JSON.stringify(r)); check(r.txt.length === 1 && r.txt[0].includes('칼날') && r.txt[0].includes('빙글빙글') && r.seen.join() === 'blade', 'first-seen elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
