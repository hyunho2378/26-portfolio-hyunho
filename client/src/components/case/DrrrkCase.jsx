// 드르륵 전용 페이지. 페이지 전체가 하늘 하나로 이어진다: 밤(위) -> 해 뜨기 -> 아침(아래).
// 하늘색은 앱에 들어 있는 해 뜨는 영상(sunrise-ssang.mp4) 프레임에서 뽑은 값이고, 밤 구간의 청록은 피그마 brand/deep(#0E3A45)이다.
// 섹션마다 시작색(from)과 끝색(to)을 갖고, 앞 섹션의 끝색이 다음 섹션의 시작색이 된다.
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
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

const Sky = ({ from, to, stars, className = '', children, style }) => (
  <section className={`dk-s ${className}`} style={{ background: `linear-gradient(${from}, ${to})`, ...style }}>{stars && <Stars />}{children}</section>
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
          {s.media.live ? <LivePhone key={n} i={s.media}><Clip i={s.media} /></LivePhone> : <div className="v-live"><Clip key={n} i={s.media} /></div>}
        </div>
      </div>
      <ol className="dk-steps">
        {steps.map((x, k) => <li key={k} className={`dk-step${k === n ? ' on' : ''}`}><div><h3>{x.title}</h3><p className="dk-b">{x.body}</p></div></li>)}
      </ol>
    </div>
  )
}

// 해 뜨는 장면: 스크롤한 만큼 앱 영상 프레임이 넘어가고, 화면 양옆과 위아래 하늘색도 같은 프레임 색을 따라간다.
const FR = 16
const TOP = [[0, 0, 0], [16, 19, 25], [34, 40, 52], [54, 65, 82], [77, 88, 112], [93, 109, 133], [111, 128, 152], [124, 143, 166], [140, 159, 184], [153, 175, 197], [161, 185, 207], [174, 199, 217], [178, 205, 223], [182, 212, 229], [187, 217, 232], [190, 220, 235]]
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
      el.style.setProperty('--t', rgb(TOP[want])); el.style.setProperty('--m', rgb(MID[want]))
      const [lr, lg, lb] = MID[want].map((v) => (v / 255) ** 2.2)
      el.style.setProperty('--tx', 0.2126 * lr + 0.7152 * lg + 0.0722 * lb > 0.31 ? '#0B0B0D' : '#F8F8F8') // 하늘 밝기에 따라 대비가 큰 쪽
      el.style.setProperty('--night', String(Math.min(1, Math.max(0, 1 - q * 3)))); el.style.setProperty('--day', String(Math.min(1, Math.max(0, (q - 0.8) * 5))))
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
      <Sky from="#000000" to="#0A2229" stars className="dk-hero">
        <h1><img src={`${P}logo.svg`} alt="Drrrk 드르륵" width="91" height="34" /></h1>
        <img className="dk-hero-chair" src={`${P}3d/B-chair-blue.webp`} alt="" aria-hidden="true" width="1254" height="1254" />
        <p className="dk-sub">{d.sub}</p>
      </Sky>

      <Sky from="#0A2229" to="#000000" className="dk-lead">
        <p className="v-lead rv rt">{d.lead}</p>
        <div className="rv rt"><Dl list={d.dl} /><Links list={d.links} /></div>
      </Sky>

      <div className="dk-truth">
        <img src={`${P}truth.webp`} width="2880" height="1620" alt="밤거리에 놓인 플라스틱 의자" loading="lazy" />
        <Head k={d.truth.k} t={d.truth.t} b={d.truth.b} big />
      </div>

      <Sky from="#000000" to="#0E3A45" className="dk-talk">
        <Head k={d.talk.k} t={d.talk.t} b={d.talk.b} />
        <div className="dk-q">{d.talk.q.map(([q, w]) => <figure key={w} className="rv rt"><blockquote>{q}</blockquote><figcaption>{w}</figcaption></figure>)}</div>
      </Sky>

      <Sky from="#0E3A45" to="#04060C" className="dk-way">
        <Head k={d.way.k} t={d.way.t} b={d.way.b} />
        <div className="dk-fork rv rm">
          <ol>{d.way.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <svg viewBox="0 0 240 320" preserveAspectRatio="none" aria-hidden="true"><path className="off" d="M0 160 C110 160 110 50 240 50" /><path className="on" d="M0 160 C110 160 110 262 240 262" /></svg>
          <div className="dk-ends"><p className="out">{d.way.out}</p><p className="in"><img src={`${P}logo.svg`} alt="Drrrk" width="91" height="34" loading="lazy" />{d.way.in}</p></div>
        </div>
      </Sky>

      <div className="dk-kv">
        <Head k={d.concept.k} t={d.concept.t} b={d.concept.b} big />
        <img src={`${P}night.webp`} width="2596" height="1907" alt="편의점 앞에 의자들이 둘러앉은 밤 장면" loading="lazy" />
      </div>

      <Sky from="#0B1836" to="#0F2254" stars className="dk-row">
        <div className="dk-chairs rv rm">{d.concept.chairs.map(([n, a]) => <img key={n} src={`${P}3d/${n}.webp`} alt={a} width="1254" height="1254" loading="lazy" />)}</div>
      </Sky>

      <Sky from="#0F2254" to="#0A1430" className="dk-scen">
        <Head k={d.scen.k} t={d.scen.t} b={d.scen.b} />
        <Scenario steps={d.scen.steps} />
      </Sky>

      <Sky from="#0A1430" to="#000000" stars className="dk-icons">
        <Head k={d.icons.k} t={d.icons.t} b={d.icons.b} />
        <img className="rv rm" src={`${P}fig-icons.webp`} width="2400" height="631" alt="앱 아이콘과 이모지 전체" loading="lazy" />
      </Sky>

      <Sunrise>
        <Head t={d.sun.t} b={d.sun.b} big />
      </Sunrise>

      <Sky from="#BEDCEB" to="#E2E8EC" className="dk-day dk-report">
        <div className="dk-two">
          <Head k={d.report.k} t={d.report.t} b={d.report.b} />
          <div className="dk-phone rv rm"><LivePhone i={d.report.media}><Clip i={d.report.media} /></LivePhone></div>
        </div>
      </Sky>

      <Sky from="#E2E8EC" to="#FFFFFF" className="dk-day dk-clip">
        <div className="dk-two r">
          <Head k={d.clip.k} t={d.clip.t} b={d.clip.b} />
          <div className="dk-phone rv rm"><LivePhone i={d.clip.media}><Clip i={d.clip.media} /></LivePhone></div>
        </div>
      </Sky>

      <Sky from="#FFFFFF" to="#36D2FF" className="dk-day dk-end">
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
.dk-s > .dk-stars{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 78%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 78%,transparent)}
.dk h2,.dk h3{font-family:var(--ft);font-weight:800;letter-spacing:-0.02em;line-height:1.35;font-size:${cv.t.title}}
.dk h3{font-size:${cv.t.sub}}
.dk .big h2{font-size:clamp(28px,3.7vw,64px);line-height:1.28}
.dk-b{font-size:${cv.t.body};line-height:1.8;letter-spacing:-0.01em;max-width:32em;margin-top:${cv.gap.titleBody} !important}
.dk-h{padding:0 var(--edge)}
.dk .v-top{mix-blend-mode:difference}

.dk-hero{min-height:100svh;display:flex;flex-direction:column;align-items:center;padding-top:clamp(84px,11svh,130px);overflow:hidden}
.dk-hero::before{content:'';position:absolute;left:50%;top:52%;width:76vw;height:76vw;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgb(54 210 255 / .26),transparent)}
.dk-hero h1{width:min(54vw,94svh);z-index:0}
.cv .dk-hero h1 img{width:100%;height:auto}
.cv .dk-hero .dk-hero-chair{width:min(46vw,60svh);height:auto;margin-top:calc(min(54vw,94svh) * -.095);z-index:1;-webkit-mask-image:linear-gradient(#000 62%,transparent 92%);mask-image:linear-gradient(#000 62%,transparent 92%);animation:dk-sit 900ms ${cv.ease} both}
.dk-sub{position:absolute !important;left:0;right:0;bottom:clamp(32px,6svh,64px);text-align:center;font-size:${cv.t.lead};font-weight:600;padding:0 24px;z-index:2}
@keyframes dk-sit{from{transform:translateY(90px);opacity:0}}

.dk-lead{display:grid;grid-template-columns:1fr 1fr;column-gap:var(--edge);padding:${pad} var(--edge)}
.dk-lead .v-lead{max-width:26em}

.dk-truth{position:relative;background:#000}
.cv .dk-truth > img{width:100%;height:clamp(560px,62vw,1200px);object-fit:cover;object-position:40% 50%;-webkit-mask-image:linear-gradient(transparent,#000 24%,#000 62%,transparent);mask-image:linear-gradient(transparent,#000 24%,#000 62%,transparent)}
.dk-truth .dk-h{position:absolute;right:0;bottom:8%;width:54%}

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

.dk-kv{position:relative;background:linear-gradient(#04060C,#0B1836);padding-top:clamp(40px,5vw,90px)}
.dk-kv .dk-h{position:relative;z-index:1;text-align:center}
.dk-kv .dk-b{margin-left:auto !important;margin-right:auto !important}
.cv .dk-kv > img{width:100%;height:auto;margin-top:-9vw;-webkit-mask-image:linear-gradient(transparent 2%,#000 30%,#000 70%,transparent 98%);mask-image:linear-gradient(transparent 2%,#000 30%,#000 70%,transparent 98%)}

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
.dk-phone{width:min(400px,40svh,78vw);position:relative;z-index:1;border-radius:clamp(26px,3vw,46px);overflow:hidden;box-shadow:0 0 clamp(40px,6vw,110px) rgb(54 210 255 / .34)}
.cv .dk-phone video{width:100%;height:100%;object-fit:cover;object-position:top}
.dk-stage .dk-peek{position:absolute;right:-13vw;bottom:2svh;width:36vw;height:auto;opacity:0;transform:translateX(12vw) rotate(8deg);transition:opacity 500ms ${cv.ease},transform 700ms ${cv.ease}}
.cv .dk-stage .dk-peek{width:36vw}
.dk-stage .dk-peek.on{opacity:1;transform:none}

.dk-icons{padding:clamp(60px,7vw,130px) 0 clamp(40px,5vw,90px)}
.cv .dk-icons > img{width:100%;height:auto;margin-top:clamp(36px,4vw,72px);mix-blend-mode:screen}

.dk-sun{position:relative;height:330svh;--t:#000;--m:rgb(15 34 84);--night:1;--day:0;background:linear-gradient(#000,#000 40%,#BEDCEB 90%)}
.dk-sun-in{position:sticky;top:0;height:100svh;overflow:hidden;background:linear-gradient(var(--t),var(--m) 46%,color-mix(in srgb,var(--m) 50%,rgb(35 90 150)) 100%)}
.dk-sun canvas{position:absolute;right:0;bottom:-46svh;width:max(62vw,88svh);height:auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 34%);mask-image:linear-gradient(90deg,transparent,#000 34%)}
.dk-sun-in::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(#000,transparent 34%);opacity:var(--night)}
.dk-sun-in::after{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(transparent 62%,#BEDCEB);opacity:var(--day)}
.dk-sun-t{position:absolute;inset:0;max-width:52vw;z-index:2;display:flex;align-items:center;color:var(--tx,#F8F8F8);transition:color 240ms linear}

.dk-day{color:#0B0B0D}
.dk-day .v-kick,.dk-day .v-link{color:#0B5A74 !important}
.dk-two{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:0 var(--edge)}
.dk-two .dk-h{padding:0}
.dk-two .dk-phone{justify-self:center;box-shadow:0 30px 80px rgb(11 90 116 / .28)}
.dk-two.r .dk-h{order:2}
.dk-report,.dk-clip{padding:clamp(60px,7vw,130px) 0}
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
.dk-two.r .dk-h{order:0}
.dk-truth .dk-h{position:relative;width:auto;bottom:auto;margin-top:-90px}
.dk-q{grid-template-columns:1fr;row-gap:36px}
.dk-fork{grid-template-columns:1fr}.cv .dk-fork ol{grid-template-columns:1fr;row-gap:22px;padding-left:36px}
.dk-fork ol::before{left:8px;right:auto;top:8px;bottom:-40px;width:4px;height:auto;margin:0}
.dk-fork li{transform:none;padding:0}.dk-fork li::after{left:-36px;top:6px;bottom:auto}
.dk-fork svg{display:none}.dk-ends{height:auto;padding:52px 0 0 36px}.dk-ends p{position:relative;left:0;transform:none;top:auto !important}.dk-ends .in{margin-top:28px}
.cv .dk-kv > img{width:150%;max-width:none;margin:-4vw 0 0 -25%}
.dk-chairs{flex-wrap:wrap;margin:0}.cv .dk-chairs img{width:34vw;margin:0 -1vw}
.dk-chairs.end{flex-wrap:nowrap}.cv .dk-chairs.end img{width:32vw}
.dk-sc{display:block;padding:0}.dk-stage{height:66svh;top:0;z-index:2;align-items:flex-end;padding-bottom:12px}
.dk-stage .dk-phone{width:min(29svh,60vw)}.cv .dk-stage .dk-peek{width:56vw;right:-22vw}
.cv .dk-steps{padding:0 24px 8svh}.dk-step{min-height:56svh}
.cv .dk-icons > img{width:220%;max-width:none}.dk-icons{overflow:hidden}
.dk-sun canvas{width:max(100vw,60svh);bottom:auto;top:0;right:50%;transform:translateX(50%);-webkit-mask-image:none;mask-image:none}
.dk-scen{background:linear-gradient(#0F2254 calc(100% - 8svh),#0A1430) !important}.dk-stage{background:linear-gradient(#0F2254 95%,transparent)}
.dk-sun-t{align-items:flex-start;padding-top:12svh;max-width:none}
}
@media (prefers-reduced-motion:reduce){.cv .dk-hero .dk-hero-chair{animation:none}.dk-sun{height:100svh}}
`
