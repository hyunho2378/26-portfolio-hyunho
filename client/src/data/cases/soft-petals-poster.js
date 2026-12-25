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
      sub: '',
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: '분홍 꽃잎이 바닥에 소복이 쌓이고 흩날리는 장면으로 25-1 전공 전시회의 계절감을 그렸습니다.',
      body: ['2025년 6월 3일부터 5일까지 Campus Life Center에서 열린 디지털인문예술전공 전시회의 포스터입니다. 혼자 기획하고 일러스트레이터로 그렸습니다.'],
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
      kicker: 'Key Visual',
      title: '꽃잎은 위에서 아래로 떨어지며 쌓입니다',
      body: ['위쪽 나무와 아래쪽 꽃잎 더미 사이에 전시 정보를 두어 위에서 아래로 꽃잎이 떨어지는 흐름을 만들었습니다.'],
      images: [i('full', 1697, 2400, '포스터 원본')],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'Typography',
      title: '전시 이름은 꽃잎 사이 빈 하늘에 놓았습니다',
      body: ['어두운 보라색 하늘에 흰 글자로 전시 이름과 날짜, 장소를 올려 꽃잎 사이에서도 먼저 읽히게 했습니다.'],
      media: { photo: i('title', 2400, 2139, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Layer',
      title: '바닥에는 분홍 꽃잎을 겹겹이 쌓았습니다',
      body: ['크기와 색이 다른 꽃잎 조각을 겹쳐 화면 아래를 채워 꽃잎이 소복이 쌓인 모습을 만들었습니다.'],
      media: { photo: i('pile', 2400, 806, '') },
    },
    {
      type: 'split',
      kicker: 'Color',
      title: '꽃잎 조각은 진분홍부터 연분홍까지 섞었습니다',
      body: ['원본 픽셀 그대로 확대하면 가늘고 긴 조각이 진분홍과 연분홍, 어두운 자주로 번갈아 겹쳐 있습니다.'],
      media: { photo: i('macro', 992, 702, '아래쪽 꽃잎 더미 원본 픽셀') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Illustration',
      title: '나무 일러스트를 넓혀 꽃잎을 흩날렸습니다',
      body: ['왼쪽 위 나무를 화면 끝까지 넓히고 작은 조각을 빈 하늘에 흩뿌려 실제 꽃잎이 날리는 듯한 장면을 만들었습니다.'],
      media: { photo: i('tree', 2400, 2109, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Information',
      title: '기관 이름은 오른쪽 위에 가늘게 적었습니다',
      body: ['HUSS X 디지털인문예술과 SW 중심대학사업단, 디지털인문학연구소를 가는 글씨로 오른쪽 위 구석에 모아 꽃잎 장면을 가리지 않게 했습니다.'],
      images: [i('org', 1489, 491, '오른쪽 위 기관 이름')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '소복한 꽃잎',
      body: ['계절감을 살린 꽃잎 일러스트로 2025년 1학기 전공 전시회를 알렸습니다.'],
      dl: [['기간', '2025. 4.'], ['작업', '개인 프로젝트'], ['도구', '어도비 일러스트레이터']],
    },
  ],
}
