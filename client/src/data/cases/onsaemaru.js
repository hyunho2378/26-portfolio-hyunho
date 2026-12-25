// 온새마루 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/onsaemaru.pdf, 12장), projects.js 카드, 작품 폴더 onsaemaru/public/img의 실제 화면 캡처.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/onsaemaru/s/sNN.webp). 얼굴과 이름이 있는 11장(팀)은 뺐고, 표지 장의 팀 이름 줄은 가렸다.
// 서비스 주소(onsaemaru.vercel.app)는 2026. 12. 10. 503 응답이라 영상과 링크가 없다. 팀원 이름과 팀명은 넣지 않는다.
// 덱 배치: 흰 바탕에 옅은 하늘색 번짐, 왼쪽 정렬, 제목 위 파란 영문 소제목(kicker는 덱 그대로), 맺음 장만 어두운 회색(#2A2A2A).
const i = (n, w, h, alt) => ({ src: `/case/onsaemaru/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/onsaemaru/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const links = [{ label: '발표 자료 PDF', url: '/pdf/onsaemaru.pdf' }]

export default {
  id: 'onsaemaru',
  brand: '#0676E6',
  // theme 출처: 발표 PDF 픽셀 대표색(흰 바탕, 하늘색 번짐 #E1EDFD, 카드 파랑 #0676E6, 맺음 장 #2A2A2A)과 온새마루 심볼 onsaemaru-symbol-color.svg의 파랑 #046CCC.
  // 카드 파랑 #0676E6은 흰 바탕 대비 4.43이라 글자 강조는 심볼의 #046CCC를 쓴다. 제목 서체는 이전 사이트 index.html의 Pretendard Variable.
  theme: {
    page: '#FFFFFF', ink: '#111418', accent: '#046CCC',
    alt: '#E1EDFD', altInk: '#111418', altAccent: '#111418',
    deep: '#2A2A2A', deepInk: '#FFFFFF', deepAccent: '#E1EDFD',
    band: '#046CCC', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'panel',
    layout: 'left',
    motion: { text: 'fade', media: 'wipe', stagger: 100, parallax: 0.05, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/onsaemaru/icons/symbol.svg',
      title: '온새마루',
      sub: '막힌 곳은 프로그램이 찾고, 곁에는 대학생이 있습니다',
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: '강원 대학생 강사가 복지관과 상인회를 찾아가 동네 기기를 그대로 옮긴 화면으로 가르치고, 참가자가 막힌 단계를 기록해 기관에 보고합니다.',
      body: ['참가자는 재현 화면으로 5회에 걸쳐 반복 실습하고, 입력이 멈추면 도움이 단계별로 커지다가 강사 화면에 표시됩니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '서비스 디자인 팀 프로젝트, 2명'],
        ['내 역할', '공동창업자로 서비스 기획과 UX/UI 디자인'],
        ['개발', '교육 플랫폼과 키오스크 실습 시스템 설계와 배포'],
        ['수상', '2026 한림대학교 로컬 창업 아이디어톤 최우수상'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Background',
      title: '고령화는 높고, 교육 거점은 멉니다',
      body: [
        '키오스크는 늘었는데 기기마다 화면이 달라 배운 내용이 남지 않습니다. 같은 기능이 교육용 앱에서는 "지우기", 동해시청 무인민원기에서는 "정정"으로 적혀 있습니다.',
        '키오스크 주문을 해 본 강원 노인 가운데 78.8%가 불편했다고 답했습니다. 출처: 강원도민일보 보도, 2020 노인실태조사 재분석',
      ],
      images: [s(2, '강원 고령화와 교육 거점'), s(3, '키오스크 데스크 리서치')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Interview',
      title: '교육 현장에서 두 목소리를 들었습니다',
      body: ['복지관 예산 팀장을 면담하고 동해 배움터 강사 7~8명을 인터뷰했습니다.'],
      list: [
        '시니어: "몰라서 막힐 때 강사가 다 눌러버리니까 오히려 배울 기회가 없어져"',
        '디지털 교육 강사: "누가 어디서 막혔는지 볼 시간이 없어요"',
      ],
      media: { photo: i('class-photo', 1725, 1294, '') },
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION',
      title: '기관이 기수로 계약하면 대학생 강사가 찾아갑니다',
      body: ['강사 2인 1조가 복지관과 경로당, 가게를 찾아가 막힌 지점만 돕고 참가자가 끝까지 직접 누릅니다. 한 번의 수업 안에서 실습부터 보고까지 이어집니다.'],
      images: [s(4, '강사 양성에서 담당자 보고까지'), s(5, '한 번의 수업 흐름')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'Service',
      title: '멈춘 시간이 길수록 도움이\u00a0커집니다',
      body: [
        '입력이 15초 멈추면 화면 힌트가 뜨고 25초에는 다음 행동만 안내합니다. 35초가 지나면 강사 화면에 이름이\u00a0뜹니다.',
        '다른 참가자 화면에는 알림이 가지 않습니다.',
      ],
      media: { photo: i('hint15', 1200, 1335, '15초 힌트') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Dashboard',
      title: '막힌 참가자만 강사 화면에 붉게 뜹니다',
      body: ['단계별 도움이 먼저 걸러 주기 때문에 강사 2명이 15명을 봅니다.'],
      media: { photo: i('dash-zoom', 1206, 1127, '강사 화면') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Prototype',
      title: '참가자와 강사, 담당자 세 화면을 개발했습니다',
      body: ['참가자는 화면에 따라 스스로 실습하고 강사는 전원의 진행 상황을 한 화면에서 보며, 담당자 화면에는 누가 언제 어떤 활동을 했는지 기록이 남습니다.'],
      images: [s(6, '세 화면')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'VALIDATION',
      title: '대신 해 주지 않았더니 배운 사람이 혼자 운영합니다',
      body: [
        '넘버나인 미용실 6주 1:1 실증 끝에 2026년 5월 9일 6개월 유지 보수 계약을 맺었습니다.',
        '대표가 후평동 상인회 AI 교육 7회를 진행했고 상인회는 추가 교육을 요청했습니다.',
      ],
      images: [s(7, '미용실과 상인회 실증'), s(8, '경쟁 비교')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'MARKET SIZE',
      title: '3년 안에 강원 목표시장의 0.74%에 닿는 계획입니다',
      body: ['기수 400만 원 기준으로 직접원가 227만 원과 운영비 60만 원을 계획했습니다.'],
      images: [s(9, '시장 규모'), s(10, '기수 단위 원가')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Partnership',
      title: '강원에는 이미 복지관과 상인회가 있습니다',
      body: ['온새마루는 복지관과 상인회 곁에 설 사람을 지역 대학에서 길러 보냅니다.'],
      images: [s(12, '맺음 장')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '온새마루',
      body: ['강원 대학생이 찾아가 가르치고 막힌 지점을 기록하는 디지털 교육 서비스'],
      dl: [['기간', '2026'], ['팀', '2명'], ['수상', '2026 한림대학교 로컬 창업 아이디어톤 최우수상']],
      links,
    },
  ],
}
