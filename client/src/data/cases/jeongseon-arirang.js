// 어여우라지 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/jeongseon-arirang.pdf, 28장) 원본 장을 덱 순서대로 싣고(public/case/jeongseon-arirang/s/sNN.webp, 1920x1080),
// 배포 프로토타입(jeongseon-arirang.vercel.app)을 390 폭과 1440 폭에서 직접 조작하며 녹화(2026. 12. 11., v/rec-*), 정선 현장 사진(2026. 10.).
// 배치는 덱을 따른다: 흰 바탕, 왼쪽 정렬, 덱의 영문 머리말(kicker), 문제 정의와 맺음 장의 검은 면(#1A1A1A). 표지 그림은 덱 표지의 항공 사진 오른쪽을 잘랐다(글자와 팀원 이름 제외), 로고는 정선아리랑체 글자를 강조색으로 짰다.
// 빼는 장: 퍼소나 얼굴(9장), 팀 소개(27장), 현장 인터뷰 사진(4장), 가격과 시장 규모(25~26장). 팀원 이름과 팀명은 넣지 않는다.
// theme 출처: 덱 강조 파랑 #008CD6(머리말과 띠), 검은 장 #1A1A1A, 본문 글자 #111111. 글자 대비 때문에 머리말과 숫자는 배포 사이트 강조 글자 #006AA6. 덱 장 제목은 Pretendard 700, 표지 로고는 정선아리랑체(정선군 무료 배포)로 짠 글자 그림.
const s = (n, alt = '') => ({ src: `/case/jeongseon-arirang/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const i = (n, w, h, alt) => ({ src: `/case/jeongseon-arirang/${n}.webp`, w, h, alt })
const v = (n, alt, w = 780, h = 1688) => ({ src: `/case/jeongseon-arirang/v/${n}.webp`, video: `/case/jeongseon-arirang/v/${n}.mp4`, w, h, alt })
const links = [{ label: '프로토타입', url: 'https://jeongseon-arirang.vercel.app' }]

export default {
  id: 'jeongseon-arirang',
  brand: '#008CD6',
  theme: {
    page: '#FFFFFF', ink: '#111111', accent: '#006AA6',
    alt: '#E9F2FA', altInk: '#0F1E2C', altAccent: '#006AA6',
    deep: '#1A1A1A', deepInk: '#FFFFFF', deepAccent: '#7CC4EE',
    band: '#006AA6', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'bare',
    layout: 'left',
    motion: { text: 'blur', media: 'curtain', stagger: 110, parallax: 0.1, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/jeongseon-arirang/icons/wordmark.png',
      logoTitle: true,
      title: '어여우라지',
      sub: "노래 속 장소마다 열리는 가사와, 질문 하나로 짜 주는 하루 일정",
      cover: { src: '/case/jeongseon-arirang/s/kv.webp', w: 2200, h: 1240, alt: '' },
    },
    {
      type: 'lead',
      lead: "정선아리랑은 강원 무형유산 제1호인데 2030에게는 이름으로만 남아 있습니다. 노래 속 장소마다 NFC 스티커를 붙여 휴대폰을 대면 그 자리의 가사가 열리고, 질문 하나로 하루 일정까지 짜 주는 여행 안내 서비스를 설계했습니다.",
      dl: [
        ['기간', '2026. 10.'],
        ['형태', '지역 길과 문학적 가치(캡스톤 디자인) 수업 팀 프로젝트, 4명'],
        ['내 역할', '서비스 기획과 UX 디자인, 챗봇과 NFC 화면 개발'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Background',
      title: '정선 미방문 30명 중 28명은 정선을 여행지로 잘\u00a0모릅니다',
      images: [s(2), s(3)],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'PROBLEM 02',
      media: { screen: s(5) },
    },
    {
      type: 'gallery',
      images: [s(6), s(7)],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Why Now',
      media: { screen: s(8) },
    },
    {
      type: 'gallery',
      kicker: 'Customer Journey Map',
      title: '지은 씨는 정선을 후보에서 지우고 와서도 아리랑을\u00a0지나칩니다',
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(11)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Solution',
      title: '물으면 나오는 하루와 노래 속 장소 NFC로 두 문제를\u00a0풉니다',
      images: [s(12), s(13)],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Planning Flow',
      media: { phone: v('rec-plan', '하루 일정 짜기, 배포 프로토타입 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Heritage NFC Flow',
      media: { phone: v('rec-nfc', '아리랑박물관 태그, 배포 프로토타입 녹화') },
    },
    {
      type: 'split',
      title: 'Sound',
      media: { phone: v('rec-park', '아라리공원 태그, 배포 프로토타입 녹화') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(18), s(19)],
      cols: 2,
    },
    {
      type: 'gallery',
      title: 'Sticker',
      cols: 3,
      images: [
        i('place-museum', 1600, 1200, '아리랑박물관'),
        i('place-ararichon', 1045, 784, '아라리촌'),
        i('place-market', 1206, 904, '정선아리랑시장'),
      ],
    },
    {
      type: 'gallery',
      title: 'Prototype',
      images: [v('rec-demo', '시연 화면, 배포 프로토타입 1440 폭 녹화', 1920, 1200)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Instagram Marketing',
      title: '댓글 하나로 정선을 모르던 2030을 사이트까지\u00a0데려옵니다',
      images: [s(14), s(15)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(22), s(23)],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Business Model',
      media: { screen: s(24) },
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(28)],
      cols: 1,
    },
    {
      type: 'credits',
      title: '어여우라지',
      dl: [['과목', '지역 길과 문학적 가치(캡스톤 디자인)'], ['기간', '2026. 10.'], ['팀', '4명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/jeongseon-arirang.pdf' }],
    },
  ],
}
