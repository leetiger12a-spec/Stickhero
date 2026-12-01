// Build 350·409(바람·겨울 기록 5칸): 업적 3개(🗺 지도 5 · 💚 치유 정예 10 · 👑 황금 현상금 1) + 기록실 4칸
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900);
  const r = await page.evaluate(() => { const ids = ['tmap5', 'healel10', 'gbounty1']; checkAch(); const e = ids.map(i => !!((readJSON('stickhero_meta') || {}).ach || {})[i]);
    ST.tmaps = 5; ST.healElites = 10; ST.goldBounties = 1; ST.bankDeposits = 1234; checkAch(); const m = readJSON('stickhero_meta') || {}; return { n: ACH.length, e, got: ids.map(i => !!(m.ach || {})[i]) }; });
  console.log(JSON.stringify(r)); check(r.n === 143 && r.e.every(x => !x) && r.got.every(x => x), 'achievements');
  await page.click('#bStats'); await page.waitForTimeout(300);
  const t = await page.evaluate(() => [...document.querySelectorAll('.st')].map(e => e.textContent)); const has = (a, b) => t.some(x => x.includes(a) && x.includes(b));
  console.log(t.length); check(t.length === 143 && has('유령 웨이브', '0번') && has('자폭 정예', '0마리') && has('자폭 층', '0번') && has('독구름에 콜록', '0번') && has('포자 구름 보스', '0마리') && has('자폭 졸개 보스', '0마리') && has('처음 본 정예', '0종') && has('불사조 웨이브', '0번') && has('칼날 정예', '0마리') && has('칼날 고리 보스', '0마리') && has('칼날에 베인 횟수', '0번') && has('수배 정예', '0마리') && has('방패 웨이브', '0번') && has('끈적이 정예', '0마리') && has('끈적 발자국 보스', '0마리') && has('보스 처치 동료 보너스', '0번') && has('순간이동 웨이브', '0번') && has('반사 정예', '0마리') && has('분노 폭발 보스', '0마리') && has('보스 특기 도감', '0/25종') && has('저격 웨이브', '0번') && has('밀치기 정예', '0마리') && has('질풍 돌진 보스', '0마리') && has('동료 응원', '0번') && has('졸음 웨이브', '0번') && has('얼음 감옥 정예', '0마리') && has('얼음 숨결 보스', '0마리') && has('깨운 잠꾸러기', '0번') && has('쌍둥이 웨이브', '0번') && has('잠꾸러기 정예', '0마리') && has('어둠 부르기 보스', '0마리') && has('정예 도감 별', '0개') && has('서리 웨이브', '0번') && has('쌍둥이 정예', '0마리') && has('끌어당기기 보스', '0마리') && has('정예 도감', '0/29종') && has('자석 웨이브', '0번') && has('불사조 정예', '0마리') && has('깨뜨린 불꽃 알', '0개') && has('불사조 몸 보스', '0마리') && has('합동 필살기', '0번') && has('동료 일으키기', '0번') && has('번개 웨이브', '0번') && has('도둑 정예', '0마리') && has('졸개 부르기 보스', '0마리') && has('흡혈 웨이브', '0번') && has('느림 정예', '0마리') && has('새 특별 층', '0번') && has('방패 몸 보스', '0마리') && has('투기장 대장', '0마리') && has('지진 정예', '0마리') && has('황금 보물 지도', '0번') && has('재생 몸 보스', '0마리') && has('회오리 처치', '0') && has('영웅 카드 최고 등급', 'D') && has('신화 보스', '0마리') && has('저격 정예', '0마리') && has('보물 지도', '5번') && has('치유 정예', '10마리') && has('황금 현상금', '1마리') && has('금고 저금', '1,234'), 'stat rows');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
