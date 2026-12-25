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
      sub: '한림대학교 기숙사 친환경 캠페인 포스터',
      cover: i('cover', 2400, 1212, ''),
    },
    {
      type: 'lead',
      lead: '기숙사생이 일상의 친환경 활동을 찍어 인스타그램 스토리에 올리도록 안내하는 캠페인 포스터입니다.',
      body: ['한림대학교 제41대 사생위원회가 2025년 3월 31일부터 4월 6일까지 연 캠페인의 홍보물로, 혼자 기획하고 만들었습니다.'],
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
      kicker: 'Overview',
      title: '포스터 한 장에 참여 요청부터 당첨자 발표까지 담았습니다',
      body: ['위에서 아래로 제목과 참여 요청을 먼저 두고 참여 방법과 상품, 날짜를 차례로 쌓았습니다.'],
      images: [i('poster', 1697, 2400, '원본 포스터')],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'Message',
      title: '참여 요청과 필수 태그를 맨 위에 두었습니다',
      bg: 'deep',
      body: ['분리수거와 텀블러 사용, 플로깅을 예로 들고 사생위원회 인스타그램 계정을 필수 태그로 적었습니다.'],
      media: { photo: i('notice', 2331, 552, '참여 요청과 태그') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      icon: '/case/dorm-eco-campaign/icons/recycle.png',
      kicker: 'Pictogram',
      title: '참여 방법을 아이콘 4개와 화살표로 풀었습니다',
      body: ['참여 단계는 초록 칸에 담고 칸마다 아이콘 하나와 두 줄 설명을 붙였습니다.'],
      list: ['친환경 활동', '활동 장면을 사진이나 영상으로 촬영', '사생위원회 계정 팔로우와 태그', '인스타그램 스토리 업로드'],
      media: { photo: i('steps', 2400, 873, '참여 방법 4칸') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Information',
      title: '상품과 날짜는 아래쪽에 크게 모았습니다',
      body: [
        '스탠리 텀블러 1명과 공기청정기 2명, 배민 2만 원권 2명을 실물 사진과 함께 보여 주었습니다.',
        '당첨자 발표 시각 4월 7일 18시는 이벤트 기간과 함께 맨 아래에 굵은 숫자로 적었습니다.',
      ],
      images: [i('gift', 2400, 1285, '이벤트 상품과 일정')],
      full: true,
    },
    // 원본 포스터 오른쪽 위 부분 크롭
    {
      type: 'split',
      side: 'r',
      kicker: 'Illustration',
      title: '제목 옆 인물은 지구를 안고 서 있습니다',
      body: ['지구 둘레에 초록 궤도 선을 그어 제목 쪽까지 이었습니다.'],
      media: { photo: i('figure', 530, 580, '제목 오른쪽 인물') },
    },
    {
      type: 'credits',
      title: '지구와 우리를 이음',
      body: ['한림대학교 제41대 사생위원회 이음 캠페인 포스터'],
      dl: [['기간', '2025. 3.'], ['작업', '1인'], ['도구', 'Adobe Illustrator']],
    },
  ],
}
