// Dalat Vibe 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/dalat-vibe.pdf 4쪽, 작품 폴더 dalat-vibe.pdf 11쪽), 공개 사이트 캡처(2026. 12. 10.).
// 색과 글꼴: 원본 소스(Dalat_SmartRoute_AI client) 화면 바탕 slate-950, Footer #11163B, Community 머리 #0B1026, 강조 amber-400, tailwind accent #2C3E50.
// 제목은 index.html의 Tenor Sans와 한국어 제목용 Noto Serif KR 500(index.css :lang(ko) h1~h3). 로고는 client/public/logo.svg.
// 팀 작업(4명). 팀원 이름은 넣지 않는다. 휴대폰 목업 틀은 쓰지 않고 PDF 속 실제 화면만 잘랐다.
const i = (n, w, h, alt) => ({ src: `/case/dalat-vibe/${n}.webp`, w, h, alt })
const M = [780, 1688]
const D = [2400, 1500]
const links = [{ label: '웹사이트', url: 'https://dalat-vibe.vercel.app/' }]

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'dalat-vibe',
  brand: '#1C224F',
  theme: {
    page: '#020617', ink: '#FFFFFF', accent: '#FBBF24',
    alt: '#11163B', altInk: '#FFFFFF', altAccent: '#FBBF24',
    deep: '#0B1026', deepInk: '#FFFFFF', deepAccent: '#FBBF24',
    band: '#2C3E50', bandInk: '#FFFFFF',
    font: { title: "'Tenor Sans', 'Noto Serif KR', serif", titleWeight: 500, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Tenor+Sans&family=Noto+Serif+KR:wght@500&display=swap'] },
    motion: { text: 'fade', media: 'curtain', stagger: 120, parallax: 0.1, dur: 1000 },
    device: 'flat', flow: 'straight',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dalat-vibe/icons/logo.svg',
      title: 'Dalat Vibe',
      sub: '지금 날씨에 맞는 장소를 골라 주는 달랏 여행 웹',
      screen: i('v-recs', ...D, ''),
    },
    {
      type: 'lead',
      lead: nb('날씨 앱과 지도 앱을 번갈아 보던 달랏 여행자에게 지금 날씨에 맞는 장소를 한 화면에서 골라 주는 웹입니다.'),
      body: [
        nb('달랏은 하루에 사계절이 나타날 만큼 날씨가 자주 바뀌는 베트남 고원 도시입니다.'),
        nb('현지 통신 사정을 고려해 앱 설치 없이 주소로 바로 여는 웹으로 만들었습니다.'),
      ],
      dl: [
        ['기간', '2025. 12.~2026. 1.'],
        ['형태', '한림대와 달랏대 국제협력 AI 워크숍 HIVE PROJECT 팀 프로젝트, 4명'],
        ['내 역할', 'UX 리서치 70%, UI 디자인 90%, 프런트엔드 80%'],
        ['결과', 'HIVE PROJECT 수료'],
      ],
      links,
    },
    {
      type: 'voices',
      title: nb('갑자기 비가 오면 여행자는 갈 곳을 찾지 못했습니다'),
      body: [nb('달랏 방문객 인터뷰에서 들은 말입니다.')],
      quotes: [
        ['Sudden rain ruined my plans, I had no idea where to go nearby.', '3일 일정 관광객'],
        ['Google Maps is static. It doesn\u2019t tell me if the road is foggy right now.', '오토바이 여행자'],
      ],
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: nb('결정 하나에 앱 두 개를 확인해야 했습니다'),
      body: [nb('지도 앱은 날씨를 반영하지 않고 날씨 앱은 장소를 알려 주지 않아 여행자가 두 앱을 오갔습니다.')],
      images: [i('pdf-disconnected', 2400, 800, '')],
    },
    {
      type: 'split',
      side: 'r',
      title: nb('비가 오면 실내 장소가 맨 위로 올라옵니다'),
      body: [nb('OpenWeather 날씨 정보를 받아 맑은 날에는 야외 명소를, 비가 오면 로컬 식당과 실내 공간을 먼저 보여 줍니다.')],
      media: { pair: [i('pdf-clear', ...M, '맑은 날'), i('pdf-rainy', ...M, '비 오는 날')], labels: ['맑은 날', '비 오는 날'] },
    },
    {
      type: 'demo',
      title: nb('날씨에서 시작해 추천과 식당, 후기로 이어집니다'),
      body: [nb('2026년 12월 10일 비가 내리던 달랏 날씨로 공개 주소에서 찍은 화면입니다.')],
      frames: [
        i('v-home2', ...D, '홈의 날씨 맞춤 추천'),
        i('v-recs', ...D, '날씨 맞춤 장소'),
        i('v-eats', ...D, '로컬 식당'),
        i('v-comm', ...D, '여행자 후기'),
      ],
    },
    {
      type: 'gallery',
      full: true,
      title: nb('날씨 화면은 오늘 입을 옷까지 알려 줍니다'),
      body: [nb('비가 오면 방수 재킷과 얇은 스웨터, 빨리 마르는 바지를 추천합니다.')],
      images: [i('v-weather-crop', 2070, 835, '날씨 카드와 옷차림 안내 부분')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: nb('AI 가이드는 질문한 언어로 답합니다'),
      body: [nb('한국어로 비를 피할 곳을 물으면 24시간 여는 카페를 이유와 함께 한국어로 추천합니다.')],
      media: { phone: i('pdf-chat', ...M, '') },
    },
    {
      type: 'band',
      tone: 'dark',
      title: nb('휴대폰 화면에서도 같은 기능을 씁니다'),
      body: [nb('앱을 받지 않고 주소만 열면 됩니다.')],
      phones: [
        i('m-weather', ...M, '날씨'),
        i('m-recs', ...M, '날씨 맞춤 추천'),
        i('m-eats', ...M, '로컬 식당'),
        i('m-comm', ...M, '여행자 후기'),
      ],
      links,
    },
    {
      type: 'split',
      title: nb('여행자 후기를 내 언어로 바꿔 읽습니다'),
      body: [nb('후기마다 번역 단추가 있어 누르면 후기 글이 제자리에서 한국어로 바뀝니다.')],
      media: { pair: [i('t-before', ...M, '원문'), i('t-1', ...M, '한국어 번역')], labels: ['원문', '한국어 번역'] },
    },
    {
      type: 'credits',
      title: 'Dalat Vibe',
      body: [nb('지금 날씨에 맞는 장소를 골라 주는 달랏 여행 웹')],
      dl: [['워크숍', '한림대와 달랏대 국제협력 AI 워크숍 HIVE PROJECT'], ['기간', '2025. 12.~2026. 1.'], ['팀', '4명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/dalat-vibe.pdf' }],
    },
  ],
}
