// 25-2 디지털인문예술전공 전시 포스터 ORBITAL 케이스 스터디 원고 v3. 1인 작업.
// 출처: 제출용 원본 포스터 PDF(작품/4. 포스터_20222583 주현호.pdf, A2 1190.55 × 1683.78pt 한 장), 움직이는 포스터(작품/orbital-poster.gif, 800 × 1132, 7.75초), projects.js 카드.
// 3차(2026. 12. 11.): 원본 PDF를 폭 2400px로 렌더해 포스터 전체(s-poster)와 아래쪽 전시 이름(s-title)을 싣는다.
// 움직이는 포스터 GIF를 H.264 mp4(v/motion.mp4, 1.7MB)로 옮겨 원본 포스터 옆에 나란히 둔다. 2차의 6장 넘김(motion-*)과 type-bottom은 영상과 겹쳐 뺐다.
// 배치: 포스터가 전시 이름을 왼쪽 아래에 붙여 쌓아 layout 'left'(비대칭 offset은 표지 부제 칸이 글자 한두 개 폭으로 줄어 쓰지 못했다). 표지는 포스터 고리를 전면 kv로 깐다. 포스터에 영문 소제목이 없어 kicker는 쓰지 않는다.
// theme 출처: 원본 포스터 픽셀. 위쪽 하늘색 #E5EFF9, 아래쪽 #A0C9EC, 고리 가장 짙은 파랑 #266B98, 글자 검정 #000000.
// 제목 서체: 12.02와 DAH EXHIBITION 글자 모양으로 판별한 Inter Bold(구글 폰트). 로고는 포스터 오른쪽 아래 DAH 한림대학교 로고.
const i = (n, w, h, alt) => ({ src: `/case/orbital-poster/${n}.webp`, w, h, alt })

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
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: 'Orbital',
      sub: "2025-2 디인예 전공 프로젝트 전시회 메인 포스터",
      logo: '/case/orbital-poster/icons/dah-logo.png',
      kv: { src: '/case/orbital-poster/cover.webp', w: 2400, h: 1348, alt: '' },
    },
    {
      type: 'lead',
      lead: "2025-2 디인예 전공 프로젝트 전시회 메인 포스터",
      dl: [
        ['기간', '2025. 10.'],
        ['형태', 'A2 전시 메인 포스터와 움직이는 포스터'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Google Gemini와 Veo 3.1, Adobe Illustrator'],
      ],
    },
    {
      type: 'gallery',
      title: 'Key Visual',
      images: [i('s-poster', 2400, 3395, 'A2 원본 포스터'), { src: '/case/orbital-poster/v/motion.webp', video: '/case/orbital-poster/v/motion.mp4', w: 800, h: 1132, alt: '움직이는 포스터' }],
      cols: 2,
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Detail',
      media: { photo: i('glass', 1540, 1973, '고리 확대') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Detail',
      media: { photo: i('sphere', 1060, 1260, '가운데 구체 확대') },
    },
    {
      type: 'gallery',
      title: 'Information',
      images: [i('type-top', 2400, 606, '포스터 위쪽 일정')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Typography',
      images: [i('s-title', 2400, 1291, '원본 PDF 아래쪽 전시 이름')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      full: true,
      images: [i('rings', 2400, 1139, '고리 아래쪽 확대')],
    },
    {
      type: 'credits',
      title: 'Orbital',
      dl: [['기간', '2025. 10.'], ['작업', '1인'], ['도구', 'Google Gemini와 Veo 3.1, Adobe Illustrator']],
    },
  ],
}
