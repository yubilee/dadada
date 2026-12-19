/* ==========================================================
   dadada — 사이트 공통 설정
   ----------------------------------------------------------
   ▶ 브랜드 이름을 바꾸려면 BRAND.name 만 고치면 됩니다.
   ▶ 새 서브 브랜드를 추가하려면 FAMILY 배열에 한 줄 추가.
   ▶ 새 페이지를 추가하려면 NAV 배열에 한 줄 추가 + html 파일 1개 생성.
   (모든 페이지의 헤더·푸터는 이 파일에서 자동으로 그려집니다)
   ========================================================== */

const BRAND = {
  name: "dadada",
  logo: "img/logo.png",            // 밝은 배경용 로고
  logoLight: "img/logo-white.png", // 어두운 배경용(흰색) 로고
  favicon: "img/favicon.png",
  slogan: "다 같이, 다 함께, 다 해낼 수 있어요",
  email: "hello@dadada.kr",          // 예시 — 실제 정보로 교체
  phone: "000-0000-0000",            // 예시 — 실제 정보로 교체
  address: "주소를 입력해 주세요",
  bizInfo: "상호 · 대표 · 사업자등록번호 정보를 입력해 주세요"
};

/* 브랜드 패밀리 — dadada + 수식어 구조 (확장형)
   status: "open" 운영 중 / "soon" 준비 중 */
const FAMILY = [
  { key: "class",    label: "class",    ko: "활동 클래스",   color: "var(--c-class)",    page: "programs.html", status: "open",
    desc: "몸·마음·두뇌를 깨우는 6가지 시니어 활동 프로그램" },
  { key: "together", label: "together", ko: "함께하는 모임", color: "var(--c-together)", page: "together.html", status: "open",
    desc: "동네 친구, 손주, 이웃과 함께하는 세대공감 활동" },
  { key: "connect",  label: "connect",  ko: "기관·강사 연결", color: "var(--c-connect)",  page: "connect.html",  status: "open",
    desc: "복지관·센터와 검증된 강사, 가정을 잇는 연결 서비스" },
  { key: "care",     label: "care",     ko: "가정 방문 활동", color: "var(--c-care)",     page: "contact.html",  status: "soon",
    desc: "집으로 찾아가는 1:1 활동 (준비 중)" }
];

/* 메뉴 — 순서대로 상단에 노출 */
const NAV = [
  { id: "about",    label: "dadada 소개",  href: "about.html" },
  { id: "programs", label: "활동 프로그램", href: "programs.html" },
  { id: "brain",    label: "두뇌 놀이",    href: "brain.html" },
  { id: "together", label: "함께하기",     href: "together.html" },
  { id: "connect",  label: "기관·강사",    href: "connect.html" },
  { id: "contact",  label: "문의하기",     href: "contact.html", cta: true }
];

/* ---------- 이하 렌더링 코드 (수정할 필요 없음) ---------- */
/* 하위 폴더(예: games/) 페이지는 <body data-base="../"> 로 경로를 맞춥니다 */
const BASE = (document.body && document.body.dataset.base) || "";
const u = href => BASE + href;

/* 로고 이미지 (light: 어두운 배경용 흰색 로고). 이미지가 없으면 글자 로고로 표시 */
function logoHTML(sub, light) {
  const subTxt = sub ? ` <span class="logo-sub">${sub}</span>` : "";
  const src = light ? BRAND.logoLight : BRAND.logo;
  if (src) return `<img class="logo-img" src="${u(src)}" alt="${BRAND.name}">${subTxt}`;
  const dots = '<span class="logo-dots"><i></i><i></i><i></i></span>';
  return `${dots}<span class="logo-word">${BRAND.name}</span>${subTxt}`;
}

/* 파비콘(브라우저 탭 아이콘) 자동 연결 */
function addFavicon() {
  if (!BRAND.favicon || document.querySelector('link[rel="icon"]')) return;
  [["icon", BRAND.favicon], ["apple-touch-icon", "img/apple-touch-icon.png"]].forEach(([rel, href]) => {
    const l = document.createElement("link"); l.rel = rel; l.href = u(href); document.head.appendChild(l);
  });
}

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const current = document.body.dataset.page;
  const links = NAV.map(n =>
    `<li><a href="${u(n.href)}" class="${n.cta ? "nav-cta" : ""} ${n.id === current ? "is-active" : ""}"
        ${n.id === current ? 'aria-current="page"' : ""}>${n.label}</a></li>`).join("");
  el.innerHTML = `
    <div class="container header-inner">
      <a href="${u("index.html")}" class="logo" aria-label="${BRAND.name} 홈">${logoHTML()}</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="main-nav">
        <span></span><span></span><span></span><em>메뉴</em>
      </button>
      <nav id="main-nav" aria-label="주 메뉴"><ul>${links}</ul></nav>
      <div class="font-ctrl" role="group" aria-label="글자 크기">
        <button data-fs="-1" aria-label="글자 작게">가-</button>
        <button data-fs="1" aria-label="글자 크게">가+</button>
      </div>
    </div>`;

  const btn = el.querySelector(".menu-btn");
  btn.addEventListener("click", () => {
    const open = el.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open);
  });

  /* 글자 크기 조절 — 어르신 접근성 */
  const root = document.documentElement;
  let step = 0;
  try { step = parseInt(localStorage.getItem("dadada-fs") || "0", 10); } catch (e) {}
  const apply = () => { root.style.fontSize = (100 + step * 10) + "%"; };
  apply();
  el.querySelectorAll("[data-fs]").forEach(b => b.addEventListener("click", () => {
    step = Math.max(-1, Math.min(3, step + parseInt(b.dataset.fs, 10)));
    apply();
    try { localStorage.setItem("dadada-fs", step); } catch (e) {}
  }));
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const fam = FAMILY.map(f =>
    `<li><a href="${u(f.page)}"><b style="color:${f.color}">●</b> ${BRAND.name} ${f.label}${f.status === "soon" ? " <small>준비 중</small>" : ""}</a></li>`).join("");
  const nav = NAV.map(n => `<li><a href="${u(n.href)}">${n.label}</a></li>`).join("");
  el.innerHTML = `
    <div class="container footer-grid">
      <div>
        <a href="${u("index.html")}" class="logo logo-light">${logoHTML("", true)}</a>
        <p class="footer-slogan">${BRAND.slogan}</p>
      </div>
      <div><h4>브랜드</h4><ul>${fam}</ul></div>
      <div><h4>바로가기</h4><ul>${nav}</ul></div>
      <div><h4>연락처</h4>
        <ul class="plain">
          <li>전화 ${BRAND.phone}</li>
          <li>메일 ${BRAND.email}</li>
          <li>${BRAND.address}</li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>${BRAND.bizInfo}</p>
      <p>© ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.</p>
    </div>`;
}

/* 브랜드 패밀리 카드 — <div data-family></div> 가 있는 곳에 자동 출력 */
function renderFamily() {
  document.querySelectorAll("[data-family]").forEach(box => {
    box.innerHTML = FAMILY.map(f => `
      <a class="family-card ${f.status}" href="${u(f.page)}" style="--accent:${f.color}">
        <span class="family-name">${BRAND.name}<b>${f.label}</b></span>
        <strong>${f.ko}</strong>
        <p>${f.desc}</p>
        <span class="family-go">${f.status === "soon" ? "준비 중이에요" : "자세히 보기 →"}</span>
      </a>`).join("");
  });
}

/* 브랜드명 자리 — <span data-brand></span> */
function fillBrand() {
  document.querySelectorAll("[data-brand]").forEach(s => s.textContent = BRAND.name);
  document.title = document.title.replace("{brand}", BRAND.name);
}

/* 스크롤 등장 효과 */
function reveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  items.forEach(i => io.observe(i));
}

document.addEventListener("DOMContentLoaded", () => {
  addFavicon(); renderHeader(); renderFooter(); renderFamily(); fillBrand(); reveal();
});
