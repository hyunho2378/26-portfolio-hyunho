// Volume Up! 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/volume-up.pdf, 16장) 원본 장을 덱 순서(배경, 문제, 현장 조사, 해결안, 검증, 모델)대로 싣고(public/case/volume-up/s/sNN.webp, 1920x1080),
// 현장 인터뷰 원문은 강원디자인전람회 판넬 원고(춘천_청소년도서관_A1_v8_텍스트원고.md), A1 판넬 원본 JPG(panel.webp).
// 배치는 덱을 따른다: 표지는 덱 1장(어둡게 누른 2층 사진 위 Gasoek One 로고, 오른쪽 위 팀 이름은 지움) 그대로, 본문은 흰 바탕 왼쪽 정렬과 덱의 영문 머리말(kicker), 해결안 장은 덱 파랑(#009FE3) 면, 맺음 장은 덱의 검은 장(#1A1A1A).
// 빼는 장: 얼굴이 보이는 현장 인터뷰 사진 장(4장), 덱 7장(표지와 같은 사진), 팀 이름이 있는 마지막 장(16장). 팀명과 팀원 이름, 행사 이름은 넣지 않는다.
// theme 출처: 피그마 Portfolio 파일 발표 덱 표지(429:7993)와 마지막 쪽(429:8523): 로고 Gasoek One 400과 색 #009FE3, 쪽 제목 Pretendard 700과 글자 #1A1A1A. 바탕 #FFFFFF와 검은 장 #1A1A1A는 발표 PDF 픽셀. 흰 바탕 머리말은 대비 때문에 #141414.
const s = (n, alt = '') => ({ src: `/case/volume-up/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const i = (n, w, h, alt) => ({ src: `/case/volume-up/${n}.webp`, w, h, alt })
const links = [{ label: '발표 자료 PDF', url: '/pdf/volume-up.pdf' }]

export default {
  id: 'volume-up',
  brand: '#009FE3',
  theme: {
    page: '#FFFFFF', ink: '#1A1A1A', accent: '#141414',
    alt: '#009FE3', altInk: '#141414', altAccent: '#141414',
    deep: '#1A1A1A', deepInk: '#FFFFFF', deepAccent: '#009FE3',
    band: '#009FE3', bandInk: '#141414',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'bare',
    layout: 'left',
    motion: { text: 'slide', media: 'side', stagger: 90, parallax: 0.1, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logoTitle: true,
      title: 'Volume Up!',
      sub: "청소년이 직접 만드는 도서관, 학교와 잇는 공공 서비스 디자인",
      cover: s(1, ''),
    },
    {
      type: 'lead',
      lead: "청소년이 직접 만드는 도서관, 학교와 잇는 공공 서비스 디자인",
      dl: [
        ['기간', '2026. 6.~7.'],
        ['형태', '팀 프로젝트, 6명'],
      ],
      links,
    },
    {
      type: 'split',
      kicker: 'Background',
      title: '도서관마저 청소년을 놓치고\u00a0있습니다',
      media: { screen: s(2) },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Problem Statement',
      title: '머물 공간도, 올 이유도, 목소리 낼 곳도\u00a0없습니다',
      media: { screen: s(3) },
    },
    {
      type: 'voices',
      title: 'Field Research',
      quotes: [
        ['남는 시간에 카페나 학원에 가요. 도서관은 자유롭게 행동할 수 있는 공간이 부족해요', '고등학생, 번화가 인터뷰'],
        ['저는 청소년 도서관이라는게 있는 줄도 몰랐어요', '중학생, 번화가 인터뷰'],
        ['아이들의 취향이 중요한데 어른들이 책을 놓으니까 안 오지', '도서관 매점 직원'],
      ],
    },
    {
      type: 'gallery',
      images: [s(5), s(6)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(8)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'Solution 02 / Governance',
      title: '어른이 정하던 도서관을 청소년이 직접\u00a0운영합니다',
      media: { screen: s(9) },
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
      title: 'Validation',
      media: { screen: s(11) },
    },
    {
      type: 'voices',
      quotes: [
        ['어른들이 ‘청소년 공간\'이라고 만들어 놓은 곳은 촌스러워서 안가는데, 직접 공간을 감성적으로 꾸밀 수 있다면 좋을 거 같아요.', '운영위원회 안, 재방문 인터뷰'],
        ['그런 공간이 생기면 비싼 돈 내고 만화 카페나 피씨방 안 가고 도서관에 갈 거 같고, 친구들과 모일 때도 먼저 고려할 거 같아요.', '대화 공간 안, 재방문 인터뷰'],
      ],
    },
    {
      type: 'gallery',
      images: [s(12)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(13), s(14)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(15)],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Panel',
      media: { photo: i('panel', 1695, 2400, 'A1 판넬, 조망도와 장면은 AI 렌더') },
    },
    {
      type: 'credits',
      title: 'Volume Up!',
      dl: [['형태', '팀 프로젝트, 6명'], ['기간', '2026. 6.~7.'], ['출품', '제5회 강원디자인전람회']],
      links,
    },
  ],
}
