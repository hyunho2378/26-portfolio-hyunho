// 온새마루 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/onsaemaru.pdf, 12쪽), 이전 원고(03. 케이스 스터디/_원고/07_온새마루.md),
// 작품 폴더 onsaemaru/public/img의 실제 화면 캡처. 서비스 주소(onsaemaru.vercel.app)는 2026. 12. 10. 503 응답이라 링크에서 뺐다. 팀원 이름과 팀명은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/onsaemaru/${n}.webp`, w, h, alt })

export default {
  id: 'onsaemaru',
  brand: '#0676E6',
  // theme 출처: 이전 케이스 스터디 사이트(03. 케이스 스터디/onsaemaru) src/index.css(글자 #111418, 어두운 면 #121417, 노랑 #F7C948)와
  // 온새마루 심볼 onsaemaru-symbol-color.svg의 파랑 #046CCC와 옅은 파랑 #E9F4FE. 카드 파랑 #0676E6은 흰 바탕 대비 4.43이라 심볼의 #046CCC를 쓴다.
  // 제목 서체는 사이트 index.html의 Pretendard Variable. 원본 주 바탕이 흰색이라 bg:'alt' 3곳에 파랑을 깐다.
  theme: {
    page: '#FFFFFF', ink: '#111418', accent: '#046CCC',
    alt: '#046CCC', altInk: '#FFFFFF', altAccent: '#E9F4FE',
    deep: '#121417', deepInk: '#FFFFFF', deepAccent: '#F7C948',
    band: '#046CCC', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'panel',
    motion: { text: 'fade', media: 'wipe', stagger: 100, parallax: 0.05, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/onsaemaru/icons/symbol.svg',
      title: '온새마루',
      sub: '강원 대학생이 찾아가 가르치고 막힌 지점을 기록하는 디지털 교육 서비스',
      screen: i('kiosk-dash', 2400, 1350, ''),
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
      links: [{ label: '발표 자료 PDF', url: '/pdf/onsaemaru.pdf' }],
    },
    {
      type: 'split',
      bg: 'alt',
      title: '배우는 화면과 실제 기기 화면이 달랐습니다',
      body: [
        '입력을 고치는 같은 기능이 교육용 앱에서는 "지우기", 동해시청 무인민원기에서는 "정정"으로 적혀 있습니다. 출처: 팀 현장 조사(동해시청 무인민원기, 2026)',
        '키오스크 주문을 해 본 강원 노인 가운데 78.8%가 불편했다고 답했습니다. 출처: 강원도민일보 보도, 2020 노인실태조사 재분석',
      ],
      media: { photo: i('button-names', 1300, 900, '') },
    },
    {
      type: 'split',
      side: 'r',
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
      title: '기관이 기수로 계약하면 대학생 강사가 찾아갑니다',
      body: ['강사 2인 1조가 복지관과 경로당, 가게를 찾아가 막힌 지점만 돕고 참가자가 끝까지 직접 누릅니다.'],
      cols: 1,
      full: true,
      images: [i('steps', 2400, 374, '양성에서 보고까지')],
    },
    {
      type: 'split',
      side: 'r',
      title: '재현 화면은 동네 기기와 버튼 위치가\u00a0같습니다',
      body: ['동해시청 무인민원기를 재현한 화면에서 참가자 15명이 같은 생활 과제를 동시에 연습합니다.'],
      media: { photo: i('kiosk-zoom', 1400, 1413, '') },
    },
    {
      type: 'split',
      title: '멈춘 시간이 길수록 도움이\u00a0커집니다',
      body: [
        '입력이 15초 멈추면 화면 힌트가 뜨고 25초에는 다음 행동만 안내합니다. 35초가 지나면 강사 화면에 이름이\u00a0뜹니다.',
        '다른 참가자 화면에는 알림이 가지 않습니다.',
      ],
      media: { photo: i('hint15', 1200, 1335, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '막힌 참가자만 강사 화면에 붉게 뜹니다',
      body: ['단계별 도움이 먼저 걸러 주기 때문에 강사 2명이 15명을 봅니다.'],
      media: { photo: i('dash-zoom', 1206, 1127, '') },
    },
    {
      type: 'gallery',
      title: '회차 기록은 담당자 보고서로 남습니다',
      body: ['기관은 출석 기록과 혼자 수행한 기능 목록, 다음 회차 보강 과제를 받아 다음 해 예산 자료로 씁니다.'],
      cols: 1,
      full: true,
      images: [i('report-form', 2400, 430, '담당자 보고서 양식')],
    },
    {
      type: 'split',
      side: 'r',
      title: '담당자는 도움이 필요한 사람 수를 바로 봅니다',
      body: ['누가 언제 어떤 활동을 했는지 기록으로 남아 성과 보고에 그대로 씁니다.'],
      media: { photo: i('manager', 1090, 730, '') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: '대신해 주지 않는 교육을 미용실과 상인회에서 먼저 해 봤습니다',
      body: [
        '넘버나인 미용실 6주 1:1 실증 끝에 2026년 5월 9일 6개월 유지 보수 계약을 맺었습니다.',
        '대표가 후평동 상인회 AI 교육 7회를 진행했고 상인회는 추가 교육을 요청했습니다.',
      ],
      media: { photo: i('lecture-record', 812, 422, '') },
    },
    {
      type: 'credits',
      title: '온새마루',
      body: ['강원 대학생이 찾아가 가르치고 막힌 지점을 기록하는 디지털 교육 서비스'],
      dl: [['기간', '2026'], ['팀', '2명'], ['수상', '2026 한림대학교 로컬 창업 아이디어톤 최우수상']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/onsaemaru.pdf' }],
    },
  ],
}
