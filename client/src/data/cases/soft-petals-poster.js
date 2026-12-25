// 소복한 꽃잎 전시 포스터 케이스 스터디 원고 v3. 1인 작업. 출처: projects.js 카드(objective, strategy, outcome, tools), 포스터 원본(작품/soft-petals-poster.png, 4961 × 7016).
// 원본 .ai와 발표 자료는 컴퓨터에서 찾지 못했다(데스크톱과 다운로드 폴더 검색, 2026. 12. 11.). 그림은 모두 원본 PNG에서 잘랐다.
// 배치: 포스터가 왼쪽에 나무, 가운데 오른쪽 칸에 전시 글자를 둔 비대칭이라 layout offset(글을 오른쪽 칸에 둔다).
// 배경: 포스터 오른쪽 위 밤하늘과 흩날리는 꽃잎(가로 3236~4961, 세로 950~2100 픽셀)을 잘라 bgImage(sky.webp)로 깐다. 바탕색은 그 하늘 픽셀 #0A0607.
// theme 출처: 포스터 원본 픽셀. 아래쪽 자주 #5E344E, 가운데 보라 #211A21, 꽃잎 분홍 #E4A4BA, 연분홍 #F7E5EC.
// 제목 서체: 포스터 DAH EXHIBITION과 2025-1 글자는 Pretendard(라틴 글자 Inter 계열) 굵은 자로 보인다. 사이트 기본 Pretendard를 800으로 쓴다. 영문 소제목은 포스터에 없어 kicker를 쓰지 않는다.
// 표지 부제는 비운다: layout offset에서 표지 부제가 1920 폭에 글자 단위로 끊긴다(렌더러 .v-hero .v-lead 왼쪽 여백 50%). 부제 내용은 첫 문단에 있다.
// 카드 links의 작품 주소가 비어 있어 링크는 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/soft-petals-poster/${n}.webp`, w, h, alt })

export default {
  id: 'soft-petals-poster',
  brand: '#EB97B4',
  theme: {
    page: '#0A0607', ink: '#FFFFFF', accent: '#E4A4BA',
    alt: '#5E344E', altInk: '#FFFFFF', altAccent: '#F7E5EC',
    deep: '#211A21', deepInk: '#FFFFFF', deepAccent: '#E4A4BA',
    band: '#E4A4BA', bandInk: '#211A21',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.02em' },
    motion: { text: 'fade', media: 'iris', stagger: 140, parallax: 0.14, dur: 1100 },
    device: 'flat',
    layout: 'offset',
    bgImage: '/case/soft-petals-poster/sky.webp', bgSize: 'cover', bgRepeat: 'no-repeat',
  },
  blocks: [
    {
      type: 'hero',
      title: '소복한 꽃잎',
      sub: "계절 테마를 반영한 25-1 전공 전시회 시각 브랜딩",
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: "계절 테마를 반영한 25-1 전공 전시회 시각 브랜딩",
      dl: [
        ['기간', '2025. 4.'],
        ['작업', '전시 포스터, 개인 프로젝트'],
        ['맡은 일', '단독 기획과 제작 100%'],
        ['도구', '어도비 일러스트레이터'],
      ],
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Key Visual',
      images: [i('full', 1697, 2400, '포스터 원본')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Typography',
      media: { photo: i('title', 2400, 2139, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'Layer',
      media: { photo: i('pile', 2400, 806, '') },
    },
    {
      type: 'split',
      title: 'Color',
      media: { photo: i('macro', 992, 702, '아래쪽 꽃잎 더미 원본 픽셀') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Illustration',
      media: { photo: i('tree', 2400, 2109, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Information',
      images: [i('org', 1489, 491, '오른쪽 위 기관 이름')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '소복한 꽃잎',
      dl: [['기간', '2025. 4.'], ['작업', '개인 프로젝트'], ['도구', '어도비 일러스트레이터']],
    },
  ],
}
