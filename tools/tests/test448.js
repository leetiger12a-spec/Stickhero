// Build 602: ⚖ 마을 다시 세우기 난이도별 — 무너지면 레벨 keep 비율만큼 지킴(무기·능력도 그대로, 레전드·신화는 Lv1·권총), 다음 날 센 적 앞당김 dayT·최대 dayCap
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, out = {};
    for (const d of [0, 2, 4]) { G.diff = d; G.day = 1; G.lvl = 40; G.weapons = { pistol: 5, shotgun: 3 }; G.passives = { hp: 2 }; ruinSave(0); const s = readJSON(SAVE_KEY);
      G.day = 4; G.bt = 0; const t4 = tierNow(); G.day = 30; const t30 = tierNow(); out[d] = { lvl: s.lvl, day: s.day, w: Object.keys(s.weapons).join(), p: Object.keys(s.passives).join(), t4: +t4.toFixed(2), t30: +t30.toFixed(2) }; }
    G.diff = 2; G.day = 1; G.lvl = 40; G.t = 100; gameOver(); out.hint = $('overRec').textContent; return out; });
  console.log(JSON.stringify(r));
  check(r[0].lvl === 28 && r[0].w === 'pistol,shotgun' && r[0].p === 'hp' && r[2].lvl === 20 && r[2].w === 'pistol,shotgun' && r[4].lvl === 1 && r[4].w === 'pistol' && r[4].p === '' && r[2].day === 2, 'keep level by difficulty');
  check(r[2].t4 < r[4].t4 && r[0].t30 < r[2].t30 && r[2].t30 < 3 && r.hint.includes('Lv 20') && r.hint.includes('무기·능력은 그대로'), 'day tier by difficulty');
  await page.click('#bRetry'); await page.waitForTimeout(500); const a = await page.evaluate(() => ({ lvl: SH.G.lvl, day: SH.G.day, w: Object.keys(SH.G.weapons).join() }));
  console.log(JSON.stringify(a)); check(a.lvl === 20 && a.day === 2, 'continue keeps level');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
