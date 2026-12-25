// 드르륵 케이스 스터디 원고. 출처: 발표 PDF(public/pdf/drrrk.pdf, 56쪽), projects.js 카드, 배포 프로토타입(drrrk.vercel.app) 캡처(2026. 12. 10.).
// 구성은 발표 덱 순서(Background, Insight, Concept, Scenario, Expansion)와 덱 배치(검은 밤하늘, 가운데 정렬, 하늘색 빛 번짐)를 따른다.
// 팀원 이름은 넣지 않는다. 인터뷰 인용은 PDF 원문 그대로이고 말한 사람은 나이만 적는다.
// theme 출처: 피그마 DRRRK 파일(7Wg0gPLAZh19xd2Y3TxFdn) 변수 모음 DRRRK / Color(bg/base #000000, bg/surface #121415, brand/primary #36D2FF, brand/deep #0E3A45, text/primary #F8F8F8),
// 글자 스타일 DRRRK/H1~C1의 SUIT, 앱 로고 logo-wordmark.svg(iOS 앱 Assets), 아이콘은 피그마 Icon 세트를 내보낸 SVG에서 currentColor를 brand/primary로 채웠다.
const i = (n, w, h, alt) => ({ src: `/case/drrrk/${n}.webp`, w, h, alt })
const ic = (n) => `/case/drrrk/icons/${n}.svg`
const P = [780, 1688]
// 영상: rec-*는 배포 앱(drrrk.vercel.app)을 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.), 나머지는 앱에 들어 있는 원본 영상(github hyunho2378/drrrk-swift client/public/assets).
const v = (n, alt, w = 780, h = 1688) => ({ src: `/case/drrrk/v/${n}.webp`, video: `/case/drrrk/v/${n}.mp4`, w, h, alt })
// 3D 의자: iOS 앱 Assets.xcassets 원본
const c3 = (n, alt) => ({ src: `/case/drrrk/3d/${n}.webp`, w: 1254, h: 1254, alt })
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
  page: {
    sub: '1020이 고민을 바로 털어놓는 네이버 실시간 대화 서비스',
    lead: '고민을 입력하면 비슷한 고민을 가진 사람과 바로 마주 앉아 이야기하는 네이버 안의 1020 고민 서비스를 기획했습니다.',
    dl: [['기간', '2026'], ['형태', 'KDM+ 네이버 산학 프로젝트, 4명 팀'], ['내 역할', 'UX/UI 디자인']],
    links,
    truth: { k: 'Background', t: '1020은 편의점 앞 의자를 진실의 의자라고 부릅니다', b: '의자에 앉으면 진실만 말하게 된다는 뜻입니다. 서비스 이름은 플라스틱 의자를 꺼낼 때 나는 드르륵 소리에서 따왔습니다.' },
    talk: {
      k: 'In-depth Interview', t: '인간관계 고민은 사람에게 털어놓고 싶어 했습니다', b: '1020 심층 인터뷰에서 나온 고민 83건을 유형별로 나눴고 인간관계 고민이 28건으로 가장 많았습니다.',
      q: [['저를 위한 답변을 듣고 싶은데 AI는 맞는 말만 하기 때문에 열이 받습니다.', '26세 참여자'], ['계속 볼 애들인데 괜히 말했다가 저를 피할 수도 있으니까..', '18세 참여자'], ['친구들은 그런 일을 겪어본 경우도 많고 저와 같은 관심사를 가지고 있으니까 공감이 더 잘돼요.', '24세 참여자']],
    },
    way: {
      k: 'Insight', t: '내 이야기 같은 글을 보고도 대화는 네이버 밖에서 했습니다', b: '지식iN은 답이 달리기까지 몇 시간에서 며칠이 걸리고, 콘텐츠 댓글은 대화로 이어지지 않았습니다.',
      steps: ['네이버에서 콘텐츠를 마주쳐요', '“이거 내 얘기 같은데?”', '더 이야기하고 싶은데..'], out: '네이버 밖, 다른 플랫폼으로 떠나요', in: '네이버 안에서 대화 상대를 찾아요',
    },
    concept: {
      k: 'Concept', t: '편의점 앞 의자가 고민마다 다른 얼굴로 나옵니다', b: '앱 안 의자는 모두 3D로 만들어 방마다 다른 의자에 앉게 했습니다.',
      chairs: [['B-chair-sofa', '가죽 소파'], ['B-chair-stool', '나무 스툴'], ['B-chair-blue', '진실의 의자'], ['B-chair-lime', '연두 의자'], ['B-chair-swivel', '회전의자'], ['B-chair-box', '택배 상자']],
    },
    scen: {
      k: 'Scenario', t: '고민 입력부터 대화까지 화면을 직접 눌러 볼 수 있습니다',
      steps: [
        { title: '고민을 적으면 AI가 비슷한 방을 찾습니다', body: '네이버 지식iN과 카페, 블로그에 남긴 질문과 한국어 표현을 AI가 읽습니다.', chair: 'B-chair-blue', media: { ...v('rec-ask', '고민 입력'), live: 'https://drrrk.vercel.app/?at=24' } },
        { title: '방을 고르면 의자를 끌어다 앉습니다', body: '방에 들어설 때 의자를 끄는 장면이 재생됩니다.', chair: 'B-chair-lime', media: v('room-enter-ssang', '방 입장 영상', 640, 1148) },
        { title: '현장 모드와 일반 모드를 오가며 이야기합니다', body: '현장 모드에서는 밤거리에 의자들이 둘러앉고, 일반 모드로 바꾸면 채팅 목록으로 대화를 읽습니다.', chair: 'B-chair-swivel', media: { ...v('rec-room', '방 사용법과 모드 전환'), live: 'https://drrrk.vercel.app/?at=28' } },
        { title: '사람이 없을 때는 AI 의자와 먼저 이야기합니다', body: '혼자 앉아 고민을 털어놓다가 비슷한 고민의 사람이 나타나면 함께 드르륵으로 옮겨 앉습니다.', chair: 'B-chair-stool', media: { ...v('rec-solo', '혼자 드르륵'), live: 'https://drrrk.vercel.app/?at=43' } },
      ],
    },
    icons: { k: 'Reaction', t: '말이 부담스러우면 이모지와 주전부리로 답합니다', b: '이모지를 보내거나 편의점 주전부리를 테이블에 올려 반응을 대신합니다.' },
    sun: { t: '해가 뜨면 대화가 끝납니다', b: '남은 시간을 해 뜨기까지로 보여 주고, 해가 떠오르는 영상과 함께 방이 닫힙니다.' },
    report: { k: 'Report', t: '나눈 이야기는 리포트로 남습니다', b: 'AI가 대화를 정리하고, 잘 들어준 의자의 엉따 온도가 오릅니다. 정해진 온도에 닿으면 새 의자가 열립니다.', media: { ...v('rec-end', '대화 리포트와 엉따 온도'), live: 'https://drrrk.vercel.app/?at=2' } },
    clip: { k: 'Expansion', t: '보던 클립에서 바로 드르륵에 앉습니다', b: '네이버 클립 피드 사이에 드르륵 카드가 놓여, 보던 영상에서 바로 대화방으로 넘어갑니다.', media: { ...v('rec-clip', '클립 피드'), live: 'https://drrrk.vercel.app/?at=55' } },
    end: { lead: 'KDM+ 네이버 산학 프로젝트로 만들었고, 웹 프로토타입과 스위프트 iOS 앱으로 구현했습니다.', dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', 'UX/UI 디자인']], links: [...links, { label: '깃허브', url: 'https://github.com/hyunho2378/drrrk-swift' }, { label: '발표 자료 PDF', url: '/pdf/drrrk.pdf' }] },
  },
  blocks: [
    {
      type: 'hero',
      kv: { src: '/case/drrrk/v/logo-motion.webp', video: '/case/drrrk/v/logo-motion.mp4', w: 1920, h: 1080, alt: '', fit: 'contain', blend: 'screen' },
      title: '드르륵',
      sub: '1020이 고민을 바로 털어놓는 네이버 실시간 대화 서비스',
    },
    {
      type: 'lead',
      lead: '고민을 입력하면 비슷한 고민을 가진 사람과 바로 마주 앉아 이야기하는 네이버 안의 1020 고민 서비스를 기획했습니다.',
      body: ['이름은 편의점 앞 플라스틱 의자를 꺼낼 때 나는 드르륵 소리에서 따왔습니다. 1020은 편의점 앞 의자에 앉으면 진실만 말하게 된다며 진실의 의자라고도 부릅니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', 'KDM+ 네이버 산학 프로젝트, 4명 팀'],
        ['내 역할', 'UX/UI 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Background',
      title: '지식iN에서는 답이 달리기까지 며칠씩\u00a0걸렸습니다',
      body: ['질문을 남기면 몇 시간에서 며칠을 기다려야 하고, 답이 한 번 달리면 대화로 이어지지\u00a0않습니다.'],
      images: [i('kin', 2400, 1076, '')],
      cols: 1,
    },
    {
      type: 'voices',
      kicker: 'In-depth Interview',
      title: '인간관계 고민은 사람에게 털어놓고 싶어 했습니다',
      body: ['1020 심층 인터뷰에서 나온 고민 83건을 유형별로 나눴고 인간관계 고민이 28건으로 가장 많았습니다.'],
      quotes: [
        ['저를 위한 답변을 듣고 싶은데 AI는 맞는 말만 하기 때문에 열이 받습니다.', '26세 참여자'],
        ['계속 볼 애들인데 괜히 말했다가 저를 피할 수도 있으니까..', '18세 참여자'],
        ['친구들은 그런 일을 겪어본 경우도 많고 저와 같은 관심사를 가지고 있으니까 공감이 더 잘돼요.', '24세 참여자'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'Insight',
      title: '내 이야기 같은 글을 보고도 대화는 네이버 밖에서 했습니다',
      body: ['콘텐츠를 보다 내 이야기 같다고 느껴도 댓글은 비어 있고, 대화는 카카오톡 같은 다른 플랫폼에서 이어졌습니다.'],
      images: [
        i('asis', 2400, 853, '지금의 흐름'),
        i('tobe', 2400, 858, '드르륵 도입 뒤 흐름'),
      ],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Concept',
      title: '편의점 앞 의자가 고민마다 다른 얼굴로 나옵니다',
      body: ['앱 안 의자는 모두 3D로 만들어 방마다 다른 의자에 앉게 했습니다.'],
      images: [c3('B-chair-blue', '진실의 의자'), c3('B-chair-stool', '나무 스툴'), c3('B-chair-sofa', '가죽 소파'), c3('B-chair-box', '택배 상자'), c3('B-chair-swivel', '회전의자'), c3('B-chair-lime', '연두 의자')],
      cols: 3,
    },
    {
      type: 'split',
      kicker: 'Scenario',
      title: '고민을 적으면 AI가 비슷한 방을 찾습니다',
      body: ['네이버 지식iN과 카페, 블로그에 남긴 질문과 한국어 표현을 AI가 읽고, 맞는 방이 없으면 혼자 드르륵으로 먼저 앉게 합니다.'],
      media: { phone: { ...v('rec-ask', '고민 입력부터 혼자 앉기까지'), live: 'https://drrrk.vercel.app/?at=24' } },
    },
    {
      type: 'split',
      side: 'r',
      title: '방을 고르면 의자를 끌어다 앉습니다',
      body: ['방에 들어설 때 의자를 끄는 장면이 재생되고, 첫 입장에는 방 사용법 카드가 뜹니다.'],
      media: { phone: v('room-enter-ssang', '방 입장 영상', 640, 1148) },
    },
    {
      type: 'split',
      title: '현장 모드와 일반 모드를 오가며 이야기합니다',
      body: ['현장 모드에서는 편의점 앞 밤거리에 의자들이 둘러앉고, 일반 모드로 바꾸면 채팅 목록으로 대화를 읽습니다.'],
      media: { phone: { ...v('rec-room', '방 사용법과 모드 전환'), live: 'https://drrrk.vercel.app/?at=29' } },
    },
    {
      type: 'gallery',
      title: '이모지와 선 아이콘을 컴포넌트로 묶었습니다',
      body: ['말이 부담스러우면 이모지를 보내고 편의점 주전부리를 테이블에 올려 반응을 대신합니다.'],
      images: [i('fig-icons', 2400, 631, '피그마 아이콘 세트')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: '해가 뜨면 대화가 끝납니다',
      body: ['남은 시간을 해 뜨기까지로 보여 주고, 해가 떠오르는 영상과 함께 방이 닫힙니다.'],
      media: { phone: { ...v('rec-sunrise', '해 뜨기 1분 전부터 해 뜰 때까지'), live: 'https://drrrk.vercel.app/?at=40' } },
    },
    {
      type: 'split',
      title: '나눈 이야기는 리포트로 남습니다',
      body: ['AI가 대화를 정리하고, 잘 들어준 의자의 엉따 온도가 오릅니다. 정해진 온도에 닿으면 새 의자가 열립니다.'],
      media: { phone: { ...v('rec-end', '대화 리포트와 엉따 온도'), live: 'https://drrrk.vercel.app/?at=2' } },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Expansion',
      title: '보던 클립에서 바로 드르륵에 앉습니다',
      body: ['네이버 클립 피드 사이에 드르륵 카드가 놓여, 보던 영상에서 바로 대화방으로 넘어갑니다.'],
      media: { phone: { ...v('rec-clip', '클립 피드'), live: 'https://drrrk.vercel.app/?at=55' } },
    },
    {
      type: 'split',
      title: '사람이 없을 때는 AI 의자와 먼저 이야기합니다',
      body: ['혼자 먼저 앉아 고민을 털어놓다가 비슷한 고민의 사람이 나타나면 함께 드르륵으로 옮겨 앉습니다.'],
      media: { phone: { ...v('rec-solo', '혼자 드르륵'), live: 'https://drrrk.vercel.app/?at=41' } },
    },
    {
      type: 'gallery',
      title: '의자는 16종 일러스트와 앱 아이콘으로 그렸습니다',
      body: ['피그마 Brand 구역의 Chair Illustration과 App Icon 컴포넌트입니다.'],
      images: [i('fig-chairs', 2244, 573, '의자 일러스트 16종'), i('fig-appicon', 1772, 892, '앱 아이콘과 로고')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '드르륵',
      body: ['KDM+ 네이버 산학 프로젝트로 만든 1020 고민 커뮤니티입니다. 웹 프로토타입과 스위프트 iOS 앱으로 만들었습니다.'],
      dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', 'UX/UI 디자인']],
      links: [...links, { label: '깃허브', url: 'https://github.com/hyunho2378/drrrk-swift' }, { label: '발표 자료 PDF', url: '/pdf/drrrk.pdf' }],
    },
  ],
}
