// Build 415·417·418(UI 부품 그림)(보석 타일 그림 + 새 아이콘): 🗺 모험 지도 머리판 — 버튼이 한 줄 타일(아이콘+글자)로, 화면 밖으로 안 나가고, 무한 탑·지도 버튼 누르기 그대로
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { SH.G.stageN = 14; SH.openMap(); }); await page.waitForTimeout(500);
  const lay = () => page.evaluate(() => { const bs = [...document.querySelectorAll('#mapHead .mt')].filter(b => b.offsetParent); const r = bs.map(b => b.getBoundingClientRect());
    return { n: bs.length, oneRow: r.every(x => Math.abs(x.top - r[0].top) < 2), tall: r.every(x => x.height >= 60), inside: r.every(x => x.left >= 0 && x.right <= innerWidth), closeVis: !!$('bMapClose').offsetParent, art: bs.every(b => /ui2_tile_/.test(getComputedStyle(b).backgroundImage)) && bs.every(b => b.querySelector('img').naturalWidth > 0) }; });
  const kit = await page.evaluate(() => ['ui2_title', 'ui2_close', 'ui2_btn', 'ui2_panel'].every(n => [...document.styleSheets].some(ss => { try { return [...ss.cssRules].some(r => r.cssText.includes(n)); } catch (e) { return false; } })) && /ui2_close/.test(getComputedStyle($('bMapClose')).backgroundImage));
  const a = await lay(); await page.click('#bTower'); await page.waitForTimeout(400); const tw = await page.evaluate(() => $('ovMap').classList.contains('towerV')); const b2 = await lay();
  await page.click('#bMapBack'); await page.waitForTimeout(300); const back = await page.evaluate(() => !$('ovMap').classList.contains('towerV'));
  console.log(JSON.stringify({ a, tw, b2, back })); check(kit, 'ui kit art'); check(a.art && a.n >= 4 && a.oneRow && a.tall && a.inside && a.closeVis && tw && b2.inside && back, 'map head tiles');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
