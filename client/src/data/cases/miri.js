// 미리 케이스 스터디 원고 v4. 출처: 본선 발표 자료(데스크톱 01. 교과목/01. 서비스 디자인/공모전/1202 발표/미리_본선발표_v23.pdf, 32장),
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/miri/s/sNN.webp). 구성은 발표 순서(배경, 계산, 화면, AI, 확장, 사용자, 부록)를 따른다.
// 덱 배치: 옅은 회색 바탕(#F4F5F6), 왼쪽 정렬, 제목 위 파란 한글 소제목(kicker는 덱 소제목 그대로), 부록 표지만 파란 면(#256EF4).
// 영상: 배포 서비스(miri-indol.vercel.app)를 1440 폭과 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.). 표지 장의 팀 이름은 가렸다. 1인 작업(사용자 지시 2026. 12. 10.).
const i = (n, w, h, alt) => ({ src: `/case/miri/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/miri/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt, w = 780, h = 1688) => ({ src: `/case/miri/v/${n}.webp`, video: `/case/miri/v/${n}.mp4`, w, h, alt })
const links = [
  { label: '서비스 열기', url: 'https://miri-indol.vercel.app' },
  { label: '도우미 휴대폰 화면', url: 'https://miri-indol.vercel.app/m/h/demo' },
  { label: '시연 영상', url: 'https://youtu.be/lfojAwQRqic' },
]

export default {
  id: 'miri',
  brand: '#1E6EF4',
  // theme 출처: 본선 발표 PDF 픽셀 대표색(바탕 #F4F5F6, 덱 파랑 #256EF4)과 미리 client/src/kitTokens.js(M3 primary #005BC1, 글자 #000000).
  // 덱 파랑 #256EF4는 회색 바탕 위 작은 글자 대비가 4.5에 못 미쳐 글자 강조색은 #005BC1을 쓰고, #256EF4는 부록 표지처럼 면으로만 깐다.
  // 제목 서체는 서비스 client/index.html이 불러오는 Pretendard GOV Variable, 로고는 client/public/logo-mark.svg.
  theme: {
    page: '#F4F5F6', ink: '#000000', accent: '#005BC1',
    alt: '#256EF4', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#FFFFFF', deepInk: '#000000', deepAccent: '#005BC1',
    band: '#256EF4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard GOV Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.035em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-gov-dynamic-subset.min.css'] },
    device: 'flat',
    layout: 'left',
    motion: { text: 'mask', media: 'side', stagger: 90, parallax: 0.05, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/miri/icons/logo-mark.svg',
      title: '미리',
      sub: '걷기 어려운 주민을 옮겨 줄 사람과 차, 불이 나기 전에 약속해 둡니다',
      screen: v('console', '', 2880, 1800),
    },
    {
      type: 'chapter',
      img: i('award', 1800, 1777, '서비스 개발 부문 특별상, 한국클라우드컴퓨팅연구조합 이사장상 시상 현장'),
      kicker: 'Award',
      title: '서비스 개발 부문 특별상, 한국클라우드컴퓨팅연구조합 이사장상',
      body: ['2026 AI 디지털 기반 사회문제 해결 챌린지에 629팀이 참가했고, 서비스 개발 부문 본선 7팀 가운데 미리가 특별상을 받았습니다. 시상은 2026년 12월 15일 민관 협력 위기 대응 프로젝트 성과공유회에서 있었습니다.'],
    },
    {
      type: 'lead',
      lead: '산불이 나기 전에 혼자 피하기 어려운 이웃마다 도와줄 사람과 차를 정해 둡니다.',
      body: ['동해시 재난 담당자가 평소에 누가 어느 차로 갈지 정해 두고, 불이 나면 도우미 휴대폰으로 배정 알림을 보냅니다.'],
      dl: [
        ['기간', '2026년 2학기'],
        ['형태', '서비스 디자인 수업 개인 프로젝트'],
        ['내 역할', '리서치와 서비스 기획, UX와 UI 디자인, 개발 100%'],
        ['수상', '2026 AI 디지털 기반 사회문제 해결 챌린지 서비스 개발 부문 특별상(한국클라우드컴퓨팅연구조합 이사장상)'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Background',
      title: '강릉 산불은 4시간 2분 만에 동해 망상동을 덮쳤습니다',
      body: ['2022년 3월 5일 01:08 강릉 옥계에서 시작된 불이 05:10 망상동 만우마을에 닿았고, 아침까지 주민 228명이 대피했습니다.'],
      images: [s(2, '강릉 산불 확산 경과')],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      kicker: 'Interview',
      title: '현장 담당자 두 명을 만났습니다',
      body: ['2026년 10월 26일 망상동 행정복지센터와 동해시 노인종합복지관에서 면담했습니다.'],
      quotes: [
        ['지정된 사람과 연락이 끊기면 다음 방법이 없습니다.', '망상동 재난 담당'],
        ['누워서 이동하는 분이 있으면 차 한 대에 한 명만 탈 수 있습니다.', '노인종합복지관 사회복지사'],
        ['체계는 갖춰 두었지만 지정된 사람이 오지 않는 경우는 대비하지 못했습니다.', '망상동 재난 담당'],
      ],
      photos: [
        i('photo-mangsang', 1800, 1350, '망상동 행정복지센터 재난 담당 면담, 2026. 10. 26.'),
        i('photo-welfare', 1800, 1350, '노인종합복지관 사회복지사 면담, 2026. 10. 26.'),
      ],
    },
    {
      type: 'gallery',
      kicker: 'Problem',
      title: '동해시에는 제때 옮길 수 있는지 계산하는 단계가 없습니다',
      body: ['재난문자와 1대1 도우미는 이미 있지만, 당일 차량과 도우미로 전원을 옮길 수 있는지는 누구도 계산하지 않습니다.'],
      images: [s(3, '지금 있는 제도와 없는 계산'), s(4, '이송 대상 848명 중 이동 불가 291명')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Solution',
      title: '미리는 평소 계산부터 소방 인계까지 한 서비스에서 처리합니다',
      body: ['평소 계산과 훈련, 발령과 도우미 수락, 소방 인계가 담당자 컴퓨터와 도우미 휴대폰에서 이어집니다.'],
      images: [s(5, '이송 단계')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Calculation',
      title: '이동 가능 인원은 차량 수와 회차, 정원을 곱해 구합니다',
      body: ['부족분은 대상자 수에서 이동 가능 인원을 뺀 값이며, 추천 배정은 291명을 267명으로 줄입니다. 승용차 20대를 협약하면 남는 사람이 없습니다.'],
      images: [s(6, '부족분 계산식'), s(7, '추천 배정 규칙')],
      cols: 2,
    },
    {
      type: 'split',
      kicker: 'Dashboard',
      title: '상황판 지도 위에서 마을별 인원을 봅니다',
      body: ['현황판에서 오늘 못 옮길 인원과 할 일을 확인하고, 상황판과 서류 읽기 화면으로 넘어가 어느 마을부터 차를 보낼지 정합니다.'],
      media: { screen: v('map', '상황판과 서류 읽기, 실제 서비스 녹화', 2880, 1800) },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Helper',
      title: '도우미 88명은 앱 설치 없이 문자 링크로 배정을 받습니다',
      body: ['참여 동의 뒤 배정 알림을 수락하고 출발과 도착, 탑승을 버튼 하나로 보고합니다.', '배정 알림은 210자에서 129자로, 출발부터 인계까지는 8번 탭에서 4번 탭으로 줄였습니다.'],
      media: { phone: v('helper', '참여 동의부터 출발 보고까지, 실제 서비스 녹화') },
    },
    {
      type: 'gallery',
      kicker: 'AI Reading',
      title: 'AI는 종이 서류를 읽어 등급 초안을 내고, 확정은 담당자가 합니다',
      body: ['시험 서류 40명 가운데 35명을 찾았고 31명이 정답과 같았으며, 실제보다 낮은 등급으로 판정한 사람은 없었습니다.'],
      images: [s(11, 'AI 서류 판독 순서')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Architecture',
      title: '계산과 저장, AI 판독을 모두 네이버 클라우드에서 운영합니다',
      body: ['자동 시험 372개를 통과한 코드만 서버에 올리고, 공공데이터 9종과 소방 구급 자료 3종을 서버가 조회합니다.'],
      images: [s(12, '네이버 클라우드 구성'), s(13, '공공데이터 연결')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Expansion',
      title: '재난 시나리오 8종과 삼척시에도 같은 계산을 적용했습니다',
      body: ['산불 초고속 확산에서는 744명이 남고 지진해일에서는 142명이 남습니다. 삼척시 128개 마을 1,647명에 적용하면 지진해일 경보 때 163명이 남습니다.'],
      images: [s(14, '재난 시나리오 8종'), s(15, '삼척시 적용'), s(16, '강원 18개 시군 확장')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Validation',
      title: '외부 기관 5곳이 공개 화면을 직접 써 보았습니다',
      body: ['사용성 평가에서는 5명 모두 과제 4개를 마쳤고 만족도는 5점 중 4.4점이었습니다. 소방관과 시청, 주민센터의 지적으로 화면 3곳을 고쳤습니다.'],
      images: [s(17, '예상 사용자'), s(18, '외부 기관 사용'), s(19, '의견 반영 화면')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Appendix',
      title: '기관 사이를 잇는 평소 약속을 만들었습니다',
      body: ['주민 1명을 옮기려면 여러 기관이 움직여야 해서, 연결이 끊긴 3곳마다 평소 약속을 두고 남는 분은 소방에 미리 넘깁니다.'],
      images: [s(30, '이해관계자 지도'), s(31, '평소 약속')],
      cols: 2,
    },
    {
      type: 'credits',
      title: '미리',
      body: ['동해시 재난취약자 사전 이송 서비스'],
      dl: [['과목', '서비스 디자인'], ['기간', '2026년 2학기'], ['작업', '1인']],
      links: [...links],
    },
  ],
}
