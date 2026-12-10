# CLAUDE.md

## 프로젝트

바이브코딩 수업용 개인 포트폴리오 사이트. 스타일 4종(A~D) 중 하나를 골라 최종 사이트로 완성하는 단계입니다.

## 파일 구조

- `templates-index.html` — 스타일 4종 비교 허브 (여기서 먼저 골라볼 것)
- `style-a-minimal.html`, `style-b-colorful.html`, `style-c-grid.html`, `style-d-dark.html` — 스타일 4종 각각의 메인 화면
- `img/` — 4개 스타일이 공유하는 사진 폴더 (`visual.jpg`, `profile.jpg`, `project-1.jpg`, `project-2.jpg`, `project-3.jpg`)
- `style-a-minimal.md`, `style-b-colorful.md`, `style-c-grid.md`, `style-d-dark.md` — 스타일별 색상·폰트·레이아웃 규칙 문서 (수정 전 반드시 확인)
- `design-style.md` — 체크리스트, 수정해야 할 항목 정리, 스타일별 문서 링크

## 규칙

- 4개 스타일 파일은 전부 같은 `img/` 폴더를 상대경로(`img/파일명`)로 참조합니다. 사진을 바꿀 때는 이 폴더 안 파일을 같은 이름으로 덮어쓰면 4개 스타일에 동시 반영됩니다.
- 폰트는 Pretendard만 사용합니다.
- 한글 줄바꿈 시 단어 중간이 잘리지 않도록 `word-break: keep-all`을 유지합니다.
- 아직 반응형(모바일) 확인 전입니다 — `design-style.md`의 체크리스트 참고.

## HTML·CSS·JS 작성 규칙 (수업 11~18일차 기준, 모든 HTML 수정에 필수 적용)

참고: http://serjin.dothome.co.kr/vibe/ (day11~day18 문서). 현재 적용 대상은 `ddoldol-diary.html` + `css/style.css` + `js/script.js`이며, 새로 만들거나 고치는 HTML도 같은 규칙을 따릅니다.

**파일 나누기**
- HTML은 `index`류 파일에, 모양은 `css/style.css`, 움직임은 `js/script.js`에 씁니다. `<style>`·`<script>` 안에 코드를 직접 쓰지 않고, `style="..."` 인라인 스타일도 쓰지 않습니다.
- `<link>`는 `<head>` 안, `<script src>`는 `</body>` 바로 앞에 둡니다.

**구조 (시맨틱 태그)**
- 뼈대: `header` · `nav` · `main`(페이지에 1개) · `section`(영역마다) · `footer`. 묶기만 할 때만 `div`.
- 제목: `h1`은 페이지에 하나(로고). 영역 제목은 `h2`, 영역 안 작은 제목은 `h3`. 단계를 건너뛰지 않습니다.
- `nav`에는 화면에서 숨긴 `h2`(`class="blind"`, 예: "주메뉴 영역")를 넣고, 메뉴는 `ul > li > a`로 씁니다.
- 태그는 의미로 고릅니다: 문단 `p`, 중요한 글 `strong`, 글자 조각 `span`, 같은 종류 나열 `ul/li`(순서 있으면 `ol`), 이름-값 짝 `dl > dt + dd`, 독립된 카드 `article`, 이동 `a` / 동작 `button`, 저작권 `small`, 날짜 `time`.
- `button`에는 `type`을 씁니다. 입력칸에는 `label for` ↔ `id` 연결, 알맞은 `type`(email 등), 필요하면 `required`.
- 모든 `img`에 `alt`(장식이면 `alt=""`)와 `width`·`height`를 씁니다.
- 태그·속성은 소문자, 자식은 부모보다 2칸 들여쓰기, 영역마다 `<!-- 1. HERO -->` / `<!-- //HERO -->` 주석을 답니다.
- 태그를 바꿀 때는 **내용·class·id·스타일·동작은 그대로** 두고 태그만 바꿉니다. 태그 기본 크기·굵기·여백 때문에 모양이 달라지면 CSS로 원래 모양에 맞춥니다.
- JS가 쓰는 id/class(`#slider`, `.slide`, `.counter`, `#letters` 등)를 바꾸면 `js/script.js`도 같이 확인합니다.

**CSS**
- `css/style.css` 맨 위: 폰트 → 변수(`:root`) → reset(`* {margin:0; padding:0; box-sizing:border-box;}`, `ul, ol, li {list-style:none;}` 등) → 공통 → 영역별(페이지 순서) → 반응형(`@media`) 순서.
- 선택자는 여러 개여도 한 줄로, 규칙은 `선택자 {속성: 값; 속성: 값;}` 한 줄로 쓰고 **규칙 사이에 빈 줄을 넣지 않습니다**(변수 `:root`만 여러 줄 허용). 영역마다 `/* HERO */` 같은 주석을 답니다.
- 화면에서만 숨길 글자는 `.blind {position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden;}` (display:none 금지: 스크린리더가 못 읽음).
- 크기 값에는 단위(`px`)를 붙입니다(`line-height` 배수·`0` 제외). 요청하지 않은 효과(transition, hover, 그림자 등)는 추가하지 않습니다.
- `html, body {height:100%}`는 sticky 헤더가 풀리므로 쓰지 않습니다.

**JS**
- 기능별 함수(`initXxx`)로 나누고 맨 아래에서 호출합니다. 영역마다 `/* ---------- 이름 ---------- */` 주석을 답니다.

**작업 방식**
- 요청이 없으면 다른 영역·파일은 건드리지 않고, 고친 뒤에는 화면·동작이 이전과 같은지 확인합니다.

## 다음 작업

`design-style.md`의 "아직 체크 안 된 것"과 "내용 중 사용자가 직접 바꿔야 할 것" 항목부터 진행합니다.
