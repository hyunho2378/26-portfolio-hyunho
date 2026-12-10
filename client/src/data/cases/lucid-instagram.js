// 전공 운영위원회 인스타그램 카드뉴스 케이스 스터디 원고. 그래픽 작품 구조(표지, 개요, 의도와 그림 짝, 마무리).
// 출처: projects.js 카드, thumbs/lucid-instagram.png(게시물 여섯 장 원본 묶음, 726x953).
// 공개 인스타그램 게시물 캡처는 쓰지 않는다(사용자 지시 2026. 12. 10.). 피그마 원본 프레임은 2차에서 사용자가 허락했다. 2인 작업이므로 내 역할은 카드 contribution 범위만 적는다.
// 색과 글꼴: 피그마 2026 LUCID 파일 인스타 게시물 페이지(2026. 12. 10. 읽기). 분홍 #E27DA6, 검정 바탕 #000000~#292929, 물음표 #0F0F0F, 제목 Hallym Bold(한림체).
// 한림체는 사용자 Downloads/Hallym-TTF/HallymB.ttf를 woff2로 바꿔 fonts/에 두었다. 로고는 99. 로고/최종파일/루시드 로고_컬러.svg.
// 2차(사용자 허락 2026. 12. 10.): 피그마 2026 LUCID 인스타 게시물 원본 프레임 6장(1080x1440)을 내보내 썼다. 325:363 f-cover, 326:4373 f-lecture-1, 326:4465 f-lecture-2, 739:41 f-vision, 739:116 f-vision-info, 989:653 f-character. 학번이 보이는 수상작 프레임은 쓰지 않았다.
const i = (n, w, h, alt) => ({ src: `/case/lucid-instagram/${n}.webp`, w, h, alt })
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
      cols: 2,
      title: '학사 안내는 분홍 바탕에 유리 질감 판을 올렸습니다',
      body: ['강의 소개 게시물은 판 위에 과목별 시간표와 강의실, 수업 내용을 적었습니다.'],
      images: [i('f-lecture-1', 1080, 1440, '강의 소개 1'), i('f-lecture-2', 1080, 1440, '강의 소개 2')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '행사 안내는 검정 바탕에 분홍 제목을 씁니다',
      body: ['전공 비전 설명회 안내는 일시와 장소, 대상을 분홍 소제목 아래에 차례로 적었습니다.'],
      media: { photo: i('f-vision-info', 1080, 1440, '') },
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
