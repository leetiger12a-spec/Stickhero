// Build 530: 🐱 보스를 잡으면 살아 있는 동료(Lv5 미만) 경험치 +다음 레벨 필요량의 50% — 쓰러진 동료·Lv5는 안 받음
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.need = 1e9;
    const a1 = makeAlly('sword', 2), a2 = makeAlly('archer', 1), a3 = makeAlly('bomber', 5), a4 = makeAlly('shield', 2); a4.dead = true; a4.reviveT = 99; G.allies = [a1, a2, a3, a4]; for (const a of G.allies) { a.x = p.x + 2000; a.y = p.y + 2000; }
    a2.xp = ALLY_NEED[1] - 5; G.nextBoss = 999; G.enemies = []; window.__bossN = 0; SH.spawnBoss(); if (G.intro) endIntro(); const B = G.boss; hurtEnemy(B, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 300));
    return { x1: a1.xp, n1: ALLY_NEED[2], l2: a2.lvl, x3: a3.xp, x4: a4.xp, st: ST.allyBossXp || 0 }; });
  console.log(JSON.stringify(r)); check(r.x1 === Math.ceil(r.n1 * 0.5) && r.l2 === 2 && r.x3 === 0 && r.x4 === 0 && r.st === 2, 'ally boss xp');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
