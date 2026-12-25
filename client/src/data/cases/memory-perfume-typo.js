// 미래 기억 향수. 출처: public/pdf/memory-perfume-typo.pdf(콘셉트 보드 9장). 9장을 순서 그대로 싣고 스크롤로 넘긴다(Stage.jsx).
const links = [{ label: '콘셉트 보드 PDF', url: '/pdf/memory-perfume-typo.pdf' }]

export default {
  id: 'memory-perfume-typo',
  brand: '#0F0518',
  theme: {
    page: '#0F0518', ink: '#FFFFFF', accent: '#FFFFFF',
    alt: '#413555', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#080615', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#CFCEE3', bandInk: '#0F0518',
    font: { title: "'Gloock', 'Nanum Myeongjo', serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Gloock&family=Nanum+Myeongjo:wght@800&display=swap'] },
    motion: { text: 'blur', media: 'fade', stagger: 110, parallax: 0.12, dur: 1100 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    { type: 'stage', id: 'memory-perfume-typo', title: '미래 기억 향수' },
    {
      type: 'credits',
      title: '미래 기억 향수',
      dl: [['기간', '2025. 10.~2025. 12.'], ['작업', '1인'], ['도구', 'Illustrator와 Photoshop, Blender']],
      links,
    },
  ],
}
