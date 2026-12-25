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
      sub: "춘천을 방문하는 외국인을 위한 실시간 대중교통 기반 관광 플랫폼",
      screen: v('lang', ''),
    },
    {
      type: 'lead',
      lead: "춘천을 방문하는 외국인을 위한 실시간 대중교통 기반 관광 플랫폼",
      dl: [
        ['기간', '2026'],
        ['형태', '인바운드 관광 서비스 디자인, 6명 팀'],
        ['내 역할', '팀 대표, UX/UI 디자인과 프런트엔드 개발'],
      ],
      links,
    },
    {
      type: 'gallery',
      images: [s(2)],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Field Research',
      media: { photo: i('field-stop', 1472, 1980, '') },
    },
    {
      type: 'gallery',
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(4), s(5)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(7)],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Plan The Ride',
      media: { screen: v('trip', '') },
    },
    {
      type: 'gallery',
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Travel Log',
      media: { screen: v('log', '') },
    },
    {
      type: 'gallery',
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(11)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(12)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(15)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(17)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Global Tourism System',
      dl: [['기간', '2026'], ['팀', '6명'], ['내 역할', '팀 대표, UX/UI 디자인과 프런트엔드 개발']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/gts.pdf' }],
    },
  ],
}
