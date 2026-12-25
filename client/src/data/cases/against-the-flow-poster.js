// Against the Flow 전시 포스터 케이스 스터디 원고 v3. 1인 작업, 2026-1 전시회 포스터 공모전 최우수상.
// 원본: 제출본(01. 26-1학기/06. 전공 동아리/아이소/공모전/Against the Flow/20222583_주현호_Against the Flow.pdf, A2 1190.55 × 1683.78pt),
// 일러스트레이터 원본 전시회포스터.ai 대지 4개(80dpi, ab1~ab4), 전시회포스터2.ai 1쪽의 다른 시안(mistakes),
// 제출 설명(Against the Flow 설명.rtf)의 보행자 8명과 노란색 의미, AI 활용 범위.
// 수상: 운영위원회 LUCID 수상작 발표 게시물(14. 인스타게시물/08. 장서표:전시회포스터공모전/01. 결과/루시드_전시포스터수상작_2.png), 학번 줄은 잘라 냈다.
// 사용처: 전시 웹사이트(26-1-dah-exhibition.vercel.app) 첫 화면을 1440 × 900으로 녹화(2026. 12. 11., v/site.mp4). 사이트 제목 26-1 DAH EXHIBITION: Against the Flow.
// 배치: 포스터가 왼쪽 정렬(왼쪽 위 날짜, 왼쪽 아래 DAH EXHIBITION)이라 layout left. 표지는 웹사이트 첫 화면처럼 횡단보도 장면 위에 제목을 얹는다(kv).
// theme 출처: 포스터 원본 픽셀. 아스팔트 회색 #373A3C, 그림자 검정 #101113, 제목과 옷 노랑 #F0B61C. 제목 서체는 포스터 글자와 같은 Pretendard 굵은 자.
// 영문 소제목은 포스터에 없어 kicker를 쓰지 않는다. ChatGPT 원본 그림 파일은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/against-the-flow-poster/${n}.webp`, w, h, alt })
const ab = (n, alt) => i(`ab${n}`, 1323, 1871, alt)

export default {
  id: 'against-the-flow-poster',
  brand: '#D6A622',
  theme: {
    page: '#373A3C', ink: '#FFFFFF', accent: '#F0B61C',
    alt: '#F0B61C', altInk: '#101113', altAccent: '#101113',
    deep: '#101113', deepInk: '#FFFFFF', deepAccent: '#F0B61C',
    band: '#F0B61C', bandInk: '#101113',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.02em' },
    motion: { text: 'mask', media: 'curtain', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      kv: i('cover', 2400, 1350, ''),
      title: 'Against the Flow',
      sub: "글로벌 디지털 시스템과 로컬 휴먼 터치가 교차하는 횡단보도 키비주얼",
    },
    {
      type: 'lead',
      lead: "글로벌 디지털 시스템과 로컬 휴먼 터치가 교차하는 횡단보도 키비주얼",
      dl: [
        ['기간', '2026. 5.'],
        ['형태', '전시 포스터, 개인 프로젝트'],
        ['내 역할', 'AI와 그래픽 디자인 100%'],
        ['도구', '어도비 일러스트레이터와 포토샵'],
        ['수상', '2026-1 전시회 포스터 공모전 최우수상'],
      ],
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Layout',
      images: [i('full', 1697, 2400, '공모전 제출본, A2')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Key Visual',
      media: { photo: i('hands', 1550, 1600, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Crowd',
      media: { photo: i('walker', 1429, 1482, '휴대폰을 보며 걷는 보행자') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Color',
      media: { photo: i('yellow', 2400, 1026, '') },
    },
    {
      type: 'gallery',
      title: 'Exploration',
      images: [ab(1, '대지 1'), ab(2, '대지 2'), ab(3, '대지 3'), ab(4, '대지 4')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      title: 'Exploration',
      media: { photo: i('mistakes', 1323, 1871, '전시회포스터2.ai 대지 1') },
    },
    {
      type: 'split',
      title: 'Process',
      media: { photo: i('crowd', 1707, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Award',
      media: { photo: i('award', 1600, 1946, '운영위원회 LUCID 수상작 발표 게시물') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Website',
      images: [{ src: '/case/against-the-flow-poster/v/site.webp', video: '/case/against-the-flow-poster/v/site.mp4', w: 1920, h: 1200, alt: '전시 웹사이트 첫 화면' }],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      dl: [['기간', '2026. 5.'], ['형태', '개인 프로젝트'], ['도구', '어도비 일러스트레이터와 포토샵']],
      links: [{ label: '전시 웹사이트', url: 'https://26-1-dah-exhibition.vercel.app/' }],
    },
  ],
}
