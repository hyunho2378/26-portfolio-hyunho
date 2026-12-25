// 418: I'M A TEAPOT 케이스 스터디 원고 v2. 출처: projects.js 카드, 웹사이트(26-1-dah-exhibition-poster-competit.vercel.app) 실제 화면,
// 전시 기획안 원본(LUCID 폴더 15. 전시회/2026-1 디인예 기말전시 '418 I'M A TEAPOT' 기획안.pdf 3쪽, 콘셉트 설명).
// 배치: 사이트 첫 화면은 흐르는 영문 띠 아래 왼쪽에 큰 세리프 제목, 오른쪽에 Human Touch를 엇갈려 놓는다. 원본은 엇갈린 배치지만 렌더러의 offset이 표지 소제목을 한 글자 폭으로 눌러 layout 'left'로 둔다.
// theme 출처: 사이트 계산 스타일과 tokens.js(바탕 #0a0a0a, bg-tertiary #181818, 글자 #f0f0f0, accent #C8E63C),
// 제목 DM Serif Display 400 자간 -0.03em(160px에 -4.8px), 본문 Pretendard Variable. 사이트 고유 로고가 없어 로고는 넣지 않았다.
// 출품자 학번은 캡처와 녹화 때 흐리게 했다.
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 조작하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/teapot-418/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/teapot-418/v/${n}.webp`, video: `/case/teapot-418/v/${n}.mp4`, w: 1440, h: 900, alt })
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-1-dah-exhibition-poster-competit.vercel.app/' }]

export default {
  id: 'teapot-418',
  brand: '#C4E03C',
  theme: {
    page: '#0A0A0A', ink: '#F0F0F0', accent: '#C8E63C',
    alt: '#C8E63C', altInk: '#0A0A0A', altAccent: '#0A0A0A',
    deep: '#181818', deepInk: '#F0F0F0', deepAccent: '#C8E63C',
    band: '#C8E63C', bandInk: '#0A0A0A',
    font: { title: "'DM Serif Display', 'Pretendard Variable', Georgia, serif", titleWeight: 400, titleTrack: '-0.03em', body: "'Pretendard Variable', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap', 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css'] },
    motion: { text: 'slide', media: 'curtain', stagger: 120, parallax: 0.12, dur: 1000 },
    device: 'bare',
    flow: 'straight',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: "418: I'M A TEAPOT",
      sub: '전공 전시회 홍보 포스터 공모전 웹사이트',
      screen: v('tp-home', ''),
    },
    {
      type: 'lead',
      lead: '공모 안내와 출품작 19점, 수상작과 전시 현장 사진을 한 사이트에 모았습니다.',
      body: [
        '공모전 주제는 디지털 시대에도 지워지지 않는 사람의 흔적인 Human Touch였습니다.',
        '제목 418 I’m a teapot은 1998년 만우절 농담에서 나온 웹 응답 코드로, 커피를 내리라는 명령에 서버가 찻주전자라서 못 내린다고 답하는 상황을 뜻합니다.',
      ],
      dl: [
        ['기간', '2026. 5., 1주일'],
        ['공모', '2026. 5. 25.~6. 5., 한림대학교 인문사회 융합인재양성사업단(L-HUSS)과 디지털인문예술전공'],
        ['형태', '개인 작업'],
        ['내 역할', 'UX/UI 디자인과 화면 개발 전체'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      kicker: 'Works',
      title: '포스터를 누르면 큰 그림과 작품 소개가 열립니다',
      body: ['출품작 19점을 번호 순서로 넷씩 세우고, 상세 화면 왼쪽에 포스터를 크게 두고 오른쪽에 작가가 쓴 작품 소개를 붙였습니다. 수상작 화면은 최우수작 아래에 우수상과 장려상을 잇습니다.'],
      images: [v('tp-content', '출품작 목록과 상세, 수상작, 사이트 녹화')],
    },
    {
      type: 'gallery',
      side: 'r',
      kicker: 'Exhibition',
      title: '출품 포스터는 전시장 복도의 이젤에 세웠습니다',
      images: [i('photo-7190', 1500, 2000, '전시장 이젤 위 최우수작'), i('photo-7181', 1500, 2000, '복도를 따라 세운 출품 포스터')],
      cols: 2,
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Gallery',
      title: '현장 사진은 갤러리에서 넘겨 봅니다',
      body: ['사진 아래 점을 누르면 다음 사진으로 미끄러져 넘어갑니다.'],
      media: { screen: v('tp-gallery', '') },
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: '휴대폰에서는 포스터를 한 줄에 둘씩 놓습니다',
      phones: [
        i('m-home', ...P, '첫 화면'),
        i('m-content', ...P, '출품작 목록'),
        i('m-detail', ...P, '출품작 상세'),
        i('m-award', ...P, '수상작'),
      ],
    },
    {
      type: 'credits',
      title: "418: I'M A TEAPOT",
      body: ['디지털인문예술전공 프로젝트 전시회 홍보 포스터 공모전 웹사이트'],
      dl: [['기간', '2026. 5., 1주일'], ['작업', '1인']],
      links,
    },
  ],
}
