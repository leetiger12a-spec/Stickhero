// Build 580: 🎁 도감 전체 진행 10·25·50·75·100%를 처음 넘으면 금고 선물(🏦200·400·800·1200·2000) — 한 번만, 다음 선물 안내
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const bank = () => (readJSON(META_KEY) || {}).bank || 0; renderDex(); const t0 = $('dexSub').textContent, b0 = bank();
    ST.ek = {}; for (const k in ELITE_K) ST.ek[k] = 1; ST.bmk = {}; DBOSS_MOD.forEach((_, i) => ST.bmk[i] = 1); ST.rk = {}; for (const k in TOWER_RULES) ST.rk[k] = 1; ST.awk = {}; for (const k in ARENA_RULES) ST.awk[k] = 1;
    renderDex(); const t1 = $('dexSub').textContent, d1 = bank() - b0; renderDex(); const t2 = $('dexSub').textContent, d2 = bank() - b0 - d1; return { t0, t1, t2, d1, d2, pc: +(t1.match(/· (\d+)%/) || [])[1] }; });
  await page.evaluate(() => showOv('ovDex')); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/b580_dexgift.png` });
  console.log(JSON.stringify(r));
  check(!r.t0.includes('달성') && r.t0.includes('다음 선물: 전체 10%') && r.pc >= 50 && r.pc < 75 && r.d1 === 1400 && r.t1.includes('50% 달성! 금고 +🏦1,400') && r.d2 === 0 && !r.t2.includes('달성') && r.t2.includes('다음 선물: 전체 75%'), 'dex milestones');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
