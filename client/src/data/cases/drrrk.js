// 드르륵 케이스 스터디 원고. 출처: 발표 PDF(public/pdf/drrrk.pdf, 56쪽), projects.js 카드, 배포 프로토타입(drrrk.vercel.app) 캡처(2026. 12. 10.).
// 팀원 이름은 넣지 않는다. 인터뷰 인용은 PDF 원문 그대로이고 말한 사람은 나이만 적는다.
// theme 출처: 피그마 DRRRK 파일(7Wg0gPLAZh19xd2Y3TxFdn) 변수 모음 DRRRK / Color(bg/base #000000, bg/surface #121415, brand/primary #36D2FF, brand/deep #0E3A45, text/primary #F8F8F8),
// 글자 스타일 DRRRK/H1~C1의 SUIT, 앱 로고 logo-wordmark.svg(iOS 앱 Assets), 아이콘은 피그마 Icon 세트를 내보낸 SVG에서 currentColor를 brand/primary로 채웠다.
const i = (n, w, h, alt) => ({ src: `/case/drrrk/${n}.webp`, w, h, alt })
const ic = (n) => `/case/drrrk/icons/${n}.svg`
const P = [780, 1688]
const links = [{ label: '서비스 열기', url: 'https://drrrk.vercel.app' }]

export default {
  id: 'drrrk',
  brand: '#30A6CB',
  theme: {
    page: '#000000', ink: '#F8F8F8', accent: '#36D2FF',
    alt: '#0E3A45', altInk: '#F8F8F8', altAccent: '#36D2FF',
    deep: '#121415', deepInk: '#F8F8F8', deepAccent: '#36D2FF',
    band: '#36D2FF', bandInk: '#000000',
    font: { title: "'SUIT Variable', 'SUIT', sans-serif", titleWeight: 800, titleTrack: '-0.02em', body: "'SUIT Variable', 'SUIT', 'Pretendard Variable', sans-serif", css: ['https://cdn.jsdelivr.net/gh/sunn-us/SUIT@v1.2.3/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'rise', stagger: 120, parallax: 0.08, dur: 900 },
    device: 'bare',
  },
  blocks: [
    {
      type: 'hero',
      logo: ic('logo-wordmark'),
      title: '드르륵',
      sub: '1020이 고민을 바로 털어놓는 네이버 실시간 대화 서비스',
      layout: 'bleed',
      phones: [i('home', ...P, ''), i('room', ...P, ''), i('report', ...P, '')],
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
      title: '지식iN에서는 답이 달리기까지 며칠씩\u00a0걸렸습니다',
      body: ['질문을 남기면 몇 시간에서 며칠을 기다려야 하고, 답이 한 번 달리면 대화로 이어지지\u00a0않습니다.'],
      images: [i('kin', 2400, 1076, '')],
      cols: 1,
    },
    {
      type: 'voices',
      bg: 'alt',
      icon: ic('chat'),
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
      title: '내 이야기 같은 글을 보고도 대화는 네이버 밖에서 했습니다',
      body: ['콘텐츠를 보다 내 이야기 같다고 느껴도 댓글은 비어 있고, 대화는 카카오톡 같은 다른 플랫폼에서 이어졌습니다. 드르륵은 콘텐츠를 보던 자리에서 바로 대화 상대를 찾아 줍니다.'],
      images: [
        i('asis', 2400, 853, '지금의 흐름'),
        i('tobe', 2400, 858, '드르륵 도입 뒤 흐름'),
      ],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      icon: ic('voice-wave'),
      title: '네이버 데이터로 고민이 통하는 사람을\u00a0찾습니다',
      body: ['지식iN과 카페, 블로그에 남긴 질문과 취향, 한국어 표현을 AI가 읽고 고민 주제와 관심사가 같은 사람을 찾습니다.'],
      images: [i('match', 2400, 913, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      icon: ic('lock'),
      title: '이름과 기록, 시간을 제한했습니다',
      body: ['실명 없이 이야기하고, 대화는 20분 뒤 내가 남기지 않으면 사라집니다.'],
      images: [i('ob-match', ...P, '비슷한 사람과 매칭'), i('ob-time', ...P, '20분 뒤 사라짐'), i('ob-ai', ...P, 'AI와 먼저 대화')],
      cols: 3,
    },
    {
      type: 'band',
      tone: 'dark',
      title: '고민을 적으면 방을 골라 앉고 대화를 마칩니다',
      body: ['친구 고민을 가진 19세 고등학생의 하루를 시나리오로 삼아 화면을 짰습니다.'],
      phones: [
        i('reading', ...P, '방 찾기'),
        i('found', ...P, '방 고르기'),
        i('talk', ...P, '앉아서 대화'),
      ],
    },
    {
      type: 'split',
      side: 'r',
      icon: ic('smile'),
      title: '말하지 않고 이모지로만 반응해도 됩니다',
      body: ['말이 부담스러우면 이모지를 보내고, 편의점 주전부리를 테이블에 올려 반응을 대신합니다.'],
      media: { phone: i('emoji', ...P, '이모지 반응과 주전부리 선반') },
    },
    {
      type: 'gallery',
      title: '이모지와 선 아이콘을 컴포넌트로 묶었습니다',
      body: ['피그마 DRRRK 디자인 시스템의 Icon / Line과 Icon / Emoji 세트를 그대로 내보냈습니다.'],
      images: [i('fig-icons', 2400, 631, '피그마 아이콘 세트')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'alt',
      icon: ic('fire'),
      title: '잘 들어준 의자에게 엉따 온도를 올려 줍니다',
      body: ['추천을 받을수록 내 의자의 엉따 온도가 오르고, 정해진 온도에 닿으면 새 의자 디자인이 열립니다.'],
      media: { pair: [i('recommend', ...P, '추천 단추'), i('chair', ...P, '내 의자')], labels: ['추천 단추', '내 의자와 엉따 온도'] },
    },
    {
      type: 'gallery',
      title: '의자는 16종 일러스트와 앱 아이콘으로 그렸습니다',
      body: ['피그마 Brand 구역의 Chair Illustration과 App Icon 컴포넌트입니다.'],
      images: [i('fig-chairs', 2244, 573, '의자 일러스트 16종'), i('fig-appicon', 1772, 892, '앱 아이콘과 로고')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: '해가 뜨면 대화가 끝나고 리포트가 남습니다',
      icon: ic('sun'),
      body: ['남은 시간을 해 뜨기까지로 보여 주고, 대화가 끝나면 AI가 나눈 이야기를 리포트로 정리합니다.'],
      images: [i('sunrise', ...P, '해 뜨기까지'), i('end', ...P, '대화 종료')],
      cols: 2,
    },
    {
      type: 'split',
      title: '보던 클립에서 바로 드르륵에 앉습니다',
      icon: ic('play-circle'),
      body: ['네이버 클립 피드 사이에 드르륵 카드가 놓여, 보던 영상에서 바로 대화방으로 넘어갑니다.'],
      media: { pair: [i('clip', ...P, ''), i('clip-video', ...P, '')], labels: ['클립 피드', '클립 영상'] },
    },
    {
      type: 'split',
      side: 'r',
      icon: ic('home-chair'),
      title: '사람이 없을 때는 AI 의자와 먼저 이야기합니다',
      body: ['혼자 먼저 앉아 고민을 털어놓다가 비슷한 고민의 사람이 나타나면 함께 드르륵으로 옮겨 앉습니다.'],
      media: { pair: [i('alone', ...P, ''), i('together', ...P, '')], labels: ['혼자 드르륵', '함께 드르륵 제안'] },
    },
    {
      type: 'split',
      icon: ic('community'),
      title: '지난 대화는 커뮤니티와 라이브로 다시 봅니다',
      body: ['커뮤니티에서는 지난 대화를 보고 의견을 보태고, 라이브에서는 듣기만 하다가 같이 앉을 수 있습니다.'],
      media: { pair: [i('community', ...P, '커뮤니티'), i('live', ...P, '라이브')], labels: ['커뮤니티', '라이브'] },
    },
    {
      type: 'credits',
      title: '드르륵',
      body: ['KDM+ 네이버 산학 프로젝트로 만든 1020 고민 커뮤니티입니다.'],
      dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', 'UX/UI 디자인']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/drrrk.pdf' }],
    },
  ],
}
