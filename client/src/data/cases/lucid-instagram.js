// 전공 운영위원회 인스타그램 카드뉴스 케이스 스터디 원고 v2. 그래픽 작품 구조(표지, 개요, 게시물 원본 묶음, 마무리).
// 출처: projects.js 카드, 게시물 원본 PNG(3072x4096)를 1080x1440으로 줄인 p/*.webp.
//   데스크톱 01. 26-1학기/1. 디인예 운영위원회 'LUCID'/14. 인스타게시물(장서표공모전_1, 전시포스터공모전_1, 전공박람회_1, 종총_1, 캐릭터공모전결과_1)과
//   00. 26-2학기/00. 디인예 운영위원회 LUCID/00. 인스타 게시물(전시회접수_1, 질문_1, 5월_1, 전시안내_2학기_1, 동아리전시_1). 연락처가 적힌 안쪽 장과 학번이 보이는 수상작 장, 사람 사진 장은 쓰지 않았다.
// 피그마 원본 프레임(사용자 허락 2026. 12. 10.): 2026 LUCID 인스타 게시물 325:363 f-cover, 326:4373 f-lecture-1, 326:4465 f-lecture-2, 739:41 f-vision, 739:116 f-vision-info, 989:653 f-character.
// 배치: 게시물이 모두 왼쪽 위 제목, 왼쪽 정렬이므로 layout left. 게시물처럼 분홍 장(alt)과 검정 장(deep)을 번갈아 둔다. 게시물에 영문 소제목이 없어 kicker는 쓰지 않는다.
// 색과 글꼴: 피그마 2026 LUCID 파일 인스타 게시물 페이지(2026. 12. 10. 읽기). 분홍 #E27DA6, 검정 바탕 #000000~#292929, 물음표 #0F0F0F, 제목 Hallym Bold(한림체).
// 한림체는 사용자 Downloads/Hallym-TTF/HallymB.ttf를 woff2로 바꿔 fonts/에 두었다. 로고는 99. 로고/최종파일/루시드 로고_컬러.svg. 2인 작업이므로 내 역할은 카드 contribution 범위만 적는다.
const i = (n, w, h, alt) => ({ src: `/case/lucid-instagram/${n}.webp`, w, h, alt })
const p = (n, alt) => ({ src: `/case/lucid-instagram/p/${n}.webp`, w: 1080, h: 1440, alt })
const links = [{ label: '인스타그램', url: 'https://www.instagram.com/hallym_lucid/' }]

export default {
  id: 'lucid-instagram',
  brand: '#E27DA6',
  theme: {
    page: '#0F0F0F', ink: '#FFFFFF', accent: '#E27DA6',
    alt: '#E27DA6', altInk: '#0F0F0F', altAccent: '#000000',
    deep: '#292929', deepInk: '#FFFFFF', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#0F0F0F',
    font: { title: "'Hallym Case', 'Pretendard Variable', sans-serif", titleWeight: 700, titleTrack: '-0.02em', faces: [{ family: 'Hallym Case', src: '/case/lucid-instagram/fonts/HallymB.woff2', weight: 700 }] },
    motion: { text: 'slide', media: 'rise', stagger: 100, parallax: 0.08, dur: 800 },
    device: 'flat', flow: 'straight',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/lucid-instagram/icons/lucid-logo.svg',
      title: 'Lucid',
      sub: "학과 공식 소통 채널 운영 및 카드뉴스 제작",
      objects: [
        { ...i('f-cover', 1080, 1440, ''), style: { width: '22%', left: '12%', top: '4%', rotate: '-5deg' } },
        { ...i('f-vision', 1080, 1440, ''), style: { width: '22%', left: '41%', top: '0%' } },
        { ...i('f-character', 1080, 1440, ''), style: { width: '22%', right: '10%', top: '6%', rotate: '5deg' } },
      ],
    },
    {
      type: 'lead',
      bg: 'alt',
      lead: "학과 공식 소통 채널 운영 및 카드뉴스 제작",
      dl: [
        ['기간', '2026. 1.~현재'],
        ['형태', '2인 작업'],
        ['내 역할', '기획 90%와 디자인 50%, 운영 100%'],
      ],
      links,
    },
    {
      type: 'gallery',
      cols: 3,
      title: 'Contest',
      images: [p('contest-bookplate', '장서표 디자인 공모전'), p('contest-poster', '포스터 디자인 공모전'), p('fair-1', '전공박람회 안내')],
    },
    {
      type: 'gallery',
      cols: 3,
      bg: 'deep',
      title: 'Event',
      images: [p('closing', '시상식과 종강 총회'), p('exhibit-2', '2학기 프로젝트 전시회 안내'), p('club-exhibit', '전공 동아리 전시회 안내')],
    },
    {
      type: 'gallery',
      cols: 2,
      title: 'Inner Page',
      images: [i('f-lecture-1', 1080, 1440, '강의 소개 1'), i('f-lecture-2', 1080, 1440, '강의 소개 2')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      title: 'Inner Page',
      media: { photo: i('f-vision-info', 1080, 1440, '') },
    },
    {
      type: 'gallery',
      cols: 3,
      bg: 'alt',
      title: '3D Icon',
      images: [p('exhibit-entry', '프로젝트 전시회 접수 안내'), p('faq', '프로젝트 전시회 자주 묻는 질문'), p('character-result', '신규 캐릭터 공모전 수상작 발표')],
    },
    {
      type: 'split',
      title: 'Schedule',
      media: { photo: p('schedule', '2학기 전시회 일정') },
    },
    {
      type: 'credits',
      title: 'Lucid',
      dl: [['기간', '2026. 1.~현재'], ['작업', '2인'], ['도구', 'Figma']],
      links,
    },
  ],
}
