// 강원디자인랩 CI 케이스 스터디 원고 v3. CI 매뉴얼 원본 장을 매뉴얼 순서대로 그대로 싣는다(KCEF 방식).
// 출처: projects.js 카드, CI 매뉴얼 PDF(public/pdf/gangwon-ci.pdf 15쪽, 원본 갓생살기프로젝트/실사용 가능 파일/강원디자인랩 CI 디자인 매뉴얼.pdf와 같은 파일)를
// pdftoppm 200dpi로 렌더한 man-01~man-15(2339x1654), 일러스트레이터 원본 CI 소개.ai와 CI 사용 규정.ai 렌더(ci-intro, ci-rule),
// 전람회 패널 원본(작품/강원디자인진흥원 역량 강화 플랫폼 '강원디자인랩' CI 디자인.pdf, A1 가로) 렌더(panel).
// 배치: 매뉴얼 쪽이 흰 바탕에 왼쪽 위 국문 제목과 영문 소제목을 두는 왼쪽 정렬이므로 layout left. 매뉴얼 3쪽 BASIC SYSTEM 장처럼 빨간 장(alt)을 한 번 깐다.
// kicker는 매뉴얼 쪽마다 국문 제목 아래 영문 소제목(Basic System, Design Concept, Word Mark, Space Isolation / Minimum Size, Primary Color Palette, Logotype, Signature, Typeface, Graphic Motive) 그대로.
// 1인 작업(카드: 단독 기획 및 제작). 원본 3개에 금지 사례 쪽은 없다.
// theme 출처(2026. 12. 10.): 원본 강원디자인랩 CI 디자인 매뉴얼.ai 채우기 값. GDL Red #E60013(M100+Y100), GDL Black #231916(K100),
// GDL Charcoal #3E3A39(K90), GDL Gray #BFC0C0(K35), 바탕 흰색. 제목 서체는 매뉴얼 지정 국문 본고딕 Bold(웹에서는 같은 글꼴인 Noto Sans KR 700), 자간 -25.
// 로고는 같은 워드마크가 든 플랫폼 피그마 노드 1:1304 SVG 내보내기.
const m = (n, alt = '') => ({ src: `/case/gangwon-ci/man-${String(n).padStart(2, '0')}.webp`, w: 2339, h: 1654, alt })
const i = (n, w, h, alt) => ({ src: `/case/gangwon-ci/${n}.webp`, w, h, alt })
const V = [1654, 2339]
const links = [{ label: 'CI 매뉴얼 PDF', url: '/pdf/gangwon-ci.pdf' }]

export default {
  id: 'gangwon-ci',
  brand: '#EA301C',
  theme: {
    page: '#FFFFFF', ink: '#231916', accent: '#E60013',
    alt: '#E60013', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#3E3A39', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#E60013', bandInk: '#FFFFFF',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.025em', body: "'Noto Sans KR', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap'] },
    motion: { text: 'slide', media: 'iris', stagger: 120, parallax: 0.06, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: 'Gdl CI',
      sub: "역량강화 플랫폼 '강원디자인랩' CI 디자인",
      logo: '/case/gangwon-ci/icons/gdl-logo.svg',
      cover: m(1),
    },
    {
      type: 'lead',
      lead: "역량강화 플랫폼 '강원디자인랩' CI 디자인",
      dl: [
        ['기간', '2025. 7.~2025. 8.'],
        ['형태', '플랫폼 CI와 매뉴얼'],
        ['내 역할', '단독 기획과 제작'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Basic System',
      images: [m(3, '매뉴얼 3쪽 기본 시스템 목차')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Design Concept',
      images: [m(5, '매뉴얼 5쪽 디자인 콘셉트')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: 'Word Mark',
      images: [m(4, '매뉴얼 4쪽 워드마크 격자'), m(6, '매뉴얼 6쪽 최소 공간과 최소 크기')],
      cols: 2,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Primary Color Palette',
      images: [m(7, '매뉴얼 7쪽 전용 색상'), m(8, '매뉴얼 8쪽 색상별 워드마크')],
      cols: 2,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Logotype',
      images: [m(9, '국문'), m(10, '영문'), m(11, '국문과 영문')],
      cols: 3,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Signature',
      images: [m(12, '매뉴얼 12쪽 국문 시그니처'), m(13, '매뉴얼 13쪽 국문과 영문 시그니처')],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Typeface',
      media: { screen: m(14, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Graphic Motive',
      media: { screen: m(15, '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Corporate Identity Design',
      images: [i('panel', 2400, 1695, '강원디자인전람회 CI 패널 원본')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Guideline',
      images: [i('ci-intro', ...V, 'CI 소개 원본'), i('ci-rule', ...V, 'CI 사용 규정 원본')],
      cols: 2,
    },
    {
      type: 'credits',
      title: '강원디자인랩 CI',
      dl: [['기간', '2025. 7.~2025. 8.'], ['작업', '1인'], ['도구', 'Adobe Illustrator']],
      links,
    },
  ],
}
