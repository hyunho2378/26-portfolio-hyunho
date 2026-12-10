// KCEF 심포지엄 케이스 스터디 원고 v1. 출처: 발표 자료 PDF(public/pdf/kcef-symposium.pdf, 35쪽), projects.js 카드,
// 온새마루 케이스 스터디 public/img(키오스크 연습 화면, 상인회 교육 사진, 넘버나인 현장 사진).
// 강연 구조: 무엇을 말했는지와 발표 화면, 현장 자료. 생성 인물 그림이 들어간 쪽과 수상 쪽은 쓰지 않는다.
// theme 출처: 피그마 Portfolio 파일 "KCEF 심포지엄: AI가 사람을 연결할 때" 구역(1781:3421) 35장 채우기(흰 바탕 17장, 어두운 바탕 #111111 11장,
// 강조 파랑 #579DFF, 글자 #111111). 제목 글꼴은 표지 제목에 쓴 Pretendard 900. 파랑은 흰 바탕 위 대비가 2.74라 파랑 장(bg alt) 바탕에만 쓴다. 로고는 없다.
const i = (n, w, h, alt) => ({ src: `/case/kcef-symposium/${n}.webp`, w, h, alt })
const links = [{ label: '발표 자료 PDF', url: '/pdf/kcef-symposium.pdf' }]

export default {
  id: 'kcef-symposium',
  brand: '#3783D3',
  theme: {
    page: '#FFFFFF', ink: '#111111', accent: '#111111',
    alt: '#579DFF', altInk: '#111111', altAccent: '#111111',
    deep: '#111111', deepInk: '#FFFFFF', deepAccent: '#579DFF',
    band: '#579DFF', bandInk: '#111111',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 900, titleTrack: '-0.03em' },
    motion: { text: 'rise', media: 'fade', stagger: 100, parallax: 0.08, dur: 800 },
    device: 'panel',
  },
  blocks: [
    {
      type: 'hero',
      title: 'AI가 사람을 연결할 때',
      sub: '2026 KCEF 심포지엄 세션 발표와 패널 토의',
      screen: i('gp-refund', 1291, 1300, ''),
    },
    {
      type: 'lead',
      lead: '강원에서 만난 시민과 사장님, 어르신의 휴대폰 화면을 예로 들어 AI가 사람을 잇는 조건을 발표했습니다.',
      body: ['2026년 11월 12일 롯데월드타워 SKY31에서 열린 KCEF 심포지엄에서 세션 발표를 하고 패널 토의에 참여했습니다.'],
      dl: [
        ['일시', '2026. 11. 12.'],
        ['형태', '세션 발표와 패널 토의'],
        ['내 역할', '발표 원고와 발표 자료 제작, 세션 발표, 패널 토의'],
      ],
      links,
    },
    {
      type: 'chapter',
      bg: 'alt',
      title: '발표는 청년 43명의 진로 고민에서 시작했습니다',
      body: ['43명 중 15명이 진로와 입시, 취업을 가장 큰 고민으로 꼽았습니다.', '사주와 AI 운세에 기댄 청년은 11명이었고 사람에게 이야기한 청년은 9명이었습니다.'],
    },
    {
      type: 'split',
      title: '강릉페이 환불을 4명 중 3명이 못 찾았습니다',
      body: ['환불 메뉴는 큰 글씨 모드에서만 보였고, 한 이용자는 "계산기 앞에서 하려니까 민망했었습니다."라고 말했습니다.'],
      media: { screen: i('gp-observe', 2400, 918, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '첫 화면에 잔액과 충전, 환불을 모았습니다',
      body: ['인터뷰와 관찰에서 찾은 문제를 고쳐 iOS와 안드로이드에서 직접 누르는 앱으로 만들었습니다.'],
      media: { screen: i('gp-app', 1736, 1796, '') },
    },
    {
      type: 'chapter',
      title: '30년 경력의 미용사는 새 손님을 맞지 못했습니다',
      body: ['춘천 후평동에서 혼자 미용실을 운영하는 사장님은 예약을 전화로만 받았고, 요즘 손님이 말하는 스타일 이름을 몰라 사진이 있어야 시술 방향을 정했습니다.'],
      img: i('n9-salon', 2000, 1500, ''),
    },
    {
      type: 'gallery',
      title: '손님은 8개 질문에 답하고 AI 시술 사진을 고릅니다',
      body: ['손님이 고른 사진을 사장님이 보고 상담하며, 손님은 사진을 고른 화면에서 바로 네이버 예약으로 넘어갑니다.'],
      images: [i('n9-flow', 2400, 750, '질문부터 예약까지 이어지는 손님 화면')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'alt',
      title: '동해 시청 키오스크를 연습 화면으로 옮겼습니다',
      body: ['어르신은 교육을 받고도 혼자 서면 다시 멈췄고, 강사는 7~8명을 혼자 보며 버튼을 대신 눌렀습니다.'],
      list: ['증명 발급 메뉴 9종을 실제와 같은 배치로', '오래 멈추면 버튼 위치를 알려 주고 그래도 막히면 강사 호출'],
      media: { screen: i('kiosk-dash', 2400, 1350, '') },
    },
    {
      type: 'gallery',
      title: '상인회 AI 교육이 끝나자 추가 교육 요청이 왔습니다',
      body: ['교육은 7회 진행했고 회차마다 14~15명이 참여했습니다.'],
      images: [
        i('merchant-practice', 2000, 1126, '교육 실습 현장'),
        i('merchant-class', 2000, 1126, '교육 강의 현장'),
      ],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'dark',
      statement: true,
      lead: '현장에서 사람을 먼저 만나야 AI도 사람을 이을 수 있었습니다.',
      body: ['발표는 사용자가 일을 끝냈는지와 사람이 실제로 만났는지, 배운 분이 혼자 해내는지를 보겠다는 기준으로 맺었습니다.'],
    },
    {
      type: 'credits',
      title: 'AI가 사람을 연결할 때',
      body: ['2026 KCEF 심포지엄 세션 발표와 패널 토의'],
      dl: [['일시', '2026. 11. 12.'], ['장소', '롯데월드타워 SKY31'], ['발표 자료', '35쪽']],
      links,
    },
  ],
}
