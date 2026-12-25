// 넘버나인(N°9) 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/numer9.pdf, 18장), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/numer9/s/sNN.webp). 사장님 이름이 적힌 4장은 뺐고, 표지 장의 팀원 이름은 가렸다.
// 덱 배치: 미색 바탕(#FAFAF9)과 검은 장(#141416)을 섞고 왼쪽 정렬, 제목 위 영문 소제목(kicker는 덱 그대로), 네이버 초록 강조.
// 영상: 공개 서비스(numer9-ai-service.vercel.app)를 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.). 팀원 이름과 사장님 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/numer9/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/numer9/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/numer9/v/${n}.webp`, video: `/case/numer9/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [
  { label: 'AI 진단 서비스', url: 'https://numer9-ai-service.vercel.app/' },
  { label: '네이버 플레이스', url: 'https://naver.me/xslKlF1g' },
  { label: '프로젝트 소개 사이트', url: 'https://numer9-personal-ai.vercel.app/' },
  { label: '우수사례 영상', url: 'https://youtu.be/DbnbmvSZWVA?si=nSyvv2ilUPCZVtku' },
]

export default {
  id: 'numer9',
  brand: '#04C45C',
  // theme 출처: 발표 PDF 픽셀 대표색(미색 바탕 #FAFAF9, 검은 장 #141416, 초록 #02C75A)과 공개 서비스 CSS(네이버 초록 #03C75A, 진한 초록 #128104),
  // 로고 numer9-ai-service.vercel.app/images/icons/logo.svg. 초록 #03C75A는 미색 바탕 위 글자 대비가 모자라 글자 강조는 #128104, 검은 장 강조는 #03C75A.
  theme: {
    page: '#FAFAF9', ink: '#141416', accent: '#128104',
    alt: '#03C75A', altInk: '#141416', altAccent: '#141416',
    deep: '#141416', deepInk: '#FFFFFF', deepAccent: '#03C75A',
    band: '#141416', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'bezel',
    layout: 'left',
    motion: { text: 'slide', media: 'rise', stagger: 100, parallax: 0.06, dur: 800 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/numer9/icons/logo.svg',
      logoTitle: true,
      title: 'N°9',
      sub: '디지털이 막막한 1인 미용실 사장님과 시술을 망설이는 손님 사이의 AI 무간섭 서비스',
      screen: s(1, '발표 표지'),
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
      type: 'gallery',
      kicker: 'BACKGROUND',
      title: '후평동 상인회의 요청으로 프로젝트를 시작했습니다',
      body: ['디지털 전환이 빨라질수록 시니어 소상공인은 손님을 맞는 길에서 멀어졌습니다.'],
      images: [s(2, '왜 후평동인가'), s(3, '시니어 소상공인 데스크 리서치')],
      cols: 2,
    },
    {
      type: 'split',
      kicker: 'FIELD RESEARCH',
      title: '손님이 매장을 찾을 길이 없었습니다',
      body: ['네이버 플레이스의 예약과 톡톡 문의, 스마트콜이 모두 꺼져 있었고 3월 한 달 플레이스 유입은 75회였습니다.'],
      list: [
        '사장님은 모든 예약을 전화로만 받았습니다.',
        '젊은 손님은 전화로 문의하지 않았습니다.',
        '손님은 최신 시술 이름으로 검색했지만 가격표에는 옛 이름만 있었습니다.',
      ],
      media: { phone: i('naver-before', 655, 1493, '개선 전 네이버 플레이스') },
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION ARCHITECTURE',
      title: '오프라인과 네이버, AI에서 해결 방법을 설계했습니다',
      body: ['손님이 오지 않는 이유를 채널 부재와 콘텐츠 노후, 결정 정보 부재로 나누고 오프라인 자산과 네이버 생태계, 자체 AI 서비스로 풀었습니다.'],
      images: [s(5, '손님이 오지 않는 이유'), s(6, '해결 설계')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Strategy',
      title: '오프라인 자산을 디지털 진입로로 만들었습니다',
      body: ['명함에 네이버 QR을 넣어 매장 리뷰 페이지로 바로 잇고, 가격표에는 남성 시술과 최신 시술 이름을 정리해 넣었습니다.'],
      images: [s(7, '명함과 가격표 리뉴얼')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'LAYER 02 / NAVER ECOSYSTEM',
      title: '플레이스와 톡톡이 사장님 대신 손님을 맞습니다',
      body: ['스마트콜은 4월 15일에 켜고 네이버 예약은 5월 9일에 열었습니다. 톡톡은 응답 시간을 0분으로 맞추고 매장 소개와 AI 진단 링크를 바로 보냅니다.'],
      images: [s(8, '네이버 플레이스 개선 전후'), s(9, '톡톡 자동 응답')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'LAYER 03 / AI INTEGRATION',
      title: '손님은 질문에 차례로 답합니다',
      body: ['성별과 나이, 모발 길이와 굵기, 고민과 원하는 분위기를 고르면 AI가 50종 시술 카드에서 맞는 시술을 고릅니다.'],
      media: { phone: v('quiz', '시작부터 질문 답하기까지, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      kicker: 'Service',
      title: '사장님은 손님이 보여 준 이미지로 시술합니다',
      body: ['결과 화면에는 추천 시술 이미지와 설명이 뜨고, 이미지로 저장하거나 네이버 예약으로 바로 넘어갑니다.', '사장님은 최신 시술 이름을 몰라도 손님이 보여 준 사진으로 상담합니다.'],
      media: { phone: v('result', '추천 시술 결과 화면, 실제 서비스 녹화') },
    },
    {
      type: 'gallery',
      kicker: 'ANALYTICS DASHBOARD',
      title: '손님 답변은 사장님 통계 화면에 쌓입니다',
      body: ['답변할 때마다 저장되어 사장님이 추천 시술 순위와 손님이 자주 고른 고민을 직접 봅니다.'],
      images: [s(10, 'AI 진단 흐름'), s(12, '분석 대시보드'), s(13, 'AI 시스템 구성')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Result',
      title: '네이버 예약을 켠 지 12시간 만에 새 손님이 왔습니다',
      body: ['플레이스 유입은 3월 75회에서 5월 511회로 늘었고, 기존 단골을 빼면 0명이던 남성 손님이 생겼습니다. 2026년 5월 9일 사장님과 6개월 유지 보수 계약을 맺었습니다.'],
      images: [s(14, '활성화 뒤 지표')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'COLLABORATION JOURNEY',
      title: '사장님이 이제 직접 네이버 예약을 받습니다',
      body: ['예약 확정과 예약 취소, 시간대 막기를 화면 단계별 매뉴얼로 만들어 5주 차에 전했습니다.'],
      images: [s(15, '전국 시니어 자영업자 확장'), s(16, '협업 과정과 매뉴얼')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'VOICE OF CUSTOMER',
      title: '사장님이 직접 전하는 변화',
      body: ['4월 8일에는 "네이버 예약을 받지를 못했단 말이야"라고 했던 사장님이 5월 13일에는 이렇게 말했습니다.'],
      list: ['진짜 신규 손님들도 오시고, 내가 직접 네이버 예약 받아'],
      media: { photo: i('owner', 1075, 1052, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Key Takeaway',
      title: '사장님은 이제 사진 한 장으로 손님을 맞이합니다',
      images: [s(18, '맺음 장')],
      cols: 1,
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
