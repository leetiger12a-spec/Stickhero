// Build 414: 🔮 투기장 다음 특별 웨이브 예고 — 남은 시간 5초 아래면 '다음은 …' 알림, 다음 웨이브가 정말 그 웨이브
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'whirlw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; const st = G.st;
    st.arena = 2; st.arenaRule = null; st.nextRule = 'whirlw'; st.nextFor = 3; st.nextTold = false; st.timer = 4.5; await new Promise(q => setTimeout(q, 300));
    const told = st.nextTold && G.texts.some(t => (t.txt || t.text || '').includes('회오리'));
    st.timer = 0.05; await new Promise(q => setTimeout(q, 500)); return { told, told2: st.nextTold, now: st.arena, rule: st.arenaRule }; });
  console.log(JSON.stringify(r)); check(r.told2 === false && r.now === 3 && r.rule === 'whirlw', 'next wave is the told one'); check(r.told, 'told before');
  await page.screenshot({ path: `${OUT}/b414_next.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
