// Build 603: 📱 작은 화면 버튼 잘림 — 일시정지 버튼 찌그러짐·난이도 줄 삐져나옴·지도 닫기 화면 밖·가로 화면 출전 버튼 못 누름
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const mk = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); });
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); return page; };
  for (const [w, h] of [[320, 640], [360, 740]]) {
    const page = await mk(w, h);
    const t = await page.evaluate(() => { const pr = document.querySelector('#ovTitle .panel').getBoundingClientRect(); return [...document.querySelectorAll('#diffPills .pill')].every(p => { const r = p.getBoundingClientRect(); return r.left >= pr.left - 1 && r.right <= pr.right + 1; }); });
    check(t, w + ' diff pills inside panel');
    await page.evaluate(() => $('bStart').click()); await page.waitForTimeout(800);
    await page.evaluate(() => $('bPause').click()); await page.waitForTimeout(400);
    const p = await page.evaluate(() => ['bResume', 'bShopP', 'bAchP', 'bQuit'].map(id => { const e = $(id); return [id, e.clientHeight, e.scrollHeight]; }));
    console.log(w, JSON.stringify(p)); check(p.every(([, ch, sh]) => ch >= 40 && sh <= ch + 2), w + ' pause buttons not squashed');
    await page.click('#bQuit', { timeout: 5000 }).catch(e => errors.push(w + ' quit not clickable'));
    await page.evaluate(() => { document.querySelectorAll('.ov').forEach(o => o.classList.remove('show')); openMap(); }); await page.waitForTimeout(400);
    const c = await page.evaluate(() => { const r = $('bMapClose').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), innerWidth]; });
    console.log(w, 'close', c); check(c[1] <= c[2] && c[0] >= 0, w + ' map close on screen');
    await page.context().close();
  }
  const page = await mk(740, 360);
  await page.click('#bStart', { timeout: 5000 }).catch(() => errors.push('landscape start not clickable')); await page.waitForTimeout(500);
  check(await page.evaluate(() => !!SH.G), 'landscape game started');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
