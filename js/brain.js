/* ==========================================================
   dadada 두뇌 놀이 — 설정 + 공통 엔진
   ----------------------------------------------------------
   ▶ 유료 전환: BRAIN.paywall 을 true 로 바꾸면
     tier: "premium" 놀이는 멤버만 할 수 있게 잠깁니다.
   ▶ 무료/유료 구분: GAMES 각 항목의 tier 값 ("free" / "premium")
   ▶ 새 놀이 추가: GAMES 에 한 줄 + games/ 폴더에 html 1개
   ▶ 미리보기: 주소 뒤에 ?paywall=on 을 붙이면 유료 전환 후 화면을 볼 수 있어요
   ========================================================== */

const BRAIN = {
  paywall: false,                       // ← 결제 시작 시 true
  priceText: "멤버십 월 0,000원",          // 예시 — 실제 가격으로 교체
  subscribeHref: "contact.html"         // 결제 페이지가 생기면 그 주소로 교체
};

const GAMES = [
  { id: "memory", sheet: "match",  title: "같은 그림 찾기",   skill: "기억력",   minutes: 5, tier: "free",
    desc: "카드를 뒤집어 같은 그림 두 장을 찾아요." },
  { id: "numbers", sheet: "numbers", title: "숫자 차례로 누르기", skill: "집중력",   minutes: 3, tier: "free",
    desc: "흩어진 숫자를 1부터 차례대로 눌러요." },
  { id: "colors", sheet: "coloring",  title: "글자 색깔 맞히기",  skill: "주의력",   minutes: 4, tier: "premium",
    desc: "글자의 뜻이 아니라 칠해진 색을 골라요." },
  { id: "proverb", sheet: "proverb", title: "속담 이어 말하기",  skill: "언어·기억", minutes: 5, tier: "premium",
    desc: "앞부분을 보고 속담의 뒷말을 찾아요." },
  { id: "market", sheet: "receipt",  title: "시장 장보기 계산",  skill: "계산력",   minutes: 5, tier: "premium",
    desc: "장바구니 물건값을 더하고 거스름돈을 셈해요." }
];

const LEVELS = [
  { name: "처음", icon: "sprout", note: "천천히, 쉽게" },
  { name: "익숙", icon: "leaf", note: "조금 더 많이" },
  { name: "도전", icon: "trees", note: "실력 발휘!" }
];

/* 미리보기용: ?paywall=on */
try { if (new URLSearchParams(location.search).get("paywall") === "on") BRAIN.paywall = true; } catch (e) {}

/* ---------- 이용 권한 ----------
   지금은 브라우저 저장값으로만 멤버 여부를 확인하는 '자리'입니다.
   실제 결제를 붙일 때는 로그인·결제 서비스의 확인 결과로 isMember 를 바꿔 주세요. */
const Access = {
  isMember() { try { return localStorage.getItem("dadada-member") === "1"; } catch (e) { return false; } },
  canPlay(g) { return !BRAIN.paywall || g.tier === "free" || this.isMember(); },
  badge(g) {
    if (g.tier === "free") return { cls: "free", text: "무료" };
    return BRAIN.paywall ? { cls: "premium", text: "멤버십" } : { cls: "trial", text: "지금 무료 · 추후 멤버십" };
  }
};

/* ---------- 기록 ---------- */
const Records = {
  key: (id, lv) => `dadada-best-${id}-${lv}`,
  get(id, lv) { try { return JSON.parse(localStorage.getItem(this.key(id, lv))); } catch (e) { return null; } },
  set(id, lv, rec) { try { localStorage.setItem(this.key(id, lv), JSON.stringify(rec)); } catch (e) {} }
};

const fmtTime = ms => { const s = Math.round(ms / 1000); return s >= 60 ? `${Math.floor(s / 60)}분 ${s % 60}초` : `${s}초`; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

/* ---------- 목록 페이지 ---------- */
function renderBrainList() {
  const box = document.getElementById("brain-list");
  if (!box) return;
  const notice = document.getElementById("brain-notice");
  if (notice) notice.innerHTML = BRAIN.paywall
    ? `${ic("lock")} <b>무료</b> 표시가 있는 놀이는 누구나, <b>멤버십</b> 놀이는 멤버가 즐길 수 있어요.`
    : `${ic("gift")} 지금은 <b>모든 두뇌 놀이를 무료</b>로 즐기실 수 있어요.`;
  box.innerHTML = GAMES.map(g => {
    const b = Access.badge(g), locked = !Access.canPlay(g);
    return `<a class="game-card ${locked ? "locked" : ""}" href="games/${g.id}.html">
      <span class="badge ${b.cls}">${b.text}</span>
      ${photo("game-" + g.id, "game-photo")}
      <h3>${g.title}</h3>
      <p>${g.desc}</p>
      <div class="tags"><span>${g.skill}</span><span>약 ${g.minutes}분</span><span>3단계</span></div>
      <span class="game-go">${locked ? ic("lock") + " 멤버십 놀이" : "시작하기 →"}</span>
    </a>`;
  }).join("");
}

/* ---------- 게임 엔진 ----------
   각 게임 페이지에서 BrainGame.mount("memory", { start(levelIndex, area, done) {...} }) 로 사용 */
const BrainGame = {
  mount(id, game) {
    const g = GAMES.find(x => x.id === id);
    const root = document.getElementById("game");
    const head = document.getElementById("game-head");
    if (head) head.innerHTML = `
      <p class="breadcrumb"><a href="../index.html">홈</a> › <a href="../brain.html">두뇌 놀이</a> › ${g.title}</p>
      <p class="eyebrow" style="--accent:var(--c-class)">${g.skill} 놀이 · 약 ${g.minutes}분</p>
      <h1>${g.title}</h1>
      <p class="lead">${g.desc}</p>
      <div class="btn-row" style="margin-top:20px"><a class="btn btn-ghost" href="../worksheets/${g.sheet}.html">${ic("printer")} 종이 도안으로 하기</a></div>`;
    document.title = `${g.title} — 두뇌 놀이 | ${BRAND.name}`;
    this.renderOthers(id);

    if (!Access.canPlay(g)) return this.lock(root, g);

    const pickLevel = () => {
      root.innerHTML = `
        <div class="game-panel center">
          <h2>단계를 골라 주세요</h2>
          <p class="lead" style="margin:0 auto 30px">처음이시면 <b>처음</b> 단계부터 해 보세요.</p>
          <div class="level-pick">${LEVELS.map((l, i) => {
            const best = Records.get(id, i);
            return `<button class="level-btn" data-lv="${i}">
              <span class="lv-icon">${ic(l.icon)}</span><strong>${l.name}</strong><small>${l.note}</small>
              ${best ? `<em>최고 기록 ${best.label}</em>` : ""}
            </button>`; }).join("")}
          </div>
        </div>`;
      root.querySelectorAll(".level-btn").forEach(b => b.addEventListener("click", () => run(+b.dataset.lv)));
    };

    const run = lv => {
      root.innerHTML = `
        <div class="game-bar">
          <span>${ic(LEVELS[lv].icon)} ${LEVELS[lv].name} 단계</span>
          <span id="game-status" aria-live="polite"></span>
          <button class="btn-mini" id="game-quit">단계 다시 고르기</button>
        </div>
        <div id="game-area"></div>`;
      root.querySelector("#game-quit").addEventListener("click", pickLevel);
      const area = root.querySelector("#game-area");
      const status = t => { root.querySelector("#game-status").textContent = t; };
      const t0 = Date.now();
      game.start(lv, area, status, result => finish(lv, result, Date.now() - t0));
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const finish = (lv, r, ms) => {
      /* r = { score, total, label?, better?(a,b) } */
      const label = r.label || `${r.score}/${r.total} · ${fmtTime(ms)}`;
      const rec = { score: r.score, total: r.total, ms, label };
      const prev = Records.get(id, lv);
      const isBest = !prev || r.score > prev.score || (r.score === prev.score && ms < prev.ms);
      if (isBest) Records.set(id, lv, rec);
      const perfect = r.score === r.total;
      root.innerHTML = `
        <div class="game-panel center result">
          <div class="result-emoji" aria-hidden="true">${ic(perfect ? "party-popper" : "thumbs-up")}</div>
          <h2>오늘도 <span class="hl">해냈어요!</span></h2>
          <div class="result-stats">
            <div><small>맞힌 수</small><b>${r.score} / ${r.total}</b></div>
            <div><small>걸린 시간</small><b>${fmtTime(ms)}</b></div>
            ${r.extra ? `<div><small>${r.extra[0]}</small><b>${r.extra[1]}</b></div>` : ""}
          </div>
          ${isBest && prev ? `<p class="best">${ic("medal")} 새로운 최고 기록이에요!</p>` : ""}
          <div class="btn-row" style="justify-content:center">
            <button class="btn btn-main" id="again">한 번 더 하기</button>
            ${lv < 2 ? `<button class="btn btn-ghost" id="next">다음 단계 도전</button>` : ""}
            <button class="btn btn-ghost" id="levels">단계 고르기</button>
          </div>
        </div>`;
      root.querySelector("#again").addEventListener("click", () => run(lv));
      root.querySelector("#levels").addEventListener("click", pickLevel);
      const nx = root.querySelector("#next"); if (nx) nx.addEventListener("click", () => run(lv + 1));
    };

    pickLevel();
  },

  lock(root, g, list = GAMES) {
    const free = list.filter(x => x.tier === "free");
    root.innerHTML = `
      <div class="game-panel center lock">
        <div class="result-emoji" aria-hidden="true">${ic("lock")}</div>
        <h2>멤버십 전용 두뇌 놀이예요</h2>
        <p class="lead" style="margin:0 auto">${BRAIN.priceText}으로 모든 두뇌 놀이를 마음껏 즐기실 수 있어요.</p>
        <div class="btn-row" style="justify-content:center">
          <a class="btn btn-main" href="../${BRAIN.subscribeHref}">멤버십 알아보기</a>
        </div>
        <p style="margin-top:30px;font-weight:700">무료로 할 수 있는 것</p>
        <div class="btn-row" style="justify-content:center;margin-top:12px">
          ${free.map(f => `<a class="btn btn-ghost" href="${f.id}.html">${f.title}</a>`).join("")}
        </div>
      </div>`;
  },

  renderOthers(id) {
    const box = document.getElementById("game-others");
    if (!box) return;
    box.innerHTML = GAMES.filter(g => g.id !== id).map(g => {
      const b = Access.badge(g);
      return `<a class="other-game" href="${g.id}.html">${photo("game-" + g.id, "other-photo")}<b>${g.title}</b><small class="badge ${b.cls}">${b.text}</small></a>`;
    }).join("");
  }
};

/* 정답·오답 공통 버튼 처리: 누른 버튼에 표시 후 잠시 뒤 다음 */
function markChoice(btns, chosen, correct, next) {
  btns.forEach(b => b.disabled = true);
  btns.forEach(b => { if (b.dataset.v === String(correct)) b.classList.add("right"); });
  if (String(chosen) !== String(correct)) btns.find(b => b.dataset.v === String(chosen)).classList.add("wrong");
  setTimeout(next, String(chosen) === String(correct) ? 700 : 1400);
}

/* 여러 지문 문제를 순서대로 내는 공통 퀴즈 진행기 */
function runQuiz(area, status, done, questions, render) {
  let i = 0, score = 0;
  const step = () => {
    if (i >= questions.length) return done({ score, total: questions.length });
    status(`${i + 1} / ${questions.length} 문제 · 맞힘 ${score}`);
    render(questions[i], area, ok => { if (ok) score++; i++; step(); });
  };
  step();
}

document.addEventListener("DOMContentLoaded", renderBrainList);
