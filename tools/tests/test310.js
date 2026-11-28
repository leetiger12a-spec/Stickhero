// Build 421·422(업적)·423(특기 알림)·431(보물): 🐉 신화 난이도 — 잠김(레전드 보스 0) → 열림, 적 체력 6배·20% 빠름, 보스마다 특기, 금화 2배
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, out = {};
    out.lock0 = !mythOpen(); renderDiff(); out.pillLk = document.querySelectorAll('#diffPills .pill')[5].textContent.includes('🔒');
    ST.legBoss = 1; out.open = mythOpen(); renderDiff(); out.pill = document.querySelectorAll('#diffPills .pill')[5].textContent === '신화';
    G.diff = 2; const h2 = makeEnemy('grunt', 0, 0).maxHp; G.diff = 5; const h5 = makeEnemy('grunt', 0, 0).maxHp; out.hp = h5 / h2; out.leg = legendOn() && mythOn();
    G.enemies = []; G.boss = null; G.spawnAcc = -1e9; window.__bossN = 3; SH.spawnBoss(); out.mod = G.boss.mythMod !== undefined; endIntro && G.intro && endIntro(); G.boss.x = G.p.x + 300; await new Promise(q => setTimeout(q, 3000)); out.ban = !!(G.banner && /신화 보스 특기/.test(G.banner.text)); const mb = ST.mythBoss || 0, bk0 = (readJSON(META_KEY) || {}).bank || 0, ch0 = (G.chests || []).length; G.boss.hp = 1; killEnemy(G.boss); out.mb = (ST.mythBoss || 0) - mb; out.bank = ((readJSON(META_KEY) || {}).bank || 0) - bk0; out.ch = (G.chests || []).length - ch0; out.ach = ['myth_boss', 'myth_night'].every(k => ACH.find(a => a.id === k)); G.diff = 2; return out; });
  console.log(JSON.stringify(r)); check(r.lock0 && r.pillLk && r.open && r.pill, 'lock/unlock'); check(r.ban, 'myth banner'); check(r.bank >= 300 && r.ch >= 1, 'myth treasure'); check(r.mb === 1 && r.ach, 'myth ach'); check(r.hp > 4.5 && r.leg && r.mod, 'myth power');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
