/* ==========================================================
   노똘똘의 견생일지 — log.js (똘Log 상세 페이지)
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


initMenu();
initSoon();
