// SOOM(특수교사 기다림 지탱 시스템) 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/special-ed.pdf, 5장) 원본 장을 덱 순서(Overview, User Research, Object & Interaction, Service Impact)대로 싣고(public/case/special-ed/s/sNN.webp, 1920x1080), projects.js 카드.
// 배치는 덱을 따른다: 왼쪽 정렬, 덱의 영문 머리말(kicker), 표지와 맺음의 검은 면(#141416). 공개 서비스 주소가 없어 영상은 없다.
// 3장(User Research)은 퍼소나 이름과 사진 자리가 있어 장 전체 대신 경험 지도 부분만 잘라 쓴다. 검증 계획은 결과가 아닌 계획으로만 쓴다.
// theme 출처: 피그마 Portfolio 파일 정리본 SOOM 섹션(127:11516) 채우기와 글자 스타일(2026. 12. 10. REST 조회). 표지 #141416, 강조 #60A5FA, 본문 바탕 #FFFFFF, 글자 #1E293B. 로고 SOOM은 Orbitron 700, 쪽 제목은 Pretendard 700.
const i = (n, w, h, alt) => ({ src: `/case/special-ed/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/special-ed/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })

export default {
  id: 'special-ed',
  brand: '#2F6FC4',
  theme: {
    page: '#FFFFFF', ink: '#141416', accent: '#1E293B',
    alt: '#141416', altInk: '#FFFFFF', altAccent: '#60A5FA',
    deep: '#141416', deepInk: '#FFFFFF', deepAccent: '#60A5FA',
    band: '#1E293B', bandInk: '#FFFFFF',
    font: { title: "'Orbitron', 'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.01em', css: ['https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap'] },
    device: 'bare',
    layout: 'left',
    motion: { text: 'fade', media: 'rise', stagger: 90, parallax: 0.06, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'SOOM',
      sub: '발달장애 아동이 스스로 감정을 가라앉힐 시간을 지키는 특수교사 기다림 지탱 시스템',
      // 표지: SOOM Stone 제품 렌더(사용자 지정 2026. 12. 10., KDM+ 사전과제 Stoneinside.png, 오른쪽 아래 표식 잘라냄).
      cover: i('stone', 2304, 1286, 'SOOM Stone'),
    },
    {
      type: 'lead',
      lead: '아이에게 반응하지 않는 오브제가 발성과 압력, 움직임을 원본 그대로 기록하고, 교사는 상황이 끝난 뒤 직접 해석해 다음 기다림의 근거로 쌓습니다.',
      body: ['아이가 감정 폭발을 외부 개입 없이 스스로 지나갈 때 자기 조절 능력이 자랍니다. 옆에서 개입하지 않고 기다리는 사람이 특수교사라는 점에서 출발했습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '개인 프로젝트'],
        ['내 역할', '사용자 조사, 오브제와 앱 상호작용 설계'],
      ],
      links: [{ label: '발표 자료 PDF', url: '/pdf/special-ed.pdf' }],
    },
    {
      type: 'gallery',
      kicker: 'Overview',
      title: '기술이 빨리 달랠수록 아이가 배울 기회는\u00a0줄어듭니다',
      body: [
        'AI 보조 개입은 과제를 빨리 끝내게 돕지만 즉각 보상이 자기 조절을 배울 기회를 대신합니다. 출처: Gupta 외 IJERPH(2022)와 Klavina 외 Digital Health(2024).',
        '외부 개입 없이 감정 폭발을 스스로 지날 때 감정 조절 회로가 작동합니다. 출처: Ochsner와 Gross, Nature Reviews Neuroscience(2005).',
      ],
      images: [s(2)],
      cols: 1,
      full: true,
    },
    {
      type: 'chapter',
      bg: 'alt',
      kicker: 'Problem',
      title: '생활지도 스트레스가 기다림을\u00a0멈춥니다',
      body: [
        '특수교사 스트레스는 생활지도가 2.92점으로 행정업무와 교과지도보다 높았습니다. 출처: 교육부와 국립특수교육원, 2025 특수교육 종단조사.',
        '개입 시점을 판단할 근거가 없고 방임으로 오해받을 수 있다는 압박이 교사의 기다림을 멈추게 합니다.',
      ],
    },
    {
      type: 'gallery',
      kicker: 'User Research & IDI Analysis',
      title: '인지부터 사후 회고까지 교사의 마음을\u00a0따라갔습니다',
      body: ['기다리기로 결정한 뒤 외부 시선을 견디는 구간에서 막막함이 가장 컸고, 사후에 기록을 확인할 때 전문성 확신이 생겼습니다.'],
      images: [i('experience-map', 2400, 632, '교사 경험 지도')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Experience Restoration Design',
      title: '반응하지 않는 오브제가 교사에게 해석할 자리를\u00a0남깁니다',
      body: [
        'SOOM Stone은 빛과 소리, 진동이 없고 460~520g 의료용 실리콘이라 감각이 예민한 아이도 양손으로 쥘 수 있습니다. MEMS 마이크 2개와 관성 센서(IMU)가 발성과 압력, 움직임을 가공 없이 기록합니다.',
        '리뷰 앱은 교사의 관찰 입력을 먼저 받고 그다음 원본 신호 타임라인을 보여 줍니다. AI 분석과 진단 없이 교사가 직접 해석합니다.',
      ],
      images: [s(4)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Service Impact Projection',
      title: '교사의 기다림 시간과 아이의 자발적 진정을 함께\u00a0봅니다',
      body: ['특수교사 5인과 8주 동안 같은 아동을 4회 이상 관찰해 기다림 지속 시간과 판단 확신의 변화를 측정하는 검증 계획을 세웠습니다.'],
      images: [s(5)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      bg: 'alt',
      title: 'SOOM',
      body: ['SOOM의 목표는 SOOM이 필요 없는 교사입니다.'],
      dl: [['기간', '2026'], ['형태', '개인 프로젝트']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/special-ed.pdf' }],
    },
  ],
}
