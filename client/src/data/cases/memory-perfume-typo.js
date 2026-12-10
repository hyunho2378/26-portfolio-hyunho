// '미래기억향수' 타이포그래피 포스터 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 포트폴리오 PDF(public/pdf/memory-perfume-typo.pdf) 2~8쪽 글, 원본 포스터(작품/memory-perfume-typo.png).
// PDF 1쪽 표지(학번 표기)와 9쪽 목업은 쓰지 않는다. 패키지 전개도는 PDF 8쪽에서 전화번호가 있는 옆면을 빼고 잘랐다. 1인 작업.
// theme 출처(2026. 12. 10.): PDF 3쪽 무드보드의 Deep Violet #0F0518, Holo Lilac #CFCEE3, Prism White #FFFFFF와 포스터 픽셀 보라 #413555, #080615.
// 제목 서체: PDF 4쪽 Use Font는 Noe Display(유료, 웹 파일 없음). 쐐기 세리프가 가장 가까운 무료 Gloock(구글 폰트)을 쓰고 한글은 나눔명조 800. 아이콘은 원본에 없다.
// 2차(2026. 12. 10.): PDF 7쪽 GRAPHIC MOTIFS(The Orbit)와 8쪽 PACKAGE STRUCTURE(인쇄소, 후가공, 용지, 88 × 37 × 113mm)를 더했다. drop과 eok는 원본 포스터 부분 크롭.
const i = (n, w, h, alt) => ({ src: `/case/memory-perfume-typo/${n}.webp`, w, h, alt })

export default {
  id: 'memory-perfume-typo',
  brand: '#0F0518',
  theme: {
    page: '#0F0518', ink: '#FFFFFF', accent: '#CFCEE3',
    alt: '#413555', altInk: '#FFFFFF', altAccent: '#CFCEE3',
    deep: '#080615', deepInk: '#FFFFFF', deepAccent: '#CFCEE3',
    band: '#CFCEE3', bandInk: '#0F0518',
    font: { title: "'Gloock', 'Nanum Myeongjo', serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Gloock&family=Nanum+Myeongjo:wght@800&display=swap'] },
    motion: { text: 'blur', media: 'fade', stagger: 110, parallax: 0.12, dur: 1100 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'Future Memory Perfume',
      sub: '미래기억향수: 유리 질감 글자로 그린 가상 향수 브랜드의 타이포그래피 포스터',
      cover: i('cover', 2400, 994, ''),
    },
    {
      type: 'lead',
      lead: '사용자가 바라는 미래 장면을 향기로 미리 새겨 두는 가상의 향수 브랜드를 만들고 브랜드 이름 미래기억향수를 유리 글자로 그렸습니다.',
      body: ['지나간 추억 대신 다가올 미래를 기억으로 바꾼다는 역설을 브랜드 개념으로 삼았습니다.'],
      dl: [
        ['기간', '2025. 10.~2025. 12.'],
        ['형태', '타이포그래피 포스터와 향수 패키지'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Adobe Illustrator와 Photoshop, Google Gemini'],
      ],
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '향(香)은 기억이 되고, 기억은 내일을 부른다.',
      body: ['포스터 맨 아래에 브랜드 문장으로 적었습니다.'],
      screens: [i('tagline', 2400, 315, '포스터 아래쪽 문장')],
    },
    {
      type: 'split',
      title: '명조 획 끝을 쐐기 모양으로 깎았습니다',
      body: [
        '명조 글자의 획 끝을 과장된 삼각형으로 바꾸고 새 글자에 Razor-Sharp Crystal Serif라는 이름을 붙였습니다.',
        '날카로운 끝은 미래를 꿰뚫는 통찰을 뜻하고 투명한 유리 질감은 깨지기 쉬운 기억을 뜻합니다.',
      ],
      media: { photo: i('gi', 1704, 2005, '기 자 확대') },
    },
    {
      type: 'gallery',
      title: '획 위에는 이슬 같은 물방울을 맺었습니다',
      body: ['콘셉트 보드에 적은 글래스모피즘 원칙대로 획 모서리마다 작은 물방울을 올려 유리 질감을 살렸습니다.'],
      images: [i('drop', 992, 1053, '래 자 획 위의 물방울')],
      cols: 1,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '미 자의 네모 안에 나비를 가두었습니다',
      body: ['미래의 첫 글자 속 나비로 변화의 잠재력을 나타냈습니다.'],
      media: { photo: i('mi', 1804, 1729, '미 자 확대') },
    },
    {
      type: 'split',
      title: '억 자의 궤적은 시공간을 잇는 고리입니다',
      body: ['콘셉트 보드 그래픽 모티프에서 억 자의 둥근 획을 The Orbit이라 부르고 시공간을 넘나드는 궤적으로 그렸습니다.'],
      media: { photo: i('eok', 2331, 2034, '억 자 확대') },
    },
    {
      type: 'split',
      side: 'r',
      title: '향 자의 받침 속에 초승달을 띄웠습니다',
      body: ['아래 이응 안의 초승달로 무의식과 밤을 나타냈습니다.'],
      media: { photo: i('hyang', 2005, 2104, '향 자 확대') },
    },
    {
      type: 'split',
      title: '향수 상자는 스노우 300g에 찍었습니다',
      body: ['같은 글자로 그린 상자 앞면에 세로로 쓴 미래기억향수를 넣고 옆면과 뒷면에 향의 이야기를 적었습니다.'],
      list: ['크기: 88 × 37 × 113mm 카드 상자', '용지: 스노우 300g', '후가공: 오시와 스코딕스', '인쇄: 레드프린팅 방문 수령'],
      media: { photo: i('package', 1386, 1237, '향수 상자 전개도') },
    },
    {
      type: 'gallery',
      full: true,
      images: [i('memory', 2400, 994, '기억 두 글자')],
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '짙은 보라 위에 글자를 세웠습니다',
      body: ['Deep Violet 바탕에 Holo Lilac과 Prism White를 써서 글자만 빛나게 했습니다.'],
      images: [i('poster', 1697, 2400, '포스터 전체'), i('zoom', 1697, 2400, '기와 향 확대')],
      cols: 2,
    },
    {
      type: 'credits',
      title: '미래기억향수',
      body: ['서브컬처 타이포그래피 프로젝트'],
      dl: [['기간', '2025. 10.~2025. 12.'], ['작업', '1인'], ['도구', 'Adobe Illustrator와 Photoshop, Google Gemini']],
    },
  ],
}
