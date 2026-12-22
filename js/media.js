/* ==========================================================
   dadada 사진·아이콘
   ----------------------------------------------------------
   ▶ 사진: img/photos/<키>.jpg 로 파일을 넣으면 자동으로 나타납니다.
     파일이 없으면 연한 배경 + 선 아이콘(또는 이름)이 대신 보여요.
   ▶ 사물 사진(게임·도안): img/photos/obj-<키>.jpg (흰 배경 정사각형)
   ▶ HTML 에서는 <figure data-photo="prog-brain"></figure>, <i data-ic="lock"></i>
   ▶ 아이콘: Lucide (ISC 라이선스, lucide.dev)
   ▶ 그림(ART): 같은 그림 찾기용 과일·채소 일러스트 — dadada 자체 제작
   ========================================================== */
const MEDIA_BASE = (document.body && document.body.dataset.base) || "";
const ICONS = {
"puzzle": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />",
"music": "<path d=\"M9 18V5l12-2v13\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" />",
"palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />",
"person-standing": "<circle cx=\"12\" cy=\"5\" r=\"1\" /> <path d=\"m9 20 3-6 3 6\" /> <path d=\"m6 8 6 2 6-2\" /> <path d=\"M12 10v4\" />",
"smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />",
"book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />",
"type": "<polyline points=\"4 7 4 4 20 4 20 7\" /> <line x1=\"9\" x2=\"15\" y1=\"20\" y2=\"20\" /> <line x1=\"12\" x2=\"12\" y1=\"4\" y2=\"20\" />",
"signal": "<path d=\"M2 20h.01\" /> <path d=\"M7 20v-4\" /> <path d=\"M12 20v-8\" /> <path d=\"M17 20V8\" /> <path d=\"M22 4v16\" />",
"handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />",
"camera": "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />",
"users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />",
"coffee": "<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />",
"footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />",
"notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />",
"gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /> <path d=\"M12 8v13\" /> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />",
"calendar-days": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />",
"presentation": "<path d=\"M2 3h20\" /> <path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\" /> <path d=\"m7 21 5-5 5 5\" />",
"package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /> <path d=\"M12 22V12\" /> <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" /> <path d=\"m7.5 4.27 9 5.15\" />",
"clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />",
"graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />",
"backpack": "<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\" /> <path d=\"M8 10h8\" /> <path d=\"M8 18h8\" /> <path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\" /> <path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\" />",
"map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
"layers": "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\" /> <path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\" /> <path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\" />",
"hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\" /> <line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\" /> <line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\" /> <line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\" />",
"scroll": "<path d=\"M19 17V5a2 2 0 0 0-2-2H4\" /> <path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\" />",
"shopping-basket": "<path d=\"m15 11-1 9\" /> <path d=\"m19 11-4-7\" /> <path d=\"M2 11h20\" /> <path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\" /> <path d=\"M4.5 15.5h15\" /> <path d=\"m5 11 4-7\" /> <path d=\"m9 11 1 9\" />",
"spline": "<circle cx=\"19\" cy=\"5\" r=\"2\" /> <circle cx=\"5\" cy=\"19\" r=\"2\" /> <path d=\"M5 17A12 12 0 0 1 17 5\" />",
"grid-3x3": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M3 15h18\" /> <path d=\"M9 3v18\" /> <path d=\"M15 3v18\" />",
"flower": "<circle cx=\"12\" cy=\"12\" r=\"3\" /> <path d=\"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5\" /> <path d=\"M12 7.5V9\" /> <path d=\"M7.5 12H9\" /> <path d=\"M16.5 12H15\" /> <path d=\"M12 16.5V15\" /> <path d=\"m8 8 1.88 1.88\" /> <path d=\"M14.12 9.88 16 8\" /> <path d=\"m8 16 1.88-1.88\" /> <path d=\"M14.12 14.12 16 16\" />",
"pencil-line": "<path d=\"M12 20h9\" /> <path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\" /> <path d=\"m15 5 3 3\" />",
"receipt": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\" /> <path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\" /> <path d=\"M12 17.5v-11\" />",
"sprout": "<path d=\"M7 20h10\" /> <path d=\"M10 20c5.5-2.5.8-6.4 3-10\" /> <path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\" /> <path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\" />",
"leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />",
"trees": "<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z\" /> <path d=\"M7 16v6\" /> <path d=\"M13 19v3\" /> <path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\" />",
"lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
"printer": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />",
"refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />",
"party-popper": "<path d=\"M5.8 11.3 2 22l10.7-3.79\" /> <path d=\"M4 3h.01\" /> <path d=\"M22 8h.01\" /> <path d=\"M15 2h.01\" /> <path d=\"M22 20h.01\" /> <path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\" /> <path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\" /> <path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\" /> <path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\" />",
"thumbs-up": "<path d=\"M7 10v12\" /> <path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z\" />",
"medal": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /> <path d=\"M11 12 5.12 2.2\" /> <path d=\"m13 12 5.88-9.8\" /> <path d=\"M8 7h8\" /> <circle cx=\"12\" cy=\"17\" r=\"5\" /> <path d=\"M12 18v-2h-.5\" />",
"phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />",
"mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />",
"check": "<path d=\"M20 6 9 17l-5-5\" />"
};
const PHOTOS = {
"prog-brain": [
"어르신들이 탁자에 둘러앉아 퍼즐을 맞추는 모습",
"puzzle"
],
"prog-music": [
"어르신들이 함께 노래하며 악기를 연주하는 모습",
"music"
],
"prog-art": [
"어르신이 붓으로 그림을 그리는 손",
"palette"
],
"prog-exercise": [
"어르신들이 의자에 앉아 스트레칭하는 모습",
"person-standing"
],
"prog-digital": [
"어르신이 스마트폰 화면을 보며 웃는 모습",
"smartphone"
],
"prog-memory": [
"오래된 흑백 사진 앨범을 넘기는 손",
"book-open"
],
"way-easy": [
"큰 글씨 안내문을 읽는 어르신",
"type"
],
"way-level": [
"계단처럼 쌓인 나무 블록",
"signal"
],
"way-together": [
"두 어르신이 마주 보고 웃으며 손을 잡은 모습",
"handshake"
],
"way-share": [
"가족이 휴대폰 속 사진을 함께 보는 모습",
"camera"
],
"tg-grandkids": [
"할머니와 손주가 함께 그림을 그리는 모습",
"users"
],
"tg-sarangbang": [
"찻잔을 앞에 두고 이야기 나누는 어르신들",
"coffee"
],
"tg-walk": [
"공원 산책길을 함께 걷는 어르신들",
"footprints"
],
"fam-photo": [
"활동 중 찍은 어르신의 웃는 사진",
"camera"
],
"fam-diary": [
"손글씨 메모가 적힌 공책",
"notebook-pen"
],
"fam-mission": [
"색종이와 공예 재료가 놓인 탁자",
"gift"
],
"org-plan": [
"탁상 달력에 적힌 활동 계획",
"calendar-days"
],
"org-teacher": [
"강사가 어르신들 앞에서 수업하는 모습",
"presentation"
],
"org-kit": [
"수업 재료가 담긴 상자",
"package"
],
"org-record": [
"클립보드에 정리된 기록지",
"clipboard-list"
],
"tch-training": [
"강의실에서 교육을 듣는 사람들",
"graduation-cap"
],
"tch-material": [
"책상 위에 놓인 수업 자료와 교구",
"backpack"
],
"tch-place": [
"복지관 활동실 입구",
"map-pin"
],
"game-memory": [
"탁자 위에 뒤집어 놓은 카드들",
"layers"
],
"game-numbers": [
"숫자가 적힌 나무 블록",
"hash"
],
"game-colors": [
"여러 색의 색연필",
"palette"
],
"game-proverb": [
"붓글씨가 쓰인 한지",
"scroll"
],
"game-market": [
"채소와 과일이 담긴 장바구니",
"shopping-basket"
],
"sheet-match": [
"연필로 선을 잇는 활동지",
"spline"
],
"sheet-numbers": [
"숫자 퍼즐 종이와 연필",
"grid-3x3"
],
"sheet-coloring": [
"색연필로 꽃무늬를 색칠하는 손",
"flower"
],
"sheet-proverb": [
"공책에 글씨를 쓰는 손",
"pencil-line"
],
"sheet-receipt": [
"장보기 영수증과 동전",
"receipt"
]
};
const OBJECTS = {"apple": "사과", "banana": "바나나", "grape": "포도", "strawberry": "딸기", "peach": "복숭아", "watermelon": "수박", "pear": "배", "tangerine": "귤", "carrot": "당근", "corn": "옥수수", "milk": "우유", "egg": "달걀", "cabbage": "배추", "potato": "감자", "mackerel": "고등어", "onion": "양파", "bread": "식빵", "tofu": "두부", "dog": "강아지", "cat": "고양이", "chicken": "닭", "fish": "물고기", "sunflower": "해바라기", "umbrella": "우산", "glasses": "안경", "clock": "시계", "bicycle": "자전거", "greenonion": "대파", "beansprout": "콩나물"};

function ic(name, cls) {
  const p = ICONS[name]; if (!p) return "";
  return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
/* 장면 사진: 파일이 없으면 아이콘 자리로 */
function photo(key, cls) {
  const p = PHOTOS[key]; if (!p) return "";
  return `<figure class="photo ${cls || ""}">${ic(p[1], "photo-fallback")}<img src="${MEDIA_BASE}img/photos/${key}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></figure>`;
}
/* 사물 사진: 파일이 없으면 이름 글자로 */
function obj(key, cls, fallbackIcon) {
  const name = OBJECTS[key] || key;
  return `<span class="obj ${cls || ""}">${fallbackIcon ? ic(fallbackIcon, "photo-fallback") : `<em>${name}</em>`}<img src="${MEDIA_BASE}img/photos/obj-${key}.jpg" alt="${name}" onerror="this.remove()"></span>`;
}
function fillMedia(root) {
  (root || document).querySelectorAll("[data-photo]").forEach(el => { el.outerHTML = photo(el.dataset.photo, el.className); });
  (root || document).querySelectorAll("[data-ic]").forEach(el => { el.outerHTML = ic(el.dataset.ic, el.className); });
}
document.addEventListener("DOMContentLoaded", () => fillMedia());

/* 같은 그림 찾기용 일러스트 (dadada 자체 제작, viewBox 100×100) */
const ART = {
"apple": "<path d=\"M50 30C41 23 21 24 18 46C15 68 32 89 44 87C47 86.5 48 85 50 85C52 85 53 86.5 56 87C68 89 85 68 82 46C79 24 59 23 50 30Z\" fill=\"#D9463B\"/> <path d=\"M63 26C76 28 82 40 82 46C85 68 68 89 56 87C53 86.5 52 85 50 85C61 80 70 62 69 46C68 36 66 30 63 26Z\" fill=\"#B8352C\"/> <ellipse cx=\"33\" cy=\"45\" rx=\"6\" ry=\"11\" transform=\"rotate(20 33 45)\" fill=\"#fff\" opacity=\".35\"/> <path d=\"M49 31C49 24 51 17 55 12\" stroke=\"#6B4A2B\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/> <path d=\"M55 20C61 11 72 11 76 14C71 22 62 24 55 20Z\" fill=\"#6BA543\"/>",
"banana": "<path d=\"M16 26C14 60 40 88 84 80C88 79 88 74 84 73C56 72 38 56 34 27C33 21 17 20 16 26Z\" fill=\"#F2C53D\"/> <path d=\"M34 27C38 56 56 72 84 73C88 74 88 79 84 80C54 82 32 62 28 40C30 34 32 30 34 27Z\" fill=\"#E0A82A\"/> <path d=\"M16 26C16 19 32 18 34 24L34 28C28 26 22 26 16 28Z\" fill=\"#7A5A2E\"/> <path d=\"M84 73C88 74 89 78 86 80L90 79C91 76 89 73 85 72Z\" fill=\"#5B4422\"/> <path d=\"M22 40C25 58 38 72 56 77\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\" opacity=\".45\"/>",
"grape": "<circle cx=\"38\" cy=\"38\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"41\" cy=\"41\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"35\" cy=\"35\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"52\" cy=\"36\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"55\" cy=\"39\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"49\" cy=\"33\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"66\" cy=\"40\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"69\" cy=\"43\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"63\" cy=\"37\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"31\" cy=\"52\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"34\" cy=\"55\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"28\" cy=\"49\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"45\" cy=\"51\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"48\" cy=\"54\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"42\" cy=\"48\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"59\" cy=\"52\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"62\" cy=\"55\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"56\" cy=\"49\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"38\" cy=\"65\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"41\" cy=\"68\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"35\" cy=\"62\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"52\" cy=\"65\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"55\" cy=\"68\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"49\" cy=\"62\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/><circle cx=\"45\" cy=\"78\" r=\"9.5\" fill=\"#7B4FA6\"/><circle cx=\"48\" cy=\"81\" r=\"6.5\" fill=\"#6A4192\"/><circle cx=\"42\" cy=\"75\" r=\"2.6\" fill=\"#fff\" opacity=\".45\"/> <path d=\"M52 27C52 20 54 15 57 11\" stroke=\"#6B4A2B\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/> <path d=\"M56 18C64 10 77 12 80 17C74 25 63 25 56 18Z\" fill=\"#6BA543\"/>",
"strawberry": "<path d=\"M50 89C30 81 17 59 21 43C25 30 40 30 50 34C60 30 75 30 79 43C83 59 70 81 50 89Z\" fill=\"#E0443E\"/> <path d=\"M66 34C74 34 78 38 79 43C83 59 70 81 50 89C62 76 70 58 66 34Z\" fill=\"#C2332F\"/> <ellipse cx=\"38\" cy=\"46\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"50\" cy=\"44\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"62\" cy=\"46\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"32\" cy=\"58\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"44\" cy=\"57\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"56\" cy=\"57\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"68\" cy=\"58\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"40\" cy=\"69\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"52\" cy=\"69\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"62\" cy=\"68\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/><ellipse cx=\"50\" cy=\"79\" rx=\"1.8\" ry=\"2.6\" fill=\"#F7D56A\"/> <path d=\"M50 36L42 24L50 29L58 22L56 31L68 30L57 37L50 42L43 37L32 30L44 31Z\" fill=\"#5E9C3F\"/> <path d=\"M50 30V18\" stroke=\"#4E8A33\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>",
"peach": "<circle cx=\"50\" cy=\"56\" r=\"32\" fill=\"#F7A47F\"/> <path d=\"M50 24C68 24 82 38 82 56C82 74 68 88 50 88C62 80 70 66 70 52C70 40 62 30 50 24Z\" fill=\"#EE8462\"/> <path d=\"M50 26C44 40 44 70 50 86\" stroke=\"#E07656\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/> <ellipse cx=\"36\" cy=\"46\" rx=\"7\" ry=\"10\" fill=\"#fff\" opacity=\".3\"/> <path d=\"M50 26C50 20 52 16 54 13\" stroke=\"#6B4A2B\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"/> <path d=\"M53 18C59 8 72 9 76 13C70 21 60 23 53 18Z\" fill=\"#6BA543\"/>",
"watermelon": "<path d=\"M10 38A40 40 0 0 0 90 38Z\" fill=\"#4E9A4B\"/> <path d=\"M15 38A35 35 0 0 0 85 38Z\" fill=\"#E9F2D2\"/> <path d=\"M19 38A31 31 0 0 0 81 38Z\" fill=\"#E8505B\"/> <path d=\"M60 38H81A31 31 0 0 1 64 66C66 56 64 46 60 38Z\" fill=\"#D63E4A\"/> <ellipse cx=\"34\" cy=\"52\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"44\" cy=\"58\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"50\" cy=\"50\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"56\" cy=\"58\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"66\" cy=\"52\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"42\" cy=\"46\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/><ellipse cx=\"58\" cy=\"46\" rx=\"2\" ry=\"3.2\" fill=\"#2E2A2A\"/>",
"pear": "<path d=\"M50 22C42 22 40 32 40 40C40 46 26 52 26 66C26 80 38 88 50 88C62 88 74 80 74 66C74 52 60 46 60 40C60 32 58 22 50 22Z\" fill=\"#C8D063\"/> <path d=\"M60 40C60 46 74 52 74 66C74 80 62 88 50 88C60 82 66 72 65 62C64 52 58 46 60 40Z\" fill=\"#AEB84A\"/> <ellipse cx=\"38\" cy=\"64\" rx=\"5\" ry=\"9\" fill=\"#fff\" opacity=\".35\"/> <path d=\"M50 23C50 17 52 13 55 10\" stroke=\"#6B4A2B\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"/> <path d=\"M54 16C59 8 70 8 74 11C69 18 60 20 54 16Z\" fill=\"#6BA543\"/>",
"tangerine": "<circle cx=\"50\" cy=\"58\" r=\"30\" fill=\"#F39A2B\"/> <path d=\"M50 28C67 28 80 42 80 58C80 75 67 88 50 88C62 80 68 70 68 56C68 44 62 34 50 28Z\" fill=\"#E2831C\"/> <circle cx=\"36\" cy=\"48\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"46\" cy=\"42\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"58\" cy=\"44\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"66\" cy=\"54\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"40\" cy=\"62\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"52\" cy=\"58\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"62\" cy=\"68\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"46\" cy=\"74\" r=\"1.3\" fill=\"#D97614\"/><circle cx=\"32\" cy=\"60\" r=\"1.3\" fill=\"#D97614\"/> <ellipse cx=\"38\" cy=\"47\" rx=\"6\" ry=\"8\" fill=\"#fff\" opacity=\".3\"/> <circle cx=\"50\" cy=\"29\" r=\"3.5\" fill=\"#5E8C35\"/> <path d=\"M51 28C56 18 68 18 72 22C66 30 57 31 51 28Z\" fill=\"#6BA543\"/>",
"carrot": "<path d=\"M57 29C66 24 78 33 75 43L31 85C26 89 19 84 22 78Z\" fill=\"#F08A2C\"/> <path d=\"M75 43L31 85C26 89 21 86 22 80C40 64 58 46 70 34C74 36 76 40 75 43Z\" fill=\"#D9741C\"/> <path d=\"M47 45L54 51M38 57L44 62M30 68L35 72\" stroke=\"#C9661A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/> <path d=\"M66 32C64 20 68 10 76 6C76 16 74 24 70 32Z\" fill=\"#4E8A33\"/> <path d=\"M68 33C74 22 84 18 92 20C88 28 78 34 71 36Z\" fill=\"#6BA543\"/> <path d=\"M65 31C58 22 58 12 62 6C66 14 68 22 68 30Z\" fill=\"#5E9C3F\"/>",
"corn": "<path d=\"M50 14C64 14 70 30 70 50C70 70 62 84 50 84C38 84 30 70 30 50C30 30 36 14 50 14Z\" fill=\"#E9B530\"/> <rect x=\"37.4\" y=\"21.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"46.4\" y=\"21.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"55.4\" y=\"21.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"41.9\" y=\"29.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"50.9\" y=\"29.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"37.4\" y=\"37.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"46.4\" y=\"37.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"55.4\" y=\"37.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"41.9\" y=\"45.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"50.9\" y=\"45.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"37.4\" y=\"53.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"46.4\" y=\"53.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"55.4\" y=\"53.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"41.9\" y=\"61.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"50.9\" y=\"61.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"37.4\" y=\"69.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"46.4\" y=\"69.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/><rect x=\"55.4\" y=\"69.4\" width=\"7.2\" height=\"7.2\" rx=\"2.8\" fill=\"#F6CD48\"/> <path d=\"M50 90C40 86 26 74 22 54C30 62 38 70 46 76C42 64 40 52 42 40C46 54 50 68 50 90Z\" fill=\"#6BA543\"/> <path d=\"M50 90C60 86 74 74 78 54C70 62 62 70 54 76C58 64 60 52 58 40C54 54 50 68 50 90Z\" fill=\"#5E9C3F\"/>"
};
function art(key, cls) {
  const p = ART[key]; if (!p) return obj(key, cls);
  return `<svg class="art ${cls || ""}" viewBox="0 0 100 100" role="img" aria-label="${OBJECTS[key] || key}">${p}</svg>`;
}
