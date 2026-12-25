// 드르륵 전용 페이지. 단색 바탕이 밤(검정) -> 편의점 앞(남색) -> 해 뜨기 -> 아침(하늘색) 순서로 바뀐다.
// 장 넘김은 피그마 최종발표 페이지의 설정을 따른다: 0.5초 뒤 1.25초 스마트 애니메이트, 디졸브 0.4초.
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Dev from './Device.jsx'
import LivePhone from './LivePhone.jsx'
import { cv } from '../../tokens.js'

const P = '/case/drrrk/'
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const onScroll = (fn) => {
  let raf = 0
  const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fn) }
  document.addEventListener('scroll', run, { passive: true, capture: true })
  window.addEventListener('resize', run)
  run()
  return () => { document.removeEventListener('scroll', run, { capture: true }); window.removeEventListener('resize', run); cancelAnimationFrame(raf) }
}

// 별: 발표 덱 표지처럼 흰 점과 하늘색 점이 섞인다. 고정 배경이 아니라 페이지와 함께 흐른다.
const STARS = (() => { let s = 7; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }; return Array.from({ length: 150 }, () => [(r() * 100).toFixed(2), (r() * 100).toFixed(2), r() < 0.16 ? 2 : r() < 0.4 ? 1.3 : 0.8, r() < 0.18]) })()
const Stars = () => (
  <svg className="dk-stars" aria-hidden="true">
    {STARS.map(([x, y, r, b], k) => <circle key={k} cx={`${x}%`} cy={`${y}%`} r={r} fill={b ? '#36D2FF' : '#F8F8F8'} />)}
  </svg>
)

const Sky = ({ bg, stars, className = '', children, style }) => (
  <section className={`dk-s ${className}`} style={{ background: bg, ...style }}>{stars && <Stars />}{children}</section>
)
const Head = ({ k, t, b, big }) => (
  <div className={`dk-h rv rt${big ? ' big' : ''}`}>{k && <p className="v-kick">{k}</p>}<h2>{t}</h2>{b && <p className="dk-b">{b}</p>}</div>
)

function Clip({ i }) {
  const ref = useRef(null)
  useEffect(() => {
    if (still()) return
    const v = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.2 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={ref} src={i.video} poster={i.src} width={i.w} height={i.h} muted loop playsInline preload="metadata" aria-label={i.alt} />
}

// 휴대폰은 한 대만 붙어 있고, 글을 내리면 앱 장면과 뒤의 의자가 바뀐다.
function Scenario({ steps }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => onScroll(() => {
    const els = [...ref.current.querySelectorAll('.dk-step')]
    const mid = window.innerHeight * 0.55
    let k = 0
    els.forEach((e, i) => { if (e.getBoundingClientRect().top < mid) k = i })
    setN(k)
  }), [])
  const s = steps[n]
  return (
    <div className="dk-sc" ref={ref}>
      <div className="dk-stage">
        {steps.map((x, k) => <img key={k} className={`dk-peek${k === n ? ' on' : ''}`} src={`${P}3d/${x.chair}.webp`} alt="" aria-hidden="true" width="1254" height="1254" loading="lazy" />)}
        <div className="dk-phone">
          <Dev>{s.media.live ? <LivePhone key={s.media.live} i={s.media}><Clip i={s.media} /></LivePhone> : <Clip key={n} i={s.media} />}</Dev>
        </div>
      </div>
      <ol className="dk-steps">
        {steps.map((x, k) => <li key={k} className={`dk-step${k === n ? ' on' : ''}`}><div><h3>{x.title}</h3>{x.body && <p className="dk-b">{x.body}</p>}</div></li>)}
      </ol>
    </div>
  )
}

// 원본 발표 장이 제자리에서 넘어간다. 스크롤한 만큼 다음 장으로 바뀐다.
function Turn({ n, alts }) {
  const ref = useRef(null)
  const [k, setK] = useState(0)
  useEffect(() => onScroll(() => {
    const r = ref.current.getBoundingClientRect(), H = window.innerHeight
    setK(Math.min(n - 1, Math.max(0, Math.floor((-r.top / Math.max(1, r.height - H)) * n))))
  }), [n])
  return (
    <section className="dk-turn" ref={ref} style={{ height: `${100 + n * 55}svh`, background: ['#000000', '#101315', '#111416', '#060708'][k] }}>
      <div>{alts.map((a, j) => <img key={j} className={j === k ? 'on' : j < k ? 'past' : ''} src={`${P}turn/${j + 1}.webp`} width="2400" height="1350" alt={a} aria-hidden={j !== k} loading="lazy" />)}</div>
    </section>
  )
}

// 원본 덱의 Concept 장처럼 의자가 화면을 가로지르고, 지나간 자리에 편의점 앞 밤 장면이 열린다.
function Pass({ children }) {
  const ref = useRef(null)
  useEffect(() => onScroll(() => {
    const el = ref.current, r = el.getBoundingClientRect(), H = window.innerHeight
    const p = still() ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, (r.height - H) * 0.8)))
    el.style.setProperty('--p', p.toFixed(4))
  }), [])
  return (
    <section className="dk-pass" ref={ref}>
      <div>
        <img className="bg" src={`${P}night.webp`} width="2596" height="1907" alt="편의점 앞에 의자들이 둘러앉은 밤 장면" loading="lazy" />
        <img className="ch" src={`${P}3d/B-chair-blue.webp`} width="1254" height="1254" alt="" aria-hidden="true" loading="lazy" />
        {children}
      </div>
    </section>
  )
}

// 해 뜨는 장면: 스크롤한 만큼 앱 영상 프레임이 넘어가고, 화면 양옆과 위아래 하늘색도 같은 프레임 색을 따라간다.
const FR = 16
const MID = [[15, 34, 84], [40, 54, 97], [69, 74, 111], [97, 99, 126], [129, 123, 143], [152, 146, 157], [169, 163, 169], [180, 175, 179], [194, 191, 196], [204, 203, 208], [214, 210, 218], [220, 220, 222], [220, 224, 228], [221, 227, 234], [226, 230, 235], [226, 232, 236]]
const rgb = (c) => `rgb(${c.join(' ')})`
function Sunrise({ children }) {
  const ref = useRef(null)
  const cvs = useRef(null)
  useEffect(() => {
    const el = ref.current, c = cvs.current, x = c.getContext('2d')
    const im = []
    let on = false, last = -1
    const draw = (k) => { const g = im[k]; if (g?.complete && g.naturalWidth) { x.drawImage(g, 0, 0, c.width, c.height); last = k } }
    const load = () => { if (on) return; on = true; for (let k = 0; k < FR; k++) { const g = new Image(); g.src = `${P}sun/${String(k).padStart(2, '0')}.webp`; g.onload = () => { if (last < 0 || k === want) draw(k) }; im[k] = g } }
    let want = 0
    const step = () => {
      const r = el.getBoundingClientRect(), H = window.innerHeight
      if (r.top < H * 2) load()
      const p = still() ? 1 : Math.min(1, Math.max(0, (-r.top) / Math.max(1, r.height - H)))
      const q = Math.min(1, Math.max(0, (p - 0.12) / 0.62))
      want = Math.round(q * (FR - 1))
      if (want !== last) draw(want)
      el.style.setProperty('--m', rgb(MID[want]))
      const [lr, lg, lb] = MID[want].map((v) => (v / 255) ** 2.2)
      el.style.setProperty('--tx', 0.2126 * lr + 0.7152 * lg + 0.0722 * lb > 0.31 ? '#0B0B0D' : '#F8F8F8') // 하늘 밝기에 따라 대비가 큰 쪽
    }
    return onScroll(step)
  }, [])
  return (
    <section className="dk-sun" ref={ref}>
      <div className="dk-sun-in">
        <canvas ref={cvs} width="768" height="1344" aria-hidden="true" />
        <div className="dk-sun-t">{children}</div>
      </div>
    </section>
  )
}

const Links = ({ list }) => <div className="v-links">{list.map((l) => <a key={l.url} className="v-link" href={l.url} target="_blank" rel="noreferrer">{l.label}<ArrowUpRight size={18} aria-hidden="true" /></a>)}</div>
const Dl = ({ list }) => <dl className="v-dl">{list.map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={k + 'd'}>{v}</dd>])}</dl>

export default function DrrrkCase({ d }) {
  return (
    <main className="dk">
      <style>{css}</style>
      <Sky bg="#000000" stars className="dk-hero">
        <h1><img src={`${P}logo.svg`} alt="Drrrk 드르륵" width="91" height="34" /></h1>
        <img className="dk-hero-chair" src={`${P}3d/B-chair-blue.webp`} alt="" aria-hidden="true" width="1254" height="1254" />
        <span className="dk-say a" aria-hidden="true">나만 예민한 거 아니지?</span>
        <span className="dk-say b" aria-hidden="true">나도 비슷한 일 있었음..</span>
        <p className="dk-sub">{d.sub}</p>
      </Sky>

      <Sky bg="#000000" className="dk-lead">
        <p className="v-lead rv rt">{d.lead}</p>
        <div className="rv rt"><Dl list={d.dl} /><Links list={d.links} /></div>
      </Sky>

      <Turn n={4} alts={['밤거리에 놓인 플라스틱 의자', '드르륵, 칵! 진실의 의자를 아시나요?', '드르륵 칵 의자의 유래', '서로의 고민을 털어놓으며 고민을 해결하는 긍정적인 해소 경험을 의미하는 의자']} />

      <Sky bg="#000000" className="dk-talk">
        <Head k={d.talk.k} t={d.talk.t} b={d.talk.b} />
        <div className="dk-q">{d.talk.q.map(([q, w]) => <figure key={w} className="rv rt"><blockquote>{q}</blockquote><figcaption>{w}</figcaption></figure>)}</div>
      </Sky>

      <Sky bg="#000000" className="dk-way">
        <Head k={d.way.k} t={d.way.t} b={d.way.b} />
        <div className="dk-fork rv rm">
          <ol>{d.way.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <svg viewBox="0 0 240 320" preserveAspectRatio="none" aria-hidden="true"><path className="off" d="M0 160 C110 160 110 50 240 50" /><path className="on" d="M0 160 C110 160 110 262 240 262" /></svg>
          <div className="dk-ends"><p className="out">{d.way.out}</p><p className="in"><img src={`${P}logo.svg`} alt="Drrrk" width="91" height="34" loading="lazy" />{d.way.in}</p></div>
        </div>
      </Sky>

      <Pass><Head k={d.concept.k} t={d.concept.t} b={d.concept.b} big /></Pass>

      <Sky bg="#0F2254" stars className="dk-row">
        <div className="dk-chairs rv rm">{d.concept.chairs.map(([n, a]) => <img key={n} src={`${P}3d/${n}.webp`} alt={a} width="1254" height="1254" loading="lazy" />)}</div>
      </Sky>

      <Sky bg="#0F2254" className="dk-scen">
        <Head k={d.scen.k} t={d.scen.t} b={d.scen.b} />
        <Scenario steps={d.scen.steps} />
      </Sky>

      <Sky bg="#000000" stars className="dk-icons">
        <Head k={d.icons.k} t={d.icons.t} b={d.icons.b} />
        <img className="rv rm" src={`${P}fig-icons.webp`} width="2400" height="631" alt="앱 아이콘과 이모지 전체" loading="lazy" />
      </Sky>

      <Sunrise>
        <Head t={d.sun.t} b={d.sun.b} big />
      </Sunrise>

      <Sky bg="#BEDCEB" className="dk-day dk-report">
        <div className="dk-two">
          {[d.report, d.clip].map((x) => (
            <div key={x.k} className="dk-pair">
              <div className="dk-phone rv rm"><Dev><LivePhone i={x.media}><Clip i={x.media} /></LivePhone></Dev></div>
              <Head k={x.k} t={x.t} b={x.b} />
            </div>
          ))}
        </div>
      </Sky>

      <Sky bg="#36D2FF" className="dk-day dk-end">
        <img className="dk-end-logo" src={`${P}logo-ink.svg`} alt="Drrrk" width="91" height="34" loading="lazy" />
        <div className="dk-lead">
          <p className="v-lead rv rt">{d.end.lead}</p>
          <div className="rv rt"><Dl list={d.end.dl} /><Links list={d.end.links} /></div>
        </div>
        <div className="dk-chairs end rv rm" aria-hidden="true">{['B-chair-blue', 'B-chair-swivel', 'B-chair-sofa', 'B-chair-stool'].map((n) => <img key={n} src={`${P}3d/${n}.webp`} alt="" width="1254" height="1254" loading="lazy" />)}</div>
      </Sky>
    </main>
  )
}

const M = `@media (max-width:${cv.bp - 1}px)`
const pad = 'clamp(96px, 11vw, 200px)'
const css = `
.dk{color:#F8F8F8;overflow:clip}
.dk-s{position:relative}
.dk-s > *{position:relative}
.dk-s > .dk-stars{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dk h2,.dk h3{font-family:var(--ft);font-weight:800;letter-spacing:-0.02em;line-height:1.35;font-size:${cv.t.title}}
.dk h3{font-size:${cv.t.sub}}
.dk .big h2{font-size:clamp(28px,3.7vw,64px);line-height:1.28}
.dk-b{font-size:${cv.t.body};line-height:1.8;letter-spacing:-0.01em;max-width:32em;margin-top:${cv.gap.titleBody} !important}
.dk-h{padding:0 var(--edge)}
.dk .v-top{mix-blend-mode:difference}

.dk-hero{min-height:100svh;display:flex;flex-direction:column;align-items:center;padding-top:clamp(84px,11svh,130px);overflow:hidden}
.dk-hero h1{width:min(54vw,94svh);z-index:0}
.cv .dk-hero h1 img{width:100%;height:auto}
.cv .dk-hero .dk-hero-chair{width:min(46vw,54svh);height:auto;margin-top:calc(min(54vw,94svh) * -.095);z-index:1;animation:dk-sit 900ms ${cv.ease} both,dk-tilt 1250ms cubic-bezier(.16,1,.3,1) 900ms forwards}
.dk-sub{position:absolute !important;left:0;right:0;bottom:clamp(32px,6svh,64px);text-align:center;font-size:${cv.t.lead};font-weight:600;padding:0 24px;z-index:2}
@keyframes dk-sit{from{transform:translateY(90px);opacity:0}}

.dk-lead{display:grid;grid-template-columns:1fr 1fr;column-gap:var(--edge);padding:${pad} var(--edge)}
.dk-lead .v-lead{max-width:26em}

.dk-turn{position:relative;transition:background-color 400ms ease-in-out}
.dk-turn > div{position:sticky;top:0;height:100svh;overflow:hidden}
.cv .dk-turn img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transform:translateX(6vw);transition:opacity 400ms ease-in-out,transform 1250ms cubic-bezier(.16,1,.3,1)}
.cv .dk-turn img:first-child{object-fit:cover}
.cv .dk-turn img.on{opacity:1;transform:none}
.cv .dk-turn img.past{transform:translateX(-6vw)}
.dk-pass{position:relative;height:240svh;background:#000;--p:0}
.dk-pass > div{position:sticky;top:0;height:100svh;overflow:hidden}
.cv .dk-pass .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 88%;clip-path:inset(0 calc(100% - var(--p) * 100%) 0 0)}
.cv .dk-pass .ch{position:absolute;width:86svh;max-width:none;height:auto;top:14svh;left:0;transform:translateX(calc(-62svh + var(--p) * (100vw + 80svh))) rotate(calc(-16deg + var(--p) * 40deg))}
.dk-pass .dk-h{position:absolute;left:0;right:0;top:9svh;text-align:center;z-index:2}
.cv .dk-pass h2{max-width:11.5em;margin-left:auto;margin-right:auto;text-wrap:balance}
.dk-pass .dk-b{margin-left:auto !important;margin-right:auto !important}
.dk-say{position:absolute !important;z-index:2;padding:12px 18px;border-radius:14px;font-weight:700;font-size:${cv.t.body};animation:dk-say 500ms ${cv.ease} both}
.dk-say.a{left:60%;top:47%;background:#36D2FF;color:#0B0B0D;animation-delay:1500ms}
.dk-say.b{right:64%;top:60%;background:#1D2226;color:#F8F8F8;animation-delay:1900ms}
@keyframes dk-say{from{opacity:0;transform:translateY(18px)}}
@keyframes dk-tilt{to{transform:rotate(-12deg)}}

.dk-talk{padding:clamp(56px,6vw,110px) 0 ${pad}}
.dk-q{display:grid;grid-template-columns:repeat(3,1fr);column-gap:clamp(28px,4vw,72px);padding:0 var(--edge);margin-top:clamp(48px,5vw,92px)}
.dk-q blockquote{font-size:${cv.t.lead};line-height:1.65;font-weight:600;letter-spacing:-0.02em}
.dk-q figcaption{margin-top:16px;color:#36D2FF;font-size:${cv.t.label};font-weight:700}

.dk-way{padding:0 0 ${pad}}
.dk-fork{display:grid;grid-template-columns:7fr 2fr 4fr;align-items:center;padding:0 var(--edge);margin-top:clamp(40px,5vw,92px)}
.cv .dk-fork ol{display:grid;grid-template-columns:repeat(3,1fr);position:relative}
.dk-fork ol::before{content:'';position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:#36D2FF}
.dk-fork li{position:relative;padding:0 16px 74px 0;font-size:${cv.t.lead};font-weight:700;line-height:1.45;letter-spacing:-0.02em;height:160px;display:flex;align-items:flex-end;bottom:80px;margin-bottom:-160px;box-sizing:content-box}
.dk-fork li{height:auto;padding:0 18px 34px 0;bottom:auto;margin:0;transform:translateY(-50%)}
.dk-fork li::after{content:'';position:absolute;left:0;bottom:-10px;width:20px;height:20px;border-radius:50%;background:#36D2FF}
.dk-fork svg{width:100%;height:clamp(220px,24vw,360px);overflow:visible}
.dk-fork path{fill:none;stroke-width:4;vector-effect:non-scaling-stroke}
.dk-fork .off{stroke:#FF6B6B;stroke-dasharray:4 12;stroke-linecap:round}
.dk-fork .on{stroke:#36D2FF}
.dk-ends{height:clamp(220px,24vw,360px);position:relative;padding-left:20px;font-size:${cv.t.lead};font-weight:700;letter-spacing:-0.02em}
.dk-ends p{position:absolute;left:20px;right:0;transform:translateY(-50%)}
.dk-ends .out{top:15.6%;color:#FF8A8A}
.dk-ends .in{top:81.9%}
.cv .dk-ends img{width:clamp(130px,13vw,220px);height:auto;margin-bottom:10px}


.dk-row{padding:0 0 clamp(60px,7vw,130px)}
.dk-chairs{display:flex;justify-content:center;align-items:flex-end;margin:0 -3vw}
.cv .dk-chairs img{width:19.4vw;height:auto;margin:0 -0.9vw}

.dk-scen{padding-top:clamp(40px,5vw,90px)}
.dk-sc{display:grid;grid-template-columns:5fr 7fr;padding:0 var(--edge)}
.dk-stage{grid-column:2;grid-row:1;position:sticky;top:0;height:100svh;display:flex;align-items:center;justify-content:center}
.cv .dk-steps{grid-column:1;grid-row:1;list-style:none;padding:6svh 0 10svh}
.dk-step{min-height:78svh;display:flex;align-items:center}
.dk-step > div{transition:opacity 400ms ${cv.ease};opacity:.35}
.dk-step.on > div{opacity:1}
.dk-phone{width:min(400px,41svh,78vw);position:relative;z-index:1}
.dk-stage .dk-peek{position:absolute;right:-13vw;bottom:2svh;width:36vw;height:auto;opacity:0;transform:translateX(12vw) rotate(8deg);transition:opacity 500ms ${cv.ease},transform 700ms ${cv.ease}}
.cv .dk-stage .dk-peek{width:36vw}
.dk-stage .dk-peek.on{opacity:1;transform:none}

.dk-icons{padding:clamp(60px,7vw,130px) 0 clamp(40px,5vw,90px)}
.cv .dk-icons > img{width:100%;height:auto;margin-top:clamp(36px,4vw,72px);mix-blend-mode:screen}

.dk-sun{position:relative;height:330svh;--m:rgb(15 34 84);background:var(--m)}
.dk-sun-in{position:sticky;top:0;height:100svh;overflow:hidden;background:var(--m)}
.dk-sun canvas{position:absolute;right:0;bottom:0;width:52vw;height:100%;object-fit:cover;object-position:50% 62%}
.dk-sun-t{position:absolute;inset:0;max-width:52vw;z-index:2;display:flex;align-items:center;color:var(--tx,#F8F8F8);transition:color 240ms linear}

.dk-day{color:#0B0B0D}
.dk-day .v-kick,.dk-day .v-link{color:#0B5A74 !important}
.dk-two{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(28px,4vw,72px);padding:0 var(--edge)}
.dk-pair{display:grid;grid-template-columns:min(47%,38svh) 1fr;column-gap:clamp(20px,2.4vw,44px);align-items:end}
.dk-pair .dk-phone{width:100%}.dk-pair .dk-h{padding:0 0 2svh}.cv .dk-pair h2{font-size:${cv.t.sub}}
.dk-report{padding:clamp(60px,7vw,130px) 0}
.dk-end{padding-top:${pad};overflow:hidden}
.cv .dk-end .dk-end-logo{width:min(60vw,820px);height:auto;margin:0 var(--edge)}
.dk-end .dk-lead{padding-top:clamp(48px,5vw,92px);padding-bottom:clamp(60px,6vw,110px)}
.dk-end .v-link{color:#0B0B0D !important}
.dk-chairs.end{margin-bottom:-5vw}
.cv .dk-chairs.end img{width:28vw;margin:0 -1.6vw}

${M}{
.dk-hero h1{width:84vw}.cv .dk-hero .dk-hero-chair{width:92vw;margin-top:-8vw}
.dk-hero{padding-top:20svh}
.dk-lead,.dk-two{grid-template-columns:1fr;row-gap:40px}
.dk-pair{grid-template-columns:1fr;row-gap:24px;justify-items:center;margin-bottom:32px}.dk-pair .dk-phone{width:72vw}.dk-pair .dk-h{order:-1;width:100%}
.dk-say.a{left:auto;right:18px;top:38%}.dk-say.b{right:auto;left:18px;top:74%}
.cv .dk-pass .ch{width:64svh;transform:translateX(calc(-64svh + var(--p) * (100vw + 66svh))) rotate(calc(-16deg + var(--p) * 40deg))}
.dk-q{grid-template-columns:1fr;row-gap:36px}
.dk-fork{grid-template-columns:1fr}.cv .dk-fork ol{grid-template-columns:1fr;row-gap:22px;padding-left:36px}
.dk-fork ol::before{left:8px;right:auto;top:8px;bottom:-40px;width:4px;height:auto;margin:0}
.dk-fork li{transform:none;padding:0}.dk-fork li::after{left:-36px;top:6px;bottom:auto}
.dk-fork svg{display:none}.dk-ends{height:auto;padding:52px 0 0 36px}.dk-ends p{position:relative;left:0;transform:none;top:auto !important}.dk-ends .in{margin-top:28px}
.dk-chairs{flex-wrap:wrap;margin:0}.cv .dk-chairs img{width:34vw;margin:0 -1vw}
.dk-chairs.end{flex-wrap:nowrap}.cv .dk-chairs.end img{width:32vw}
.dk-sc{display:block;padding:0}.dk-stage{height:66svh;top:0;z-index:2;align-items:flex-end;padding-bottom:12px}
.dk-stage .dk-phone{width:min(29svh,60vw)}.cv .dk-stage .dk-peek{width:56vw;right:-22vw}
.cv .dk-steps{padding:0 24px 8svh}.dk-step{min-height:56svh}
.cv .dk-icons > img{width:220%;max-width:none}.dk-icons{overflow:hidden}
.dk-sun canvas{width:100%}
.dk-stage{background:#0F2254}
.dk-sun-t{align-items:flex-start;padding-top:12svh;max-width:none}
}
@media (prefers-reduced-motion:reduce){.cv .dk-hero .dk-hero-chair{animation:none}.dk-say{animation:none}.dk-sun,.dk-pass{height:100svh}}
`
