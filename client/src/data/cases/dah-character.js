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
      sub: "전공 신규 캐릭터 공모전 웹사이트, 투표와 결과 시스템",
      layout: 'row',
      phones: [i('m-home', ...M, ''), i('m-content', ...M, ''), i('m-content2', ...M, '')],
    },
    {
      type: 'lead',
      lead: "제1회 디지털인문예술전공 신규 캐릭터 디자인 공모전 웹사이트 제작",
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
      title: 'Main',
      media: { screen: v('ch-home', '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Contest',
      images: [i('contest-poster', 2000, 1838, '공모 포스터 윗부분')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      title: 'Works',
      images: [v('ch-content', '작품 목록과 상세, 수상 결과, 사이트 녹화')],
    },
    {
      type: 'split',
      side: 'r',
      title: 'Work Detail',
      media: { pair: [i('m-poster', ...M, ''), i('m-poster2', ...M, '')], labels: ['시안', '개요와 콘셉트'] },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Awards',
      media: { pair: [i('m-award', ...M, ''), i('m-award2', ...M, '')], labels: ['수상 안내', '수상 결과'] },
    },
    {
      type: 'credits',
      title: '디인예 캐릭터 공모전',
      dl: [['형태', '개인 프로젝트'], ['기간', '2026']],
      links,
    },
  ],
}
