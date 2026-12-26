// 이:음(동해 시니어 AI 디지털 교육 서비스) 케이스 스터디 원고. 출처: 발표 PDF(public/pdf/eum.pdf, 15쪽), projects.js 카드, profile.js 수상 기록.
// 장 그림은 PDF를 2400x1350으로 그대로 구웠다(표지 cover-orig.webp, 나머지 s/sNN.webp). 문장은 발표 원문만 쓴다.
const s = (n, alt) => ({ src: `/case/eum/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const one = (g) => ({ type: 'gallery', images: [g], cols: 1, full: true })

export default {
  id: 'eum',
  brand: '#4B82DF',
  theme: {
    page: '#FAFAF8', ink: '#111111', accent: '#2F66C4',
    alt: '#FFFFFF', altInk: '#111111', altAccent: '#2F66C4',
    deep: '#232323', deepInk: '#FFFFFF', deepAccent: '#8CB2F5',
    band: '#4B82DF', bandInk: '#111111',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 800, titleTrack: '-0.02em' },
    motion: { text: 'rise', media: 'wipe', stagger: 100, parallax: 0, dur: 800 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    { type: 'hero', title: '이:음', sub: '디지털이 어려운 동해 시니어와 인력 부족 교육 현장을 AI로 연결하는 디지털 교육 서비스', screen: { src: '/case/eum/cover-orig.webp', w: 1920, h: 1080, alt: '이:음 발표 표지' } },
    one(s(2, '배경')), one(s(3, '시니어 디지털 역량과 키오스크 보급')), one(s(4, '교육용 앱과 실제 동해시청 키오스크의 차이')),
    one(s(5, '강사와 시니어 인터뷰')), one(s(6, '퍼소나')), one(s(7, '문제와 해결 방향')), one(s(8, '해결 구조')),
    one(s(9, '동해시청 민원 키오스크 재현')), one(s(10, 'AI 막힘 진단 대시보드')), one(s(11, '대학생 교육 서포터즈')),
    one(s(12, '방문 기록 이어가기')), one(s(13, '서비스 프로토타입')), one(s(14, '기대 효과')), one(s(15, '마무리')),
  ],
}
