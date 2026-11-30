// Build 471: 🔥 새 무기 불꽃 구슬 — 불덩이가 둘레를 0.7초 돌다가 가까운 적에게 날아가 펑(범위 피해), 진화(태양 구슬)는 5개 + 불길
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const info = await page.evaluate(() => ({ unl: UNLOCKS.find(u => u.id === 'orb').at, evo: EVO.orb.need, pj: PROJ_IMG.includes('pj_fireball'), ic: !!WICON.orb && !!WICON.orb_evo }));
  const setup = lv => page.evaluate(lv => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.allies = []; G.weapons = { orb: lv }; G.timers = { orb: 0 }; G.fballs = [];
    for (let i = 0; i < 5; i++) { const e = makeEnemy('tank', p.x + 160 + i * 18, p.y - 40 + i * 20); e.hp = e.maxHp = 1e6; e.spd = 0; e.dmg = 0; e.awake = true; G.enemies.push(e); } }, lv);
  await setup(5);
  const r = await page.evaluate(async () => { const G = SH.G; await new Promise(q => setTimeout(q, 250)); const orbit = G.fballs.filter(f => f.ph === 0).length; const s = wStat('orb');
    await new Promise(q => setTimeout(q, 1600)); const hurt = G.enemies.filter(e => e.hp < e.maxHp).length; return { orbit, n: s.n, hurt, wk: (ST.wk || {}).orb || 0 }; });
  await setup(5); await page.waitForTimeout(350); await page.screenshot({ path: `${OUT}/b471_orb.png` });
  await setup(6); const ev = await page.evaluate(async () => { const G = SH.G; await new Promise(q => setTimeout(q, 250)); const n = G.fballs.length, big = G.fballs.every(f => f.big); G.flames = G.flames || []; await new Promise(q => setTimeout(q, 1500)); return { n, big }; });
  await setup(6); await page.waitForTimeout(350); await page.screenshot({ path: `${OUT}/b471_orb_evo.png` });
  console.log(JSON.stringify(info), JSON.stringify(r), JSON.stringify(ev));
  check(info.unl === 15 && info.evo === 'power' && info.pj && info.ic, 'orb defs'); check(r.orbit === 3 && r.n === 3 && r.hurt >= 2, 'orb fires & hits'); check(ev.n === 5 && ev.big, 'sun orb');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
