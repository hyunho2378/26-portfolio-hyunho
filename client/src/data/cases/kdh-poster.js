// 케이팝 데몬 헌터스 외전 예고 포스터 케이스 스터디 원고 v3. 5인 팀 수업 프로젝트에서 내 몫인 포스터 기획과 제작 100%만 쓴다. 팀원 이름과 팀명, 학번은 넣지 않는다.
// 원본: 포스터 원본 PNG(작품/kdh-poster.png), 발표 PDF(public/pdf/kdh-poster.pdf, 50쪽).
// 발표 44쪽 포스터 분석은 오른쪽 포스터를 빼고 왼쪽 분석 칸만 144dpi로 잘라 s44.webp로 싣는다. 표지(1쪽)는 팀원 학번이 있어 쓰지 않는다. 원본 .ai와 .psd는 컴퓨터에서 찾지 못했다.
// 배치: 포스터와 발표 표지, 장 구분 쪽이 가운데 정렬이라 layout center. 표지는 발표 1쪽처럼 가운데 제목 아래 루미를 둔다(포스터 세로 1000~3679 픽셀을 16:9로 자른 hero.webp). 맨 위 문구는 아래 문구 블록에만 싣는다.
// kicker: 포스터를 다룬 발표 장 이름 VISUALIZATION & EXPANSION과 44쪽 분석 칸 머리말(배경, 캐릭터, 오브제)을 그대로 쓴다.
// theme 출처: 발표 PDF 픽셀. 바탕 검정 #000000, 표지 보라 #1C0224, 장 끝 보라 #16022E, 제목과 칸 테두리 보라 #B374FF, 노랑 #F5E328.
// 제목 서체: 포스터 IN MY WILL 글자는 Futura Medium과 같은 글자꼴로 보인다(유료). 무료로 가장 가까운 Jost(구글 폰트)를 쓴다.
const i = (n, w, h, alt) => ({ src: `/case/kdh-poster/${n}.webp`, w, h, alt })
const links = [
  { label: '프로젝트 포트폴리오', url: 'https://lgh1726.wixsite.com/in-my-will' },
  { label: '발표 자료 PDF', url: '/pdf/kdh-poster.pdf' },
]

export default {
  id: 'kdh-poster',
  brand: '#7563E3',
  theme: {
    page: '#000000', ink: '#FFFFFF', accent: '#B374FF',
    alt: '#1C0224', altInk: '#FFFFFF', altAccent: '#F5E328',
    deep: '#16022E', deepInk: '#FFFFFF', deepAccent: '#F5E328',
    band: '#B374FF', bandInk: '#000000',
    font: { title: "'Jost', 'Pretendard', sans-serif", titleWeight: 500, titleTrack: '0.02em', titleCase: 'uppercase', css: ['https://fonts.googleapis.com/css2?family=Jost:wght@500&display=swap'] },
    motion: { text: 'slide', media: 'wipe', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      title: 'In My Will',
      sub: "판타지 서사 세계관 확장 티저 포스터",
      cover: i('hero', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: "판타지 서사 세계관 확장 티저 포스터",
      dl: [
        ['기간', '2025. 11.~2025. 12.'],
        ['수업', '대중서사양식의 이해 팀 프로젝트, 5명'],
        ['맡은 일', '포스터 기획과 제작 100%'],
        ['도구', 'Google Gemini와 어도비 일러스트레이터, 포토샵'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: 'Visualization & Expansion',
      images: [i('full', 1697, 2400, '포스터 원본')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Structure',
      images: [i('s44', 2290, 2160, '발표 자료 44쪽 포스터 분석')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Character',
      media: { photo: i('face', 1700, 1300, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'Costume',
      media: { photo: i('outfit', 2400, 1800, '') },
    },
    {
      type: 'split',
      title: 'Object',
      media: { photo: i('brooch', 1050, 1050, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Background',
      media: { photo: i('split-bg', 2400, 983, '') },
    },
    {
      type: 'gallery',
      title: 'Layout',
      images: [i('tagline', 2400, 377, '포스터 맨 위 문구'), i('release', 2400, 340, '포스터 맨 아래 공개 정보')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [i('title', 2400, 852, '제목 글자')],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'IN MY WILL 예고 포스터',
      dl: [['과목', '대중서사양식의 이해'], ['기간', '2025. 11.~2025. 12.'], ['팀', '5명']],
      links,
    },
  ],
}
