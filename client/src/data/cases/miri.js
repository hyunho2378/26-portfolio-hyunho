// 미리 케이스 스터디 원고 v3. 문장과 숫자는 v2 원고(미리 원고 caseCopy3.js, caseCopy4.js에서 옮긴 값)와 같고 배치만 바꿨다.
// 1인 작업(사용자 지시 2026. 12. 10.).
const i = (n, w, h, alt) => ({ src: `/case/miri/${n}.webp`, w, h, alt })
const D = [2880, 1800]
const links = [
  { label: '서비스 열기', url: 'https://miri-indol.vercel.app' },
  { label: '도우미 휴대폰 화면', url: 'https://miri-indol.vercel.app/m/h/demo' },
  { label: '시연 영상', url: 'https://youtu.be/lfojAwQRqic' },
]

export default {
  id: 'miri',
  brand: '#1E6EF4',
  // theme 출처: 미리 client/src/kitTokens.js(iOS blueAccessible #1E6EF4, label #000000, M3 primary #005BC1, inverseSurface, inversePrimary),
  // 제목 서체는 client/index.html이 불러오는 Pretendard GOV Variable, 로고는 client/public/logo-mark.svg. 원본 주 바탕이 흰색이라 bg:'alt' 장 3곳에 M3 primary를 깐다.
  theme: {
    page: '#FFFFFF', ink: '#000000', accent: '#1E6EF4',
    alt: '#005BC1', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#303033', deepInk: '#F2F0F4', deepAccent: '#ADC6FF',
    band: '#1E6EF4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard GOV Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.035em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-gov-dynamic-subset.min.css'] },
    device: 'bare',
    motion: { text: 'mask', media: 'side', stagger: 90, parallax: 0.08, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/miri/icons/logo-mark.svg',
      title: '미리',
      sub: '동해시 재난취약자 사전 이송 서비스',
      objects: [
        { ...i('tile', 1240, 1233, ''), style: { width: '34%', left: '33%', top: '4%', rotate: '-6deg' } },
        { ...i('obj-phone', 890, 779, ''), style: { width: '15%', left: '14%', top: '0%', rotate: '-14deg' } },
        { ...i('obj-van', 886, 583, ''), style: { width: '30%', right: '4%', bottom: '6%' } },
      ],
    },
    {
      type: 'lead',
      lead: '산불이 나기 전에 혼자 피하기 어려운 이웃마다 도와줄 사람과 차를 정해 둡니다.',
      body: ['동해시 재난 담당자가 평소에 누가 어느 차로 갈지 정해 두고, 불이 나면 도우미 휴대폰으로 배정 알림을 보냅니다.'],
      dl: [
        ['기간', '2026년 2학기'],
        ['형태', '서비스 디자인 수업 개인 프로젝트'],
        ['내 역할', '리서치와 서비스 기획, UX와 UI 디자인, 개발 100%'],
        ['대회', '2026 AI 디지털 기반 사회문제 해결 챌린지 서비스 개발 부문 본선 진출'],
      ],
      links,
    },
    {
      type: 'chapter',
      word: 'Discover',
      img: i('fire-sancheong', 1428, 760, ''),
      title: '2022년 3월 5일 새벽, 불은 네 시간 만에 동해 마을에 닿았습니다',
      body: [
        '강릉 옥계에서 01:08에 시작된 산불이 05:10에 동해시 망상동 만우마을에 닿았고, 아침까지 주민 228명이 대피했습니다. 출처: 연합뉴스, 뉴스핌 보도(2022. 3. 5.)',
        '동해시 65세 이상 인구는 23,590명(27.6%)이고 집에서 장기요양을 받는 사람은 2,005명입니다. 출처: 미리 상세 기획서 추진 배경(2026. 11. 3.)',
      ],
    },
    {
      type: 'voices',
      bg: 'alt',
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
      type: 'list',
      title: '받은 지적을 계산 규칙과 화면에 옮겼습니다',
      body: ['공공기관과 8개 대학, 민간과 시민사회가 서면 자문과 면담, 공개 화면 직접 사용으로 의견을 줬습니다.'],
      items: [
        { k: '동해시청 안전과', t: '지방정부의 일방적인 지정으로 실제 운용효과를 이룰 수 있을지 가능성이 높지 않다고 판단됨', b: '요청해야 오는 택시와 버스는 확인 전 차량으로 따로 세고 확정 차량 계산과 나눴습니다.' },
        { k: '노인종합복지관 사회복지사', t: '가장 먼저 필요한 기반은 대상자의 몸 상태 정보입니다.', b: '이송 등급을 도보와 부축, 휠체어, 침상으로 나누고 수락한 도우미에게만 탑승 메모를 보입니다.' },
        { k: '강원대학교 행정학과 교수', t: '가장 큰 문제는 재난취약자 명부의 현행화, 차량과 인력의 실제 가용 여부, 기관 간 정보 전달 지연', b: '야간과 휴일 291명, 평일 낮 216명으로 시간대를 나눠 계산합니다.' },
        { k: '디지털 인권 시민단체', t: '어르신께는 대면 설명 뒤 서면 서명을 받는 방식이 적절합니다.', b: '세 단 동의서와 대리인 칸을 만들고 확인하는 사람에 통장과 반장을 넣었습니다.' },
      ],
    },
    {
      type: 'split',
      side: 'r',
      title: '화면보다 먼저 평소에 맺어 둘 약속을 설계했습니다',
      list: [
        '도우미 참여 동의: 할 수 있는 도움을 직접 고르고, 불이 난 날 한 번 더 수락해야 배정이 확정됩니다.',
        '승용차 사전 협약: 시 안전과와 교통과가 택시 운송조합과 평소에 승용차 협약을 맺습니다.',
        '거동 변화 보고: 요양보호사가 본 거동 변화가 복지관을 거쳐 동 담당자에게 전달됩니다.',
        '소방 사전 인계: 끝내 옮기지 못할 분은 불이 닿기 전에 위치와 함께 소방에 넘깁니다.',
      ],
      media: { photo: i('def-consent', 780, 487, '도우미가 할 수 있는 도움을 고르는 화면') },
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '불이 나야 정해 둔 사람과 차가 오는지 압니다.',
      body: ['재난문자는 위험을 알리고 일대일 도우미 매칭은 도울 사람을 지정하지만, 대상자마다 기한 안에 옮길 수 있는지는 어느 제도도 계산하지 않았습니다.'],
    },
    {
      type: 'over',
      bg: 'alt',
      screens: [
        i('scr-06', ...D, '승용차 협약 화면'),
        i('scr-05', ...D, '거동 변화 보고 화면'),
        i('scr-08', ...D, '소방 사전 인계 화면'),
      ],
    },
    {
      type: 'chapter',
      word: 'Develop',
      title: '기한 안에 태울 수 있는 사람을 빼고 마을별로 남는 사람을 구합니다',
      body: [
        '옥계 방면 북측 확산 시나리오에서 대피 대상은 12개 마을 848명이고, 지금 차량 39대로 배정하면 291명이 기한 안에 옮겨지지 못합니다.',
        '같은 차량으로 추천 배정하면 267명이 남고, 승용차 20대를 협약하면 남는 사람이 없습니다.',
      ],
    },
    {
      type: 'band',
      tone: 'dark',
      title: '현황판 맨 위에서 옮기지 못하는 291명을 먼저 봅니다',
      body: ['처리할 일을 누르면 일을 처리하는 화면으로 바로 넘어갑니다.'],
      screens: [i('scr-01', ...D, '현황판')],
    },
    {
      type: 'split',
      title: '승용차를 더하면 남는 사람 수가 바로 바뀝니다',
      body: ['승용차 협약 대수를 한 대씩 바꿀 때마다 마을별 이동 불가 인원을 다시 계산합니다.'],
      media: { screen: i('scr-02', ...D, '부족분 계산') },
    },
    {
      type: 'split',
      side: 'r',
      title: '예상 확산 범위 위에 마을별 인원을 올립니다',
      body: ['상황판에서 어느 마을부터 차를 보내야 하는지 봅니다.'],
      media: { screen: i('scr-10', ...D, '상황판') },
    },
    {
      type: 'split',
      title: 'AI가 찾은 이송 등급을 담당자가 확정합니다',
      body: [
        '동마다 서식이 다른 종이 서류를 CLOVA OCR과 HyperCLOVA X가 읽고, 언어 모델에는 이름과 주소를 지운 글만 보냅니다.',
        '시험 서류 40명 가운데 35명을 찾았고 31명이 정답과 같았으며, 실제보다 낮은 등급으로 판정한 사람은 없었습니다.',
      ],
      media: { screen: i('scr-03', ...D, '서류 읽기') },
    },
    {
      type: 'band',
      tone: 'dark',
      title: '도우미는 배정 알림 하나로 만날 곳과 기한을 확인합니다',
      body: ['배정 알림은 210자에서 129자로, 출발부터 인계까지는 8번 탭에서 4번 탭으로 줄였습니다.'],
      phones: [
        i('phone-consent', 780, 1688, '참여 동의'),
        i('phone-assign', 780, 1688, '배정 알림'),
        i('phone-accepted', 780, 1688, '지금 차례'),
        i('phone-helper', 780, 1688, '도우미 홈'),
        i('phone-dong', 780, 1688, '동 담당자 홈'),
      ],
    },
    {
      type: 'list',
      bg: 'alt',
      title: '담당자와 전문가가 공개 화면을 써 봤습니다',
      items: [
        { k: '노인종합복지관 사회복지사', t: '도우미 탑승 메모와 기관 차량 문구를 고쳤습니다.', b: '본 화면: 사전 전달 자료' },
        { k: '재난문자 지도 서비스 개발자', t: '발령 상태를 서버에 저장하고 도우미를 배정받지 못한 사람의 소방 지원 요청을 넣었습니다.', b: '본 화면: 도우미 화면과 발령 운영, 상황판' },
        { k: '한림대학교 교수', t: '확인 필요 사유를 나누고 AI 정보 창을 만들었습니다.', b: '본 화면: 상황판과 서류 읽기' },
        { k: '한국척수장애인협회', t: '휠체어 특장차 탑승 조건을 넣었습니다.', b: '장애인 당사자 직원과 시안 확인' },
      ],
    },
    {
      type: 'split',
      title: '망상동 재난 담당과 발령 판단 순서를 고쳤습니다',
      body: ['망상동 재난 담당이 계산과 발령 화면을 직접 써 본 뒤 응답이 없을 때 다음 할 일과 발령 판단 순서를 고쳤습니다.'],
      media: { screen: i('scr-07', ...D, '고친 발령 운영 화면') },
    },
    {
      type: 'credits',
      title: '미리',
      body: ['동해시 재난취약자 사전 이송 서비스'],
      dl: [['과목', '서비스 디자인'], ['기간', '2026년 2학기'], ['작업', '1인']],
      links,
    },
  ],
}
