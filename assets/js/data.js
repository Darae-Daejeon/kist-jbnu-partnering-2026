/* =========================================================
   이 파일만 고치면 페이지 내용이 바뀝니다.
   ========================================================= */

window.SITE = {
  /* 신청 내용을 저장하는 구글 Apps Script 웹앱 주소
     (설정 방법: apps-script/설정방법.md)
     비워두면 '시험 모드'로 동작: 완료 화면은 뜨지만 저장·메일 발송은 안 됨 */
  applyEndpoint: "https://script.google.com/macros/s/AKfycbzNu6oht7t3rr2IfuUjG4ZKE8dyM5tTtYyWBXVyDIjObBMDmP_kB71MaV9kNItkBQVa/exec",

  /* 사전 신청 마감 시각 (한국 시간 기준, 이 시각부터 신청 불가)
     2026-12-11T00:00:00+09:00 (이미 지난 시각 = 지금 바로 마감)
     ※ 마감 화면 미리보기: 주소 뒤에 ?closed 붙여서 열기 */
  deadline: "2026-12-11T00:00:00+09:00",
  deadlineLabel: "2026년 12월 11일(금) 24시",
  contactPhone: "042-716-7084",

  /* 신청 화면 안내문구 */
  notice: "신청하신 기술의 최종 상담 여부 및 세부 일정은 추후 개별 안내드리겠습니다.",

  /* 개인정보 수집·이용 동의 내용 (보유 기간 등은 내부 기준에 맞게 수정) */
  privacy: "수집 항목: 소속, 이름, 휴대폰 번호, 이메일 / 이용 목적: 기술상담 매칭, 일정 안내 및 연락 / 보유 기간: 행사 종료 후 1년. 동의를 거부할 수 있으나, 거부 시 상담 신청이 제한됩니다.",

  /* 상담 대상이 아닌 기술(inquiry: true)의 '기술이전 문의' 연락처 (기관 이름에 포함된 단어로 찾음) */
  transferContacts: [
    { match: "KIST", name: "다래전략사업화센터 대전지사", phone: "042-716-7084" },
    { match: "전북대", name: "다래전략사업화센터 대전지사", phone: "042-716-7084" },
  ],

  /* 상담 확정 후 true로 바꾸면 확정 기술이 맨 앞으로 정렬됩니다. */
  confirmedFirst: true,
};

/* ---------------------------------------------------------
   출품기술 목록
   id        : 기술 고유번호 (신청 기록에 함께 저장됨, 겹치지 않게)
   category  : "carbon"(탄소복합소재) 또는 "battery"(이차전지소재)
   org       : 추천 기관
   inventor  : 대표발명자 (상담 신청 시트에 함께 저장됨)
   title     : 카드에 들어가는 기술 제목 (최대 2줄)
   image     : 카드 배경 이미지
   doc       : 소개자료(SMK) 파일
               이미지 한 장  → "assets/docs/T01.png"
               이미지 여러 장 → ["assets/docs/T01-1.png", "assets/docs/T01-2.png"]
               PDF          → "assets/docs/T01.pdf"
               준비 전       → ""
   keywords  : 카드 아래쪽 핵심키워드 (최대 4개, 한 개당 2~6자 권장, 중요한 것부터)
               카드 폭에 다 안 들어가면 뒤쪽 키워드부터 자동으로 숨겨짐
   confirmed : 상담 기술로 확정되면 true
   inquiry   : true면 상담 신청 대신 '기술이전 문의'로 안내 (카드 흐리게, 맨 뒤로, 신청 목록에서 제외)
   full      : inquiry와 같이 쓰면 '상담 신청 마감'으로 표시 (기존 신청 상담은 그대로 진행)
   --------------------------------------------------------- */
/* 기술번호(T01~T22)는 SMK 책자(출품기술목록) 순서와 같음 (2026-12-07 재번호) */
window.TECHS = [
  { id: "T01", category: "battery", org: "KIST 전북분원", inventor: "최원국", title: "OLED 수명 늘리는 초박막 봉지필름", image: "assets/img/T01.jpg?v=20261207", doc: "assets/docs/T01_SMK.jpg?v=20261207", keywords: ["폴더블OLED", "수분차단", "저온공정", "태양전지"], confirmed: false },
  { id: "T02", category: "battery", org: "KIST 전북분원", inventor: "최원국", title: "빛 잘 통하고 습기 막는 유연 투명전극", image: "assets/img/T02.jpg?v=20261207", doc: "assets/docs/T02_SMK.jpg?v=20261207", keywords: ["ITO대체", "투명전극", "유연태양전지", "수분차단"], confirmed: false, inquiry: true },
  { id: "T03", category: "battery", org: "KIST 전북분원", inventor: "양철민", title: "폐아라미드로 만든 고방열 복합체", image: "assets/img/T03.jpg?v=20261207", doc: "assets/docs/T03_SMK.jpg?v=20261207", keywords: ["경량방열", "섬유재활용", "데이터센터", "전기차"], confirmed: false, inquiry: true, full: true },
  { id: "T04", category: "battery", org: "KIST 전북분원", inventor: "안석훈", title: "BNNT 불순물 잡는 초간단 정제법", image: "assets/img/T04.jpg?v=20261207", doc: "assets/docs/T04_SMK.jpg?v=20261207", keywords: ["고순도", "극한소재", "항공우주", "원자력"], confirmed: false, inquiry: true },
  { id: "T05", category: "carbon", org: "KIST 전북분원", inventor: "김승민", title: "원료 막힘 없는 CNT 연속합성 장치", image: "assets/img/T05.jpg?v=20261207", doc: "assets/docs/T05_SMK.jpg?v=20261207", keywords: ["양산장비", "연속공급", "고품질CNT", "이차전지소재"], confirmed: false, inquiry: true, full: true },
  { id: "T06", category: "carbon", org: "KIST 전북분원", inventor: "김승민", title: "빈틈 메운 초강력 CNT 복합섬유", image: "assets/img/T06.jpg?v=20261207", doc: "assets/docs/T06_SMK.jpg?v=20261207", keywords: ["항공우주", "경량소재", "고전도성", "방산"], confirmed: false, inquiry: true, full: true },
  { id: "T07", category: "carbon", org: "KIST 전북분원", inventor: "구본철", title: "열처리로 강도 4배 높인 CNT 섬유", image: "assets/img/T07.jpg?v=20261207", doc: "assets/docs/T07_SMK.jpg?v=20261207", keywords: ["초경량", "고탄성", "방탄섬유", "UAM·드론"], confirmed: false, inquiry: true },
  { id: "T08", category: "carbon", org: "KIST 전북분원", inventor: "구본철", title: "산화그래핀이 메운 고강도 CNT 섬유", image: "assets/img/T08.jpg?v=20261207", doc: "assets/docs/T08_SMK.jpg?v=20261207", keywords: ["1.84GPa", "웨어러블", "스마트군복", "섬유전극"], confirmed: false, inquiry: true },
  { id: "T09", category: "carbon", org: "KIST 전북분원", inventor: "구본철", title: "10만 번 충전에도 끄떡없는 섬유 전극", image: "assets/img/T09.jpg?v=20261207", doc: "assets/docs/T09_SMK.jpg?v=20261207", keywords: ["웨어러블전원", "슈퍼커패시터", "국방", "IoT"], confirmed: false, inquiry: true, full: true },
  { id: "T10", category: "carbon", org: "KIST 전북분원", inventor: "황준연", title: "붕소·질소 동시도핑 고전도 CNT 섬유", image: "assets/img/T10.jpg?v=20261207", doc: "assets/docs/T10_SMK.jpg?v=20261207", keywords: ["경량도체", "전자파차폐", "전기차", "섬유전극"], confirmed: false, inquiry: true, full: true },
  { id: "T11", category: "carbon", org: "KIST 전북분원", inventor: "황준연", title: "전도도 3.3배 높인 질소 도핑 탄소", image: "assets/img/T11.jpg?v=20261207", doc: "assets/docs/T11_SMK.jpg?v=20261207", keywords: ["금속대체", "경량도선", "투명전극", "전자파차폐"], confirmed: false, inquiry: true, full: true },
  { id: "T12", category: "carbon", org: "KIST 전북분원", inventor: "배수강", title: "구리보다 가볍고 전류 큰 섬유 전선", image: "assets/img/T12.jpg?v=20261207", doc: "assets/docs/T12_SMK.jpg?v=20261207", keywords: ["드론·UAM", "전기차", "경량도선", "웨어러블"], confirmed: false, inquiry: true },
  { id: "T13", category: "battery", org: "전북대학교", inventor: "이기태", title: "제철소 부생가스로 바로 발전하는 SOFC", image: "assets/img/T13.jpg?v=20261207", doc: "assets/docs/T13_SMK.jpg?v=20261207", keywords: ["철강탈탄소", "무개질", "탄소재활용", "데이터센터"], confirmed: false, inquiry: true },
  { id: "T14", category: "battery", org: "전북대학교", inventor: "이기태", title: "폐배터리 가루로 새 양극재 직행", image: "assets/img/T14.jpg?v=20261207", doc: "assets/docs/T14_SMK.jpg?v=20261207", keywords: ["업사이클링", "공정단축", "NCM양극재", "친환경"], confirmed: false, inquiry: true, full: true },
  { id: "T15", category: "battery", org: "전북대학교", inventor: "이기태", title: "메탄에서 수소 뽑고 담는 Mg 합금", image: "assets/img/T15.jpg?v=20261207", doc: "assets/docs/T15_SMK.jpg?v=20261207", keywords: ["고체수소저장", "귀금속대체", "수소충전", "일체형모듈"], confirmed: false, inquiry: true },
  { id: "T16", category: "battery", org: "전북대학교", inventor: "이승희", title: "296% 늘어나는 신축성 분리막", image: "assets/img/T16.jpg?v=20261207", doc: "assets/docs/T16_SMK.jpg?v=20261207", keywords: ["웨어러블", "고온안정", "스마트밴드", "소프트로봇"], confirmed: false },
  { id: "T17", category: "battery", org: "전북대학교", inventor: "김성륜", title: "불길 늦추는 에어로겔 배터리 케이스", image: "assets/img/T17.jpg?v=20261207", doc: "assets/docs/T17_SMK.jpg?v=20261207", keywords: ["열폭주지연", "경량화", "전기차", "ESS"], confirmed: false },
  { id: "T18", category: "carbon", org: "전북대학교", inventor: "김성륜", title: "100% PP 초경량 자기강화복합재", image: "assets/img/T18.jpg?v=20261207", doc: "assets/docs/T18_SMK.jpg?v=20261207", keywords: ["자동차경량화", "단일소재", "재활용용이", "고속생산"], confirmed: false },
  { id: "T19", category: "carbon", org: "전북대학교", inventor: "김태환", title: "곡면까지 감싸는 BNNT 중성자 차폐막", image: "assets/img/T19.jpg?v=20261207", doc: "assets/docs/T19_SMK.jpg?v=20261207", keywords: ["원자력", "경량차폐", "맞춤성형", "의료·우주"], confirmed: false, inquiry: true, full: true },
  { id: "T20", category: "carbon", org: "전북대학교", inventor: "유승화", title: "분산제 없이 방사선으로 푸는 CNT", image: "assets/img/T20.jpg?v=20261207", doc: "assets/docs/T20_SMK.jpg?v=20261207", keywords: ["도전재", "고농도분산액", "무첨가제", "반도체"], confirmed: false },
  { id: "T21", category: "carbon", org: "전북대학교", inventor: "이승희", title: "50배 싼 카본블랙 스마트 광셔터", image: "assets/img/T21.jpg?v=20261207", doc: "assets/docs/T21_SMK.jpg?v=20261207", keywords: ["스마트윈도우", "변색없음", "광대역차광", "차량선루프"], confirmed: false, inquiry: true },
  { id: "T22", category: "carbon", org: "전북대학교", inventor: "이승희", title: "400℃도 견디는 CNT 편광필름", image: "assets/img/T22.jpg?v=20261207", doc: "assets/docs/T22_SMK.jpg?v=20261207", keywords: ["폴더블", "차량용", "요오드대체", "초박막"], confirmed: false },
];
