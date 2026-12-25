// '미래기억향수' 타이포그래피 포스터 케이스 스터디 원고 v3. 1인 작업.
// 출처: 컨셉보드 PDF(public/pdf/memory-perfume-typo.pdf, 원본 파일 작품/20222583주현호_서브컬쳐 타이포그래피 컨셉보드.pdf, 9쪽)와 원본 포스터(작품/memory-perfume-typo.png).
// 3차(2026. 12. 11.): 컨셉보드 2~9쪽을 1920 × 1080 원본 장 그대로 싣는다(public/case/memory-perfume-typo/s/sNN.webp). 1쪽 표지는 학번이 있어 뺐고,
// 8쪽 패키지 전개도 옆면의 연락처 칸은 바탕색 #0F0518로 덮었다. 구성은 덱 순서와 덱 소제목(OVERVIEW부터 BRAND EXPERIENCE까지)을 kicker로 따른다.
// 배치: 덱이 짙은 보라 바탕에 글을 왼쪽에 붙이고 그림을 오른쪽에 두므로 layout 'left', 바탕은 덱과 같은 Deep Violet #0F0518.
// 강조 글자는 Holo Lilac이 회색 판정을 받아 Prism White로 둔다. theme 출처: 3쪽 무드보드의 Deep Violet #0F0518, Holo Lilac #CFCEE3, Prism White #FFFFFF와 포스터 픽셀 보라 #413555, #080615.
// 제목 서체: 4쪽 Use Font는 Noe Display(유료, 웹 파일 없음). 쐐기 세리프가 가장 가까운 무료 Gloock(구글 폰트)을 쓰고 한글은 나눔명조 800.
// 도구는 2쪽 TOOLS 칸(Illustrator, Photoshop, Blender)을 따른다.
const i = (n, w, h, alt) => ({ src: `/case/memory-perfume-typo/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/memory-perfume-typo/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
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
    {
      type: 'hero',
      title: 'Future Memory Perfume',
      sub: '미래기억향수: 유리 질감 글자로 그린 가상 향수 브랜드의 타이포그래피 포스터',
      cover: i('cover', 2400, 994, ''),
    },
    {
      type: 'lead',
      lead: '사용자가 바라는 미래 장면을 향기로 미리 새겨 두는 가상의 향수 브랜드를 만들고 브랜드 이름 미래기억향수를 유리 글자로 그렸습니다.',
      body: ['서브컬처 타이포그래피 수업에서 콘셉트 보드 8장과 포스터, 향수 상자를 혼자 만들었습니다.'],
      dl: [
        ['기간', '2025. 10.~2025. 12.'],
        ['형태', '타이포그래피 포스터와 향수 패키지'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Illustrator와 Photoshop, Blender'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'OVERVIEW',
      title: '지나간 추억 대신 다가올 미래를 기억으로 바꿉니다',
      body: ['키워드는 Ethereal과 Sharpness, Glassmorphism으로 정했습니다.'],
      images: [s(2, '프로젝트 정의')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'CONCEPT STORY',
      title: '향은 기억이 되고, 기억은 내일을 부릅니다',
      body: ['Scent is the preset of tomorrow라는 문장을 브랜드 문장으로 삼고 추억과 현실 사이에 미래 기억을 놓았습니다.'],
      images: [s(3, '콘셉트 스토리')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'MOODBOARD',
      title: '무드보드에서 고른 보라로 바탕과 글자를 칠했습니다',
      body: ['Deep Violet #0F0518과 Holo Lilac #CFCEE3, Prism White #FFFFFF로 바탕과 글자 색을 정했습니다.'],
      images: [s(4, 'Ethereal Sharpness 무드보드')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'TYPOGRAPHY SYSTEM',
      title: '명조 획 끝을 쐐기 모양으로 깎았습니다',
      body: [
        '새 글자에 Razor-Sharp Crystal Serif라는 이름을 붙이고 날카로운 끝으로 미래를 꿰뚫는 통찰을 나타냈습니다.',
        '투명한 유리 질감은 깨지기 쉬운 기억을 뜻합니다.',
      ],
      images: [s(5, '타이포그래피 시스템')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Detail',
      title: '획 모서리마다 이슬 같은 물방울을 맺었습니다',
      images: [i('gi', 1704, 2005, '기 자 확대'), i('drop', 992, 1053, '래 자 획 위의 물방울')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'TYPOGRAPHY POSTER',
      title: '포스터는 네 글자만 세로로 쌓았습니다',
      body: ['짙은 보라 바탕 위에 미래기억향수 네 글자와 나비 하나만 남겼습니다.'],
      images: [s(6, '타이포그래피 포스터')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'GRAPHIC MOTIFS',
      title: '글자 속에 나비와 궤도, 달을 숨겼습니다',
      body: ['미 자 네모 안의 나비는 변화의 잠재력을, 억 자의 궤적은 시공간을 잇는 고리를, 향 자 받침 속 달은 무의식과 밤을 뜻합니다.'],
      images: [s(7, 'Hidden Symbols')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [i('mi', 1804, 1729, 'The Psyche, 미 자'), i('eok', 2331, 2034, 'The Orbit, 억 자'), i('hyang', 2005, 2104, 'The Luna, 향 자')],
      cols: 3,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'PACKAGE STRUCTURE',
      title: '향수 상자는 스노우 300g에 찍었습니다',
      body: ['88 × 37 × 113mm 카드 상자에 오시와 스코딕스 후가공을 넣고 레드프린팅에서 찍었습니다.'],
      images: [s(8, '향수 상자 전개도')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'BRAND EXPERIENCE',
      title: '포스터를 벽에 걸고 상자를 놓은 장면을 만들었습니다',
      images: [s(9, '포스터와 상자 장면')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [i('poster', 1697, 2400, '포스터 전체')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '미래기억향수',
      body: ['서브컬처 타이포그래피 프로젝트'],
      dl: [['기간', '2025. 10.~2025. 12.'], ['작업', '1인'], ['도구', 'Illustrator와 Photoshop, Blender']],
    },
  ],
}
