// Build 447: 🐉 마을 보스(신화)도 💣 폭탄비·🌪 회오리 몸 특기가 작동
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.nextBoss = 999; G.diff = 5; spawnBoss(G.p.x + 200, G.p.y); if (G.intro) endIntro(); const B = G.boss; B.spd = 0; B.dmg = 0; B.st = 99;
    B.rainB = true; B.rainT = 0.1; G.hazards.length = 0; await new Promise(q => setTimeout(q, 400)); const rain = G.hazards.filter(h => h.rain).length;
    B.rainB = false; B.whirlB = true; B.x = G.p.x + 150; B.y = G.p.y; const d0 = Math.hypot(B.x - G.p.x, B.y - G.p.y); G.p.vx = G.p.vy = 0; await new Promise(q => setTimeout(q, 600)); const d1 = Math.hypot(B.x - G.p.x, B.y - G.p.y);
    return { mode: G.mode, rain, pulled: d1 < d0 - 5 }; });
  console.log(JSON.stringify(r)); check(r.mode === 'base' && r.rain === 3 && r.pulled, 'base boss mods');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
