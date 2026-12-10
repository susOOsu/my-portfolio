/* ==========================================================
   노똘똘의 견생일지 — profile.js (똘Profile 상세 페이지)
   순서: 부위·스킬·감정 데이터 → 모바일 메뉴 → 3D 보기 → 감정 도감 → 스킬 도감
   고치는 곳: PARTS(부위 팝업 글·사진·점 위치), SKILLS(스킬 목록)
   ========================================================== */


/* ---------- 부위 데이터 ----------
   position / normal : 3D 모델 위의 점 위치 (주소 뒤에 ?edit 를 붙여서 잡을 수 있음. null 이면 점이 안 나옴)
   img              : 팝업에 넣을 세부 사진 (없으면 '' )
   photo            : 3D 대신 사진을 보여줄 때 점 위치 [가로 %, 세로 %] */
const PARTS = [
  { id: 'eyes',  name: '눈',   text: '올리브 색이에요.\n나이가 들면서 조금 탁해졌지만\n간식 앞에선 아직도 반짝!', img: '', photo: [51, 20], position: null, normal: null },
  { id: 'ears',  name: '귀',   text: '쳐진 귀라서 귓병이 생겨버렸어요.. 😢\n그래도 부스럭 소리 만큼은 잘 들어요!', img: '', photo: [32, 18], position: null, normal: null },
  { id: 'nose',  name: '코',   text: '항상 촉촉하게 관리 중!', img: '', photo: [67, 37], position: null, normal: null },
  { id: 'mouth',  name: '입',   text: '검은 입술 소유견.\n건치 미남이랍니다!', img: '', photo: [63, 47], position: null, normal: null },
  { id: 'body',  name: '몸통',   text: '허리길이는 XXcm, 다리길이는 XXcm!\n허리가 긴 게 아니고\n다리가 짧은 거라구요!', img: '', photo: [50, 67], position: null, normal: null },
  { id: 'paws',  name: '발',   text: '누나는 처음 내 발을 보고\n대형견인 줄 알았대요.', img: '', photo: [71, 92], position: null, normal: null },
  { id: 'tail',  name: '꼬리',   text: '꼬리길이만 XXcm! 맞으면 아파요.\n기분 좋을 땐 꼬리 콥터 가동!', img: '', photo: [59, 5], position: null, normal: null }
];


/* ---------- 스킬 데이터 ----------
   status: 'master'(마스터) · 'training'(연마중) · 'forgot'(까먹음) / rate: 성공률(%) / img: 사진(없으면 이모지) */
const SKILLS = [
  { name: '앉아',       status: 'master',   rate: 85, img: 'img/trick-sit.png',     emoji: '🐕', comment: '간식?! 일단 앉아!' },
  { name: '엎드려',     status: 'master',   rate: 32, img: 'img/trick-down.png',    emoji: '🐶', comment: '앉아가 아닌가? 엎드려보자!' },
  { name: '미어캣',     status: 'master',   rate: 75, img: 'img/trick-meerkat.png', emoji: '🦦', comment: '엎드려도 아니라고! 그럼 미어캣!' },
  { name: '손',         status: 'master',   rate: 55, img: 'img/trick-paw.png',     emoji: '🐾', comment: '손 줄께 간식 다오!' },
  { name: '기다려',     status: 'training', rate: 20, img: '', emoji: '⏳', comment: '내가 간식 앞에서 왜 기다려야 하죠?' },
  { name: '하이파이브', status: 'training', rate: 40, img: '', emoji: '🙌', comment: '미어캣에서 무너지는 것처럼 보이지만 하이파이브!' },
];

/* ---------- 감정 데이터 ----------
   img: 표정 사진 (없으면 이모지) / tip: "이럴 땐 이렇게!" 한 줄 */
const EMOTIONS = [
  { name: '포커페이스', emoji: '😐', img: '', text: '아무 생각 없어 보이지만 사실은 머릿속으로 간식이 어디 있는지 계산 중이에요.', tip: '이럴 땐? 간식 봉지를 슬쩍 만져 보세요. 표정이 0.1초 만에 무너져요.' },
  { name: '진지',       emoji: '🧐', img: '', text: '창밖을 뚫어지게 바라보며 인생(견생)을 고민하는 중이에요. 사실은 새가 지나가는지 감시하는 거예요.', tip: '이럴 땐? 말 걸지 말고 같이 창밖을 봐 주세요. 곧 결론이 나와요.' },
  { name: '햅삐',       emoji: '😄', img: '', text: '꼬리는 프로펠러, 혀는 쏙! 산책 소리만 들려도 이 표정이 나와요.', tip: '이럴 땐? 같이 신나게 웃어 주세요. 행복은 전염돼요.' },
  { name: '시무룩',     emoji: '🥺', img: '', text: '간식이 없거나 가족이 외출 가방을 들면 눈썹이 팔(八)자가 돼요.', tip: '이럴 땐? 간식 한 개면 바로 회복돼요. (연기일 수 있어요)' },
  { name: '졸려',       emoji: '😴', img: '', text: '하품 한 번 하고 소파로 직행! 눈이 반쯤 감기면 이미 반은 꿈나라예요.', tip: '이럴 땐? 건드리지 마세요. 깨우면 시크 모드로 변신해요.' },
  { name: '신남',       emoji: '🤩', img: '', text: '미어캣 점프에 빙글빙글! 이 모습이 나오면 산책은 확정이에요.', tip: '이럴 땐? 목줄부터 챙기세요. 그래야 진정돼요.' },
  { name: '삐짐',       emoji: '😤', img: '', text: '엉덩이를 돌리고 앉아서 곁눈질만 해요. 귀는 쫑긋, 마음은 서운해요.', tip: '이럴 땐? 간식 한 개로 풀리고, 두 개면 완전히 풀려요.' }
];

const STATUS_LABEL = { master: '마스터', training: '연마중', forgot: '까먹음' };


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


/* ---------- 3D 보기 + 부위 팝업 ----------
   점에 마우스를 가져가면 팝업이 뜨고, 누르면 고정(닫기 버튼으로 닫음) */
function initViewer() {
  const params = new URLSearchParams(location.search);
  const MODEL = params.get('model') || 'models/ddoldol.glb';   // 3D 모델 파일 (.glb)
  const editMode = params.has('edit');

  const mv = document.getElementById('mv');
  const fallback = document.getElementById('pf-fallback');
  const hint = document.getElementById('pf-hint');
  const photoBox = document.getElementById('pf-fallback-photo');
  const viewer = document.getElementById('pf-viewer');
  const narrow = window.matchMedia('(max-width: 960px)');
  const editBox = document.getElementById('pf-edit');
  const editOut = document.getElementById('pf-edit-out');
  const editParts = document.getElementById('pf-edit-parts');

  let editId = PARTS[0].id;
  let modelReady = false;

  // --- 팝업 고정 / 닫기 ---
  function pin(spot, on) {
    document.querySelectorAll('.hotspot').forEach((h) => h.classList.remove('pinned'));
    spot.classList.toggle('pinned', on);
    spot.classList.toggle('dismissed', !on);   // 닫으면 마우스가 올려져 있어도 바로 사라짐
    spot.querySelector('.hotspot-dot').setAttribute('aria-expanded', on);
  }

  // --- 좁은 화면: 팝업을 사진 아래(자리가 없으면 위)에 띄워 사진을 가리지 않게 ---
  function placePop(spot) {
    if (!spot.classList.contains('on-photo')) return;
    const pop = spot.querySelector('.hotspot-pop');

    // 컴퓨터: 강아지 옆 빈 곳(오른쪽 정보 칸과 겹치지 않는 만큼)에 띄움. 자리가 너무 좁으면 사진 아래로
    if (!narrow.matches) {
      const box = photoBox.getBoundingClientRect();
      const info = document.querySelector('.pf-info-left').getBoundingClientRect();
      const GAP = 14;
      const room = { left: box.left - GAP - 8, right: info.left - 16 - (box.right + GAP) };
      let side = spot.dataset.pref;
      if (room[side] < 170 && room[side === 'left' ? 'right' : 'left'] > room[side]) side = side === 'left' ? 'right' : 'left';
      const space = Math.min(240, room[side]);
      spot.classList.toggle('sheet', space < 150);
      if (space >= 150) {
        spot.classList.toggle('left', side === 'left');
        pop.style.width = Math.floor(space) + 'px';
        pop.style.top = '';
        pop.style.left = '';
        return;
      }
    } else {
      spot.classList.remove('sheet');
    }

    // 사진 아래(자리가 부족하면 화면 맨 아래)에 띄움
    pop.style.width = '';
    requestAnimationFrame(() => {
      const v = viewer.getBoundingClientRect();
      const h = pop.offsetHeight;
      let top = v.bottom + 8;
      if (top + h > window.innerHeight - 8) top = window.innerHeight - h - 8;   // 제목을 가리지 않도록 위로는 올리지 않음
      pop.style.top = top + 'px';
      pop.style.left = (v.left + v.width / 2) + 'px';
    });
  }
  window.addEventListener('scroll', () => {
    const open = document.querySelector('.hotspot.pinned');
    if (open) placePop(open);
  }, { passive: true });

  // --- 점 + 팝업 하나 만들기 (3D 위, 사진 위 모두 같은 모양) ---
  function makeSpot(part) {
    const spot = document.createElement('div');
    spot.className = 'hotspot';
    spot.dataset.id = part.id;
    spot.addEventListener('mouseleave', () => spot.classList.remove('dismissed'));
    spot.addEventListener('mouseenter', () => placePop(spot));
    spot.style.setProperty('--d', (PARTS.indexOf(part) * 0.9) + 's');   // 반짝이는 타이밍을 부위마다 다르게

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hotspot-dot';
    dot.setAttribute('aria-label', part.name + ' 이야기 보기');
    dot.setAttribute('aria-expanded', 'false');
    dot.addEventListener('click', () => { pin(spot, !spot.classList.contains('pinned')); placePop(spot); });

    const pop = document.createElement('div');
    pop.className = 'hotspot-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', part.name);
    if (part.img) {
      const img = document.createElement('img');
      img.src = part.img;
      img.alt = part.name + ' 가까이 본 모습';
      pop.appendChild(img);
    }
    const title = document.createElement('h3');
    title.textContent = part.name;
    const text = document.createElement('p');
    text.textContent = part.text;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'hotspot-close';
    close.setAttribute('aria-label', '닫기');
    close.textContent = '✕';
    close.addEventListener('click', () => pin(spot, false));
    pop.append(title, text, close);

    spot.append(dot, pop);
    return spot;
  }

  // --- 3D 위의 점(핫스팟) 만들기 ---
  function buildHotspots() {
    mv.querySelectorAll('.hotspot').forEach((h) => h.remove());
    PARTS.forEach((part) => {
      if (!part.position) return;
      const spot = makeSpot(part);
      spot.slot = 'hotspot-' + part.id;
      spot.dataset.position = part.position;
      if (part.normal) spot.dataset.normal = part.normal;
      mv.appendChild(spot);
    });
  }

  // --- 3D 대신 보여주는 사진 위에 점 만들기 ---
  function buildPhotoSpots() {
    PARTS.forEach((part) => {
      if (!part.photo) return;
      const spot = makeSpot(part);
      spot.classList.add('on-photo');
      spot.dataset.pref = part.photo[0] <= 50 ? 'left' : 'right';   // 왼쪽 부위는 팝업도 왼쪽에 (자리가 없으면 반대쪽)
      spot.classList.toggle('left', spot.dataset.pref === 'left');
      spot.style.setProperty('--x', part.photo[0] + '%');
      spot.style.setProperty('--y', part.photo[1] + '%');
      photoBox.appendChild(spot);
    });
  }

  // --- 모델이 없거나 3D를 못 쓰면 사진으로 대신 보여줌 ---
  function showFallback() {
    if (modelReady) return;
    mv.hidden = true;
    fallback.hidden = false;
    buildPhotoSpots();
    hint.hidden = true;
  }

  // --- 점 위치 잡기 도구 (?edit): 부위 이름을 고르고 3D 모델을 누르면 그 자리가 기록됨 ---
  function updateEditOut() {
    editOut.value = PARTS.map((p) => p.id + ": position '" + (p.position || '') + "', normal '" + (p.normal || '') + "'").join('\n');
  }
  function enableEdit() {
    editBox.hidden = false;
    PARTS.forEach((p) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-part' + (p.id === editId ? ' on' : '');
      btn.dataset.id = p.id;
      btn.textContent = p.name;
      btn.addEventListener('click', () => {
        editId = p.id;
        editParts.querySelectorAll('.pf-part').forEach((b) => b.classList.toggle('on', b === btn));
      });
      li.appendChild(btn);
      editParts.appendChild(li);
    });
    updateEditOut();
    mv.addEventListener('click', (e) => {
      if (!modelReady) return;
      const hit = mv.positionAndNormalFromPoint(e.clientX, e.clientY);
      if (!hit) return;
      const part = PARTS.find((p) => p.id === editId);
      const f = (v) => v.toFixed(3) + 'm';
      part.position = f(hit.position.x) + ' ' + f(hit.position.y) + ' ' + f(hit.position.z);
      part.normal = hit.normal.x.toFixed(3) + ' ' + hit.normal.y.toFixed(3) + ' ' + hit.normal.z.toFixed(3);
      buildHotspots();
      updateEditOut();
    });
  }

  // --- 시작: 3D 도구가 준비되면 모델을 불러옴 ---
  const timer = setTimeout(showFallback, 6000);   // 3D 도구가 6초 안에 안 켜지면 사진으로
  mv.addEventListener('error', () => { clearTimeout(timer); showFallback(); });
  mv.addEventListener('load', () => {
    clearTimeout(timer);
    modelReady = true;
    buildHotspots();
    if (editMode) enableEdit();
  });
  mv.addEventListener('camera-change', (e) => {
    if (e.detail && e.detail.source === 'user-interaction') hint.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector('.hotspot.pinned');
    if (open) pin(open, false);
  });
  customElements.whenDefined('model-viewer').then(() => { mv.src = MODEL; });

  if (editMode) editBox.hidden = false;
}


/* ---------- 감정 도감 (스킬처럼 카드를 나열) ---------- */
function initEmotions() {
  const list = document.getElementById('pf-emotions');

  EMOTIONS.forEach((emo) => {
    const li = document.createElement('li');
    li.className = 'pf-skill emo';

    const pebble = document.createElement('div');
    pebble.className = 'pf-pebble';
    if (emo.img) {
      const img = document.createElement('img');
      img.src = emo.img;
      img.alt = emo.name + ' 표정의 노똘똘';
      pebble.appendChild(img);
    } else {
      const emoji = document.createElement('span');
      emoji.className = 'pf-emoji';
      emoji.setAttribute('aria-hidden', 'true');
      emoji.textContent = emo.emoji;
      pebble.appendChild(emoji);
    }

    const head = document.createElement('div');
    head.className = 'pf-skill-head';
    const name = document.createElement('h3');
    name.textContent = emo.name;
    head.appendChild(name);

    const text = document.createElement('p');
    text.className = 'pf-comment';
    text.textContent = emo.text;
    const tip = document.createElement('p');
    tip.className = 'pf-card-fact';
    tip.textContent = '💡 ' + emo.tip;

    li.append(pebble, head, text, tip);
    list.appendChild(li);
  });
}


/* ---------- 스킬 도감 (버튼으로 한 가지씩 크게 보기) ---------- */
function initSkills() {
  const tabs = document.getElementById('pf-skill-tabs');
  const card = document.getElementById('pf-skill-card');

  function select(index) {
    const skill = SKILLS[index];
    tabs.querySelectorAll('.pf-tab').forEach((b, i) => b.classList.toggle('on', i === index));
    card.classList.remove('master', 'training', 'forgot');   // 스크롤 등장 효과 클래스는 남겨 둠
    card.classList.add(skill.status);
    card.style.setProperty('--rate', skill.rate + '%');
    card.textContent = '';

    const pebble = document.createElement('div');
    pebble.className = 'pf-pebble';
    if (skill.img) {
      const img = document.createElement('img');
      img.src = skill.img;
      img.alt = skill.name + ' 하는 노똘똘';
      pebble.appendChild(img);
    } else {
      const emoji = document.createElement('span');
      emoji.className = 'pf-emoji';
      emoji.setAttribute('aria-hidden', 'true');
      emoji.textContent = skill.emoji;
      pebble.appendChild(emoji);
    }

    const name = document.createElement('h3');
    name.textContent = skill.name;

    const gauge = document.createElement('div');
    gauge.className = 'pf-gauge';
    gauge.setAttribute('role', 'img');
    gauge.setAttribute('aria-label', '성공률 ' + skill.rate + '%');
    gauge.innerHTML = '<span class="pf-gauge-fill"></span><span class="pf-gauge-text">성공률 ' + skill.rate + '%</span>';

    const comment = document.createElement('p');
    comment.className = 'pf-comment';
    comment.textContent = skill.comment;

    card.append(pebble, name, gauge, comment);
    card.classList.remove('pop');
    void card.offsetWidth;   // 애니메이션을 다시 시작시키는 트릭
    card.classList.add('pop');
  }

  SKILLS.forEach((skill, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pf-tab';
    btn.textContent = skill.name;
    btn.addEventListener('click', () => select(i));
    tabs.appendChild(btn);
  });
  select(0);
}


/* ---------- 스크롤 등장 효과 (메인 페이지와 같은 .reveal) ---------- */
function initReveal() {
  // 대상에 reveal 클래스와 순차 지연(--d)을 붙임
  //   opt.dir : 들어오는 방향 클래스 (from-left / from-right / zoom)
  //   opt.base: 첫 요소의 지연(초),  opt.step: 요소마다 늘어나는 지연(초)
  function mark(elements, opt) {
    opt = opt || {};
    elements.forEach((el, i) => {
      el.classList.add('reveal');
      if (opt.dir) el.classList.add(opt.dir);
      el.style.setProperty('--d', ((opt.base || 0) + (opt.step || 0) * i).toFixed(2) + 's');
    });
  }
  function markSelf(selector, opt) {
    mark(document.querySelectorAll(selector), opt);
  }
  function markChildren(parentSelector, childSelector, opt) {
    document.querySelectorAll(parentSelector).forEach((parent) => {
      mark(parent.querySelectorAll(childSelector), opt);
    });
  }

  markChildren('.pf-body .shell', ':scope > .eyebrow, :scope > h2', { step: .1 });
  markSelf('.pf-viewer', { dir: 'from-left', base: .1 });
  markSelf('.pf-info-left, .pf-info-right', { dir: 'from-right', base: .2, step: .1 });
  markSelf('.pf-body .pf-lead', { base: .3 });

  markChildren('.pf-skill-sec .shell', ':scope > .eyebrow, :scope > h2, :scope > .pf-lead, :scope > .pf-skill-tabs', { step: .1 });
  markSelf('.pf-one-card', { dir: 'from-right', base: .2 });

  markChildren('.pf-emotion .shell', ':scope > .eyebrow, :scope > h2, :scope > .pf-lead', { step: .1 });
  markChildren('#pf-emotions', ':scope > li', { base: .15, step: .08 });

  markChildren('.pf-likes .shell', ':scope > .eyebrow, :scope > h2, :scope > .pf-lead', { step: .1 });
  markSelf('.pf-like.good', { dir: 'from-left', base: .2 });
  markSelf('.pf-like.bad', { dir: 'from-right', base: .3 });

  markSelf('footer.site .shell');

  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }

  // 화면에 들어오면 나타나고, 화면 밖으로 완전히 벗어나면 다시 숨겨서 다음에 또 나타나게 함
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio >= .12) entry.target.classList.add('in');
      else if (entry.intersectionRatio === 0) entry.target.classList.remove('in');
    });
  }, { threshold: [0, .12], rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => observer.observe(el));
}


/* ---------- 시작 ---------- */
initMenu();
initSoon();
initViewer();
initEmotions();
initSkills();
initReveal();
