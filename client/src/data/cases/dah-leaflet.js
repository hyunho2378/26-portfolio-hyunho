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
      sub: '전공 공식 홍보 리플릿 리뉴얼',
      cover: i('cover', 2276, 1278, ''),
    },
    {
      type: 'lead',
      lead: '디지털인문예술전공이 배우는 분야와 교육 과정을 앞뒤 두 면에 담은 공식 홍보 리플릿을 새로 디자인했습니다.',
      body: ['전공 소개와 인재상, 자주 묻는 질문을 3단 접지 칸에 나눠 싣고 전공 안팎의 행사에서 썼습니다.'],
      dl: [
        ['기간', '2025. 11., 2026. 11. 개정'],
        ['작업', '인쇄 리플릿, 개인 프로젝트'],
        ['맡은 일', '그래픽 디자인 100%'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Copy',
      title: '표지 영단어 10개를 전공 이름 세 단어로 줄였습니다',
      body: ['리뉴얼 전 표지는 로고 2개와 CONSILIENCE부터 DESIGN까지 영단어 10개를 쌓았고, 리뉴얼 뒤에는 새 DAH 로고와 DIGITAL ARTS HUMANITIES만 남겼습니다.'],
      images: [i('before-front', 795, 1686, '리뉴얼 전 표지'), i('after-front', 795, 1686, '리뉴얼 후 표지')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Renewal',
      title: '인재상 이름은 한국어로 바꿨습니다',
      body: ['Digital Savvy형 인문사회학도를 디지털 실무형 인재로 바꾸고 단 제목도 경계를 허무는 융합형 인재, Mediator로 고쳤습니다.'],
      images: [i('before-mediator', 1582, 792, '리뉴얼 전 인재상 칸'), i('after-mediator', 1582, 792, '리뉴얼 후 인재상 칸')],
      cols: 2,
    },
    {
      type: 'split',
      kicker: 'Cover',
      title: '표지에는 로고와 영문 이름만 남겼습니다',
      body: ['검은 바탕에 유리 질감의 입체 도형을 놓고 전공 로고와 DIGITAL ARTS HUMANITIES를 올렸습니다.'],
      media: { photo: i('front', 1198, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Digital Arts & Humanities',
      title: '겹친 원 도식으로 전공을 설명합니다',
      body: ['리플릿 안쪽 왼쪽 칸에 IT와 인문사회, 디자인 원을 겹쳐 그려 디지털인문예술이 무엇인지 보여 줍니다.'],
      media: { photo: i('intro', 1131, 2400, '') },
    },
    {
      type: 'split',
      kicker: 'Graphic',
      title: '인재상마다 번호와 입체 도형을 붙였습니다',
      body: ['디지털 실무형 인재와 공감형 엔지니어, 미래 디자이너를 01부터 03까지 번호를 매기고 칸마다 다른 입체 도형을 붙였습니다.'],
      media: { photo: i('mediator', 2245, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'FAQ',
      title: '자주 묻는 질문은 FAQ 칸에 모았습니다',
      body: ['전공 참여 방법과 배우는 내용, 수업 밖 활동을 질문과 답으로 정리했습니다.'],
      media: { photo: i('faq', 1131, 2400, '') },
    },
    {
      type: 'split',
      kicker: 'Print',
      title: '301 × 214mm 대지에 접는 자리를 표시했습니다',
      body: ['일러스트레이터 원본 대지는 301 × 214mm이고 빨간 세로선 2개가 3단 접지 자리를 표시합니다.'],
      list: ['대지: 301 × 214mm', '접지: 3단', '면: 바깥 면과 안쪽 면'],
      media: { photo: i('fold-guides', 2371, 1686, '원본 대지의 바깥 면과 접지선') },
    },
    {
      type: 'gallery',
      kicker: '2025 Edition',
      title: '2025년판을 펼친 바깥 면과 안쪽 면입니다',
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
      kicker: 'Vision',
      title: '2026년 2학기판은 트랙과 교과목 칸으로 다시 짰습니다',
      body: ['가운데 칸 제목을 Vision으로 바꿔 AI 시대 엔터컬처 분야의 융합인재를 양성한다를 넣고 안쪽 면 오른쪽 두 칸을 엔터컬처와 디자인, AI 트랙 소개로 고쳤습니다.', '표지에는 Design, AI, EnterCulture와 Becoming an AI Solopreneur를 더했고 FAQ 칸에 26-2 프로젝트 전시회 사이트 QR 코드를 붙였습니다.'],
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
      body: ['전공 안팎의 행사에서 디지털인문예술전공을 소개하는 데 쓰였습니다.'],
      dl: [['기간', '2025. 11., 2026. 11. 개정'], ['인쇄', '재단 297 × 210mm, 도련 2mm'], ['맡은 일', '그래픽 디자인 100%']],
      links,
    },
  ],
}
