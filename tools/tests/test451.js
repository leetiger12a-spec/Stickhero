// Build 606: 🧑 성장한 영웅 준비 — 성장 시점 스위치(stage20 기본 · stage25 · reborn · lvl) + 성장 2단계 묶음(?grow2, 기본 꺼짐) + 미리 보기(?grow2&grown, 저장 안 함)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const open = async (init) => { const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
    await ctx.addInitScript(init || (() => {})); await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400); return { ctx, page }; };
  // 1) 기본: 예전 그대로 (2단계 꺼짐, 20칸 성장, 성장하면 옛 성장 그림)
  { const { ctx, page } = await open(); const r = await page.evaluate(() => { const a = [GROW_WHEN, GROW2, GROW_STAGE, isGrown(), g2()]; setGrown(); return [...a, isGrown(), adultName('ally_sword'), adultName('runner'), g2()]; });
    console.log('default', JSON.stringify(r)); check(r[0] === 'stage20' && r[1] === false && r[2] === 20 && r[3] === false && r[5] === true && r[6] === 'ally_sword_adult' && r[7] === 'runner_adult' && r[8] === false, 'default unchanged'); await ctx.close(); }
  // 2) 미리 보기 (?grow2&grown): 저장 없이 성장, 움직이는 지금 그림 유지, 2단계 능력
  { const { ctx, page } = await open(() => { window.__grow2 = 1; window.__growPeek = 1; }); const r = await page.evaluate(() => { const G = SH.G, p = G.p;
      const m = readJSON(META_KEY) || {}; const e = makeEnemy('grunt', p.x + 300, p.y);
      const archer = makeAlly('archer'); G.allies.push(archer);
      return { grown: isGrown(), g2: g2(), saved: !!m.grown, sword: adultName('ally_sword'), spd: p.speed, mag: p.magnet, ehp: e.hp / ETYPES.grunt.hp, gw: !!e.grownW }; });
    console.log('peek', JSON.stringify(r)); check(r.grown && r.g2 && !r.saved && r.sword === 'ally_sword' && r.gw, 'peek grown + g2 rules');
    // 궁수 화살 2발 더
    const n = await page.evaluate(async () => { const G = SH.G, p = G.p, a = G.allies.find(x => x.type === 'archer'); G.enemies.length = 0; G.bullets.length = 0; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9;
      const e = makeEnemy('tank', p.x + 160, p.y); e.spd = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); a.x = p.x; a.y = p.y; a.cd = 0;
      for (let i = 0; i < 30 && !G.bullets.some(b => b.kind === 'arrow'); i++) update(1 / 30); return G.bullets.filter(b => b.kind === 'arrow').length; });
    console.log('arrows', n); check(n >= 3, 'grown archer extra arrows'); await ctx.close(); }
  // 3) 2단계 없이 ?grown 만: 아무 일 없음
  { const { ctx, page } = await open(() => { window.__growPeek = 1; }); const r = await page.evaluate(() => [isGrown(), g2()]); check(!r[0] && !r[1], 'peek needs grow2'); await ctx.close(); }
  // 4) 한 판 안에서 Lv 50 (lvl)
  { const { ctx, page } = await open(() => { window.__growWhen = 'lvl'; window.__growLv = 50; }); const r = await page.evaluate(() => { const G = SH.G; const d0 = G.p.dmgMul; G.lvl = 49; G.need = 10; G.xp = 10; G.pending = 0; update(1 / 30);
      return { lvl: G.lvl, grown: isGrown(), dm: G.p.dmgMul / d0, ban: G.banner && G.banner.text, saved: !!(readJSON(META_KEY) || {}).grown }; });
    console.log('lvl', JSON.stringify(r)); check(r.lvl === 50 && r.grown && Math.abs(r.dm - 1.2) < 0.01 && r.ban.includes('성장') && !r.saved, 'lvl growth this run only'); await ctx.close(); }
  // 5) 첫 환생 (reborn)
  { const { ctx, page } = await open(() => { window.__growWhen = 'reborn'; }); await page.evaluate(() => { SH.G.lvl = 100; doReborn(); }); await page.waitForTimeout(2000);
    const r = await page.evaluate(() => [SH.state, isGrown(), $('storyCap').textContent]); console.log('reborn', JSON.stringify(r)); check(r[0] === 'story' && r[1] && r[2].includes('환생'), 'reborn growth story'); await ctx.close(); }
  // 6) 모험 끝 (stage25): 20칸에선 성장 안 함
  { const { ctx, page } = await open(() => { window.__growWhen = 'stage25'; }); const r = await page.evaluate(() => [GROW_STAGE, growReady()]); check(r[0] === 25 && !r[1], 'stage25 stage'); await ctx.close(); }
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
