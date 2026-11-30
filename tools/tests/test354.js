// Build 481: 📖 정예 도감 — 정예 19종 칸, 잡으면 이름·설명·마리 수·별(1/10/50), 못 잡으면 ???
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.need = 1e9; G.nextBoss = 999; ST.ek = {};
    for (let i = 0; i < 10; i++) { const e = makeEnemy('grunt', p.x + 200, p.y); makeElite(e, 'quake'); G.enemies.push(e); hurtEnemy(e, 1e12, 0, 1, 0); }
    const t = makeEnemy('grunt', p.x + 200, p.y); makeElite(t, 'thief'); G.enemies.push(t); hurtEnemy(t, 1e12, 0, 1, 0);
    renderDex(); const els = [...document.querySelectorAll('#dexList .dex.elite')]; const q = els.find(d => d.dataset.k === 'quake'), th = els.find(d => d.dataset.k === 'thief'), sh = els.find(d => d.dataset.k === 'shield');
    return { n: els.length, q: q.textContent, qs: q.querySelector('.stars').childNodes[0].textContent, th: th.textContent, sh: sh.textContent, off: sh.classList.contains('off'), head: [...document.querySelectorAll('#dexList .dexH')].some(h => h.textContent.includes('정예 23종')) }; });
  console.log(JSON.stringify(r)); check(r.n === 23 && r.head && r.q.includes('지진 정예') && r.q.includes('10마리') && r.qs === '★★' && r.th.includes('1마리') && r.sh.includes('???') && r.off, 'elite dex');
  await page.evaluate(() => { showOv('ovDex'); const el = document.querySelector('#dexList .dex.elite'); el.scrollIntoView(); }).catch(() => {}); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/b481_dex.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
