// KCEF 심포지엄. 출처: public/pdf/kcef-symposium.pdf(발표 자료 35장). 35장을 순서 그대로 싣고 스크롤로 넘긴다(Stage.jsx).
// 25번째 장의 초록(#02C75A)만 사용자 지시로 같은 장의 파랑(#579DFF)으로 바꿨다(2026. 12. 25.).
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
    { type: 'stage', id: 'kcef-symposium', title: 'AI가 사람을 연결할 때' },
    {
      type: 'credits',
      title: 'AI가 사람을 연결할 때',
      dl: [['일시', '2026. 11. 12.'], ['장소', '롯데월드타워 SKY31'], ['내 역할', '발표 원고와 발표 자료 제작, 세션 발표, 패널 토의']],
      links,
    },
  ],
}
