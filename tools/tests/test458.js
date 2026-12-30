// Build 613: 🌐 게임 사이트 배포에서 art/를 뺌 (_config.yml exclude) — 게임이 art/ 파일을 하나도 부르지 않고, 없는 파일(404)도 없는지
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const cfg = fs.readFileSync(__dirname + '/../../_config.yml', 'utf8'); check(/exclude:\s*\n\s*-\s*art\s*$/m.test(cfg), '_config.yml excludes art');
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__eliteP = 0; });
  const page = await ctx.newPage(); const art = [], bad = []; let n = 0;
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', r => { n++; if (/\/art\//.test(r.url())) art.push(r.url()); });
  page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(1500); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.p.hp = G.p.maxHp = 1e6; spawnBoss(0, -200); });   // 보스·적 그림까지 불러오게
  await page.waitForTimeout(4000);
  await page.evaluate(() => { SH.G.stageN = 3; enterStage(2); }); await page.waitForTimeout(2500);
  console.log('requests', n, 'art', art.length, 'bad', bad.length); bad.slice(0, 5).forEach(x => console.log(x));
  check(n > 50, 'loaded files'); check(art.length === 0, 'game loads art/: ' + art.slice(0, 3).join(' ')); check(bad.length === 0, '404: ' + bad.slice(0, 3).join(' '));
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
