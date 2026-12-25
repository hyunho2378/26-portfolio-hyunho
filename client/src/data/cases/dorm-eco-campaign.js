// 사생위원회 '지구와 우리를 이음' 캠페인 포스터 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 원본 포스터(작품/dorm-eco-campaign.png) 글자. 1인 작업.
// 2차(2026. 12. 10.): 원본 포스터 PNG(thumbs, 2481x3508)에서 오른쪽 위 인물 부분을 잘라(figure) 더했다. 작업 원본 .ai는 찾지 못했다.
// theme 출처(2026. 12. 10.): 원본 포스터 픽셀 대표색. 위쪽 바탕 #F7F0DF, 갈색 상자 #77523D, 초록 칸 #217A40. 원본 작업 파일이 없어
// 제목 서체는 글자 모양으로 판별한 여기어때 잘난체(무료 웹폰트 JalnanOTF00.woff를 public에 복사). 아이콘은 포스터 참여 방법 첫 칸의 분리수거 그림을 원 모양으로 잘랐다.
// 3차(2026. 12. 11.): 데스크톱과 다운로드 폴더, 피그마에서 .ai 원본을 다시 찾았지만 없어 원본 PNG 포스터(2481 × 3508)를 아트보드로 삼아 소개 바로 뒤에 크게 싣는다.
// 포스터가 제목과 안내 글을 왼쪽에 붙이고 인물을 오른쪽에 두므로 layout 'left'. 포스터에 영문 소제목이 없어 kicker는 쓰지 않는다.
// 끝 묶음의 zoom(참여 요청과 단계 확대)은 notice, steps 크롭과 겹쳐 뺐다. 사생위원회 별칭은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/dorm-eco-campaign/${n}.webp`, w, h, alt })

export default {
  id: 'dorm-eco-campaign',
  brand: '#5BA85B',
  theme: {
    page: '#F7F0DF', ink: '#77523D', accent: '#217A40',
    alt: '#217A40', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#77523D', deepInk: '#FFFFFF', deepAccent: '#F7F0DF',
    band: '#217A40', bandInk: '#FFFFFF',
    font: { title: "'Jalnan', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '0', faces: [{ family: 'Jalnan', src: '/case/dorm-eco-campaign/fonts/JalnanOTF00.woff', weight: 700 }] },
    motion: { text: 'rise', media: 'curtain', stagger: 120, parallax: 0.08, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: '지구와 우리를 이음',
      sub: "기숙사 친환경 캠페인 홍보 포스터",
      cover: i('cover', 2400, 1212, ''),
    },
    {
      type: 'lead',
      lead: "기숙사 친환경 캠페인 홍보 포스터",
      dl: [
        ['기간', '2025. 3.'],
        ['형태', '기숙사 캠페인 홍보 포스터'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Adobe Illustrator'],
      ],
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Overview',
      images: [i('poster', 1697, 2400, '원본 포스터')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Message',
      bg: 'deep',
      media: { photo: i('notice', 2331, 552, '참여 요청과 태그') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      icon: '/case/dorm-eco-campaign/icons/recycle.png',
      title: 'Pictogram',
      media: { photo: i('steps', 2400, 873, '참여 방법 4칸') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Information',
      images: [i('gift', 2400, 1285, '이벤트 상품과 일정')],
      full: true,
    },
    // 원본 포스터 오른쪽 위 부분 크롭
    {
      type: 'split',
      side: 'r',
      title: 'Illustration',
      media: { photo: i('figure', 530, 580, '제목 오른쪽 인물') },
    },
    {
      type: 'credits',
      title: '지구와 우리를 이음',
      dl: [['기간', '2025. 3.'], ['작업', '1인'], ['도구', 'Adobe Illustrator']],
    },
  ],
}
