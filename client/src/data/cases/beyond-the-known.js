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
      title: 'Beyond The Known',
      sub: "출품작 20점을 별자리로 보여 주는 포스터 공모전 웹사이트",
      screen: v('bk-sky', ''),
    },
    {
      type: 'lead',
      lead: "2026-2 전시회 포스터 공모전 BEYOND THE KNOWN 웹사이트 제작",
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
      title: 'Key Visual',
      media: { photo: i('contest-poster', 1400, 1980, '공모 홍보 포스터') },
    },
    {
      type: 'split',
      title: 'Stars',
      media: { screen: i('hover', ...D, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      title: 'Interaction',
      images: [v('bk-open', '별을 눌러 작품 창 열기와 넘기기, 사이트 녹화')],
    },
    {
      type: 'split',
      side: 'r',
      title: 'Work Detail',
      media: { screen: i('ai', ...D, '') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Awards',
      media: { screen: v('bk-awards', '') },
    },
    {
      type: 'gallery',
      cols: 2,
      title: 'Awards',
      images: [i('awards', ...D, '최우수상'), i('awards-2', ...D, '우수상')],
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: '모바일 화면',
      phones: [
        i('m-home', ...P, '홈'),
        i('m-sky', ...P, '별자리 하늘'),
        i('m-work', ...P, '작품 창'),
        i('m-awards', ...P, '수상작'),
      ],
    },
    {
      type: 'credits',
      title: 'Beyond The Known',
      dl: [['기간', '2026. 11.'], ['출품', '20점'], ['작업', '1인']],
      links,
    },
  ],
}
