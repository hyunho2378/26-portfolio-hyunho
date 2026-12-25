// 강원디자인랩 통합 안내 리플렛 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 전람회 패널(작품/강원디자인랩 통합 안내 리플렛 디자인.pdf, thumbs/gangwon-leaflet.png에서 잘라 씀).
// theme 출처(2026. 12. 10.): 리플릿 지정 색 #625EA8과 #45499C(전람회 패널 표기), 안쪽 면 바탕 #FFFEFE와 차콜 #3E3939, 글자 검정 #0D0D0D(최종 시안 리플렛 앞뒤 SVG 채우기).
// 제목 서체는 리플릿이 따르는 CI 매뉴얼 지정 서체 본고딕(웹에서는 같은 글꼴인 Noto Sans KR). 시안 글자는 윤곽선이라 서체 이름이 파일에 남아 있지 않다.
// 로고는 피그마 노드 1:1304 SVG를 리플릿 뒷면처럼 흰색으로 칠했고, 눈 아이콘은 리플릿 안쪽 AI 어드바이저 그림과 같은 피그마 노드 1:1298.
// 2차(2026. 12. 10.): 최종 원본(갓생살기프로젝트/플랫폼 리플릿/최종/플랫폼 오프라인 안내 리플렛 외부.pdf, 내부.pdf)을 72dpi로 렌더한
// 펼친 면(orig-out, orig-in)과 부분 크롭(crop-cover, crop-ci, crop-mascot, crop-category, crop-guide). 리플릿용 .ai 원본은 찾지 못했다.
// 3차(2026. 12. 11.): 전람회 판넬 원본(갓생살기프로젝트/강원디자인전람회/팜플렛/팜플렛 판넬.ai, A1)을 폭 2400px로 렌더해 아래쪽 인쇄 시안 구역(panel-mock)을 한 장으로 싣는다.
// 판넬처럼 표지는 어두운 책상 사진 위에 흰 제목을 왼쪽에 얹는다(kv). 판넬과 리플릿 모두 글을 왼쪽에 붙여 layout 'left', bg 'deep'은 판넬 위쪽 #1C1D1C.
// 2차의 fold-open, fold-pair, color-in은 판넬 아래쪽을 나눠 자른 그림이라 panel-mock 한 장으로 합쳤다.
// 2인 작업이므로 내 역할은 카드 contribution 범위(디자인 90%)만 적는다.
const i = (n, w, h, alt) => ({ src: `/case/gangwon-leaflet/${n}.webp`, w, h, alt })
const F = [2400, 1705]

export default {
  id: 'gangwon-leaflet',
  brand: '#514F9B',
  theme: {
    page: '#45499C', ink: '#FFFFFF', accent: '#FFFFFF',
    alt: '#FFFEFE', altInk: '#0D0D0D', altAccent: '#45499C',
    deep: '#1C1D1C', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#625EA8', bandInk: '#FFFFFF',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.025em', body: "'Noto Sans KR', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap'] },
    motion: { text: 'fade', media: 'wipe', stagger: 110, parallax: 0.05, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: '리플릿',
      sub: '강원디자인랩 통합 안내 리플릿',
      logo: '/case/gangwon-leaflet/icons/gdl-logo-white.svg',
      kv: { src: '/case/gangwon-leaflet/cover-photo.webp', w: 2400, h: 2206, alt: '' },
    },
    {
      type: 'lead',
      lead: '웹 플랫폼의 여러 서비스를 3단 접지 한 장에 면마다 나눠 담았습니다.',
      body: ['도민과 비전공자, 디자인 종사자가 웹 플랫폼을 종이 한 장으로 미리 보는 오프라인 이용 안내서입니다.'],
      dl: [
        ['기간', '2025. 7.~2025. 8.'],
        ['형태', '플랫폼 홍보물, 2인 작업'],
        ['내 역할', '디자인 90%'],
      ],
    },
    // 최종 원본: 바깥 면
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Outside',
      title: '바깥 면은 소개와 연락처, 표지로 나눴습니다',
      images: [i('orig-out', ...F, '펼친 바깥 면 원본')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'Cover',
      title: '표지는 영문 이름을 크게 깔았습니다',
      body: ['영문 이름 Gangwon Design Lab을 큰 글자로 깔고 한글 이름 강원디자인랩을 위에 올렸습니다.'],
      media: { photo: i('crop-cover', 940, 2000, '표지') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'CI',
      title: '소개 면에 CI 규정을 줄여 넣었습니다',
      body: ['워드마크와 로고타이프, 시그니처를 한 상자에 담고 서체 이름을 아래에 적었습니다.'],
      media: { photo: i('crop-ci', 1478, 1091, '플랫폼 상징 상자') },
    },
    {
      type: 'split',
      kicker: 'Mascot',
      title: '서포터즈 모집 칸에 마스코트를 세웠습니다',
      body: ['모집 대상은 강원 지역에 사는 만 15세 이상 29세 이하 청년입니다.'],
      media: { photo: i('crop-mascot', 1478, 757, '서포터즈 모집 칸') },
    },
    // 최종 원본: 안쪽 면
    {
      type: 'gallery',
      kicker: 'Inside',
      title: '안쪽 면은 통합 이용 서비스를 소개합니다',
      images: [i('orig-in', ...F, '펼친 안쪽 면 원본')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      icon: '/case/gangwon-design-platform/icons/ai-eyes.svg',
      kicker: 'Detail',
      title: '강의 분야 표와 이용 방법을 크게 봅니다',
      body: [
        '강의 분야는 일반과 직장교육, 인공지능을 포함한 6개로 나눴습니다.',
        '이용 방법은 회원가입부터 수료증 발급까지 아이콘 4개로 이었습니다.',
      ],
      images: [
        i('crop-category', 1234, 2000, '강의 카테고리 표'),
        i('crop-guide', 1351, 2000, '이용 방법과 디지털 아카이브, AI 어드바이저'),
      ],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Panel',
      title: '전람회 판넬에 지정 색과 인쇄 시안을 모았습니다',
      body: ['밝은 보라 #625EA8과 짙은 보라 #45499C 두 색으로 표지 바탕과 표의 머리 칸을 칠했고, 접은 모습과 펼친 모습을 판넬 아래쪽에 나란히 놓았습니다.'],
      images: [i('panel-mock', 2400, 2398, '전람회 판넬 아래쪽 원본')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '강원디자인랩 통합 안내 리플릿',
      body: ['강원디자인진흥원 온라인 교육 플랫폼 홍보물'],
      dl: [['기간', '2025. 7.~2025. 8.'], ['작업', '2인'], ['도구', 'Adobe Illustrator와 Photoshop, Figma']],
    },
  ],
}
