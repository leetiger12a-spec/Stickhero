// Build 607: 💥 큰 피해 숫자 · 👑 보스 존재감(그림 1.15배·큰 체력 막대) · 🎁 보스 보상 미리 보기 · 🎒 금화 짐(한도·마을에 맡기기·쓰러지면 떨어뜨림) · 🏠 집 화살표
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.weekly = null; G.fntT = 0; G.p.hp = G.p.maxHp = 1e6; });
  // 1) 피해 숫자 크기·줄임말
  const d = await page.evaluate(() => [fmtDmg(999), fmtDmg(12345), fmtDmg(250000), fmtDmg(2500000), dmgSize(1), dmgSize(10), dmgSize(1e5), DMG_MAX, BOSS_VIS]);
  console.log('dmg', JSON.stringify(d));
  check(d[0] === '999' && d[1] === '12.3K' && d[2] === '250K' && d[3] === '2.5M', 'fmtDmg'); check(d[4] === 16 && d[5] === 19 && d[6] === 26 && d[7] === 5 && d[8] === 1.15, 'sizes');
  // 2) 짐: 울타리 밖에서 주운 금화는 짐으로, 금화(🪙)는 그대로
  const c1 = await page.evaluate(async () => { const G = SH.G, p = G.p; const g0 = G.gold; p.x = WALL_R + 140; p.y = 0;
    for (let i = 0; i < 5; i++) G.coins.push({ x: p.x, y: p.y - 10, vx: 0, vy: 0, z: 0, vz: 0, pull: true, age: 0, v: 1 });
    await new Promise(r => setTimeout(r, 500)); return { on: cargoOn(), cap: cargoCap(), cargo: p.cargo, gold: G.gold - g0 }; });
  console.log('carry', JSON.stringify(c1)); check(c1.on && c1.cap === 100 && c1.cargo === 5 && c1.gold === 0, 'carry outside');
  // 3) 가득이면 못 주움
  const c2 = await page.evaluate(async () => { const G = SH.G, p = G.p; p.cargo = cargoCap(); G.coins = [{ x: p.x, y: p.y - 10, vx: 0, vy: 0, z: 0, vz: 0, pull: true, age: 9, v: 1 }];
    await new Promise(r => setTimeout(r, 500)); return { cargo: p.cargo, left: G.coins.length, hint: G.hint ? G.hint.text : '' }; });
  console.log('full', JSON.stringify(c2)); check(c2.cargo === 100 && c2.left === 1 && c2.hint.includes('가득'), 'full blocks pickup');
  // 4) 마을에 들어오면 맡김
  const c3 = await page.evaluate(async () => { const G = SH.G, p = G.p; const g0 = G.gold; G.coins = []; p.x = 0; p.y = 20; await new Promise(r => setTimeout(r, 400)); return { cargo: p.cargo, gold: G.gold - g0 }; });
  console.log('bank', JSON.stringify(c3)); check(c3.cargo === 0 && c3.gold === 100, 'bank in village');
  // 5) 마을 안에서 주운 금화는 바로 금화로
  const c4 = await page.evaluate(async () => { const G = SH.G, p = G.p; const g0 = G.gold; G.coins.push({ x: p.x, y: p.y - 10, vx: 0, vy: 0, z: 0, vz: 0, pull: true, age: 0, v: 3 }); await new Promise(r => setTimeout(r, 300)); return { cargo: p.cargo, gold: G.gold - g0 }; });
  check(c4.cargo === 0 && c4.gold === 3, 'inside goes to gold ' + JSON.stringify(c4));
  // 6) 쓰러지면 그 자리에 떨어뜨림 (다시 주우면 같은 값) + 저장
  const c5 = await page.evaluate(async () => { const G = SH.G, p = G.p; p.x = WALL_R + 150; p.y = 40; p.cargo = 37; p.inv = 0; p.hp = 5; p.maxHp = 100; G.p.inv = 0; G.deadT = 0; hurtPlayer(999);
    const s = G.coins.filter(c => c.stay); return { dead: p.dead, cargo: p.cargo, n: s.length, sum: s.reduce((a, c) => a + c.v, 0) }; });
  console.log('drop', JSON.stringify(c5)); check(c5.dead && c5.cargo === 0 && c5.n === 12 && c5.sum === 37, 'drop on death');
  await page.waitForTimeout(5500);
  const c6 = await page.evaluate(async () => { const G = SH.G, p = G.p; const left = G.coins.filter(c => c.stay).length; const dx = Math.abs(p.x), dy = Math.abs(p.y);
    p.hp = p.maxHp = 1e6; p.cargo = 12; saveGame(); const sv = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); return { dead: p.dead, left, home: dx + dy < 200, saved: sv.cargo }; });
  console.log('after', JSON.stringify(c6)); check(!c6.dead && c6.left === 12 && c6.saved === 12, 'dropped coins stay + saved');
  // 7) 그리기: 집 화살표·짐 막대 (오류 없이)
  await page.evaluate(() => { const p = SH.G.p; p.x = WALL_R + 600; p.y = 300; p.cargo = cargoCap(); }); await page.waitForTimeout(400);
  // 8) 보스: 보상 미리 보기 = 잡았을 때 금화 수
  const bo = await page.evaluate(async () => { const G = SH.G, p = G.p; p.x = 0; p.y = 0; p.cargo = 0; G.coins = []; spawnBoss(0, -200); const e = G.boss; await new Promise(r => setTimeout(r, 300));
    const mul = e.golden || e.goldG ? 3 : 1, n0 = (40 + (e.lvl || 0) * 20) * mul, loot = bossLoot(e), want = Math.round(n0 * coinK()); const c0 = G.coins.length; bossDie(e); return { loot, want, n0, coins: G.coins.length - c0, lag: e.hpLag }; });
  console.log('boss', JSON.stringify(bo)); check(bo.loot.startsWith('🪙' + bo.want + ' ') && (bo.loot.includes('📦') || bo.loot.includes('🎁')) && bo.coins === Math.min(bo.n0, 251) && bo.lag !== undefined, 'boss loot preview');
  // 9) 모험(스테이지)에서는 짐 없음: 바로 금화 · 출격하면 짐은 맡김
  const st = await page.evaluate(async () => { const G = SH.G, p = G.p; p.x = WALL_R + 100; p.y = 0; p.cargo = 20; const g0 = G.gold; enterStage(0); await new Promise(r => setTimeout(r, 200)); const g1 = G.gold;
    G.coins.push({ x: G.p.x, y: G.p.y - 10, vx: 0, vy: 0, z: 0, vz: 0, pull: true, age: 0, v: 2 }); await new Promise(r => setTimeout(r, 400)); return { mode: G.mode, banked: g1 - g0, on: cargoOn(), cargo: G.p.cargo, gold: G.gold - g1 }; });
  console.log('stage', JSON.stringify(st)); check(st.mode === 'stage' && st.banked === 20 && !st.on && st.cargo === 0 && st.gold === 2, 'stage has no cargo');
  await page.screenshot({ path: 'shots/test452.png' });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
