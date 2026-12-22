# dadada — 시니어 활동 홈페이지

> 다 같이, 다 함께, 다 해낼 수 있어요

어르신·가족·기관을 잇는 시니어 활동 플랫폼 **dadada**의 홈페이지입니다.
`dadada + 한 단어` 구조로 서비스를 넓혀 갈 수 있게 설계했습니다.

| 브랜드 | 역할 | 상태 |
|---|---|---|
| dadada class | 활동 프로그램 6종 | 운영 |
| dadada together | 세대공감·동네 모임·나들이 | 운영 |
| dadada connect | 기관 도입·강사 연결 | 운영 |
| dadada care | 가정 방문 1:1 활동 | 준비 중 |

## 페이지 구조

```
index.html     홈
about.html     소개 (비전·미션, 브랜드 확장 구조)
programs.html  활동 프로그램 (6개 영역, 3단계 난이도, 주간 시간표)
together.html  함께하기 (세대공감, 가족 연계, FAQ)
connect.html   기관·강사 (도입 절차, 강사 지원, 파트너)
contact.html   문의하기 (유형 선택형 폼)
css/style.css  공통 스타일 — 맨 위 :root 변수로 색·글꼴 관리
js/site.js     공통 설정 — 브랜드명, 메뉴, 서브 브랜드, 연락처
```

## 관리 방법

- **브랜드 이름 변경**: `js/site.js`의 `BRAND.name` 한 줄 수정 → 전체 페이지 반영
- **서브 브랜드 추가**: `js/site.js`의 `FAMILY` 배열에 한 줄 추가
- **페이지 추가**: 기존 html 파일을 복사 → `<body data-page="새id">` 변경 → `NAV` 배열에 한 줄 추가
- **색상 변경**: `css/style.css`의 `--c-main`, `--c-class` 등 변수 수정

## 두뇌 놀이 (무료 → 유료 전환 구조)

### 디지털 게임

```
brain.html          두뇌 놀이 목록
games/memory.html   같은 그림 찾기   (무료)
games/numbers.html  숫자 차례로 누르기 (무료)
games/colors.html   글자 색깔 맞히기  (멤버십 예정)
games/proverb.html  속담 이어 말하기  (멤버십 예정)
games/market.html   시장 장보기 계산  (멤버십 예정)
js/brain.js         설정 + 공통 엔진 (단계 선택, 결과, 최고 기록, 잠금 화면)
```

### 출력 도안 (A4 인쇄용, 열 때마다 새 문제)

```
worksheets/match.html     같은 그림 짝 잇기     (무료)
worksheets/numbers.html   숫자 찾기·빈칸 채우기  (멤버십 예정)
worksheets/coloring.html  꽃 만다라 색칠        (무료)
worksheets/proverb.html   속담 빈칸 쓰기        (멤버십 예정)
worksheets/receipt.html   장보기 영수증 계산     (멤버십 예정)
js/worksheet.js           도안 설정 + 공통 엔진 (단계, 새로 만들기, 정답지, 인쇄)
css/print.css             종이 미리보기 + A4 인쇄 규칙
```

- **유료 전환**: `js/brain.js`의 `BRAIN.paywall`을 `true`로 바꾸면 `tier: "premium"` 놀이가 잠깁니다.
- **무료/유료 지정**: `GAMES`(게임)·`WORKSHEETS`(도안) 각 항목의 `tier` 값을 `"free"` 또는 `"premium"`으로 지정
- **미리보기**: 주소 뒤에 `?paywall=on`을 붙이면 유료 전환 후 화면을 미리 볼 수 있어요 (예: `brain.html?paywall=on`)
- **놀이 추가**: `GAMES`에 한 줄 추가 + `games/` 폴더에 html 1개 (기존 파일 복사 후 게임 코드만 교체)
- ⚠️ 지금의 멤버 확인(`Access.isMember`)은 자리만 잡아 둔 것입니다. 실제 유료 운영 시에는 로그인·결제 서비스와 서버 쪽 확인을 연결해야 콘텐츠가 안전하게 보호됩니다.

## 접근성

- 기본 글자 18px, 버튼 높이 60px
- 상단 글자 크기 조절(가-/가+)
- 움직임 줄이기 설정 시 애니메이션 꺼짐

## 할 일

- [ ] 예시 후기 → 실제 후기로 교체
- [ ] 연락처·사업자 정보 입력 (`js/site.js`)
- [ ] 파트너 로고 추가
- [ ] 문의 폼 실제 접수 연결 (구글폼·메일 등)

## 로고

```
img/logo.png              기본 로고 (투명 배경, 밝은 바탕용)
img/logo-white.png        흰색 로고 (어두운 바탕·푸터용)
img/logo-mark.png         심볼(사람 셋)만 — SNS 프로필 등
img/favicon.png           브라우저 탭 아이콘
img/apple-touch-icon.png  휴대폰 홈 화면 아이콘
```
- 로고 파일을 바꾸려면 같은 이름으로 덮어쓰면 됩니다. 경로는 `js/site.js`의 `BRAND.logo`, `BRAND.logoLight`, `BRAND.favicon`.
- 사이트 색은 로고(청록 #32A5A0 · 보라 #9067AF · 노랑 #F6DC9E)에 맞춰 `css/style.css` 맨 위 변수로 관리합니다.

## 사진 · 아이콘

- 이모지는 모두 없앴어요. 장면·사물 자리는 **사진**, 버튼 속 작은 표시는 **선 아이콘**(Lucide, ISC 라이선스)을 씁니다.
- 사진은 `img/photos/` 에 정해진 이름으로 넣으면 자동으로 나타나요. 파일이 없으면 연한 배경 + 아이콘(사물은 이름 글자)이 대신 보여요.
- 들어갈 사진 목록과 파일 이름: [`img/photos-list.md`](img/photos-list.md) (출처 칸에 사진가·주소를 적어 두세요)
- 사진·아이콘 목록과 그리는 함수: `js/media.js` (`photo()`, `obj()`, `ic()`), HTML에서는 `<figure data-photo="키">`, `<i data-ic="아이콘">`
- 실제 수업 사진이 생기면 같은 파일 이름으로 덮어쓰기만 하면 됩니다.
- **같은 그림 찾기**는 사진 대신 dadada가 직접 그린 과일·채소 일러스트 10종(`js/media.js`의 `ART`, SVG)을 씁니다. 사진 파일이 필요 없어요.
