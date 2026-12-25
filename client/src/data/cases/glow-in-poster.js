// GLOW IN 모집 포스터 케이스 스터디 원고. 출처: projects.js 카드, 원본 glow-in-poster.png(5052x7144), 인쇄용 PDF(A3).
// 색: 포스터 원본 픽셀 대표색(리넨 갈색 #6A3E26, 그늘 #2B221C, 피부 #895E42), 소제목 색 #E0C6C8(인쇄용 PDF 글자 색), 브랜드 사이트 tailwind calm-ivory #F9F7F2와 포스터 그늘 픽셀 #2B221C(장 글자).
// 제목 글꼴: 인쇄용 PDF 제목 S-CoreDream-4Regular(무료 에스코어 드림, noonfonts 웹폰트를 fonts/에 복사). 로고타이프는 포스터 하단 잘라 낸 그림(d-logo)으로 보인다.
// 2차: logo-plates는 로고 폴더 glowin-logo-1~3.png(원본)를 #F9F7F2와 #333333, #6A3E26 판 위에 재배치한 그림.
// 배치: 포스터가 제목과 모집 정보를 모두 왼쪽에 붙여 쓰므로 layout left. kicker는 포스터 영문 소제목(CORE ACTIVITIES, IDEAL CANDIDATE, OPEN POSITIONS) 그대로이고 그 부분을 자른 그림과 짝지었다.
// 바탕: 소제목 색 #E0C6C8이 채도가 낮아 영문 소제목(kicker) 글자로 쓰면 회색 검사에 걸리므로, 브랜드 사이트 아이보리 #F9F7F2를 기본 바탕으로 두고 포스터 갈색 #6A3E26 장(alt)을 번갈아 깐다.
// 1인 작업. 포스터 속 연락처(이름과 전화번호) 줄은 흐리게 처리했다.
const i = (n, w, h, alt) => ({ src: `/case/glow-in-poster/${n}.webp`, w, h, alt })

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'glow-in-poster',
  brand: '#9CAF88',
  theme: {
    page: '#F9F7F2', ink: '#2B221C', accent: '#6A3E26',
    alt: '#6A3E26', altInk: '#FFFFFF', altAccent: '#E0C6C8',
    deep: '#2B221C', deepInk: '#FFFFFF', deepAccent: '#E0C6C8',
    band: '#895E42', bandInk: '#FFFFFF',
    font: { title: "'SCDream4 Case', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '-0.02em', faces: [{ family: 'SCDream4 Case', src: '/case/glow-in-poster/fonts/SCDream4.woff', weight: 400 }] },
    motion: { text: 'mask', media: 'iris', stagger: 120, parallax: 0.12, dur: 1000 },
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: 'GLOW IN',
      sub: '웰니스 창업동아리 신규 부원 모집 포스터',
      cover: i('cover', 2400, 1330, ''),
    },
    {
      type: 'lead',
      lead: nb('웰니스 창업동아리 GLOW IN의 로고와 첫 모집 포스터를 혼자 기획하고 만들었습니다.'),
      body: [nb('아로마 세러피와 내면 치유를 다루는 동아리의 차분한 분위기를 자연광과 질감으로 전했습니다.')],
      dl: [
        ['기간', '2026. 3.'],
        ['형태', '모집 포스터, A3 인쇄'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Adobe Illustrator와 Google Gemini'],
      ],
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Copy',
      title: nb('첫 줄에서 피부 너머의 마음 돌봄을 말합니다'),
      body: [nb('제목 「피부를 넘어, 마음까지 케어하다」 아래에 함께 브랜드를 만들 초기 멤버를 모집한다고 적었습니다.')],
      media: { photo: i('d-headline', 2400, 939, '제목과 부제') },
    },
    {
      type: 'split',
      bg: 'alt',
      side: 'r',
      kicker: 'Key Visual',
      title: nb('잎 그림자가 드리운 피부로 자연광을 보여 줍니다'),
      body: [nb('자연광과 마른 잎 그림자, 리넨 옷감의 질감으로 아로마 세러피의 차분한 분위기를 냈습니다.')],
      media: { photo: i('d-light', 1848, 2400, '빛과 그림자 세부') },
    },
    {
      type: 'split',
      kicker: 'CORE ACTIVITIES',
      title: nb('핵심 활동 여섯 줄을 영문 소제목 아래에 적었습니다'),
      body: [nb('K-웰니스 프로그램 연구와 아로마테라피 스터디부터 K-Beauty와 웰니스 시장 조사까지 동아리가 할 일을 한 줄씩 나눴습니다.')],
      media: { photo: i('info-core', 1970, 880, '핵심 활동') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'IDEAL CANDIDATE',
      title: nb('함께할 사람은 관심사로 적었습니다'),
      body: [nb('브랜드를 함께 실험할 사람과 몸의 균형과 웰니스에 관심 있는 사람, 기획과 콘텐츠와 디자인에 관심 있는 사람을 찾는다고 적었습니다.')],
      media: { photo: i('info-ideal', 1970, 580, '인재상') },
    },
    {
      type: 'split',
      kicker: 'OPEN POSITIONS',
      title: nb('모집 분야와 지원 방법은 맨 아래에 둡니다'),
      body: [nb('브랜드 기획팀과 콘텐츠 제작팀, 웰니스 연구팀과 운영팀, 일반 부원을 한 줄에 놓고 문자로 지원받는다고 적었습니다.')],
      media: { photo: i('info-apply', 1970, 920, '모집 분야와 지원 방법') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      full: true,
      kicker: 'Typography',
      title: nb('동아리 이름을 포스터 폭 가득 넣었습니다'),
      body: [nb('GLOW IN 로고타이프를 맨 아래에 흰색으로 크게 두었습니다.')],
      images: [i('d-logo', 2400, 458, '하단 로고타이프')],
    },
    {
      type: 'gallery',
      full: true,
      kicker: 'Logo',
      title: nb('로고 원본은 먹색과 장밋빛, 아이보리로 나뉩니다'),
      body: [nb('로고 원본 파일을 브랜드 사이트의 아이보리와 먹색, 포스터 갈색 판 위에 놓았습니다.')],
      images: [i('logo-plates', 2400, 1500, '로고 원본 3색')],
    },
    {
      type: 'gallery',
      bg: 'alt',
      cols: 1,
      images: [i('poster', 1697, 2400, '포스터 전체')],
    },
    {
      type: 'credits',
      title: 'GLOW IN 모집 포스터',
      body: [nb('웰니스 창업동아리 GLOW IN 신규 부원 모집 포스터')],
      dl: [['기간', '2026. 3.'], ['작업', '1인'], ['도구', 'Adobe Illustrator와 Google Gemini']],
    },
  ],
}
