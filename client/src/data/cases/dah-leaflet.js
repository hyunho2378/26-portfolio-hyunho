// 디지털인문예술전공 공식 리플렛 케이스 스터디 원고. 출처: projects.js 카드(objective, outcome, contribution), 리플렛 PDF(public/pdf/dah-leaflet.pdf, 2쪽).
// 1인 작업. 리플렛 안의 문구는 원문을 그대로 옮긴다.
// theme 출처(2026. 12. 10.): 리플렛 PDF 픽셀. 검은 바탕 #010101, 보라 도형 #3B3456, 남보라 도형 #414399, 초록 빛 #58C1A8.
// 제목 서체: 표지 DIGITAL ARTS HUMANITIES는 윤곽선으로 바뀐 Helvetica Neue LT Std Bold Extended와 같은 모양(유료). 무료 Archivo(구글 폰트) 폭 125, 굵기 700 정적 파일을 fonts/에 둔다.
// 로고: 리플렛 PDF 1쪽 오른쪽 위 DAH 로고를 600dpi로 잘라 흰 글자만 남긴 PNG(icons/dah-logo.png).
// 2차(2026. 12. 10.): 리뉴얼 전은 리플렛 리디자인/디인예리플렛_3단접지_수정2025.ai(2025. 11. 4. 저장), 리뉴얼 후는 최종/최종/디인예리플렛_3단접지(추가사항).ai.
// 3차(2026. 12. 11.): 2026-2판 원본 00. 26-2학기/00. 디인예 운영위원회 LUCID/09. 리플렛 리디자인/03. 드라이브 업로드/디인예리플렛_3단접지(2026-2리뉴얼_보기용).pdf(2쪽, A4 가로)를 2400 폭으로 뽑아 v26-outside, v26-inside로 싣는다.
// 인쇄 규격은 같은 폴더 02. 인쇄 전달 자료의 인쇄용 PDF 파일 이름(재단 297x210, 도련 2mm). 2026-2판 문구는 PDF 원문 그대로 옮긴다.
// 배치: 리플릿 칸마다 글을 왼쪽에 맞춰 layout left. kicker는 리플릿 칸 머리말(Digital Arts & Humanities, FAQ, Vision)을 그대로 쓴다. 빛 번짐은 도형 안의 질감이라 glow는 쓰지 않는다.
// 접지선 그림은 최종/디인예리플렛_3단접지(2025리뉴얼원본).ai 1쪽(가이드 포함). 대지 853.228 × 606.614pt = 301 × 214mm.
const i = (n, w, h, alt) => ({ src: `/case/dah-leaflet/${n}.webp`, w, h, alt })
const links = [{ label: '리플릿 PDF', url: '/pdf/dah-leaflet.pdf' }]

export default {
  id: 'dah-leaflet',
  brand: '#000000',
  theme: {
    page: '#010101', ink: '#FFFFFF', accent: '#58C1A8',
    alt: '#3B3456', altInk: '#FFFFFF', altAccent: '#58C1A8',
    deep: '#414399', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#58C1A8', bandInk: '#010101',
    font: { title: "'Archivo Expanded', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '0', faces: [{ family: 'Archivo Expanded', src: '/case/dah-leaflet/fonts/ArchivoExpanded-Bold.woff2', weight: 700 }] },
    motion: { text: 'rise', media: 'wipe', stagger: 110, parallax: 0.08, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-leaflet/icons/dah-logo.png',
      title: 'DAH Leaflet',
      sub: "디지털인문예술전공 공식 홍보 리플렛 리뉴얼",
      cover: i('cover', 2276, 1278, ''),
    },
    {
      type: 'lead',
      lead: "디지털인문예술전공 공식 리플렛 리뉴얼",
      dl: [
        ['기간', '2025. 11., 2026. 11. 개정'],
        ['작업', '인쇄 리플릿, 개인 프로젝트'],
        ['맡은 일', '그래픽 디자인 100%'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: 'Copy',
      images: [i('before-front', 795, 1686, '리뉴얼 전 표지'), i('after-front', 795, 1686, '리뉴얼 후 표지')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Renewal',
      images: [i('before-mediator', 1582, 792, '리뉴얼 전 인재상 칸'), i('after-mediator', 1582, 792, '리뉴얼 후 인재상 칸')],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Cover',
      media: { photo: i('front', 1198, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Digital Arts & Humanities',
      media: { photo: i('intro', 1131, 2400, '') },
    },
    {
      type: 'split',
      title: 'Graphic',
      media: { photo: i('mediator', 2245, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'FAQ',
      media: { photo: i('faq', 1131, 2400, '') },
    },
    {
      type: 'split',
      title: 'Print',
      media: { photo: i('fold-guides', 2371, 1686, '원본 대지의 바깥 면과 접지선') },
    },
    {
      type: 'gallery',
      title: '2025 Edition',
      images: [
        i('outside', 2400, 1706, '리플릿 바깥 면'),
        i('inside', 2400, 1706, '리플릿 안쪽 면'),
      ],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Vision',
      images: [
        i('v26-outside', 2400, 1697, '2026-2판 바깥 면'),
        i('v26-inside', 2400, 1697, '2026-2판 안쪽 면'),
      ],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '디지털인문예술전공 공식 리플릿',
      dl: [['기간', '2025. 11., 2026. 11. 개정'], ['인쇄', '재단 297 × 210mm, 도련 2mm'], ['맡은 일', '그래픽 디자인 100%']],
      links,
    },
  ],
}
