// 드르륵 케이스 스터디 원고. 출처: 발표 PDF(public/pdf/drrrk.pdf, 56쪽), projects.js 카드, 배포 프로토타입(drrrk.vercel.app) 캡처(2026. 12. 10.).
// 구성은 발표 덱 순서(Background, Insight, Concept, Scenario, Expansion)와 덱 배치(검은 밤하늘, 가운데 정렬, 하늘색 빛 번짐)를 따른다.
// 팀원 이름은 넣지 않는다. 인터뷰 인용은 PDF 원문 그대로이고 말한 사람은 나이만 적는다.
// theme 출처: 피그마 DRRRK 파일(7Wg0gPLAZh19xd2Y3TxFdn) 변수 모음 DRRRK / Color(bg/base #000000, bg/surface #121415, brand/primary #36D2FF, brand/deep #0E3A45, text/primary #F8F8F8),
// 글자 스타일 DRRRK/H1~C1의 SUIT, 앱 로고 logo-wordmark.svg(iOS 앱 Assets), 아이콘은 피그마 Icon 세트를 내보낸 SVG에서 currentColor를 brand/primary로 채웠다.
// 영상: rec-*는 배포 앱(drrrk.vercel.app)을 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.), 나머지는 앱에 들어 있는 원본 영상(github hyunho2378/drrrk-swift client/public/assets).
const v = (n, alt, w = 780, h = 1688) => ({ src: `/case/drrrk/v/${n}.webp`, video: `/case/drrrk/v/${n}.mp4`, w, h, alt })
// 3D 의자: iOS 앱 Assets.xcassets 원본
const links = [{ label: '서비스 열기', url: 'https://drrrk.vercel.app' }]

export default {
  id: 'drrrk',
  brand: '#30A6CB',
  theme: {
    own: true, // 콘셉트가 따로 있는 작업이라 공통 글꼴과 배치를 쓰지 않는다
    page: '#000000', ink: '#F8F8F8', accent: '#36D2FF',
    alt: '#0E3A45', altInk: '#F8F8F8', altAccent: '#36D2FF',
    deep: '#121415', deepInk: '#F8F8F8', deepAccent: '#36D2FF',
    band: '#36D2FF', bandInk: '#000000',
    font: { title: "'SUIT Variable', 'SUIT', sans-serif", titleWeight: 800, titleTrack: '-0.02em', body: "'SUIT Variable', 'SUIT', 'Pretendard Variable', sans-serif", css: ['https://cdn.jsdelivr.net/gh/sunn-us/SUIT@v1.2.3/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'rise', stagger: 140, parallax: 0.06, dur: 1000 },
    device: 'bare',
    layout: 'center',
    glow: true,
    
  },
  // 전용 페이지(DrrrkCase.jsx) 원고. blocks는 목록과 검수 스크립트가 쓰는 요약본이다.
  // 문장은 모두 발표 덱 원문 그대로다. 괄호는 덱 쪽 번호. 새 문장을 지어 넣지 않는다.
  page: {
    sub: '1020 NEW 고민 커뮤니티', // 2
    lead: '내 고민을 입력하면 맥락에 맞게 사용자들을 매칭해 드르륵, 칵! 의자에서 이야기할수 있는 실시간 음성 채팅 기반 소셜 서비스', // 25
    dl: [['기간', '2026'], ['형태', 'KDM+ 네이버 산학 프로젝트, 4명 팀'], ['내 역할', 'UX/UI 디자인']],
    links,
    talk: { // 9
      k: 'Painpoint', t: '1020의 고민은 편하게 털어놓기도, 깊이 이해받기도 어려웠어요',
      q: [['“저를 위한 답변을 듣고 싶은데 AI는 맞는 말만 하기 때문에 열이 받습니다.”', '26세'], ['“계속 볼 애들인데 괜히 말했다가 이상하게 생각하고 저를 피할 수도 있으니까..”', '18세'], ['“해결은 안 되는데 아는 사람만 점점 많아지니까 뭔가 그게 좀 부담스럽단 말이야.”', '25세']],
    },
    way: { // 19, 20
      k: 'AS-IS', t: '발견은 네이버에서 시작되는데, 소비는 네이버 밖에서 이어져요',
      steps: ['네이버에서 콘텐츠를 마주쳐요', '“이거 내 얘기 같은데?”', '더 이야기하고 싶은데..'], out: '다른 플랫폼으로 떠나요', in: '대화 상대를 찾아요',
    },
    concept: { // 24, 29
      k: 'Concept', t: '드르륵 칵 의자를 온라인으로 옮긴 네이버 실시간 채팅 소셜 서비스',
      chairs: [['B-chair-sofa', '가죽 소파'], ['B-chair-stool', '나무 스툴'], ['B-chair-blue', '진실의 의자'], ['B-chair-lime', '연두 의자'], ['B-chair-swivel', '회전의자'], ['B-chair-box', '택배 상자']],
    },
    scen: { // 38
      k: 'Main Scenario', t: '누구에게도 털어놓기 힘든 고민을 드르륵, 의자에 앉아, 편하게 털어놓아요',
      steps: [
        { title: 'AI가 내 고민과 통하는 방을 찾아줘요', chair: 'B-chair-blue', media: { ...v('rec-ask', '고민 입력'), live: 'https://drrrk.vercel.app/?at=24' } }, // 39
        { title: '드르륵, 칵! 의자를 끌고 앉아요', chair: 'B-chair-lime', media: v('room-enter-ssang', '방 입장 영상', 640, 1148) }, // 40
        { title: '말로, 채팅으로, 듣기만 해도 돼요', body: '고민에 대해 자유롭게 이야기 나눠요', chair: 'B-chair-swivel', media: { ...v('rec-room', '방'), live: 'https://drrrk.vercel.app/?at=28' } }, // 41
        { title: '사람이 없을 땐, 혼자 드르륵으로 먼저', body: '비슷한 고민의 사람이 나타나면, 함께 드르륵으로 옮겨 앉아요', chair: 'B-chair-stool', media: { ...v('rec-solo', '혼자 드르륵'), live: 'https://drrrk.vercel.app/?at=43' } }, // 51, 52
      ],
    },
    icons: { k: 'Main Scenario', t: '말 한마디 없이 이모지로 리액션해요', b: '주전부리를 꺼내 테이블에 올려요' }, // 42, 43
    sun: { t: '해가 뜨면 대화가 끝나요' }, // 45
    report: { k: 'Main Scenario', t: '밤새 나눈 이야기가 리포트로 작성돼요', b: '잘 들어준 의자에게 온기를 전해요. 추천은 엉따 온도로 쌓여요.', media: { ...v('rec-end', '리포트'), live: 'https://drrrk.vercel.app/?at=2' } }, // 46, 44
    clip: { k: 'Expansion', t: '보던 콘텐츠에서 바로 대화로 이어져요', media: { ...v('rec-clip', '클립'), live: 'https://drrrk.vercel.app/?at=55' } }, // 34
    end: { lead: '혼자 끙끙 앓는 대신, 다시 드르륵', dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', 'UX/UI 디자인']], links: [...links, { label: '깃허브', url: 'https://github.com/hyunho2378/drrrk-swift' }, { label: '발표 자료 PDF', url: '/pdf/drrrk.pdf' }] }, // 54
  },
  blocks: [
    { type: 'hero', kv: { src: '/case/drrrk/v/logo-motion.webp', video: '/case/drrrk/v/logo-motion.mp4', w: 1920, h: 1080, alt: '', fit: 'contain', blend: 'screen' }, title: '드르륵', sub: '1020 NEW 고민 커뮤니티' },
    { type: 'lead', lead: '내 고민을 입력하면 맥락에 맞게 사용자들을 매칭해 드르륵, 칵! 의자에서 이야기할수 있는 실시간 음성 채팅 기반 소셜 서비스', dl: [['기간', '2026'], ['형태', 'KDM+ 네이버 산학 프로젝트, 4명 팀'], ['내 역할', 'UX/UI 디자인']], links },
  ],
}
