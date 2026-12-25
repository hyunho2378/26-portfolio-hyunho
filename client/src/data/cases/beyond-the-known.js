// BEYOND THE KNOWN 포스터 공모전 웹사이트 케이스 스터디 원고 v2. 출처: projects.js 카드, 사이트 README,
// 웹사이트(beyond-the-known-dah.vercel.app) 실제 화면, 공모 홍보 포스터 원본(LUCID 폴더 01. 공모전/전시회 포스터/최종/26-2 전시회 포스터 공모전 홍보 포스터(최종).png = contest-poster.webp, 출품 메일 줄은 흐리게).
// 배치: 사이트 홈은 보라 밤하늘 위 왼쪽에 Playfair 제목과 정보 표를 놓고, 별이 은은하게 번진다. 그래서 layout 'left', 바탕 #0B0C1D, glow.
// theme 출처: 사이트 tokens.js와 계산 스타일(html #0B0C1D, 제목 Playfair Display 400 자간 -0.02em, 본문 Pretendard Variable).
// 수상 목록과 작품 창의 학번은 캡처와 녹화 때 흐리게 했다. 다른 출품자 이름은 화면에 보이는 그대로 두고 본문에는 쓰지 않는다. 기술 스택은 쓰지 않는다.
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 조작하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/beyond-the-known/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/beyond-the-known/v/${n}.webp`, video: `/case/beyond-the-known/v/${n}.mp4`, w: 1440, h: 900, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://beyond-the-known-dah.vercel.app/' }]

export default {
  id: 'beyond-the-known',
  brand: '#7B52C7',
  theme: {
    page: '#0B0C1D', ink: '#FFFFFF', accent: '#C7B2FF',
    alt: '#14163A', altInk: '#FFFFFF', altAccent: '#FFD98A',
    deep: '#04051A', deepInk: '#FFFFFF', deepAccent: '#FFD98A',
    band: '#7B52C7', bandInk: '#FFFFFF',
    font: { title: "'Playfair Display', 'Pretendard Variable', serif", titleWeight: 400, titleTrack: '-0.02em', body: "'Pretendard Variable', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500&display=swap', 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css'] },
    motion: { text: 'blur', media: 'fade', stagger: 100, parallax: 0.12, dur: 1000 },
    device: 'bare', flow: 'straight',
    layout: 'left',
    glow: true,
  },
  blocks: [
    {
      type: 'hero',
      title: 'BEYOND THE KNOWN',
      sub: '2026-2 전공 전시회 포스터 공모전 웹사이트',
      screen: v('bk-sky', ''),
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
      type: 'split',
      side: 'r',
      kicker: 'Key Visual',
      title: '공모 포스터의 밤하늘을 첫 화면으로 옮겼습니다',
      body: ['공모 포스터의 보라 밤하늘과 별자리, Playfair 제목을 사이트 홈에 그대로 썼습니다. 홈에서 아래로 한 번 밀면 별이 길게 흐르고 1번 별부터 차례로 켜집니다.'],
      media: { photo: i('contest-poster', 1400, 1980, '공모 홍보 포스터') },
    },
    {
      type: 'split',
      kicker: 'Stars',
      title: '번호 붙은 별 20개만 밝게 남겼습니다',
      body: ['나머지 별은 어둡게 눌러 두었고 커서를 올린 별과 이어진 선이 밝아집니다.'],
      media: { screen: i('hover', ...D, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      kicker: 'Interaction',
      title: '별을 누르면 하늘이 비켜서고 작품이 열립니다',
      body: ['하늘이 왼쪽으로 물러나며 포스터와 작품 글이 나란히 열리고 방향 키로 이전과 다음 작품을 넘겨 봅니다.'],
      images: [v('bk-open', '별을 눌러 작품 창 열기와 넘기기, 사이트 녹화')],
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Work Detail',
      title: '작품 글 아래에 AI 활용 내역을 붙였습니다',
      body: ['공모 요강이 요구한 AI 활용과 학생의 기여를 제출 파일에 있는 작품마다 그대로 옮겼습니다.'],
      media: { screen: i('ai', ...D, '') },
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Awards',
      title: 'Awards를 켜면 수상작 별만 금빛으로 남습니다',
      body: ['수상작 별은 평소에도 더 크고 금빛으로 빛나며 Awards를 켜면 방향 키도 수상작끼리만 넘어갑니다.'],
      media: { screen: v('bk-awards', '') },
    },
    {
      type: 'gallery',
      cols: 2,
      kicker: 'Awards',
      title: '수상작 페이지는 상 순서대로 포스터를 세웁니다',
      body: ['최우수상과 우수상, 장려상 순서로 포스터를 놓고 포스터를 누르면 작품 창이 열립니다.'],
      images: [i('awards', ...D, '최우수상'), i('awards-2', ...D, '우수상')],
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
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
