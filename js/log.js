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


/* ---------- 사진 크게 보기 (좋아요는 화면에서만, 저장하지 않음) ---------- */
function initPosts() {
  const posts = document.querySelectorAll('.log-grid li');
  const dialog = document.getElementById('post');
  const img = document.getElementById('post-img');
  const title = document.getElementById('post-title');
  const text = document.getElementById('post-text');
  const like = document.getElementById('post-like');
  const liked = [];
  const heart = document.getElementById('post-heart');
  const tags = document.getElementById('post-tags');
  let now = 0;

  function show(i) {
    now = (i + posts.length) % posts.length;
    const photo = posts[now].querySelector('img');
    const sub = posts[now].querySelector('figcaption p');
    img.src = photo.src;
    img.alt = photo.alt;
    title.textContent = posts[now].querySelector('h3').textContent;
    text.textContent = sub ? sub.textContent : '';
    tags.textContent = posts[now].dataset.tags;
    heart.classList.remove('pop');
    paintLike();
  }
  // 큰 하트가 퐁 하고 떴다 사라짐
  function burst() {
    heart.classList.remove('pop');
    void heart.offsetWidth;   // 애니메이션을 처음부터 다시
    heart.classList.add('pop');
  }
  function paintLike() {
    like.textContent = liked[now] ? '♥' : '♡';
    like.setAttribute('aria-pressed', !!liked[now]);
  }

  posts.forEach((post, i) => post.querySelector('.post-open').addEventListener('click', () => { show(i); dialog.showModal(); }));
  like.addEventListener('click', () => { liked[now] = !liked[now]; paintLike(); if (liked[now]) burst(); });
  document.getElementById('post-photo').addEventListener('dblclick', () => { liked[now] = true; paintLike(); burst(); });
  document.querySelectorAll('.highlights button').forEach((btn) => btn.addEventListener('click', () => { show(Number(btn.dataset.post)); dialog.showModal(); }));
  document.getElementById('post-prev').addEventListener('click', () => show(now - 1));
  document.getElementById('post-next').addEventListener('click', () => show(now + 1));
  document.getElementById('post-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(now - 1);
    if (e.key === 'ArrowRight') show(now + 1);
  });
}


/* ---------- 팔로우 버튼 (화면에서만) ---------- */
function initFollow() {
  const btn = document.getElementById('follow');
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? '팔로잉 🐾' : '팔로우';
  });
}


initMenu();
initSoon();
initPosts();
initFollow();
