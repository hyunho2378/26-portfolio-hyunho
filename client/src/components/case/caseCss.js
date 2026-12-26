// 케이스 스터디 CSS v3. 배치는 플러스엑스 상세 페이지 실측(tmp/ref/plusx/REPORT.md)에서 옮겼다.
// 상자와 카드 없이 흰 바탕 위에 글과 큰 그림을 번갈아 놓는다. 수치는 tokens.js cv에서만 가져온다.
import { cv, font } from '../../tokens.js'

const T = (k) => `font-size:${cv.t[k]};line-height:${cv.lh[k]};letter-spacing:${cv.ls[k]};font-weight:${cv.w[k]};`
const M = `(max-width:${cv.bp - 1}px)`

// 프로젝트마다 실제 디자인에서 뽑은 색과 글꼴, 연출(theme)을 변수로 받는다. 배치와 여백은 모든 프로젝트가 같다.
export const caseCss = (brand, theme = {}) => {
  // 제목, 아이브로, 본문 글꼴은 모든 케이스가 같다. theme.own인 작업(드르륵, VORTEX)만 자기 글꼴을 쓴다.
  const t = theme.own ? theme : { ...theme, font: undefined }
  return `
.cv{--brand:${t.accent || brand};--page:${t.page || cv.page};--ink:${t.ink || cv.text};--alt:${t.alt || t.page || cv.page};--alt-ink:${t.altInk || t.ink || cv.text};--alt-accent:${t.altAccent || t.accent || brand};--deep:${t.deep || cv.dark};--deep-ink:${t.deepInk || cv.onDark};--deep-accent:${t.deepAccent || t.deepInk || cv.onDark};--band:${t.band || brand};--band-ink:${t.bandInk || cv.onDark};--ft:${t.font?.title || font.body};--fb:${t.font?.body || font.body};--fw-t:${t.font?.titleWeight || 700};--ls-t:${t.font?.titleTrack || '-0.03em'};--ls-h:${t.font?.heroTrack || t.font?.titleTrack || cv.ls.hero};--tt:${t.font?.titleCase || 'none'};--dur:${t.motion?.dur || 900}ms;--edge:${cv.edge};background:var(--page) ${t.bgImage ? `url('${t.bgImage}') center top / ${t.bgSize || 'cover'} ${t.bgRepeat || 'no-repeat'} fixed` : ''};color:var(--ink);font-family:var(--fb);min-height:100vh;word-break:keep-all;overflow-wrap:break-word;overflow-x:clip}
@media ${M}{.cv{--edge:${cv.edgeM}}}
.cv *{color:inherit}
:where(.cv) :where(h1,h2,h3,p,ul,ol,dl,dd,figure,blockquote){margin:0;padding:0}
.cv ul,.cv ol{list-style:none}
.cv img,.cv video{display:block;width:100%;height:auto}
.cv h2,.cv h3,.cv p,.cv li,.cv dd,.cv dt,.cv blockquote,.cv figcaption{text-wrap:balance}

.v-top{position:fixed;z-index:40;top:0;left:0;padding:16px var(--edge);pointer-events:none}
.v-top a{pointer-events:auto;display:inline-flex;align-items:center;gap:6px;min-height:${cv.touch};${T('label')}padding:0 14px 0 8px;background:var(--page);text-decoration:none}
.v-top{transition:transform 260ms ${cv.ease}}
.v-top.hide{transform:translateY(-110%)}
.v-top a:hover{text-decoration:underline}

/* 글자 단계: musinsa 119.8 / 59.9 / 33.7 / 15 */
.v-giant{${T('giant')}}
.v-title{${T('title')}}
.cv h1,.v-giant,.v-title{font-family:var(--ft);font-weight:var(--fw-t);letter-spacing:var(--ls-t);text-transform:var(--tt)}
.v-num{color:var(--brand);font-weight:800;font-variant-numeric:tabular-nums}
.v-on .v-num{color:var(--deep-accent)}
.v-bg-alt .v-num{color:var(--alt-accent)}
.cv .v-ico{width:clamp(40px,3.4vw,64px);height:auto;margin-bottom:clamp(14px,1.3vw,24px)}
.cv .v-item .v-ico{width:clamp(32px,2.6vw,48px);margin-bottom:10px}
.v-logo{width:auto;height:clamp(40px,4.4vw,84px);margin:0 var(--edge) clamp(20px,2vw,36px)}
.v-logo img{height:100%;width:auto}
/* 페이지 바탕 흐름: 칸마다 바탕색을 갖고, 색이 바뀌는 자리는 단색으로 바로 바뀐다. 바탕색 계산은 CaseStudy.jsx flowTones */
.v-tone{background:var(--page);color:var(--ink);padding-top:${cv.gap.section}}
.v-tone.hero{padding-top:0}
.v-tone.last:not(.deck):not(.hero){padding-bottom:${cv.gap.section}}
.v-tone > .v-sec{margin-top:0}
.v-tone > .v-decksec{padding-top:0}
.v-lead{${T('lead')}max-width:38em}
.v-body{${T('body')}max-width:${cv.measure}}
.v-body + .v-body{margin-top:12px}
.v-lead + .v-body{margin-top:${cv.gap.titleBody}}
.v-th + .v-tb{margin-top:${cv.gap.titleBody}}
/* 비핸스 KDM+ 작업의 글 띠: 왼쪽에 제목, 오른쪽에 설명을 한 줄에 놓는다 */
@media (min-width:${cv.bp}px){.cv[data-layout=left] .v-pad:has(> .v-th):has(> .v-tb){display:grid;grid-template-columns:7fr 5fr;column-gap:var(--edge);align-items:end}.cv[data-layout=left] .v-pad > .v-th + .v-tb{margin-top:0}}
.v-cap{${T('label')}margin-top:14px}
.v-brand{color:var(--brand)}

.v-sec{margin-top:${cv.gap.section};position:relative}
.v-pad{padding:0 var(--edge)}
.v-half{margin-left:${cv.mid};padding-right:var(--edge)}
@media ${M}{.v-half{margin-left:0;padding:0 var(--edge)}}

/* musinsa 1 히어로: 큰 이름, 오른쪽 끝까지 붙는 그림 */
.v-hero{padding-top:clamp(110px,9vw,180px)}
.v-hero h1{${T('hero')}margin:0 var(--edge)}
.cv .v-hero h1{font-family:var(--ft);font-weight:var(--fw-t);text-transform:var(--tt);letter-spacing:var(--ls-h)}
.v-w{display:inline-block;white-space:pre}
.v-sr{position:absolute !important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.v-logo.big{height:clamp(72px,11vw,220px)}
.v-hero .v-lead{margin:${cv.gap.titleBody} var(--edge) 0}
.v-hero-media{margin-top:${cv.gap.textMedia};margin-left:var(--edge)}
.v-hero-media.objs{position:relative;margin-left:0;height:clamp(360px,44vw,860px)}
.v-hero-media.objs > *{position:absolute}
.v-hero-media.phones{display:flex;justify-content:center;gap:${cv.gap.media};align-items:flex-start;padding-right:var(--edge)}
.v-hero-media.phones > *{flex:1}
.v-hero-media.phones > :nth-child(even){margin-top:clamp(40px,8vw,160px)}

/* musinsa 2 리드와 개요 */
.v-lead2{display:grid;grid-template-columns:1fr 1fr;padding:0 var(--edge);column-gap:var(--edge)}
.v-lead2 .v-meta{padding-top:0.4em}
@media ${M}{.v-lead2{grid-template-columns:1fr;row-gap:40px}}
.v-dl{display:grid;grid-template-columns:max-content 1fr;column-gap:28px;row-gap:10px}
.v-dl dt{${T('label')}padding-top:0.2em}
.v-dl dd{${T('body')}}
.v-links{display:flex;flex-wrap:wrap;column-gap:28px;margin-top:24px}
.v-link{display:inline-flex;align-items:center;gap:4px;min-height:${cv.touch};${T('body')}font-weight:700;color:var(--brand) !important;text-decoration:none}
.v-link:hover{text-decoration:underline}
.v-on .v-link{color:var(--deep-ink) !important}
.v-band.brand .v-link{color:var(--band-ink) !important}

/* musinsa 3 Project Approach: 초대형 장 제목 + kolonmall 풀폭 그림 */
.v-chap .v-giant{padding:0 var(--edge)}
.v-chap-img{margin-top:${cv.gap.textMedia};height:clamp(320px,48vw,920px);overflow:hidden}
.v-chap-img img{height:100%;object-fit:cover}
.v-chap .v-after{margin-top:${cv.gap.textMedia}}

/* musinsa 2, 6, 7 텍스트와 그림 2단 */
.v-split{display:grid;grid-template-columns:1fr 1fr;column-gap:var(--edge);padding:0 var(--edge);align-items:center}
.v-split.r .v-split-t{order:2}
.v-split.wide{grid-template-columns:2fr 3fr}
.v-split.wide.r{grid-template-columns:3fr 2fr}
@media ${M}{.v-split.wide,.v-split.wide.r{grid-template-columns:1fr}}
.v-split-m.phone{display:flex;justify-content:center}
.v-split-m.phone .v-phone{width:min(360px,72%)}
.v-split-m.phone .v-phone:has(.v-live){width:min(360px,72%,40svh)}
.v-split-m.pair{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2.4vw,48px)}
.v-split-m.screen{margin-right:calc(var(--edge) * -1)}
.v-split.r .v-split-m.screen{margin-right:0;margin-left:calc(var(--edge) * -1)}
.v-split-m figcaption{${T('label')}margin-top:16px;text-align:center}
.v-split-m.screen figcaption,.v-split-m.photo figcaption{text-align:left}
@media ${M}{.v-split{grid-template-columns:1fr;row-gap:${cv.gap.textMedia}}.v-split.r .v-split-t{order:0}.v-split-m.screen,.v-split.r .v-split-m.screen{margin:0 calc(var(--edge) * -1)}.v-split-m.screen figcaption{padding:0 var(--edge)}}
.v-split .v-title,.v-item .v-title{font-size:${cv.t.sub};line-height:1.35}
.v-split-m.phone .v-demo figcaption{text-align:center}
.v-split ol{margin-top:24px;counter-reset:n;display:flex;flex-direction:column;gap:6px}
.v-split li{${T('body')}display:grid;grid-template-columns:2.2em 1fr;counter-increment:n;max-width:${cv.measure}}
.v-split li::before{content:counter(n, decimal-leading-zero);font-weight:700;color:var(--brand)}

/* airpremia 6 어두운 바탕 인셋, lpoint1 파란 바탕 결론 */
.v-band.brand .v-num{color:var(--band-ink);text-decoration:underline;text-underline-offset:0.18em}
.v-band .v-inset{margin:${cv.gap.textMedia} var(--edge) 0}
.v-band .v-inset img{border-radius:${cv.radius.m}}
.v-band .v-inset + .v-inset{margin-top:${cv.gap.media}}
.v-band .v-cap{padding:0 var(--edge)}
.v-screen img{border-radius:${cv.radius.m};box-shadow:${cv.shadow.screen}}
.v-on .v-screen img{box-shadow:none}
.v-state{padding:0 var(--edge)}
.v-state .v-lead{${T('title')}max-width:24em}
.v-state .v-body{margin-top:${cv.gap.titleBody}}

/* airpremia 26 겹쳐 쌓은 화면 */
.v-over{padding:0 var(--edge);margin-top:${cv.gap.textMedia}}
.v-over figure{width:78%}
.v-over figure + figure{margin-top:${cv.overlap};position:relative}
.v-over figure:nth-child(even){margin-left:auto}
.v-over figcaption{${T('label')}margin-top:12px}
@media ${M}{.v-over figure{width:100%}.v-over figure + figure{margin-top:${cv.gap.media}}}

/* airpremia 4, lpoint1 6 화면 밖까지 흐르는 휴대폰 줄 */
.v-flow{display:flex;justify-content:safe center;gap:clamp(16px,2.6vw,56px);padding:0 var(--edge);margin-top:${cv.gap.textMedia};align-items:flex-start;overflow-x:auto;scrollbar-width:none}
.v-flow::-webkit-scrollbar{display:none}
.v-flow figure{flex:0 0 max(200px,min(36svh,(100% - (var(--n,4) - 1) * clamp(16px,2.6vw,56px)) / var(--n,4)))}
.v-flow figcaption{${T('label')}margin-top:20px;text-align:center}
.v-flow:focus-visible{outline:2px solid currentColor;outline-offset:8px}

/* 실제 아이폰 틀(900x1840). 화면 구멍은 왼쪽 48, 위 46, 804x1748이라 그 비율로 화면을 앉힌다. */
.v-phone{position:relative;aspect-ratio:900 / 1840;container-type:inline-size;width:100%}
.v-ph-s{position:absolute;left:5.1%;right:5.1%;top:2.4%;bottom:2.4%;overflow:hidden;border-radius:14cqw;background:#000}
.cv .v-ph-s > *,.cv .v-ph-s .v-demo-stack img,.cv .v-ph-s .v-demo-stack video{width:100%;height:100%;aspect-ratio:auto !important;object-fit:cover;object-position:50% 0}
.cv .v-phone > .v-ph-f{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
.v-ph-s .v-proto,.v-ph-s .v-proto-s{height:100%}
.cv .v-proto-s img{width:100%;height:100%;object-fit:fill}
.v-plain{width:100%}

/* airpremia 7 Tone and manner: 큰 리드 문장 여러 줄, 두 축 교대 */
.v-voices{margin-top:${cv.gap.textMedia};display:flex;flex-direction:column;gap:clamp(40px,4.4vw,84px)}
.v-voice{padding:0 var(--edge)}
.v-voice:nth-child(even){padding-left:${cv.mid}}
.v-voice blockquote{${T('lead')}max-width:28em}
.v-voice figcaption{${T('label')}margin-top:14px;color:var(--brand)}
.v-on .v-voice figcaption{color:var(--deep-accent)}
@media ${M}{.v-voice:nth-child(even){padding-left:var(--edge)}}
.v-photos{display:grid;grid-template-columns:1fr 1fr;gap:${cv.gap.media};margin-top:${cv.gap.textMedia}}
.v-photos img{aspect-ratio:4 / 3;object-fit:cover}
.v-photos figcaption{${T('label')}margin-top:12px;padding:0 var(--edge)}
@media ${M}{.v-photos{grid-template-columns:1fr}}

/* airpremia OVERVIEW 정의 목록: 왼쪽 축 이름, 가운데 축 내용 */
.v-list{margin-top:${cv.gap.textMedia};display:flex;flex-direction:column;gap:clamp(36px,3.6vw,64px)}
.v-item{display:grid;grid-template-columns:1fr 1fr;column-gap:var(--edge);padding:0 var(--edge)}
.v-item dt{${T('label')}color:var(--brand);padding-top:0.5em}
.v-item dd .v-lead + .v-body{margin-top:12px}
.v-on .v-item dt{color:var(--deep-accent)}
.v-bg-alt .v-item dt,.v-bg-alt .v-voice figcaption{color:var(--alt-accent)}
@media ${M}{.v-item{grid-template-columns:1fr;row-gap:8px}}

/* 자동 재생 데모: 같은 자리에서 캡처를 겹쳐 차례로 보인다 */
.v-demo-stack{display:grid}
.v-demo-stack video,.v-demo-stack img{grid-area:1 / 1;opacity:0;transition:opacity 600ms ${cv.ease}}
.v-demo-stack video.on,.v-demo-stack img.on{opacity:1}
.v-demo.screen .v-demo-stack{border-radius:${cv.radius.m};overflow:hidden;box-shadow:${cv.shadow.screen}}
.v-demo.phone .v-demo-stack video,.v-demo.phone .v-demo-stack img{border-radius:calc(${cv.radius.phone} - ${cv.phonePad});aspect-ratio:390 / 844;object-fit:cover;object-position:top}
.v-demo-wrap{margin-top:${cv.gap.textMedia};padding:0 var(--edge)}
.v-demo-wrap.phone{display:flex;justify-content:center}
.v-demo-wrap.phone .v-demo{width:min(380px,80%)}
.v-split-m.phone .v-demo{width:min(360px,72%)}
@media (prefers-reduced-motion:reduce){.v-demo-stack img{transition:none}}

/* 표지 큰 그림(kolonmall 풀폭), 갤러리(kolonmall 붙여 쌓기, musinsa 18px 간격) */
.v-hero-cover{margin-top:${cv.gap.textMedia}}
.v-hero-cover img{max-height:92vh;object-fit:cover}
.v-gal{display:grid;gap:${cv.gap.media};margin-top:${cv.gap.textMedia};padding:0 var(--edge)}
.v-gal.full{padding:0}
.v-gal.c2{grid-template-columns:1fr 1fr}
.v-gal.c3{grid-template-columns:repeat(3,1fr)}
.v-gal.full figcaption{padding:0 var(--edge)}
@media ${M}{.v-gal.c2,.v-gal.c3{grid-template-columns:1fr}.v-gal.c2.tall{grid-template-columns:1fr 1fr}
.v-gal.c3.tall{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--edge);scrollbar-width:none}.v-gal.c3.tall::-webkit-scrollbar{display:none}.v-gal.c3.tall figure{flex:0 0 68vw;scroll-snap-align:start}}

/* musinsa 18 크레디트 */
.v-end{padding-bottom:${cv.gap.section}}

/* 발표 장표는 비핸스처럼 화면 폭 가득, 사이 틈 없이 잇는다. 첫 장은 사이트 제목과 겹치는 장표 머리말을 잘라 낸다. */
.v-decksec{padding-top:${cv.gap.section};margin-top:0}
.v-deck{margin-top:clamp(28px,3vw,56px)}
.v-deck figure{overflow:hidden}
.v-deck img{width:100%;height:auto}
.v-deck .cut{position:relative}
.v-deck .cut img{position:absolute;left:0;bottom:0}
/* 실제 앱을 끼운 휴대폰 화면 */
.v-live{position:relative;overflow:hidden}
.cv .v-live > img,.cv .v-live > video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;aspect-ratio:auto}
.v-screen .v-live{border-radius:${cv.radius.m}}
.v-live iframe{position:absolute;inset:0 auto auto 0;pointer-events:none;border:0;transform-origin:0 0;opacity:0;transition:opacity 500ms ${cv.ease};background:#000}
.v-live iframe.on{opacity:1}
.v-live.use iframe{pointer-events:auto}
.v-proto-s{position:relative;overflow:hidden;background:#fff}
.v-proto-s button{position:absolute;padding:0;border:0;border-radius:8px;background:transparent;cursor:pointer;transition:background 200ms ${cv.ease}}
.v-proto-s button:hover,.v-proto-s.hint button{background:rgb(24 102 240 / .22)}
.v-proto-s button:focus-visible{outline:3px solid #1866F0}
.v-split-m.phone .v-phone:has(.v-proto){width:min(360px,72%,40svh)}
.v-live button{position:absolute;inset:0;width:100%;background:none;border:0;cursor:pointer}
.v-live button.off{inset:auto 0 0 0;height:0;z-index:3}.v-live button span{opacity:0;transition:opacity 200ms ${cv.ease};position:absolute;left:50%;bottom:14px;transform:translateX(-50%);white-space:nowrap;min-height:36px;padding:0 16px;display:flex;align-items:center;border-radius:8px;background:#111;color:#fff;${T('label')}font-weight:700}

.v-live:hover button span,.v-live button:focus-visible span{opacity:1}
@media (hover:none){.v-live button span{opacity:1}}


/* 한 화면에 묶기 */
.v-row{display:grid;column-gap:clamp(20px,3vw,56px);padding:0 var(--edge);align-items:stretch}
.v-row.n2{grid-template-columns:repeat(2,1fr)}.v-row.n2:not(.pairs){grid-template-columns:repeat(2,min(40%,34svh));justify-content:center;column-gap:clamp(40px,9vw,160px)}.v-row.n3{grid-template-columns:repeat(3,1fr)}.v-row.n4{grid-template-columns:repeat(4,1fr)}
.v-row .v-cell{display:flex;flex-direction:column;justify-content:space-between;gap:clamp(20px,2vw,36px);align-items:center;min-width:0}
.cv .v-row .v-cell .v-split-m.phone .v-phone{width:min(100%,34svh)}
.v-row .v-cell .v-split-m{width:100%}
.v-row .v-cell-t{width:min(100%,34svh)}
.cv .v-cell .v-title{font-size:${cv.t.lead};line-height:1.4}
.cv .v-cell .v-body{font-size:${cv.t.body}}
.cv .v-cell .v-tb{margin-top:10px}
.v-set{display:grid;gap:clamp(36px,4vw,72px) clamp(20px,2.4vw,44px);padding:0 var(--edge);grid-template-columns:repeat(2,1fr)}
.v-set .v-cell{display:flex;flex-direction:column;gap:clamp(16px,1.6vw,28px);min-width:0}
.cv .v-set .v-split-m,.cv .v-set .v-split-m.screen{margin:0;width:100%}
.v-set.n3:not(.tall){grid-template-columns:3fr 2fr}.v-set.n3:not(.tall) .v-cell:first-child{grid-row:span 2}
.v-set.tall.n3{grid-template-columns:repeat(3,1fr)}
.cv .v-set figcaption{display:none}
.v-set.duo{grid-template-columns:3.27fr 1fr}
.cv .v-set.duo .v-split-m.phone .v-phone{width:100%}
.v-solo-m{padding:0 var(--edge);margin-top:${cv.gap.textMedia}}
.cv .v-solo-m .v-split-m{margin:0;width:100%}
.cv .v-solo-m.ph .v-split-m img,.cv .v-solo-m.ph .v-split-m video{display:block;width:auto;max-width:100%;max-height:82svh;margin:0 auto}
.cv .v-solo-m.ph figcaption{text-align:center}
.cv .v-solo-m.one .v-split-m{width:min(400px,40svh,78vw);margin:0 auto}
/* 그림과 글을 한 덩어리로 붙여 화면 가운데에 놓는다 */
@media (min-width:${cv.bp}px){.cv .v-split.solo,.cv .v-split.solo.r,.cv .v-split.solo.wide,.cv .v-split.solo.wide.r{display:flex;justify-content:center;align-items:center;gap:clamp(40px,5vw,96px)}
.cv .v-split.solo .v-split-t{flex:0 1 30em;order:2;text-align:left}.cv .v-split.solo.r .v-split-t{order:0}
.cv .v-split.solo .v-split-m{flex:0 0 auto;margin:0}
.cv .v-split.solo .v-split-m.phone{width:min(400px,40svh)}
.cv .v-split.solo .v-split-m.photo img,.cv .v-split.solo .v-split-m.photo video{width:auto;max-width:54vw;height:auto;max-height:78svh}}
.cv .v-split.solo .v-title{font-size:${cv.t.title};line-height:1.35}
.cv .v-split.solo .v-split-m.phone .v-phone{width:min(400px,40svh,78vw)}
.v-row.pairs .v-cell .v-split-m{width:100%;gap:clamp(12px,1.4vw,28px)}
.cv .v-row.pairs .v-cell,.cv .v-row.pairs.n2 .v-cell{flex-direction:column;align-items:center;justify-content:space-between}
.cv .v-row.pairs .v-cell .v-cell-t{order:0;flex:0 0 auto;width:min(100%,72svh);padding:0}
.cv .v-row.pairs .v-cell .v-split-m{order:1;width:min(100%,72svh)}

/* 원본 장표 넘겨 보기 */
.v-tone.deck,.v-tone.deck2{transition:background-color 400ms ${cv.ease},color 400ms ${cv.ease}}
.v-dv-main{position:relative;max-width:calc((100svh - 130px) * 16 / 9);margin:0 auto}
.v-dv-s{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;outline-offset:-3px}
.v-dv-s::-webkit-scrollbar,.v-dv-bar::-webkit-scrollbar{display:none}
.cv .v-dv-s img{flex:0 0 100%;width:100%;height:auto;scroll-snap-align:start;scroll-snap-stop:always}
.v-dv-main > button{position:absolute;top:50%;margin-top:-28px;width:56px;height:56px;display:grid;place-items:center;border:0;border-radius:8px;background:#111;color:#fff;cursor:pointer;opacity:0;transition:opacity 200ms ${cv.ease}}
.v-dv-main > .p{left:16px}.v-dv-main > .n{right:16px}
.v-dv-main:hover > button:not(:disabled),.v-dv-main > button:focus-visible{opacity:.9}
.v-dv-main > button:disabled{pointer-events:none}
.v-dv-bar{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:18px var(--edge) 22px;position:relative}
.v-dv-bar button{flex:0 0 clamp(92px,8.4vw,150px);padding:0;border:0;background:none;cursor:pointer;opacity:.5;transition:opacity 200ms ${cv.ease};border-radius:4px;overflow:hidden;min-height:${cv.touch}}
.v-dv-bar button:first-child{margin-left:auto}.v-dv-bar button:last-child{margin-right:auto}
.v-dv-bar button.on,.v-dv-bar button:hover{opacity:1}
.cv .v-dv-bar img{width:100%;height:auto}
.v-dv-t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media ${M}{
.v-row,.v-row.n2,.v-row.n3,.v-row.n4{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:flex-end;scroll-padding:0 var(--edge)}
.v-row .v-cell,.v-row.n2 .v-cell{flex:0 0 72vw;scroll-snap-align:start;flex-direction:column;align-items:stretch}
.cv .v-row .v-cell .v-split-m.phone .v-phone,.v-row .v-cell-t,.v-row.n2 .v-cell .v-split-m{width:100%}
.v-row.n2 .v-cell-t{order:0;flex:0 0 auto}.v-row.n2 .v-cell .v-split-m{order:1}
.v-set,.v-set.n3:not(.tall),.v-set.tall.n3,.v-set.duo{grid-template-columns:1fr}
.cv .v-set.duo .v-split-m.phone .v-phone{width:72vw;margin:0 auto}
.v-dv-t{position:static;width:auto;height:auto;clip-path:none;padding:20px var(--edge) 0}
.cv .v-dv-t h2{font-size:${cv.t.lead};line-height:1.45;font-weight:700}.cv .v-dv-t p{font-size:${cv.t.body};line-height:1.7;margin-top:8px}
.v-dv-main > button{display:none}
}

/* 스크롤 장면: 그림은 화면에 붙어 있고 글만 지나간다. */
.v-fl{display:grid;grid-template-columns:8fr 4fr;column-gap:var(--edge);padding:0 var(--edge);margin-top:${cv.gap.textMedia}}
.v-fl-stage{position:sticky;top:12vh;height:68vh;display:flex;align-items:center}
.v-fl-stage svg{display:block;width:100%;height:auto;max-height:76vh;overflow:visible}
.v-fl-step .v-title{font-size:${cv.t.sub}}
.v-fl-step{min-height:14vh;display:flex;align-items:center}
.cv .v-fl-steps{list-style:none;padding:0}
.v-fl-off,.v-fl-on{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.v-fl-off{stroke:color-mix(in srgb, var(--ink) 26%, var(--page))}
.v-fl-on{stroke:var(--brand)}
.v-fl text{fill:var(--ink);text-anchor:middle;font-family:var(--fb)}
.v-fl-name{font-size:40px;font-weight:700;letter-spacing:-0.02em}
.v-fl-sub{font-size:24px;font-weight:500;letter-spacing:-0.01em}
.v-fl-big{font-size:58px;font-weight:800;letter-spacing:-0.03em}
.v-fl-node text{transition:fill 300ms ${cv.ease}}
.v-fl-node.on .v-fl-name{fill:var(--brand)}
.v-fl-coin circle{fill:var(--brand)}
.v-fl .v-fl-coin text{fill:var(--page);font-size:27px;font-weight:800}
.v-fl-ring{opacity:0}
.v-fl-arc{fill:none;stroke:var(--brand);stroke-width:30}
.v-fl-arc.fee{stroke:var(--ink)}
@media ${M}{.v-fl{display:block;padding:0}.v-fl-stage{height:52vh;top:0;z-index:2;background:var(--page);padding:56px var(--edge) 0}.v-fl-stage svg{max-height:100%}.v-fl-step{min-height:13vh;padding:0 var(--edge)}.cv .v-fl-steps{padding:0 0 10vh}.v-fl-sub{font-size:36px}.v-fl-name{font-size:48px}}
@media (prefers-reduced-motion:reduce){.v-fl-step{min-height:0;padding-bottom:48px}}
/* 등장 연출: 글(rt)과 그림(rm)을 따로, 프로젝트마다 data-tx, data-mx로 고른다. 모두 한 번만 재생한다(플러스엑스 문법 1, 2, 7, 8). */
.rv{transition:opacity var(--dur) ${cv.ease},transform var(--dur) ${cv.ease},filter var(--dur) ${cv.ease},clip-path var(--dur) ${cv.ease}}
.cv[data-tx=rise] .rt{opacity:0;transform:translateY(60px)}
.cv[data-tx=blur] .rt{opacity:0;filter:blur(18px);transform:translateY(32px)}
.cv[data-tx=slide] .rt{opacity:0;transform:translateX(-64px)}
.cv[data-tx=mask] .rt{clip-path:inset(0 0 100% 0);transform:translateY(28px)}
.cv[data-tx=fade] .rt{opacity:0}
.cv[data-mx=rise] .rm{opacity:0;transform:translateY(90px)}
.cv[data-mx=wipe] .rm{clip-path:inset(100% 0 0 0)}
.cv[data-mx=curtain] .rm{clip-path:inset(0 100% 0 0)}
.cv[data-mx=side] .rm{opacity:0;transform:translateX(90px)}
.cv[data-mx=side] .r .rm,.cv[data-mx=side] .v-over figure:nth-child(even).rm{transform:translateX(-90px)}
.cv[data-mx=fade] .rm{opacity:0}
.cv[data-mx=iris] .rm{clip-path:inset(12% 12% 12% 12% round ${cv.radius.m});opacity:0}
.cv .rv.in{opacity:1;transform:none;filter:none;clip-path:inset(0 0 0 0)}
.v-par{will-change:transform}

/* 화면 보여 주기(theme.device): bezel 휴대폰 틀, bare 틀 없이 둥근 화면, flat 피그마 프레임처럼 각진 화면, panel 프로젝트 색 판 위 화면 */
.cv[data-dev=flat] .v-screen img,.cv[data-dev=flat] .v-demo.screen .v-demo-stack{border-radius:0;box-shadow:none}
.cv[data-dev=panel] .v-screen img{box-shadow:none}
/* 휴대폰 줄 배치(theme.flow): stagger 엇갈림, straight 한 줄 */
.cv[data-flow=straight] .v-flow figure:nth-child(even){margin-top:0}
/* 표지 휴대폰 배치(hero.layout): fan 엇갈림, row 한 줄 아래 맞춤, bleed 크게 놓고 아래를 자름, canvas 색 판 위에 나란히 */
.v-hero-media.phones.row{align-items:flex-end}
.v-hero-media.phones.row > :nth-child(even){margin-top:0}
.v-hero-media.phones.bleed{justify-content:center;height:clamp(320px,40vw,720px);overflow:hidden;gap:clamp(16px,2.4vw,48px)}
.v-hero-media.phones.bleed > *{flex:0 0 clamp(200px,24vw,440px)}
.v-hero-media.phones.bleed > :nth-child(even){margin-top:clamp(60px,6vw,120px)}
.v-hero-media.phones.canvas{background:var(--alt);margin-left:0;padding:clamp(40px,5vw,96px) var(--edge);align-items:flex-start}
.v-hero-media.phones.canvas > :nth-child(even){margin-top:0}
@media (prefers-reduced-motion:reduce){.cv .rv{opacity:1;transform:none;filter:none;clip-path:none;transition:none}.v-par{transform:none !important}}

/* 원본 발표 자료의 꾸밈: kicker(작은 머리말)는 원본 덱이 쓸 때만, glow는 원본 덱의 빛 번짐 */
.v-kick{font-size:${cv.t.kick};line-height:${cv.lh.label};font-weight:${cv.w.title};letter-spacing:0.02em;text-transform:${theme.own ? 'none' : 'uppercase'};font-family:var(--fb);color:var(--brand);margin-bottom:12px}
.v-on .v-kick,.v-bg-deep .v-kick{color:var(--deep-accent)}
.v-bg-alt .v-kick{color:var(--alt-accent)}
.v-band .v-kick{color:inherit}

/* 표지 kv: 원본 키 비주얼을 화면 가득 깔고 제목을 위에 올린다 */
.v-hero.kv{position:relative;padding-top:0;min-height:min(100vh,1100px);display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:clamp(48px,6vw,110px);overflow:hidden}
.v-hero.kv .v-kvbg{position:absolute;inset:0;z-index:0}
.v-hero.kv .v-kvbg video,.v-hero.kv .v-kvbg img{width:100%;height:100%;object-fit:cover}
.v-hero.kv[data-kvfit=contain] .v-kvbg video,.v-hero.kv[data-kvfit=contain] .v-kvbg img{object-fit:contain;object-position:center 35%}
.v-hero.kv[data-kvblend=screen] .v-kvbg{mix-blend-mode:screen}
.v-hero.kv > :not(.v-kvbg){position:relative;z-index:1}

/* 레이아웃 center: 원본 덱처럼 제목과 글, 그림을 가운데 축에 쌓는다 */
.cv[data-layout=center] .v-hero h1,.cv[data-layout=center] .v-hero .v-lead,.cv[data-layout=center] .v-pad,.cv[data-layout=center] .v-state,.cv[data-layout=center] .v-split-t,.cv[data-layout=center] .v-voice,.cv[data-layout=center] .v-item dd,.cv[data-layout=center] .v-item dt,.cv[data-layout=center] .v-chap .v-giant{text-align:center}
.cv[data-layout=center] .v-logo{margin-left:auto;margin-right:auto;display:flex;justify-content:center}
.cv[data-layout=center] .v-hero.kv{align-items:center}
.cv[data-layout=center] .v-body,.cv[data-layout=center] .v-lead,.cv[data-layout=center] .v-state .v-lead,.cv[data-layout=center] .v-voice blockquote{margin-left:auto;margin-right:auto}
.cv[data-layout=center] .v-hero .v-lead{margin-left:auto;margin-right:auto;padding:0 var(--edge)}
.cv[data-layout=center] .v-hero-media{margin-left:0;padding:0 var(--edge);justify-content:center}
.cv[data-layout=center] .v-lead2{grid-template-columns:1fr;row-gap:40px;text-align:center}
.cv[data-layout=center] .v-lead2 .v-dl{display:inline-grid;text-align:left}
.cv[data-layout=center] .v-links{justify-content:center}
.cv[data-layout=center] .v-split,.cv[data-layout=center] .v-split.wide,.cv[data-layout=center] .v-split.wide.r{grid-template-columns:1fr;row-gap:${cv.gap.textMedia}}
.cv[data-layout=center] .v-split.r .v-split-t{order:0}
.cv[data-layout=center] .v-split-m.screen,.cv[data-layout=center] .v-split.r .v-split-m.screen{margin:0 auto;width:min(100%,1100px)}
.cv[data-layout=center] .v-split-m.photo{width:min(100%,1100px);margin:0 auto}
.cv[data-layout=center] .v-split ol{align-items:center}
.cv[data-layout=center] .v-split li{grid-template-columns:auto;justify-items:center}
.cv[data-layout=center] .v-over figure{margin-left:auto;margin-right:auto}
.cv[data-layout=center] .v-voice:nth-child(even){padding-left:var(--edge)}
.cv[data-layout=center] .v-item{grid-template-columns:1fr;row-gap:8px}
.cv[data-layout=center] .v-flow{justify-content:safe center}
.cv[data-layout=center] .v-gal:not(.full){max-width:1300px;margin-left:auto;margin-right:auto}
.cv[data-layout=center] .v-ico{margin-left:auto;margin-right:auto}

/* 레이아웃 offset: 잡지처럼 글을 가운데 세로선 오른쪽 칸에 둔다 */
@media (min-width:${cv.bp}px){
.cv[data-layout=offset] .v-pad,.cv[data-layout=offset] .v-state{padding-left:${cv.mid}}
.cv[data-layout=offset] .v-hero .v-lead{margin-left:${cv.mid};margin-right:var(--edge);max-width:38em}
.cv[data-layout=offset] .v-lead2{grid-template-columns:1fr 1fr}
.cv[data-layout=offset] .v-lead2 > :first-child{order:2}
.cv[data-layout=offset] .v-split{grid-template-columns:3fr 2fr}
.cv[data-layout=offset] .v-split .v-split-t{order:2}
.cv[data-layout=offset] .v-split.r{grid-template-columns:3fr 2fr}
.cv[data-layout=offset] .v-split-m.screen{margin-right:0;margin-left:calc(var(--edge) * -1)}
.cv[data-layout=offset] .v-voice,.cv[data-layout=offset] .v-voice:nth-child(even){padding-left:${cv.mid}}
.cv[data-layout=offset] .v-over figure:nth-child(odd){margin-left:auto}
.cv[data-layout=offset] .v-over figure:nth-child(even){margin-left:0}
}
`
}