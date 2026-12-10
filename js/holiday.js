/* ==========================================================
   노똘똘의 견생일지 — holiday.js (똘Holiday 상세 페이지)
   ========================================================== */
/* ---------- 모바일 메뉴 ---------- */
function initMenu() {
  const nav = document.getElementById('main-nav');
  const btn = document.querySelector('.menu-btn');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });
}


/* ---------- 준비중인 메뉴 안내 ---------- */
function initSoon() {
  const dialog = document.getElementById('soon');
  document.querySelectorAll('a[data-soon]').forEach((a) => {
    a.addEventListener('click', (e) => { e.preventDefault(); dialog.showModal(); });
  });
  document.getElementById('soon-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });   // 바깥을 눌러도 닫힘
}


/* ---------- 연혁: 화면 가운데에 가장 가까운 에피소드 하나에만 발자국이 쿵 ---------- */
function initHistory() {
  const items = document.querySelectorAll('.history li');
  let active = null;

  function update() {
    const line = window.innerHeight * .55;
    let nearest = null;
    let best = Infinity;
    items.forEach((li) => {
      const rect = li.getBoundingClientRect();
      const gap = Math.abs(rect.top + rect.height / 2 - line);
      if (gap < best) { best = gap; nearest = li; }
    });
    if (nearest === active) return;
    if (active) active.classList.remove('active');
    nearest.classList.add('active');
    active = nearest;
  }
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
}


/* ---------- 배경: 함께한 시간 (메인 화면의 숫자와 같은 계산) ---------- */
function initTogetherBg() {
  const BIRTH = new Date('2012-05-26T00:00:00');
  const items = document.querySelectorAll('#history-bg li');
  const units = ['년', '달', '주', '일', '시간', '분', '초'];

  function paint() {
    const now = new Date();
    const ms = now - BIRTH;
    const months = (now.getFullYear() - BIRTH.getFullYear()) * 12 + now.getMonth() - BIRTH.getMonth() - (now.getDate() < BIRTH.getDate() ? 1 : 0);
    const values = [Math.floor(months / 12), months, Math.floor(ms / 604800000), Math.floor(ms / 86400000), Math.floor(ms / 3600000), Math.floor(ms / 60000), Math.floor(ms / 1000)];
    items.forEach((li, i) => { li.textContent = values[i].toLocaleString() + units[i]; });
  }
  paint();
  setInterval(paint, 1000);
}


/* ---------- 다음 생일(5월 26일)까지 남은 날 ---------- */
function initDday() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(today.getFullYear(), 4, 26);
  if (next < today) next = new Date(today.getFullYear() + 1, 4, 26);
  const days = Math.round((next - today) / 86400000);
  document.getElementById('dday').textContent = days ? 'D-' + days : '오늘이에요! 🎂';
}


initMenu();
initSoon();
initHistory();
initDday();
initTogetherBg();
