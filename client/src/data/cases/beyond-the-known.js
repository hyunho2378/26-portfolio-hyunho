// BEYOND THE KNOWN 포스터 공모전 웹사이트 케이스 스터디 원고 v1. 출처: projects.js 카드, 사이트 README,
// 웹사이트(beyond-the-known-dah.vercel.app) 실제 화면 캡처(2026. 12. 10.). 수상 목록과 작품 창의 학번은 캡처할 때 가렸다.
// 다른 출품자 이름은 화면에 보이는 그대로 두고 본문에는 쓰지 않는다. 기술 스택은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/beyond-the-known/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://beyond-the-known-dah.vercel.app/' }]

export default {
  id: 'beyond-the-known',
  brand: '#7B52C7',
  // 색과 글꼴은 공모전 사이트 tokens.js와 index.html(Playfair Display)에서 그대로 가져왔다.
  theme: {
    page: '#0B0C1D', ink: '#FFFFFF', accent: '#C7B2FF',
    alt: '#14163A', altInk: '#FFFFFF', altAccent: '#FFD98A',
    deep: '#04051A', deepInk: '#FFFFFF', deepAccent: '#FFD98A',
    band: '#7B52C7', bandInk: '#FFFFFF',
    font: { title: "'Playfair Display', 'Noto Serif KR', serif", titleWeight: 500, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500&family=Noto+Serif+KR:wght@500&display=swap'] },
    motion: { text: 'blur', media: 'fade', stagger: 100, parallax: 0.12, dur: 1000 },
    device: 'bare', flow: 'straight',
  },
  blocks: [
    {
      type: 'hero',
      title: 'BEYOND THE KNOWN',
      sub: '2026-2 전공 전시회 포스터 공모전 웹사이트',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '포스터 공모전 출품작 20점을 전시가 열린 날 밤에 뜬 별 20개에 하나씩 놓은 웹사이트를 만들었습니다.',
      body: [
        '하늘은 전시 첫날인 2026년 11월 23일 밤에 한림대학교에서 올려다본 실제 하늘입니다.',
        '공모전 주제는 지역의 이야기와 세계의 시선이 함께 이루는 글로컬 별자리였습니다.',
      ],
      dl: [
        ['기간', '2026. 11.'],
        ['전시', '2026. 11. 23.~12. 4., 한림대학교 C.Square'],
        ['형태', '공모전 웹사이트, 개인 작업'],
        ['내 역할', 'UX/UI 디자인과 화면 개발 100%'],
      ],
      links,
    },
    {
      type: 'demo',
      title: '아래로 한 번 밀면 별이 흐르며 하늘로 갑니다',
      body: ['홈에서 아래로 밀면 별이 길게 흐르고 하늘에 도착하면 1번 별부터 차례로 켜지며 선이 이어집니다.'],
      frames: [
        i('home', ...D, '홈'),
        i('flow', ...D, '별이 흐르기 시작하는 장면'),
        i('sky-1', ...D, '1번부터 켜지는 별'),
        i('sky', ...D, '출품작 20점의 별자리'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      title: '번호 붙은 별 20개만 밝게 남겼습니다',
      body: ['나머지 별은 어둡게 눌러 두었고 커서를 올린 별과 이어진 선이 밝아집니다.'],
      media: { screen: i('hover', ...D, '') },
    },
    {
      type: 'demo',
      title: '별을 누르면 하늘이 비켜서고 작품이 열립니다',
      body: ['하늘이 왼쪽으로 물러나며 포스터와 작품 글이 나란히 열리고 방향 키로 이전과 다음 작품을 넘겨 봅니다.'],
      frames: [
        i('sky', ...D, '별을 고르는 하늘'),
        i('open', ...D, '열리는 작품 창'),
        i('work', ...D, '포스터와 작품 글'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      side: 'r',
      title: '작품 글 아래에 AI 활용 내역을 붙였습니다',
      body: ['공모 요강이 요구한 AI 활용과 학생의 기여를 제출 파일에 있는 작품마다 그대로 옮겼습니다.'],
      media: { screen: i('ai', ...D, '') },
    },
    {
      type: 'split',
      title: 'Awards에서는 수상작 별만 금빛입니다',
      body: ['수상작 별은 평소에도 더 크고 금빛으로 빛나며 Awards를 켜면 방향 키도 수상작끼리만 넘어갑니다.'],
      media: { screen: i('aw-sky', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      cols: 2,
      title: '수상작 페이지는 상 순서대로 포스터를 세웁니다',
      body: ['최우수상과 우수상, 장려상 순서로 포스터를 놓고 포스터를 누르면 작품 창이 열립니다.'],
      images: [i('awards', ...D, '최우수상'), i('awards-2', ...D, '우수상')],
    },
    {
      type: 'band',
      tone: 'dark',
      title: '휴대폰에서도 같은 하늘을 세로로 봅니다',
      body: ['좁은 화면에서는 별자리를 세로로 세우고 작품 창은 포스터 아래에 글을 이어 붙였습니다.'],
      phones: [
        i('m-home', ...P, '홈'),
        i('m-sky', ...P, '별자리 하늘'),
        i('m-work', ...P, '작품 창'),
        i('m-awards', ...P, '수상작'),
      ],
    },
    {
      type: 'credits',
      title: 'BEYOND THE KNOWN',
      body: ['2026-2 디지털인문예술전공 프로젝트 전시회 포스터 공모전 웹사이트'],
      dl: [['기간', '2026. 11.'], ['출품', '20점'], ['작업', '1인']],
      links,
    },
  ],
}
