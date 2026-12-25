// Dalat Vibe 케이스 스터디 원고 v3. 출처: 발표 덱(작품 폴더 dalat-vibe.pdf 11장, public/pdf/dalat-vibe.pdf 4쪽), projects.js 카드, 배포 사이트(dalat-vibe.vercel.app).
// 구성은 발표 덱 순서(01. MARKET OPPORTUNITY, 02. BACKGROUND, 03. EMPATHIZE, 04. PROBLEM DEFINE, 06. PROTOTYPE, 07. EXPECTED IMPACT, OUR VISION)와
// 덱 배치(파란 장 #1B4589 위주에 흰 장 섞기, 왼쪽 정렬, 번호 붙은 영문 머리말)를 따른다. 장 그림은 덱 원본 장을 1920x1080으로 실었다(s/sNN.webp).
// 표지는 덱 1장에서 팀원 이름 줄을 잘라 1920x900으로 쓰고 오른쪽 위 팀명을 바탕색으로 덮었다. 뺀 장: 5장 페르소나(인물 사진 출처 미확인), 7장 기술 구성, 11장 감사 장.
// 영상: 배포 사이트를 1440x900 2배로 직접 조작하며 녹화(2026. 12. 11.). AI 가이드는 녹화 당일 답을 돌려주지 못해 발표 PDF 화면(pdf-chat)을 썼다.
// 색과 글꼴: 덱 파란 장 픽셀 #1B4589, 사이트 화면 바탕 #0B1026과 강조 amber-400, 제목 Tenor Sans와 Noto Serif KR 500(사이트 index.html), 로고 client/public/logo.svg.
// 팀 작업(4명). 팀원 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/dalat-vibe/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/dalat-vibe/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt = '') => ({ src: `/case/dalat-vibe/v/${n}.webp`, video: `/case/dalat-vibe/v/${n}.mp4`, w: 2880, h: 1800, alt })
const M = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://dalat-vibe.vercel.app/' }]

const nb = (t) => t.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'dalat-vibe',
  brand: '#1C224F',
  theme: {
    page: '#1B4589', ink: '#FFFFFF', accent: '#FBBF24',
    alt: '#FFFFFF', altInk: '#1B4589', altAccent: '#1B4589',
    deep: '#0B1026', deepInk: '#FFFFFF', deepAccent: '#FBBF24',
    band: '#0B1026', bandInk: '#FFFFFF',
    font: { title: "'Tenor Sans', 'Noto Serif KR', serif", titleWeight: 500, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Tenor+Sans&family=Noto+Serif+KR:wght@500&display=swap'] },
    motion: { text: 'fade', media: 'curtain', stagger: 120, parallax: 0.1, dur: 1000 },
    device: 'flat', flow: 'straight',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dalat-vibe/icons/logo.svg',
      title: 'Dalat Vibe',
      sub: '지금 날씨에 맞는 장소를 골라 주는 달랏 여행 웹',
      cover: { ...s(1), h: 900 },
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
      type: 'gallery',
      bg: 'alt',
      kicker: 'Background',
      title: nb('달랏은 서늘한 기후로 한국 여행자가 늘어나는 도시입니다'),
      body: [nb('덱 첫 장에서 Eternal Spring과 Rising Star, Experiential Hub로 달랏을 소개했습니다.')],
      images: [s(2)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'BACKGROUND',
      title: nb('하루 사이에 사계절이 지나가 여행 계획이 자주 틀어졌습니다'),
      body: [nb('날씨가 갑자기 바뀌고 인터넷에 정보가 적어 여행자는 날씨와 지도, 교통 앱을 오갔습니다.')],
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Problem',
      title: nb('갑자기 비가 오면 여행자는 갈 곳을 찾지 못했습니다'),
      body: [nb('3일 일정 관광객과 오토바이 여행자를 인터뷰했고 날씨를 예측하지 못하는 불안이 공통으로 나왔습니다.')],
      images: [s(4)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'PROBLEM DEFINE',
      title: nb('결정 하나에 앱 두 개를 확인해야 했습니다'),
      body: [nb('지도 앱은 날씨를 반영하지 않고 날씨 앱은 장소를 알려 주지 않았습니다.')],
      images: [s(6)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Recommendation',
      title: nb('비가 오면 실내 장소가 맨 위로 올라옵니다'),
      body: [nb('OpenWeather 날씨 정보를 받아 맑은 날에는 야외 명소를, 비가 오면 로컬 식당과 실내 공간을 먼저 보여 줍니다.')],
      media: { pair: [i('pdf-clear', ...M, '맑은 날'), i('pdf-rainy', ...M, '비 오는 날')], labels: ['맑은 날', '비 오는 날'] },
    },
    {
      type: 'split',
      bg: 'deep',
      kicker: 'Recommendation',
      title: nb('날씨에 맞는 장소부터 보여 줍니다'),
      body: [nb('Curation 화면은 지금 달랏 날씨를 읽고 장소마다 일치도를 붙여 높은 순서로 늘어놓습니다.')],
      media: { screen: v('recs') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      kicker: 'Weather',
      title: nb('날씨 화면은 오늘 입을 옷까지 알려 줍니다'),
      body: [nb('현재 기온 옆에 겉옷과 상의, 하의를 추천하고 아래로 내리면 요일별 예보와 야외 명소가 이어집니다.')],
      media: { screen: v('weather') },
    },
    {
      type: 'split',
      kicker: 'Dining',
      title: nb('현지인이 가는 식당을 따로 모았습니다'),
      body: [nb('Dining 화면에는 반깐과 아보카도 아이스크림처럼 달랏 사람들이 실제로 먹는 가게가 모여 있습니다.')],
      media: { screen: v('dining') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'AI Guide',
      title: nb('AI 가이드는 질문한 언어로 답합니다'),
      body: [nb('한국어로 비를 피할 곳을 물으면 24시간 여는 카페를 이유와 함께 한국어로 추천합니다.')],
      media: { phone: i('pdf-chat', ...M, '') },
    },
    {
      type: 'gallery',
      kicker: 'PROTOTYPE',
      title: nb('웹과 휴대폰에서 같은 주소로 엽니다'),
      body: [nb('발표장에서는 QR 코드를 띄워 청중이 휴대폰으로 바로 열어 보게 했습니다.')],
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: nb('휴대폰 화면에서도 같은 기능을 씁니다'),
      body: [nb('앱을 받지 않고 주소만 열면 됩니다.')],
      phones: [
        i('m-weather', ...M, '날씨'),
        i('m-recs', ...M, '날씨 맞춤 추천'),
        i('m-eats', ...M, '로컬 식당'),
        i('m-comm', ...M, '여행자 후기'),
      ],
    },
    {
      type: 'split',
      kicker: 'Community',
      title: nb('여행자 후기를 내 언어로 바꿔 읽습니다'),
      body: [nb('후기마다 번역 단추가 있어 누르면 후기 글이 제자리에서 한국어로 바뀝니다.')],
      media: { pair: [i('t-before', ...M, '원문'), i('t-1', ...M, '한국어 번역')], labels: ['원문', '한국어 번역'] },
    },
    {
      type: 'gallery',
      kicker: 'EXPECTED IMPACT',
      title: nb('숨은 로컬 가게로 여행자의 발길을 나눕니다'),
      body: [nb('덱에서는 경제와 사회, 문화와 정책 효과로 나눠 달랏에 남는 변화를 정리했습니다.')],
      images: [s(9)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'OUR VISION',
      title: nb('달랏 관광의 디지털 기반을 만든다는 문장으로 맺었습니다'),
      images: [s(10)],
      cols: 1,
      full: true,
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
