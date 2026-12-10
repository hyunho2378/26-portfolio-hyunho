// 넘버나인(N°9) 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/numer9.pdf, 18쪽), 공개 서비스 numer9-ai-service.vercel.app 캡처(2026. 12. 10.).
// 팀원 이름과 사장님 이름은 넣지 않는다. 사장님 개인 전화번호와 매장 주소는 그림에서 흐리게 처리했다.
const i = (n, w, h, alt) => ({ src: `/case/numer9/${n}.webp`, w, h, alt })
const L = [780, 1688]
const links = [
  { label: 'AI 진단 서비스', url: 'https://numer9-ai-service.vercel.app/' },
  { label: '네이버 플레이스', url: 'https://naver.me/xslKlF1g' },
  { label: '프로젝트 소개 사이트', url: 'https://numer9-personal-ai.vercel.app/' },
  { label: '우수사례 영상', url: 'https://youtu.be/DbnbmvSZWVA?si=nSyvv2ilUPCZVtku' },
]

export default {
  id: 'numer9',
  brand: '#04C45C',
  // theme 출처: 공개 서비스 numer9-ai-service.vercel.app의 CSS와 번들 색(네이버 초록 #03C75A, 옅은 초록 #F0FDF5, 진한 초록 #128104),
  // 로고 numer9-ai-service.vercel.app/images/icons/logo.svg(N°9, 글자색 #231815). 제목 서체는 서비스 index.html의 Pretendard Variable. 원본 주 바탕이 흰색이라 bg:'alt' 3곳에 초록을 깐다.
  theme: {
    page: '#FFFFFF', ink: '#231815', accent: '#128104',
    alt: '#03C75A', altInk: '#231815', altAccent: '#231815',
    deep: '#231815', deepInk: '#FFFFFF', deepAccent: '#03C75A',
    band: '#03C75A', bandInk: '#231815',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'flat',
    motion: { text: 'slide', media: 'rise', stagger: 100, parallax: 0.06, dur: 800 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/numer9/icons/logo.svg',
      logoTitle: true,
      title: 'N°9',
      sub: '춘천 후평동 1인 미용실에 놓은 AI 무간섭 서비스',
      cover: i('salon', 2000, 1500, '넘버나인 미용실에서 AI 진단을 시험하는 장면'),
    },
    {
      type: 'lead',
      lead: '디지털이 낯선 64세 1인 미용실 사장님과 시술을 정하기 어려운 손님 사이에 사장님이 손대지 않아도 돌아가는 예약과 진단 서비스를 놓았습니다.',
      body: [
        '후평동 상인회가 한림대학교에 도움을 요청했고, 학교가 현장에 보낸 6개 팀 가운데 우리 팀이 넘버나인 미용실을 맡았습니다.',
        '사장님이 배울 수 있는 일은 직접 하고 어려운 일은 저절로 돌아가게 나눴습니다.',
      ],
      dl: [
        ['기간', '2026. 3.~2026. 6.'],
        ['형태', '서비스 디자인 팀 프로젝트, 4명'],
        ['내 역할', 'PM과 서비스 디자인, 프런트엔드 개발'],
        ['기여', 'UX 리서치 25%와 서비스 디자인 90%, 프런트엔드 100%'],
      ],
      links,
    },
    {
      type: 'split',
      title: '손님이 매장을 찾을 길이 없었습니다',
      body: ['네이버 플레이스의 예약과 톡톡 문의, 스마트콜이 모두 꺼져 있었고 3월 한 달 플레이스 유입은 75회였습니다.'],
      list: [
        '사장님은 모든 예약을 전화로만 받았습니다.',
        '젊은 손님은 전화로 문의하지 않았습니다.',
        '손님은 최신 시술 이름으로 검색했지만 가격표에는 옛 이름만 있었습니다.',
      ],
      media: { phone: i('naver-before', 655, 1493, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '가격표를 손님이 찾는 시술 이름으로 다시 썼습니다',
      body: ['남자 머리와 최신 시술 이름을 넣어 시술 갈래별로 나누고 상담이 필요한 시술을 따로 표시했습니다.'],
      media: { pair: [i('price-before', 658, 1493, '개선 전 가격'), i('price-after', 666, 1493, '개선 후 가격')], labels: ['개선 전 가격', '개선 후 가격'] },
    },
    {
      type: 'split',
      title: '플레이스와 톡톡이 사장님 대신 손님을 맞습니다',
      body: ['스마트콜은 4월 15일에 켜고 네이버 예약은 5월 9일에 열었습니다. 톡톡은 응답 시간을 0분으로 맞추고 매장 소개와 AI 진단 링크를 바로 보냅니다.'],
      media: { pair: [i('naver-after', 664, 1493, ''), i('talk', 690, 1535, '')], labels: ['예약을 켠 플레이스', '톡톡 자동 응답'] },
    },
    {
      type: 'band',
      tone: 'dark',
      title: '손님은 8개 질문에 답하고 맞춤 시술을 받습니다',
      body: [
        '나이와 모발 상태, 원하는 분위기를 고르면 AI가 50종 시술 카드에서 맞는 시술을 골라 이미지와 함께 보여 줍니다.',
      ],
      phones: [
        i('live-home', ...L, '진단 시작'),
        i('live-q1', ...L, '성별'),
        i('live-q4', ...L, '모발 굵기와 양'),
        i('live-q7', ...L, '가장 큰 고민'),
        i('result', 864, 1770, '추천 시술과 예약'),
      ],
      links: [links[0]],
    },
    {
      type: 'gallery',
      title: '사장님은 손님이 보여 준 이미지로 시술합니다',
      body: ['손님이 결과 화면을 보여 주면 사장님은 최신 시술 이름을 몰라도 바로 시술합니다.'],
      cols: 1,
      full: true,
      images: [i('fig-ai-flow', 2400, 360, '손님과 사장님 사이의 AI 진단 흐름')],
    },
    {
      type: 'split',
      title: '손님 답변은 사장님 통계 화면에 쌓입니다',
      body: ['답변할 때마다 저장되어 사장님이 추천 시술 순위와 손님이 자주 고른 고민을 직접 봅니다.'],
      media: { photo: i('dashboard', 860, 890, '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '예약 확정은 사장님이 직접\u00a0누릅니다',
      body: ['예약 확정과 예약 취소, 시간대 막기를 화면 단계별 매뉴얼로 만들어 5주 차에 전했습니다.'],
      cols: 1,
      full: true,
      images: [i('manual', 1810, 900, '네이버 예약 매뉴얼')],
    },
    {
      type: 'list',
      title: '네이버 예약을 켠 뒤 새 손님이 왔습니다',
      items: [
        { k: '플레이스 유입', t: '3월 75회에서 5월 511회로 늘었고 7월까지 누적 849회입니다.' },
        { k: '네이버 예약', t: '예약을 연 지 12시간 만에 첫 예약이 들어왔고 9월 29일까지 신규 예약은 15건입니다.' },
        { k: 'AI 맞춤 서비스', t: '손님이 모두 118회 이용했습니다.' },
        { k: '신규 남성 손님', t: '기존 단골을 빼면 0명이던 남성 손님이 17명이 됐습니다.' },
        { k: '유지 보수 계약', t: '2026년 5월 9일 사장님과 6개월 유지 보수 계약을 맺었습니다.' },
      ],
    },
    {
      type: 'split',
      bg: 'alt',
      title: '사장님이 이제 직접 네이버 예약을 받습니다',
      body: ['4월 8일에는 "네이버 예약을 받지를 못했단 말이야"라고 했던 사장님이 5월 13일에는 이렇게 말했습니다.'],
      list: ['진짜 신규 손님들도 오시고, 내가 직접 네이버 예약 받아'],
      media: { photo: i('owner', 1075, 1052, '') },
    },
    {
      type: 'credits',
      title: 'N°9',
      body: ['춘천 후평동 1인 미용실에 놓은 AI 무간섭 서비스'],
      dl: [['기간', '2026. 3.~2026. 6.'], ['팀', '4명'], ['현장', '후평동 상인회 요청 프로젝트']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/numer9.pdf' }],
    },
  ],
}
