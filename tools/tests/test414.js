// Build 559: 📖 도감 맨 위 — 정예 N/27 · 특기 N/23 + 전체 진행 막대(적·보스·동료·정예·특기 합계 %)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { ST.ek = { quake: 2, thief: 1, notreal: 3 }; ST.bmk = { 0: 1 }; renderDex(); const t = $('dexSub').textContent;
    const all = DEX.length + Object.keys(ALLY_TYPES).length + Object.keys(ELITE_K).length + DBOSS_MOD.length + Object.keys(TOWER_RULES).length + Object.keys(ARENA_RULES).length; return { t, all, e: Object.keys(ELITE_K).length, m: DBOSS_MOD.length }; });
  await page.evaluate(() => { renderDex(); showOv('ovDex'); }); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/b559_dex.png` });
  console.log(JSON.stringify(r)); check(r.t.includes(`정예 2/${r.e}`) && r.t.includes(`특기 1/${r.m}`) && r.t.includes(`/${r.all} ·`) && /\d+%/.test(r.t), 'dex progress');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
