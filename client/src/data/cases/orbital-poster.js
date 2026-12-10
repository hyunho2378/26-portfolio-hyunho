// 25-2 디지털인문예술전공 전시 포스터 ORBITAL 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 원본 포스터(작품/orbital-poster.png)와 움직이는 포스터(orbital-poster.gif, 124프레임). 1인 작업.
// 2차(2026. 12. 10.): 원본 포스터 PNG(thumbs, 4763x6736)에서 가운데 구체 부분을 잘라(sphere) 더했다. 작업 원본 .ai와 .psd는 찾지 못했다.
// theme 출처(2026. 12. 10.): 원본 포스터 픽셀. 위쪽 하늘색 #E5EFF9, 아래쪽 #A0C9EC, 고리 가장 짙은 파랑 #266B98, 글자 검정 #000000.
// 원본 작업 파일이 없어 제목 서체는 12.02와 DAH EXHIBITION 글자 모양으로 판별한 Inter Bold(구글 폰트). 로고는 포스터 오른쪽 아래 DAH 한림대학교 로고를 잘라 바탕만 투명하게 뺐다.
const i = (n, w, h, alt) => ({ src: `/case/orbital-poster/${n}.webp`, w, h, alt })
const M = [1600, 638]

export default {
  id: 'orbital-poster',
  brand: '#A3CAEA',
  theme: {
    page: '#E5EFF9', ink: '#000000', accent: '#266B98',
    alt: '#A0C9EC', altInk: '#000000', altAccent: '#000000',
    deep: '#266B98', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#266B98', bandInk: '#FFFFFF',
    font: { title: "'Inter', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap'] },
    motion: { text: 'blur', media: 'iris', stagger: 100, parallax: 0.12, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'ORBITAL',
      sub: '2025년 2학기 디지털인문예술전공 프로젝트 전시 포스터',
      logo: '/case/orbital-poster/icons/dah-logo.png',
      cover: i('cover', 2400, 1348, ''),
    },
    {
      type: 'lead',
      lead: '디지털인문예술전공 학생들의 프로젝트 전시를 알리는 메인 포스터와 움직이는 포스터입니다.',
      body: ['유리 질감의 고리가 가운데 구체를 감싸는 그림으로 인문학과 기술을 함께 배우는 전공을 나타냈습니다.'],
      dl: [
        ['기간', '2025. 10.'],
        ['형태', '전시 메인 포스터와 움직이는 포스터'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Google Gemini와 Veo 3.1, Adobe Illustrator'],
      ],
    },
    {
      type: 'demo',
      title: '움직이는 포스터에서 고리가 돌아갑니다',
      body: ['같은 화면을 약 8초 길이의 반복 영상으로 만들어 고리가 각도를 바꾸며 도는 장면을 담았습니다.'],
      kind: 'screen',
      frames: [
        i('motion-1', ...M, ''),
        i('motion-2', ...M, ''),
        i('motion-3', ...M, ''),
        i('motion-4', ...M, ''),
        i('motion-5', ...M, ''),
        i('motion-6', ...M, ''),
      ],
    },
    {
      type: 'split',
      bg: 'alt',
      title: '투명한 고리 안에 빛줄기와 초록 입자를 넣었습니다',
      body: ['하얀 빛줄기와 초록 입자를 고리 속에 흩어 두어 유리 질감이 드러나게 했습니다.'],
      media: { photo: i('glass', 1540, 1973, '고리 확대') },
    },
    // 원본 포스터 가운데 구체 부분 크롭
    {
      type: 'split',
      title: '가운데 구체 안에 지도 무늬를 넣었습니다',
      body: ['흰 선으로 그린 지도 무늬가 유리 구체 안에 떠 있습니다.'],
      media: { photo: i('sphere', 1060, 1260, '가운데 구체 확대') },
    },
    {
      type: 'split',
      side: 'r',
      title: '전시 날짜와 장소를 맨 위에 크게 두었습니다',
      body: ['12월 2일부터 4일까지 Campus Life Center에서 열리는 일정을 굵은 숫자로 적고 함께하는 기관 이름은 오른쪽에 작게 붙였습니다.'],
      media: { photo: i('type-top', 2400, 606, '포스터 위쪽 일정') },
    },
    {
      type: 'split',
      title: '전시 이름은 왼쪽 아래에 굵게 쌓았습니다',
      body: ['2025-2와 DAH EXHIBITION을 굵은 산세리프로 쌓고 전공 로고를 오른쪽 끝에 맞췄습니다.'],
      media: { photo: i('type-bottom', 2400, 897, '전시 이름 2025-2 DAH EXHIBITION') },
    },
    {
      type: 'gallery',
      full: true,
      images: [i('rings', 2400, 1139, '고리 아래쪽 확대')],
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '하늘색 바탕 위에 고리 하나만 크게 놓았습니다',
      body: ['위에서 아래로 짙어지는 하늘색 바탕에 글자는 검정 하나로 맞췄습니다.'],
      images: [i('poster', 1697, 2400, '포스터 전체'), i('zoom', 1698, 2400, '가운데 고리 확대')],
      cols: 2,
    },
    {
      type: 'credits',
      title: 'ORBITAL',
      body: ['2025년 2학기 디지털인문예술전공 프로젝트 전시 메인 포스터'],
      dl: [['기간', '2025. 10.'], ['작업', '1인'], ['도구', 'Google Gemini와 Veo 3.1, Adobe Illustrator']],
    },
  ],
}
