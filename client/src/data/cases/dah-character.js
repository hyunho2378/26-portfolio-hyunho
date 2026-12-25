// 디인예 캐릭터 공모전 케이스 스터디 원고 v2. 출처: projects.js 카드, 공개 사이트(dah-new-character-contest.vercel.app) 실제 화면,
// 공모 포스터 원본(LUCID 폴더 02. 공모전/01. 디인예 신규 캐릭터 공모전/캐릭터공모전_최종.png 윗부분 = contest-poster.webp).
// 배치: 사이트 첫 화면은 #1A1A1A 바탕 왼쪽에 SUIT 700 큰 영문(DIGITAL ARTS & HUMANITIES)을 회색 단계로 쌓는다. 그래서 layout 'left'.
// theme 출처: 사이트 tokens.js와 계산 스타일(바탕 #1A1A1A, bg-deep #0A0A0A, 글자 #F0F0F0, accent #E27DA6, 큰 영문 SUIT 700 자간 -0.03em),
// 로고 src/assets/logo.svg(머리말의 DAH 로고). 1인 작업. 화면 속 출품자 학번과 제작자 메일은 흐리게 처리했다.
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 조작하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/dah-character/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/dah-character/v/${n}.webp`, video: `/case/dah-character/v/${n}.mp4`, w: 1440, h: 900, alt })
const M = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://dah-new-character-contest.vercel.app/' }]

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'dah-character',
  brand: '#C2457A',
  theme: {
    page: '#1A1A1A', ink: '#F0F0F0', accent: '#E27DA6',
    alt: '#E27DA6', altInk: '#0A0A0A', altAccent: '#0A0A0A',
    deep: '#0A0A0A', deepInk: '#F0F0F0', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#0A0A0A',
    font: { title: "'SUIT Variable', 'SUIT', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.03em', body: "'Pretendard', sans-serif", css: ['https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.css', 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css'] },
    motion: { text: 'rise', media: 'iris', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'bare',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-character/icons/dah-logo.svg',
      title: 'Character Contest',
      sub: '디인예 신규 캐릭터 공모전 웹사이트',
      layout: 'row',
      phones: [i('m-home', ...M, ''), i('m-content', ...M, ''), i('m-content2', ...M, '')],
    },
    {
      type: 'lead',
      lead: nb('디지털인문예술전공 첫 신규 캐릭터 공모전의 출품작 9점과 수상 결과를 사이트 하나에 모았습니다.'),
      body: [
        nb('전공생과 교수진이 출품작을 둘러본 뒤 투표했고, 투표가 끝나자 같은 사이트에 수상작을 공개했습니다.'),
        nb('전공에서 처음으로 바이브 코딩으로 만든 웹사이트입니다.'),
      ],
      dl: [
        ['기간', '2026'],
        ['형태', '개인 프로젝트'],
        ['주최', '디지털인문예술전공 운영위원회 LUCID'],
        ['내 역할', 'UX와 UI 디자인, 프런트엔드 100%'],
      ],
      links,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Main',
      title: nb('첫 화면은 큰 영문이 회색 단계로 내려옵니다'),
      body: [nb('DIGITAL ARTS & HUMANITIES 아래로 NEW CHARACTER CONTEST가 오른쪽 정렬로 이어지고, 내려가면 전시 소개와 시상, 만든 사람이 나옵니다.')],
      media: { screen: v('ch-home', '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Contest',
      title: nb('공모 포스터로 3월 23일부터 출품작을 받았습니다'),
      body: [nb('포스터에 접수와 투표 기간, 시상 내역을 적었고 출품작 9점은 사이트에 번호 순서로 펼쳤습니다.')],
      images: [i('contest-poster', 2000, 1838, '공모 포스터 윗부분')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      kicker: 'Works',
      title: nb('작품 카드를 누르면 시안과 콘셉트가 열립니다'),
      body: [nb('작품 페이지에서 캐릭터 이름과 소개를 읽고 카드를 누르면 상세가 열립니다. 메뉴의 Award로 넘어가면 1등부터 3등까지 수상작이 놓입니다.')],
      images: [v('ch-content', '작품 목록과 상세, 수상 결과, 사이트 녹화')],
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Work Detail',
      title: nb('상세 페이지에 시안과 개요, 콘셉트를 모았습니다'),
      body: [nb('출품자가 낸 시안 한 장을 크게 두고 캐릭터 개요와 콘셉트 글을 붙였습니다.')],
      media: { pair: [i('m-poster', ...M, ''), i('m-poster2', ...M, '')], labels: ['시안', '개요와 콘셉트'] },
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Awards',
      title: '투표가 끝나면 수상작 세 점을 공개합니다',
      body: [
        nb('심사 점수는 주전공 학생과 복수 전공 학생, 교수진의 투표 결과로만 매겼습니다(투표 100%).'),
        nb('1등 작품은 전공 공식 캐릭터로 웰컴 키트와 포스터에 쓸 예정이라고 첫 화면에 알렸습니다.'),
      ],
      media: { pair: [i('m-award', ...M, ''), i('m-award2', ...M, '')], labels: ['수상 안내', '수상 결과'] },
    },
    {
      type: 'credits',
      title: '디인예 캐릭터 공모전',
      body: [nb('제1회 디지털인문예술전공 신규 캐릭터 디자인 공모전 웹사이트')],
      dl: [['형태', '개인 프로젝트'], ['기간', '2026']],
      links,
    },
  ],
}
