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
      title: 'LUCID',
      sub: '전공 운영위원회 인스타그램 카드 뉴스',
      objects: [
        { ...i('f-cover', 1080, 1440, ''), style: { width: '22%', left: '12%', top: '4%', rotate: '-5deg' } },
        { ...i('f-vision', 1080, 1440, ''), style: { width: '22%', left: '41%', top: '0%' } },
        { ...i('f-character', 1080, 1440, ''), style: { width: '22%', right: '10%', top: '6%', rotate: '5deg' } },
      ],
    },
    {
      type: 'lead',
      bg: 'alt',
      lead: '디지털인문예술전공 운영위원회 공식 인스타그램의 학사와 행사 안내 카드 뉴스를 만들고 계정을 운영합니다.',
      body: ['전공 색인 분홍과 반투명 유리 질감을 쓰고 게시물은 인스타그램 3:4 규격에 맞췄습니다.'],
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
      kicker: 'Contest',
      title: '공모전과 박람회 안내는 분홍 바탕입니다',
      body: ['표지 왼쪽 위에 제목과 기간을 차례로 적고 오른쪽 아래에 LUCID 휘장을 반투명하게 깔았습니다.'],
      images: [p('contest-bookplate', '장서표 디자인 공모전'), p('contest-poster', '포스터 디자인 공모전'), p('fair-1', '전공박람회 안내')],
    },
    {
      type: 'gallery',
      cols: 3,
      bg: 'deep',
      kicker: 'Event',
      title: '총회와 전시회 안내는 검정 바탕에 분홍 제목을 씁니다',
      body: ['행사 이름 줄만 분홍으로 바꾸고 일시와 장소는 흰 글자 한 줄에 모았습니다.'],
      images: [p('closing', '시상식과 종강 총회'), p('exhibit-2', '2학기 프로젝트 전시회 안내'), p('club-exhibit', '전공 동아리 전시회 안내')],
    },
    {
      type: 'gallery',
      cols: 2,
      kicker: 'Inner Page',
      title: '안쪽 장은 유리 질감 판 위에 내용을 적습니다',
      body: ['강의 소개 게시물은 판 위에 과목별 시간표와 강의실, 수업 내용을 적었습니다.'],
      images: [i('f-lecture-1', 1080, 1440, '강의 소개 1'), i('f-lecture-2', 1080, 1440, '강의 소개 2')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      kicker: 'Inner Page',
      title: '행사 안내 장은 분홍 소제목 아래에 정보를 나눕니다',
      body: ['전공 비전 설명회 안내는 일시와 장소, 대상을 분홍 소제목 아래에 차례로 적었습니다.'],
      media: { photo: i('f-vision-info', 1080, 1440, '') },
    },
    {
      type: 'gallery',
      cols: 3,
      bg: 'alt',
      kicker: '3D Icon',
      title: '접수와 발표 게시물에는 3D 아이콘 하나를 크게 올렸습니다',
      body: ['편지 봉투와 돋보기, 상장 아이콘을 게시물 아래쪽에 두어 무엇을 알리는 글인지 먼저 보이게 했습니다.'],
      images: [p('exhibit-entry', '프로젝트 전시회 접수 안내'), p('faq', '프로젝트 전시회 자주 묻는 질문'), p('character-result', '신규 캐릭터 공모전 수상작 발표')],
    },
    {
      type: 'split',
      kicker: 'Schedule',
      title: '전시회 일정은 달 숫자를 표지 가득 키웠습니다',
      body: ['2학기 전시회 일정 게시물은 11과 November만 크게 두고 나머지 글자를 줄였습니다.'],
      media: { photo: p('schedule', '2학기 전시회 일정') },
    },
    {
      type: 'credits',
      title: 'LUCID',
      body: ['디지털인문예술전공 운영위원회 공식 카드 뉴스'],
      dl: [['기간', '2026. 1.~현재'], ['작업', '2인'], ['도구', 'Figma']],
      links,
    },
  ],
}
