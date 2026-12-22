// Build 605: 🛟 게임 멈춤 고침 — 저격 정예 기사(aimT 같이 씀 → 방향 없는 돌진 → 위치 NaN → 오류로 화면 멈춤), 한 칸 오류가 나도 게임은 계속
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  // 1) 저격 정예 기사: 영웅 근처에서 3초 — 위치가 늘 숫자여야
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.enemies.length = 0; let bad = 0, err = '', aimed = 0, dashed = 0;
    const e = makeEnemy('e_knight'); e.elite = 'sniper'; e.eT = 0.01; e.dashCd = 0; e.x = p.x + 150; e.y = p.y; e.inside = true; e.hp = e.maxHp = 1e9; G.enemies.push(e);
    for (let i = 0; i < 30 * 40 && (i < 30 * 8 || !dashed); i++) { p.hp = p.maxHp; p.inv = 1; try { update(1 / 30); } catch (x) { err = x.message; break; }
      if (e.snAimT > 0) aimed++; if (e.dashT > 0) dashed++; if (!isFinite(e.x) || !isFinite(e.y)) bad++; if (Math.hypot(e.x - p.x, e.y - p.y) > 300) { e.x = p.x + 150; e.y = p.y; } }
    return { bad, err, aimed, dashed }; });
  console.log(JSON.stringify(r)); check(!r.err && r.bad === 0 && r.aimed > 0 && r.dashed > 0, 'sniper knight stays finite');
  // 2) 위치가 깨진 적은 다시 놓임
  const g = await page.evaluate(() => { const G = SH.G; G.enemies.length = 0; const e = makeEnemy('e_knight'); e.x = NaN; e.y = NaN; G.enemies.push(e); let err = ''; try { update(1 / 30); } catch (x) { err = x.message; } return { err, ok: isFinite(e.x) && isFinite(e.y) }; });
  console.log(JSON.stringify(g)); check(!g.err && g.ok, 'NaN enemy recovered');
  // 3) 한 칸에서 오류가 나도 다음 칸이 돎 (화면 멈춤 없음)
  const f = await page.evaluate(async () => { const old = window.updQuestBox; let n = 0; window.updQuestBox = () => { n++; if (n === 3) throw new Error('boom test'); };
    for (let k = 0; k < 60 && n <= 5; k++) await new Promise(q => setTimeout(q, 100)); const after = n; window.updQuestBox = old; let saved = []; try { saved = JSON.parse(localStorage.getItem('stickhero_err') || '[]'); } catch (e) {} return { after, saved: saved.some(x => x.k.includes('boom test')) }; });
  console.log(JSON.stringify(f)); check(f.after > 5 && f.saved, 'loop survives a frame error');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
