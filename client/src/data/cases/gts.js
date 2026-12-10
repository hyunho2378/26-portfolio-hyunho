// GTS 케이스 스터디 원고. 출처: 발표 PDF(public/pdf/gts.pdf, 17쪽), projects.js 카드, 배포 서비스(global-tourism-system.vercel.app) 캡처(2026. 12. 10.).
// Tour Builder는 로그인이 필요해 PDF 10쪽 화면을 잘라 썼다. 팀원 이름과 팀명은 넣지 않는다. 여행자 인용은 영어 원문 그대로.
// theme 출처: 배포 사이트 CSS(global-tourism-system.vercel.app, tailwind 색 primary #0073EC, ink #101114, navy #27348B, yellow #FFC400),
// index.html 글꼴(제목 Kanit, 본문 SUIT Variable), 로고는 사이트 /images/brand/logo-mark.svg.
const i = (n, w, h, alt) => ({ src: `/case/gts/${n}.webp`, w, h, alt })
const D = [2400, 1517]
const links = [{ label: '서비스 열기', url: 'https://global-tourism-system.vercel.app/' }]

export default {
  id: 'gts',
  brand: '#0075F4',
  theme: {
    page: '#FFFFFF', ink: '#101114', accent: '#0073EC',
    alt: '#0073EC', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#101114', deepInk: '#FFFFFF', deepAccent: '#FFC400',
    band: '#27348B', bandInk: '#FFFFFF',
    font: { title: "'Kanit', 'SUIT Variable', sans-serif", titleWeight: 600, titleTrack: '-0.01em', body: "'SUIT Variable', 'Pretendard Variable', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Kanit:wght@500;600&display=swap', 'https://cdn.jsdelivr.net/gh/sunn-us/SUIT@v1.2.3/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'rise', media: 'curtain', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/gts/icons/logo-mark.svg',
      title: 'Global Tourism System',
      sub: '춘천에 온 외국인이 기차와 버스를 찾고 하루 코스를 짜는 관광 서비스',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '춘천에 온 외국인 자유여행자가 기차와 버스를 영어로 찾고 일행과 짐에 맞는 차로 하루 코스를 도는 웹 서비스를 만들었습니다.',
      body: ['외국인은 춘천역까지는 오지만 도심으로 들어가는 방법을 몰라 하루도 머물지 않고 떠났습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '인바운드 관광 서비스 디자인, 6명 팀'],
        ['내 역할', '팀 대표, UX/UI 디자인과 프런트엔드 개발'],
      ],
      links,
    },
    {
      type: 'split',
      title: '시내 정류장 안내는 한국어로만 나왔습니다',
      body: ['2026년 7월 21일 춘천 현장 조사에서 확인했고, 조사 시간에 Soyang Art Circle 정류장을 지나는 버스는 1대뿐이었습니다.'],
      media: { photo: i('field-stop', 1472, 1980, '') },
    },
    {
      type: 'list',
      title: '여행자들이 온라인에 남긴 불편도 같았습니다',
      body: ['춘천시 2024년 관광객 통계에서 외국인 방문은 103만 건으로 전체의 11.7%였습니다. 출처: 춘천시, 2024년 관광객 통계(2025. 1. 31.)'],
      items: [
        { k: '구글 리뷰, 춘천역', t: 'A ten-minute ride takes about forty minutes by bus.', b: '10분 거리가 버스로 40분 걸린다는 리뷰입니다.' },
        { k: '트립어드바이저', t: 'The bus drivers only speak Korean, so you’re out of luck.', b: '버스 기사가 한국어만 써서 길을 물을 수 없다는 리뷰입니다.' },
        { k: '레딧', t: 'Naver Map in English feels like a treasure hunt, not a map.', b: '영어로 쓰는 네이버 지도가 보물찾기 같다는 글입니다.' },
      ],
    },
    {
      type: 'band',
      tone: 'dark',
      title: '기차와 버스 경로를 영어로 한 화면에 보여 줍니다',
      body: ['출발지와 시간을 고르면 국가 대중교통 정보로 춘천까지 가는 경로와 갈아타는 곳, 도착 예정 시각을 보여 줍니다.'],
      screens: [i('trip-result', ...D, '경로 결과 화면')],
    },
    {
      type: 'gallery',
      title: '인원과 짐에 맞춰 택시나 밴을 고릅니다',
      body: ['일행 수와 짐 보관 여부를 넣으면 맞는 차량이 배정되고, 짐을 맡긴 뒤 가볍게 하루를 시작합니다.'],
      images: [i('party', 1960, 1034, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '먹을 곳과 갈 곳을 하나씩 골라 코스를 짭니다',
      body: ['장소마다 설명과 후기를 열어 보고 마음에 드는 곳을 담으면 정해진 투어 대신 내 코스가 됩니다.'],
      images: [i('course', 1984, 1026, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: '고른 장소가 지도 위 하나의 동선이 됩니다',
      body: ['담은 장소는 방문 순서대로 지도에 그려지고, 앞에서 배정된 택시나 밴이 지도 위 순서대로 달립니다.'],
      images: [i('route', 1960, 860, '완성된 하루 동선')],
      cols: 1,
      full: true,
    },
    {
      type: 'list',
      bg: 'alt',
      title: '외국인 여행자 23명이 대본 없이 써 봤습니다',
      body: ['미국과 태국, 독일 등 5개국 여행자가 배포된 서비스를 자유롭게 쓰고 글로 의견을 남겼고, 받은 의견대로 고쳤습니다.'],
      items: [
        { k: '장소 사진', t: 'People want more places', b: '모든 장소 카드에 사진을 넣었습니다.' },
        { k: '장소 수', t: 'More places and foods', b: '장소를 24곳에서 48곳으로 늘렸습니다.' },
        { k: '통화 표시', t: 'Add currency conversion', b: '가격을 여행자 나라의 통화로 보여 줍니다.' },
        { k: '짐 보관', t: 'Luggage option confusing', b: '짐 보관을 고르는 단계를 고쳤습니다.' },
      ],
    },
    {
      type: 'gallery',
      title: '불편을 적은 테스터가 다시 쓰겠다고 답했습니다',
      body: ['미국 테스터는 Like your own travel agent라고 적었고, 독일 테스터는 친구에게 공유하겠다고 답했습니다.'],
      images: [i('feedback', 2376, 1157, '테스터가 남긴 의견')],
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
