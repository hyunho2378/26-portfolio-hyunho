// 녹화 영상과 캡처 자리에 끼우는 실제 배포 앱 주소. 키는 케이스 안 그림 경로(/case/ 뒤).
// 학번이나 개인정보가 보이는 화면(작품 상세, 수상작)과 녹화한 흐름을 주소만으로 열 수 없는 화면은 넣지 않는다.
// 동해사이는 서버가 다른 사이트 삽입을 막아(X-Frame-Options: DENY) 녹화 영상을 쓴다.
const u = (a, p = '/') => `https://${a}.vercel.app${p}`
const map = {
  axiom: { 'v/home': u('project-axiom-puce'), 'v/quiz': u('project-axiom-puce', '/skin-analysis'), 'research-insight': u('project-axiom-web', '/research'), 'strategy-principles': u('project-axiom-web', '/strategy'), logic: u('project-axiom-web', '/data-logic'), bx: u('project-axiom-web', '/bx') },
  'beyond-the-known': { 'v/bk-sky': u('beyond-the-known-dah'), 'm-home': u('beyond-the-known-dah') },
  'dah-character': { 'v/ch-home': u('dah-new-character-contest'), 'm-home': u('dah-new-character-contest') },
  'dah-exhibition-26-2': { 'v/d2-works': u('26-2-dah-exhibition', '/works'), 'm-works': u('26-2-dah-exhibition', '/works'), visit: u('26-2-dah-exhibition', '/visit') },
  'dah-exhibition': { 'v/ex-home': u('26-1-dah-exhibition'), 'v/ex-filter': u('26-1-dah-exhibition', '/projects'), contest: u('26-1-dah-exhibition', '/contest'), 'm-home': u('26-1-dah-exhibition'), 'm-projects': u('26-1-dah-exhibition', '/projects') },
  'dah-special-lecture': { 'v/sl-flow': u('26-1-dah-special-lecture'), 'm-home': u('26-1-dah-special-lecture') },
  'dalat-vibe': { 'v/recs': u('dalat-vibe', '/ai-recs'), 'v/weather': u('dalat-vibe', '/weather'), 'v/dining': u('dalat-vibe', '/local-eats'), 'm-weather': u('dalat-vibe', '/weather'), 'm-recs': u('dalat-vibe', '/ai-recs'), 'm-eats': u('dalat-vibe', '/local-eats'), 'm-comm': u('dalat-vibe', '/community') },
  'gangneung-pay': { 'v/tabs': u('gangneung-pay', '/support'), 'v/store': u('gangneung-pay', '/store') },
  gts: { 'v/lang': u('global-tourism-system') },
  'jeongseon-arirang': { 'v/rec-plan': u('jeongseon-arirang'), 'v/rec-nfc': u('jeongseon-arirang', '/n/museum?preview=1'), 'v/rec-park': u('jeongseon-arirang', '/n/park?preview=1'), 'v/rec-demo': u('jeongseon-arirang', '/map') },
  'lucid-link': { 'm-about': u('dah-lucid-site', '/about'), 'v/mhome': u('dah-lucid-site'), 'v/mtour': u('dah-lucid-site', '/clubs'), 'v/dtour': u('dah-lucid-site') },
  miri: { 'v/console': u('miri-indol', '/console'), 'v/map': u('miri-indol', '/console/map'), 'v/helper': u('miri-indol', '/m/h/demo') },
  numer9: { 'v/quiz': u('numer9-ai-service') },
  setplace: { 'v/ask': u('setplace-app'), 'v/benefits': u('setplace-app', '/benefits'), 'v/near': u('setplace-app', '/first-day'), 'v/map': u('setplace-app', '/companies/map') },
  settlement: { live: u('return-hound-project-web') },
  'teapot-418': { 'v/tp-home': u('26-1-dah-exhibition-poster-competit'), 'v/tp-gallery': u('26-1-dah-exhibition-poster-competit', '/gallery'), 'm-home': u('26-1-dah-exhibition-poster-competit'), 'm-content': u('26-1-dah-exhibition-poster-competit', '/content') },
  urbanedge: { 'v/rec-home': u('urbanedge-web'), 'v/rec-room': u('urbanedge-web', '/rooms'), 'v/rec-guide': u('urbanedge-web', '/guide'), 'v/rec-visit': u('urbanedge-web', '/visit'), 's/s26': u('urbanedge-kiosk', '/screen'), 's/s30': u('urbanedge-kiosk', '/dashboard') },
  vortex: { 'v/bout2': u('arena-vert-seven'), 'k-0': u('controller-vortex') },
  'wontong-market': { 'v/rec-home': 'https://wontongtraditionalmarket2025.figma.site/', 'v/rec-mhome': 'https://wontongtraditionalmarket2025.figma.site/' },
}
const flat = Object.fromEntries(Object.entries(map).flatMap(([id, m]) => Object.entries(m).map(([k, v]) => [`/case/${id}/${k}.webp`, v])))
export const liveOf = (i) => i.live || flat[i.src]
// 창 안에서 스크롤바가 생기지 않는 앱. 이 앱들은 너비를 넓히지 않는다(2026. 12. 25. 실측).
export const noBar = (url) => /special-lecture|26-2-dah-exhibition|gangneung-pay|jeongseon-arirang|miri-indol|urbanedge-kiosk|arena-vert|controller-vortex|drrrk\.vercel|axiom-puce\.vercel\.app\/$/.test(url)
