// Build 519·520(별 보상·특기 박사): 📅 보스 특기 도감 — 특기 19종 칸, 그 특기 보스를 이기면 이름·설명·이긴 수·별(1/3/10), 연습은 안 셈
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.need = 1e9; ST.bmk = {}; window.__b0 = bankGold(); G.stageN = 6; G.dbossDay = 0; window.__dboss = { n: 2, mod: 2 }; startDBoss(); G.st.t = 99; for (let k = 0; k < 30 && !G.boss; k++) await new Promise(q => setTimeout(q, 100)); if (G.intro) endIntro();
    G.p.hp = G.p.maxHp = 1e9; hurtEnemy(G.boss, 1e12, 0, 1, 0); await new Promise(q => setTimeout(q, 300)); const n = (ST.bmk || {})[2] || 0; const star = ST.bmodStars || 0, ach = ACH.find(a => a.id === 'bmoddex').p().join('/'); 
    renderDex(); const els = [...document.querySelectorAll('#dexList .dex.bmod')]; const c = els.find(d => d.dataset.k === '2'), o = els.find(d => d.dataset.k === '0');
    return { n, star, ach, cnt: els.length, c: c.textContent, off: o.classList.contains('off'), head: [...document.querySelectorAll('#dexList .dexH')].some(h => h.textContent.includes('보스 특기 26종')) }; });
  console.log(JSON.stringify(r)); check(r.n === 1 && r.star === 1 && r.ach === '1/26' && r.cnt === 26 && r.c.includes('두꺼운 갑옷') && r.c.includes('1번 이김') && r.off && r.head, 'boss mod dex');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
