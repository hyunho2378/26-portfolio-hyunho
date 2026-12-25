// GTS 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/gts.pdf, 17장), projects.js 카드, 배포 서비스(global-tourism-system.vercel.app).
// 구성은 발표 덱 순서(PROBLEM, FIELD RESEARCH, WHY CHUNCHEON, SOLUTION, PROTOTYPE, COMPETITIVE EDGE, USABILITY EVALUATION, TRACTION, IMPACT, KEY TAKEAWAY)와
// 덱 배치(흰 장에 왼쪽 정렬, 파란 영문 머리말, 검은 장 #141316 두 장)를 따른다. 장 그림은 덱 원본 장을 1920x1080으로 그대로 실었다(s/sNN.webp).
// 뺀 장: 표지(팀원 이름), 6장 페르소나(인물 사진 출처 미확인), 9장 사업 모델 금액, 13장 사무국 면담, 14장 시장 규모, 16장 팀 소개.
// 영상: 배포 서비스를 1440x900 2배로 직접 조작하며 녹화(2026. 12. 11.). Tour Builder는 로그인이 필요해 덱 10장 화면을 썼다.
// theme 출처: 배포 사이트 CSS(primary #0073EC, ink #101114, navy #27348B), 덱 검은 장 픽셀 #141316, index.html 글꼴(제목 Kanit, 본문 SUIT Variable), 로고 /images/brand/logo-mark.svg.
const i = (n, w, h, alt) => ({ src: `/case/gts/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/gts/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/gts/v/${n}.webp`, video: `/case/gts/v/${n}.mp4`, w: 2880, h: 1800, alt })
const links = [{ label: '서비스 열기', url: 'https://global-tourism-system.vercel.app/' }]

export default {
  id: 'gts',
  brand: '#0075F4',
  theme: {
    page: '#FFFFFF', ink: '#101114', accent: '#0073EC',
    alt: '#0073EC', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#141316', deepInk: '#FFFFFF', deepAccent: '#5AA9FF',
    band: '#27348B', bandInk: '#FFFFFF',
    font: { title: "'Kanit', 'SUIT Variable', sans-serif", titleWeight: 600, titleTrack: '-0.01em', body: "'SUIT Variable', 'Pretendard Variable', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Kanit:wght@500;600&display=swap', 'https://cdn.jsdelivr.net/gh/sunn-us/SUIT@v1.2.3/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'rise', media: 'curtain', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/gts/icons/logo-mark.svg',
      title: 'Global Tourism System',
      sub: '춘천에 온 외국인이 기차와 버스를 찾고 하루 코스를 짜는 관광 서비스',
      screen: v('lang', ''),
    },
    {
      type: 'lead',
      lead: '춘천에 온 외국인 자유여행자가 기차와 버스를 영어로 찾고 일행과 짐에 맞는 차로 하루 코스를 도는 웹 서비스를 만들었습니다.',
      body: ['첫 화면의 언어를 영어와 한국어, 태국어로 바꾸면 메뉴와 안내 문구가 모두 바뀝니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '인바운드 관광 서비스 디자인, 6명 팀'],
        ['내 역할', '팀 대표, UX/UI 디자인과 프런트엔드 개발'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'PROBLEM',
      title: '자유여행자는 교통 정보부터 찾다가 막혔습니다',
      body: ['외국인 방문객 10명 중 8명이 자유여행으로 왔고, 출발 전에 가장 많이 찾는 정보는 교통이었습니다.'],
      images: [s(2)],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'FIELD RESEARCH',
      title: '시내 정류장 안내는 한국어로만 나왔습니다',
      body: ['2026년 7월 21일 춘천 현장 조사에서 확인했고, 조사 시간에 Soyang Art Circle 정류장을 지나는 버스는 1대뿐이었습니다.'],
      media: { photo: i('field-stop', 1472, 1980, '') },
    },
    {
      type: 'gallery',
      kicker: 'USER RESEARCH X FIELD RESEARCH',
      title: '여행자 리뷰의 불편과 현장의 불편이 같았습니다',
      body: ['구글 리뷰와 트립어드바이저, 레딧에서 모은 여행자 글을 현장 사진과 나란히 놓았습니다.'],
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'WHY CHUNCHEON',
      title: '춘천에 온 외국인은 도심에 머물지 않고 떠났습니다',
      body: ['춘천시 2024년 관광객 통계에서 외국인 방문은 103만 건으로 전체의 11.7%였습니다. 출처: 춘천시, 2024년 관광객 통계(2025. 1. 31.)'],
      images: [s(4), s(5)],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION',
      title: '차편 찾기와 차량 배정, 하루 코스를 한 서비스에 묶었습니다',
      body: ['덱에서는 PLAN THE RIDE와 MATCH THE RIDE, BUILD THE DAY로 나눠 설명했습니다.'],
      images: [s(7)],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'PLAN THE RIDE',
      title: '출발지를 고르면 춘천까지 가는 기차가 나옵니다',
      body: ['용산역을 고르고 경로를 찾으면 ITX-청춘 열차와 걸리는 시간, 도착 예정 시각을 영어로 보여 줍니다.'],
      media: { screen: v('trip', '') },
    },
    {
      type: 'gallery',
      kicker: 'PROTOTYPE',
      title: '일행과 짐을 넣으면 차량이 정해지고 코스를 담습니다',
      body: ['Trip Planner와 Party & Luggage, Course Builder, Route Confirmed 화면을 발표 덱에 차례로 실었습니다.'],
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'TRAVEL LOG',
      title: '먼저 다녀간 여행자의 코스를 지도에서 고릅니다',
      body: ['Travel Log에서 여행자 기록을 누르면 다녀간 장소들이 지도 위 하나의 선으로 그려집니다.'],
      media: { screen: v('log', '') },
    },
    {
      type: 'gallery',
      kicker: 'COMPETITIVE EDGE',
      title: '외국인 혼자 여행을 끝까지 마치게 하는 서비스는 없었습니다',
      body: ['카카오 T와 네이버 지도를 포함한 기존 서비스 5곳을 외국인 단독 사용과 일정 자유도로 비교했습니다.'],
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'User Test',
      title: '외국인 여행자 23명이 대본 없이 써 봤습니다',
      body: ['미국과 태국, 독일 등 5개국 여행자가 구글 계정으로 들어와 배포된 서비스를 자유롭게 쓰고 의견을 남겼습니다.'],
      images: [s(11)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'TRACTION',
      title: '받은 의견대로 장소를 24곳에서 48곳으로 늘렸습니다',
      body: ['모든 장소 카드에 사진을 넣고 가격을 여행자 나라의 통화로 보여 주며 짐 보관 선택 단계를 고쳤습니다.'],
      images: [s(12)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'IMPACT',
      title: '한 번의 운행이 춘천 가게와 여행자를 함께 움직입니다',
      body: ['여행자를 시내 식당과 카페로 데려가고 기존 관광 택시 기사의 운행을 늘리는 효과를 SDGs 목표와 맞춰 정리했습니다.'],
      images: [s(15)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Key Message',
      title: 'GTS, not GPS라는 문장으로 발표를 맺었습니다',
      images: [s(17)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Global Tourism System',
      body: ['춘천에 온 외국인에게 실시간 대중교통 정보와 하루 코스를 영어로 보여 주는 관광 플랫폼입니다.'],
      dl: [['기간', '2026'], ['팀', '6명'], ['내 역할', '팀 대표, UX/UI 디자인과 프런트엔드 개발']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/gts.pdf' }],
    },
  ],
}
