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
      title: 'Soom',
      sub: "발달장애 아동의 감정 조절 능력 회복을 위한 관찰 기록 기반 특수교사 지탱 시스템",
      // 표지: SOOM Stone 제품 렌더(사용자 지정 2026. 12. 10., KDM+ 사전과제 Stoneinside.png, 오른쪽 아래 표식 잘라냄).
      cover: i('stone', 2304, 1286, 'SOOM Stone'),
    },
    {
      type: 'lead',
      lead: "기술이 감정 폭발을 즉시 해소하는 사이 발달장애 아동이 스스로 겪어야 할 경험이 사라지고 있습니다. 아이에게 반응하지 않는 오브제 SOOM Stone이 발성과 압력, 움직임을 원본 그대로 기록하고, 종료 후 교사가 직접 해석하고 기록하는 리뷰 구조로 교사의 기다림이 객관적 근거를 갖고 이어지도록 설계했습니다.",
      dl: [
        ['기간', '2026'],
        ['형태', '개인 프로젝트'],
        ['내 역할', '사용자 조사, 오브제와 앱 상호작용 설계'],
      ],
      links: [{ label: '발표 자료 PDF', url: '/pdf/special-ed.pdf' }],
    },
    {
      type: 'gallery',
      images: [s(2)],
      cols: 1,
      full: true,
    },
    
    {
      type: 'gallery',
      title: 'User Research & IDI Analysis',
      images: [i('experience-map', 2400, 632, '교사 경험 지도')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(4)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(5)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      bg: 'alt',
      title: 'Soom',
      dl: [['기간', '2026'], ['형태', '개인 프로젝트']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/special-ed.pdf' }],
    },
  ],
}
