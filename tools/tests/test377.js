// Build 510: 🐶 동료 응원 방패 — 영웅 체력 30% 아래로 맞으면(살아 있는 동료가 있을 때) 2초 무적 + 15% 회복, 60초에 한 번, 동료 없으면 없음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = [];
    G.allies = []; p.maxHp = 1000; p.hp = 400; p.inv = 0; hurtPlayer(150); const none = { hp: p.hp, inv: p.inv };
    G.allies = [makeAlly('sword', 2)]; G.cheerT = undefined; p.hp = 400; p.inv = 0; hurtPlayer(150); const yes = { hp: p.hp, inv: p.inv, say: !!G.allies[0].say };
    p.inv = 0; p.hp = 400; hurtPlayer(150); const again = { hp: p.hp };
    return { none, yes, again, st: ST.allyCheers || 0 }; });
  console.log(JSON.stringify(r)); check(r.none.hp === 250 && r.none.inv < 1 && r.yes.hp === 400 && r.yes.inv === 2 && r.yes.say && r.again.hp === 250 && r.st === 1, 'ally cheer');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
