/* ==========================================================
   dadada 출력 도안 — 설정 + 공통 엔진
   ----------------------------------------------------------
   ▶ 무료/유료: WORKSHEETS 각 항목의 tier ("free" / "premium")
     유료 전환 스위치는 brain.js 의 BRAIN.paywall 하나로 게임·도안이 함께 바뀝니다.
   ▶ 새 도안 추가: WORKSHEETS 에 한 줄 + worksheets/ 폴더에 html 1개
   ▶ 도안은 열 때마다, "새 도안 만들기"를 누를 때마다 새 문제로 바뀝니다.
   (brain.js 다음에 불러와야 합니다)
   ========================================================== */

const WORKSHEETS = [
  { id: "match",    game: "memory",  title: "같은 그림 짝 잇기",  skill: "기억력·관찰력", tier: "free",
    desc: "왼쪽과 오른쪽에서 짝이 맞는 것을 선으로 이어요.", answer: true },
  { id: "numbers",  game: "numbers", title: "숫자 찾기 · 빈칸 채우기", skill: "집중력", tier: "premium",
    desc: "숫자를 차례로 찾아 동그라미 치고, 빠진 숫자를 써요.", answer: true },
  { id: "coloring", game: "colors",  title: "꽃 만다라 색칠",     skill: "소근육·안정감", tier: "free",
    desc: "열 때마다 새 무늬가 나오는 색칠 도안이에요.", answer: false },
  { id: "proverb",  game: "proverb", title: "속담 빈칸 쓰기",     skill: "언어·기억", tier: "premium",
    desc: "속담의 뒷말을 생각해 빈칸에 직접 써요.", answer: true },
  { id: "receipt",  game: "market",  title: "장보기 영수증 계산",  skill: "계산력", tier: "premium",
    desc: "물건값을 더하고 거스름돈을 계산해 적어요.", answer: true }
];

/* ---------- 목록 ---------- */
function renderSheetList() {
  const box = document.getElementById("sheet-list");
  if (!box) return;
  box.innerHTML = WORKSHEETS.map(w => {
    const b = Access.badge(w), locked = !Access.canPlay(w);
    return `<a class="game-card sheet-card ${locked ? "locked" : ""}" href="worksheets/${w.id}.html">
      <span class="badge ${b.cls}">${b.text}</span>
      ${photo("sheet-" + w.id, "game-photo")}
      <h3>${w.title}</h3>
      <p>${w.desc}</p>
      <div class="tags"><span>${w.skill}</span><span>A4</span><span>3단계</span>${w.answer ? "<span>정답지</span>" : ""}</div>
      <span class="game-go">${locked ? ic("lock") + " 멤버십 도안" : "도안 보기 →"}</span>
    </a>`;
  }).join("");
}

/* ---------- 도안 엔진 ----------
   SheetMaker.mount("match", { build(levelIndex) { return { guide, body, answer } } }) */
const SheetMaker = {
  mount(id, maker) {
    const w = WORKSHEETS.find(x => x.id === id);
    const head = document.getElementById("sheet-head");
    const root = document.getElementById("sheet");
    head.innerHTML = `
      <p class="breadcrumb"><a href="../index.html">홈</a> › <a href="../brain.html#print">두뇌 놀이</a> › 출력 도안</p>
      <p class="eyebrow" style="--accent:var(--c-class)">출력 도안 · ${w.skill}</p>
      <h1>${w.title}</h1>
      <p class="lead">${w.desc}</p>
      <div class="btn-row" style="margin-top:20px"><a class="btn btn-ghost" href="../games/${w.game}.html">${ic("smartphone")} 화면으로 하는 게임 버전</a></div>`;
    document.title = `${w.title} — 출력 도안 | ${BRAND.name}`;
    this.renderOthers(id);
    if (!Access.canPlay(w)) return BrainGame.lock(root, w, WORKSHEETS);

    let lv = 0;
    const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
    root.innerHTML = `
      <div class="sheet-tools no-print">
        <div class="seg" role="group" aria-label="단계">${LEVELS.map((l, i) =>
          `<button data-lv="${i}" class="${i === 0 ? "on" : ""}">${ic(l.icon)} ${l.name}</button>`).join("")}</div>
        <button class="btn-tool" id="regen">${ic("refresh-cw")} 새 도안 만들기</button>
        ${w.answer ? `<label class="check"><input type="checkbox" id="with-answer"> 정답지도 함께</label>` : ""}
        <button class="btn btn-main" id="do-print">${ic("printer")} 인쇄하기</button>
      </div>
      <p class="print-hint no-print" id="print-hint" ${inFrame ? "" : "hidden"}>미리보기 화면에서는 인쇄가 막혀 있을 수 있어요. 공개 사이트 주소에서 열면 바로 인쇄돼요.</p>
      <div class="papers" id="papers"></div>`;

    const papers = root.querySelector("#papers");
    const draw = () => {
      const out = maker.build(lv);
      const header = (sub) => `
        <header class="sheet-top">
          <div class="sheet-brand">${logoHTML()} <span>두뇌 활동지</span></div>
          <div class="sheet-meta"><span>이름 <i></i></span><span>날짜 <i></i></span></div>
        </header>
        <div class="sheet-title">
          <h2>${w.title}${sub ? ` <small>${sub}</small>` : ""}</h2>
          <span class="sheet-level">${ic(LEVELS[lv].icon)} ${LEVELS[lv].name} 단계</span>
        </div>`;
      papers.innerHTML = `
        <article class="sheet">
          ${header()}
          <p class="sheet-guide">${out.guide}</p>
          <div class="sheet-body">${out.body}</div>
          <footer class="sheet-foot">오늘도 해냈어요! ${ic("check")} &nbsp;·&nbsp; ${BRAND.name} 두뇌 놀이</footer>
        </article>
        ${out.answer ? `<article class="sheet answer">
          ${header("정답")}
          <div class="sheet-body">${out.answer}</div>
          <footer class="sheet-foot">${BRAND.name} 두뇌 놀이 · 정답지</footer>
        </article>` : ""}`;
    };

    root.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
      lv = +b.dataset.lv;
      root.querySelectorAll(".seg button").forEach(x => x.classList.toggle("on", x === b));
      draw();
    }));
    root.querySelector("#regen").addEventListener("click", draw);
    const wa = root.querySelector("#with-answer");
    if (wa) wa.addEventListener("change", () => document.body.classList.toggle("with-answer", wa.checked));
    root.querySelector("#do-print").addEventListener("click", () => {
      try { window.print(); } catch (e) {}
      root.querySelector("#print-hint").hidden = !inFrame;
    });
    draw();
  },

  renderOthers(id) {
    const box = document.getElementById("sheet-others");
    if (!box) return;
    box.innerHTML = WORKSHEETS.filter(w => w.id !== id).map(w => {
      const b = Access.badge(w);
      return `<a class="other-game" href="${w.id}.html">${photo("sheet-" + w.id, "other-photo")}<b>${w.title}</b><small class="badge ${b.cls}">${b.text}</small></a>`;
    }).join("");
  }
};

document.addEventListener("DOMContentLoaded", renderSheetList);
