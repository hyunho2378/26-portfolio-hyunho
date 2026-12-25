// GLOW IN 모집 포스터 케이스 스터디 원고. 출처: projects.js 카드, 원본 glow-in-poster.png(5052x7144), 인쇄용 PDF(A3).
// 색: 포스터 원본 픽셀 대표색(리넨 갈색 #6A3E26, 그늘 #2B221C, 피부 #895E42), 소제목 색 #E0C6C8(인쇄용 PDF 글자 색), 브랜드 사이트 tailwind calm-ivory #F9F7F2와 포스터 그늘 픽셀 #2B221C(장 글자).
// 제목 글꼴: 인쇄용 PDF 제목 S-CoreDream-4Regular(무료 에스코어 드림, noonfonts 웹폰트를 fonts/에 복사). 로고타이프는 포스터 하단 잘라 낸 그림(d-logo)으로 보인다.
// 2차: logo-plates는 로고 폴더 glowin-logo-1~3.png(원본)를 #F9F7F2와 #333333, #6A3E26 판 위에 재배치한 그림.
// 배치: 포스터가 제목과 모집 정보를 모두 왼쪽에 붙여 쓰므로 layout left. kicker는 포스터 영문 소제목(CORE ACTIVITIES, IDEAL CANDIDATE, OPEN POSITIONS) 그대로이고 그 부분을 자른 그림과 짝지었다.
// 바탕: 소제목 색 #E0C6C8이 채도가 낮아 영문 소제목(kicker) 글자로 쓰면 회색 검사에 걸리므로, 브랜드 사이트 아이보리 #F9F7F2를 기본 바탕으로 두고 포스터 갈색 #6A3E26 장(alt)을 번갈아 깐다.
// 1인 작업. 포스터 속 연락처(이름과 전화번호) 줄은 흐리게 처리했다.
const i = (n, w, h, alt) => ({ src: `/case/glow-in-poster/${n}.webp`, w, h, alt })

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'glow-in-poster',
  brand: '#9CAF88',
  theme: {
    page: '#F9F7F2', ink: '#2B221C', accent: '#6A3E26',
    alt: '#6A3E26', altInk: '#FFFFFF', altAccent: '#E0C6C8',
    deep: '#2B221C', deepInk: '#FFFFFF', deepAccent: '#E0C6C8',
    band: '#895E42', bandInk: '#FFFFFF',
    font: { title: "'SCDream4 Case', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '-0.02em', faces: [{ family: 'SCDream4 Case', src: '/case/glow-in-poster/fonts/SCDream4.woff', weight: 400 }] },
    motion: { text: 'mask', media: 'iris', stagger: 120, parallax: 0.12, dur: 1000 },
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: 'Glow In',
      sub: "웰니스 창업동아리 GLOW IN 비주얼 아이덴티티, 모집 포스터",
      cover: i('cover', 2400, 1330, ''),
    },
    {
      type: 'lead',
      lead: "웰니스 창업동아리 GLOW IN 비주얼 아이덴티티, 모집 포스터",
      dl: [
        ['기간', '2026. 3.'],
        ['형태', '모집 포스터, A3 인쇄'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Adobe Illustrator와 Google Gemini'],
      ],
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Copy',
      media: { photo: i('d-headline', 2400, 939, '제목과 부제') },
    },
    {
      type: 'split',
      bg: 'alt',
      side: 'r',
      title: 'Key Visual',
      media: { photo: i('d-light', 1848, 2400, '빛과 그림자 세부') },
    },
    {
      type: 'split',
      title: 'Core Activities',
      media: { photo: i('info-core', 1970, 880, '핵심 활동') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Ideal Candidate',
      media: { photo: i('info-ideal', 1970, 580, '인재상') },
    },
    {
      type: 'split',
      title: 'Open Positions',
      media: { photo: i('info-apply', 1970, 920, '모집 분야와 지원 방법') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      full: true,
      title: 'Typography',
      images: [i('d-logo', 2400, 458, '하단 로고타이프')],
    },
    {
      type: 'gallery',
      full: true,
      title: 'Logo',
      images: [i('logo-plates', 2400, 1500, '로고 원본 3색')],
    },
    {
      type: 'gallery',
      bg: 'alt',
      cols: 1,
      images: [i('poster', 1697, 2400, '포스터 전체')],
    },
    {
      type: 'credits',
      title: 'GLOW IN 모집 포스터',
      dl: [['기간', '2026. 3.'], ['작업', '1인'], ['도구', 'Adobe Illustrator와 Google Gemini']],
    },
  ],
}
