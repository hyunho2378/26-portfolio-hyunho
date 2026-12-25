// KCEF 심포지엄 케이스 스터디 원고 v2. 출처: 발표 자료(데스크톱 04. 앵커/03. 심포지엄/KCEF_심포지엄_발표자료_주현호.pptx, 35장),
// 슬라이드는 PPTX 안 원본 장 그림(2046x1151)을 1920x1080으로 줄여 그대로 싣는다(public/case/kcef-symposium/s/sNN.webp).
// 구성은 발표 순서(표지, 문제, 청년, 시민, 사장님, 어르신, 맺음)를 따르고, 덱처럼 흰 장과 검은 장(#111111)을 번갈아 둔다.
// theme 출처: 피그마 Portfolio 파일 "KCEF 심포지엄: AI가 사람을 연결할 때" 구역(1781:3421) 흰 바탕과 #111111, 강조 파랑 #579DFF, 제목 Pretendard 900.
const s = (n, alt = '') => ({ src: `/case/kcef-symposium/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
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
    motion: { text: 'rise', media: 'wipe', stagger: 90, parallax: 0, dur: 800 },
    device: 'flat',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      title: 'AI가 사람을 연결할 때',
      sub: '2026 KCEF 심포지엄 세션 발표와 패널 토의',
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: '강원에서 만난 청년과 시민, 사장님과 어르신의 휴대폰 화면을 예로 들어 AI가 사람을 잇는 조건을 발표했습니다.',
      body: ['2026년 11월 12일 롯데월드타워 SKY31에서 열린 KCEF 심포지엄에서 세션 발표를 하고 패널 토의에 참여했습니다.'],
      dl: [
        ['일시', '2026. 11. 12.'],
        ['형태', '세션 발표와 패널 토의, 발표 자료 35장'],
        ['내 역할', '발표 원고와 발표 자료 제작, 세션 발표, 패널 토의'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Problem',
      title: '미용실 사장님과 청년은 물어볼 사람이 없었습니다',
      body: ['통계에서는 13~29세 청년의 17~21%가 외롭다고 답했고, 발표는 AI를 쓰는 사람도 결국 사람과 이어져야 한다는 문장으로 열었습니다.'],
      images: [s(2), s(3), s(4)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Youth',
      title: '진로를 고민하는 청년은 사주와 AI에 먼저 물었습니다',
      body: ['43명 중 15명이 진로와 입시, 취업을 가장 큰 고민으로 꼽았고 사람에게 이야기한 청년은 9명이었습니다.'],
      images: [s(6), s(7), s(8), s(9)],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Gangneung Pay',
      title: '강릉페이 환불을 4명 중 3명이 못 찾았습니다',
      body: ['환불 메뉴는 큰 글씨 모드에서만 보였고, 팀은 첫 화면에 잔액과 충전, 환불을 모은 앱을 만들었습니다.'],
      images: [s(12), s(13), s(14), s(15)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Hair Salon',
      title: '30년 경력의 미용사는 새 손님을 맞지 못했습니다',
      body: ['손님은 8개 질문에 답하고 AI 시술 사진을 고르며, 사장님은 손님이 고른 사진을 보고 상담합니다.'],
      images: [s(18), s(19), s(20), s(21), s(22), s(25)],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Kiosk',
      title: '어르신은 키오스크 앞에서 버튼을 누르지 못했습니다',
      body: ['동해 시청 키오스크를 연습 화면으로 옮겼고, 후평동 상인회 AI 교육이 끝나자 추가 교육 요청이 왔습니다.'],
      images: [s(27), s(28), s(29), s(30)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Key Message',
      title: '현장에서 사람을 먼저 만나야 AI도 사람을 이을 수 있었습니다',
      body: ['대학생 강사가 복지관과 경로당을 찾아 어르신의 스마트폰을 함께 연습하는 모델로 발표를 맺었습니다.'],
      images: [s(32), s(33), s(34)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'AI가 사람을 연결할 때',
      body: ['2026 KCEF 심포지엄 세션 발표와 패널 토의'],
      dl: [['일시', '2026. 11. 12.'], ['장소', '롯데월드타워 SKY31'], ['발표 자료', '35장']],
      links,
    },
  ],
}
