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
      sub: "기상 데이터(API) 기반 달랏 여행 큐레이션 웹",
      cover: { ...s(1), h: 900 },
    },
    {
      type: 'lead',
      lead: "Dalat Vibe는 OpenWeather API로 실시간 날씨 맥락에 따라 추천 장소와 UI가 즉각 전환되는 반응형 UX를 설계해 정보 탐색의 이원화를 해결했습니다. 현지 네트워크 한계를 고려해 앱 설치 없이 접근 가능한 웹 환경으로 구축했습니다.",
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
      images: [s(2)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(4)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(6)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Recommendation',
      media: { pair: [i('pdf-clear', ...M, '맑은 날'), i('pdf-rainy', ...M, '비 오는 날')], labels: ['맑은 날', '비 오는 날'] },
    },
    {
      type: 'split',
      bg: 'deep',
      title: 'Recommendation',
      media: { screen: v('recs') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      title: 'Weather',
      media: { screen: v('weather') },
    },
    {
      type: 'split',
      title: 'Dining',
      media: { screen: v('dining') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'AI Guide',
      media: { phone: i('pdf-chat', ...M, '') },
    },
    {
      type: 'gallery',
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: '모바일 화면',
      phones: [
        i('m-weather', ...M, '날씨'),
        i('m-recs', ...M, '날씨 맞춤 추천'),
        i('m-eats', ...M, '로컬 식당'),
        i('m-comm', ...M, '여행자 후기'),
      ],
    },
    {
      type: 'split',
      title: 'Community',
      media: { pair: [i('t-before', ...M, '원문'), i('t-1', ...M, '한국어 번역')], labels: ['원문', '한국어 번역'] },
    },
    {
      type: 'gallery',
      images: [s(9)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Dalat Vibe',
      dl: [['워크숍', '한림대와 달랏대 국제협력 AI 워크숍 HIVE PROJECT'], ['기간', '2025. 12.~2026. 1.'], ['팀', '4명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/dalat-vibe.pdf' }],
    },
  ],
}
