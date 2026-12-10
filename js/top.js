/* ==========================================================
   노똘똘의 견생일지 — top.js (모든 페이지의 "맨 위로" 버튼)
   ========================================================== */
/* ---------- 맨 위로 ---------- */
function initTop() {
  const btn = document.getElementById('to-top');
  const toggle = () => btn.classList.toggle('show', window.scrollY > 300);
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0 }));   // 부드러운 이동은 CSS의 scroll-behavior
  toggle();
}


/* ---------- 페이지 안 메뉴: 지금 보는 곳 표시 ---------- */
function initSide() {
  const links = document.querySelectorAll('nav.side a');
  if (!links.length) return;
  const targets = Array.prototype.map.call(links, (a) => document.querySelector(a.getAttribute('href')));

  function update() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
    let active = 0;
    targets.forEach((el, i) => { if (el.getBoundingClientRect().top < window.innerHeight * .6) active = i; });
    if (atEnd) active = links.length - 1;
    links.forEach((a, i) => a.classList.toggle('on', i === active));
  }
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
}


/* ---------- 스크롤 등장 (메인 페이지처럼 아래에서 떠오름) ---------- */
function initSubReveal() {
  if (!('IntersectionObserver' in window)) return;
  const els = document.querySelectorAll('main .eyebrow, main h2:not(.blind), .log-grid li, .history-next > p, .history-next h3');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  els.forEach((el, i) => {
    el.classList.add('reveal');
    if (el.tagName === 'LI') el.style.setProperty('--d', (i % 4) * .1 + 's');
    observer.observe(el);
  });
}


initTop();
initSide();
initSubReveal();
