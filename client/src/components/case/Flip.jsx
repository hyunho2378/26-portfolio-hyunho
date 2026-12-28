// 케이스 스터디 넘김 화면. 1920x1080 틀 1개를 화면에 맞춰 줄이고 늘린다. 남는 자리는 그 장의 바탕으로 채워 화면 전체가 장이 된다.
// 방향키, 스크롤, 밀기 모두 1장씩 넘어간다. 세로로 든 휴대폰과 좁은 창은 PhoneList로 이어 보여 준다.
// 머리말과 제목 자리는 원본 발표 자료 실측값(머리말 글자 왼쪽 97px, 위 70px)으로 모든 장이 같다.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { build } from './flipBuild.js'
import { drrrkDeck } from './drrrkDeck.js'
import DeckFx, { Film } from './DeckFx.jsx'
import { Slide } from './Stage.jsx'
import LivePhone from './LivePhone.jsx'
import PhoneList from './PhoneList.jsx'
import Dev from './Device.jsx'
import Proto from './Proto.jsx'
import FlowScene from './FlowScene.jsx'
import { liveOf } from '../../data/live.js'

const W = 1920, H = 1080
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
// 휴대폰을 가로로 돌리면(높이 500px 미만) 넘김 화면을 쓴다
export const small = () => window.innerWidth < 900 && !(window.innerWidth > window.innerHeight && window.innerHeight < 500)

function Vid({ i }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (calm()) return undefined
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.4 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={ref} src={i.video} poster={i.src} width={i.w} height={i.h} muted loop playsInline preload="metadata" aria-label={i.alt || undefined} />
}
const Still = ({ i }) => (i.video ? <Vid i={i} /> : <img src={i.src} width={i.w} height={i.h} alt={i.alt || ''} decoding="async" />)
// 이어 보기(휴대폰)에서는 앱을 끼워 넣지 않고 그림만 쓴다
const Quiet = createContext(false)
const Pic = ({ i }) => { const url = liveOf(i), quiet = useContext(Quiet); return url && !quiet ? <LivePhone i={i} url={url}><Still i={i} /></LivePhone> : <Still i={i} /> }
const isPhone = (i) => i.w / i.h > 0.36 && i.w / i.h < 0.5

function Demo({ frames, phone }) {
  const [n, setN] = useState(0)
  useEffect(() => { if (calm() || frames.length < 2) return undefined; const t = setInterval(() => setN((v) => (v + 1) % frames.length), 2600); return () => clearInterval(t) }, [frames.length])
  const s = <div className="v-demo-stack">{frames.map((f, k) => <img key={k} src={f.src} width={f.w} height={f.h} alt={k === n ? f.alt || '' : ''} className={k === n ? 'on' : ''} />)}</div>
  return phone ? <Dev>{s}</Dev> : s
}

const Head = ({ s, h: T = 'h2' }) => (
  <header className="fp-h">
    <p className="fp-k">{s.kicker}</p>
    {s.title && <T>{s.title}</T>}
    {s.lead && <p className="fp-b">{s.lead}</p>}
    {(s.body || []).map((p) => <p key={p} className="fp-b">{p}</p>)}
    {s.list && <ol>{s.list.map((x) => <li key={x}>{x}</li>)}</ol>}
  </header>
)
// 그림을 칸 안에 가장 크게. 여러 장이면 높이를 맞춘다.
const Row = ({ imgs, gap = 40, labels, phone }) => {
  const ph = (g) => phone && isPhone(g), ar = (g) => (ph(g) ? 900 / 1840 : g.w / g.h)
  if (imgs.length > 1 && imgs.every((g) => g.w / g.h > 2.4)) { const q = imgs.reduce((a, g) => a + g.h / g.w, 0); return <div className="fp-m"><div style={{ display: 'grid', gap }}>{imgs.map((g) => <figure key={g.src} style={{ width: `min(100cqw, (100cqh - ${gap * (imgs.length - 1)}px) / ${q})`, aspectRatio: ar(g) }}><Pic i={g} /></figure>)}</div></div> }
  const sum = imgs.reduce((a, g) => a + ar(g), 0)
  return (
    <div className="fp-m"><div style={{ display: 'flex', gap }}>
      {imgs.map((g, k) => <figure key={g.src} style={{ height: `min(100cqh, (100cqw - ${gap * (imgs.length - 1)}px) / ${sum})`, aspectRatio: ar(g) }}>{ph(g) ? <Dev><Pic i={g} /></Dev> : <Pic i={g} />}{labels && <figcaption>{labels[k]}</figcaption>}</figure>)}
    </div></div>
  )
}
const Media = ({ m: raw }) => {
  const quiet = useContext(Quiet), q = quiet && raw.proto
  const m = q ? { phone: { src: `${q.dir}${q.start}.webp`, w: 780, h: 1688, alt: q.screens[q.start].name } } : raw
  if (m.demo) return <div className="fp-m"><div><figure style={{ height: '100cqh', aspectRatio: m.kind === 'phone' ? 900 / 1840 : m.demo[0].w / m.demo[0].h }}><Demo frames={m.demo} phone={m.kind === 'phone'} /></figure></div></div>
  if (m.proto) return <div className="fp-m"><div><figure style={{ height: 'min(100cqh, 100cqw * 1840 / 900)', aspectRatio: 900 / 1840 }}><Dev><Proto p={m.proto} /></Dev></figure></div></div>
  if (m.pair) return <Row phone imgs={m.pair} labels={m.labels || ['개선 전', '개선 후']} />
  return <Row phone={!!m.phone} imgs={[m.phone || m.photo || m.screen]} />
}

const views = {
  media: (s) => (s.title || s.kicker || s.body ? <div className="fp-in"><Head s={s} /><Row imgs={s.imgs} phone={s.phone} /></div> : <div className="fp-in bare"><Row imgs={s.imgs} phone={s.phone} /></div>),
  side: (s) => <div className="fp-in fp-side"><Head s={s} /><Media m={s.m} /></div>,
  cells: (s) => (
    <div className={`fp-in fp-cells${s.pairs ? ' pairs' : ''}`} style={{ gridTemplateColumns: `repeat(${s.cells.length}, 1fr)` }}>
      {s.cells.map((c, k) => <div key={k}><Head s={c} /><Media m={c.m} /></div>)}
    </div>
  ),
  word: (s) => <div className="fp-in fp-word">{s.word ? <><p className="fp-k">{s.kicker}</p><h2>{s.word}</h2>{[s.title, s.lead, ...(s.body || [])].filter(Boolean).map((p) => <p key={p}>{p}</p>)}</> : <><p className="fp-k">{s.kicker}</p>{[s.title, s.lead, ...(s.body || [])].filter(Boolean).map((p, k) => <p key={p} className={k ? '' : 'big'}>{p}</p>)}</>}</div>,
  voices: (s) => <div className="fp-in"><Head s={s} /><div className="fp-v">{s.quotes.map(([q, w]) => <figure key={q}><blockquote>{q}</blockquote><figcaption>{w}</figcaption></figure>)}</div></div>,
  flow: (s) => <div className="fp-in fp-flow"><Head s={s} /><FlowScene b={s.b} auto /></div>,
}

const lum = (h) => { const [r, g, b] = [1, 3, 5].map((k) => { const v = parseInt(h.slice(k, k + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }

// 원본 장. 화면 비율이 16:9가 아니면 남는 띠는 장 가장자리를 그대로 늘려 채운다.
function Deck({ s, w, h, on, fwd }) {
  const src = s.src || s.img.src, m = s.m || { edge: 1 }, r = s.t === 'full' ? s.img.w / s.img.h : W / H
  const iw = Math.min(w, h * r), ih = iw / r, x = (w - iw) / 2, y = (h - ih) / 2
  const at = { left: x + (m.dx || 0), top: y + (m.dy || 0), width: iw, height: ih }
  const strip = (st, size, pos) => <i className="fp-e" style={{ ...st, backgroundImage: `url(${src})`, backgroundSize: size, backgroundPosition: pos }} />
  return (
    <>
      {m.edge && y > 1 && y < 150 && <>{strip({ left: x, top: 0, width: iw, height: y + 1 }, `${iw}px ${ih * 60}px`, '0 0')}{strip({ left: x, bottom: 0, width: iw, height: y + 1 }, `${iw}px ${ih * 60}px`, '0 100%')}</>}
      {m.edge && x > 1 && x < 260 && <>{strip({ top: y, left: 0, height: ih, width: x + 1 }, `${iw * 60}px ${ih}px`, '0 0')}{strip({ top: y, right: 0, height: ih, width: x + 1 }, `${iw * 60}px ${ih}px`, '100% 0')}</>}
      <div className="fp-d" style={at}>{s.t === 'stage' ? <Slide src={src} s={s.s} on={on} past={false} alt="" /> : <Still i={s.img} />}{(s.fx || s.screen || s.clip) && <DeckFx s={s} on={on} fwd={fwd} />}</div>
    </>
  )
}

function Page({ s, k, w, h, scale, paint, on, fwd }) {
  const box = s.t === 'image' || s.t === 'stage'
  return (
    <div className="fp-c" style={{ width: w, height: h, transform: `scale(${scale})` }}>
      {s.t === 'film' ? <Film on={on} /> : box ? <Deck s={s} w={w} h={h} on={on} fwd={fwd} /> : s.t === 'full'
        ? <div className="fp-full">{s.title && <h2 className="v-sr">{s.title}</h2>}{liveOf(s.img) ? <Pic i={s.img} /> : <Deck s={s} w={w} h={h} on={on} />}</div>
        : <div className={`fp-f${on ? ' on' : ''}`} style={{ left: (w - W) / 2, top: (h - H) / 2, ...paint }}>{views[s.t](s)}</div>}
    </div>
  )
}

// 장 사이 움직임. 기본은 옆으로 넘기고, 그림이 이어지는 장(fx)만 다르게 잇는다. at은 지금 장에서 떨어진 칸 수(-1, 0, 1).
const EASE = 'cubic-bezier(.77,0,.175,1)'
const place = (at, fx) => {
  if (!at) return { transform: 'none' }
  if (['hold', 'phone', 'spin'].includes(fx)) return at > 0 ? { transform: 'none', opacity: 0 } : { transform: 'none' }
  if (fx === 'up') return { transform: `translateY(${at * 100}%)` }
  return { transform: `translateX(${at * 100}%)` }
}
const pace = (fx, fwd) => ({ hold: 'opacity 400ms ease-in-out', phone: 'opacity 300ms ease-in-out', spin: fwd ? 'none' : 'opacity 400ms ease-in-out', up: `transform 1100ms ${EASE}` }[fx] || `transform 620ms ${EASE}`)

// 웹으로 만든 발표를 휴대폰에서 볼 때 쓰는 장 그림
const shots = (e) => Array.from({ length: e.pages }, (_, i) => ({ t: 'image', img: { src: `${e.shots}${String(i + 1).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt: `${e.title} 발표 ${i + 1}쪽` }, m: { bg: e.bg } }))

export default function Flip({ data, tone }) {
  const list = useMemo(() => (data.page ? drrrkDeck() : data.embed ? shots(data.embed) : build(data)).map((s) => { const p = tone(s.m?.bg || s.bg, s.t === 'image' || s.t === 'stage'); return { ...s, p } }), [data, tone])
  const n = list.length
  const root = useRef(null)
  const [cur, setCur] = useState(() => Math.min(n - 1, Math.max(0, (parseInt(window.location.hash.slice(1), 10) || 1) - 1)))
  const [f, setF] = useState({ m: small(), k: 1, w: W, h: H })
  const at = useRef(cur)
  const [was, setWas] = useState({ now: cur, prev: cur })
  if (was.now !== cur) setWas({ now: cur, prev: was.now })
  const go = useCallback((d, to) => {
    const t = Math.min(n - 1, Math.max(0, to ?? at.current + d))
    if (t === at.current) return
    at.current = t; setCur(t)
    window.history.replaceState(window.history.state, '', `#${t + 1}`)
  }, [n])

  // 주소 끝 번호가 바뀌면(뒤로 가기, 직접 입력) 그 장으로 옮긴다
  useEffect(() => {
    const on = () => { const t = Math.min(n - 1, Math.max(0, (parseInt(window.location.hash.slice(1), 10) || 1) - 1)); at.current = t; setCur(t) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [n])
  useEffect(() => {
    const run = () => { const vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight; if (small()) return setF({ m: true, k: vw / W, w: W, h: H }); const k = Math.min(vw / W, vh / H); return setF({ m: false, k, w: vw / k, h: vh / k }) }
    run(); window.addEventListener('resize', run); return () => window.removeEventListener('resize', run)
  }, [])

  useEffect(() => {
    if (f.m) return undefined
    const el = root.current
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const d = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key] || (e.key === ' ' && !/BUTTON|A/.test(e.target.tagName) ? (e.shiftKey ? -1 : 1) : 0)
      if (d) { e.preventDefault(); go(d) } else if (e.key === 'Home') go(0, 0); else if (e.key === 'End') go(0, n - 1)
    }
    // 스크롤 1번에 1장. 트랙패드 관성으로 여러 장이 넘어가지 않게 움직임이 잦아들 때까지 기다린다.
    let t0 = 0, last = 0, prev = 0, sum = 0
    const wheel = (e) => {
      e.preventDefault()
      const v = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, a = Math.abs(v), now = performance.now()
      const quiet = now - last > 160, push = a > prev * 1.6 && a > 30
      last = now; prev = a
      if (now - t0 < 650) return
      if (quiet) sum = 0
      if (!quiet && !push && sum === Infinity) return
      if (sum === Infinity) sum = 0
      sum += v
      if (Math.abs(sum) > 24) { go(sum > 0 ? 1 : -1); t0 = now; sum = Infinity }
    }
    let x0 = null
    const ts = (e) => { x0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null }
    const te = (e) => { if (!x0) return; const dx = e.changedTouches[0].clientX - x0[0], dy = e.changedTouches[0].clientY - x0[1], v = Math.abs(dx) > Math.abs(dy) ? dx : dy; if (Math.abs(v) > 48) go(v < 0 ? 1 : -1); x0 = null }
    // 끼워 넣은 앱이 켜지면서 초점을 가져가면 방향키가 먹지 않아 되돌린다. 눌러서 쓰는 동안은 그대로 둔다.
    const back = () => setTimeout(() => { const a = document.activeElement; if (a?.tagName === 'IFRAME' && !a.closest('.use')) { a.blur(); window.focus() } }, 0)
    window.addEventListener('keydown', key); window.addEventListener('blur', back)
    el.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('touchstart', ts, { passive: true }); el.addEventListener('touchend', te)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('blur', back); el.removeEventListener('wheel', wheel); el.removeEventListener('touchstart', ts); el.removeEventListener('touchend', te) }
  }, [f.m, go, n])

  const p = { w: f.w, h: f.h, scale: f.k }
  if (f.m) return (
    <Quiet.Provider value><PhoneList list={list} page={(s, k) => <Page s={s} k={k} {...p} paint={s.p} on />} /></Quiet.Provider>
  )
  const fwd = cur > was.prev, link = Math.abs(cur - was.prev) === 1 ? list[Math.max(cur, was.prev)].fx : undefined
  return (
    <main className="fp" ref={root} style={{ background: list[cur].p['--page'] }}>
      {list.map((s, k) => (Math.abs(k - cur) > 1 ? null : (
        <section key={k} data-on={k === cur || undefined} aria-hidden={k !== cur} inert={k !== cur ? '' : undefined} style={{ background: s.p['--page'], transition: pace(link, fwd), ...place(k - cur, list[Math.max(k, cur)].fx) }}>
          <Page s={s} k={k} {...p} paint={s.p} on={k === cur} fwd={fwd && link === s.fx} />
        </section>
      )))}
      <p className="fp-n" style={{ color: lum(list[cur].p['--page']) > 0.3 ? '#111111' : '#FFFFFF' }} aria-live="polite">{cur + 1} / {n}</p>
    </main>
  )
}

export const flipCss = `
.fp{position:fixed;inset:0;overflow:hidden;font-family:var(--fb);word-break:keep-all;letter-spacing:-0.02em}
.fp > section{position:absolute;inset:0;overflow:hidden}
.fp-c{position:absolute;left:0;top:0;transform-origin:0 0}
.fp-n{position:absolute;right:24px;bottom:16px;z-index:5;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;pointer-events:none}
.fp-e{position:absolute;display:block;background-repeat:no-repeat}
.fp-d{position:absolute}.cv .fp-d > img,.cv .fp-d > video{width:100%;height:100%;display:block}
.fp-full{position:absolute;inset:0}
.cv .fp-full .v-live{position:absolute;inset:0;aspect-ratio:auto !important}
.fp-f{position:absolute;width:1920px;height:1080px;color:var(--ink)}
.fp-in{position:absolute;inset:67px 96px 64px;display:flex;flex-direction:column}
.fp-in.bare{inset:54px 96px}
.fp-h{flex:none}
.fp-k{height:29px;font-size:24px;line-height:24px;font-weight:700;color:var(--brand);text-transform:uppercase}
.cv .fp-h h1,.cv .fp-h h2{font:700 40px/52px var(--fb);letter-spacing:-0.02em;text-wrap:balance}
.fp-b{font-size:26px;line-height:1.6;max-width:1200px;margin-top:20px !important}
.fp-b + .fp-b{margin-top:8px !important}
.fp-h ol{margin-top:28px;display:grid;gap:10px;font-size:26px;line-height:1.5;counter-reset:n}
.fp-h li{counter-increment:n;display:grid;grid-template-columns:52px 1fr}
.fp-h li::before{content:counter(n,decimal-leading-zero);font-weight:700;color:var(--brand)}
.fp-m{flex:1;min-height:0;margin-top:48px;container-type:size;display:flex;align-items:center;justify-content:center}
.bare .fp-m{margin-top:0}
.fp-m figure{position:relative;flex:none}
.cv .fp-m figure > img,.cv .fp-m figure > video{width:100%;height:100%;display:block}
.fp-m figcaption{position:absolute;left:0;right:0;top:100%;margin-top:12px;text-align:center;font-size:22px;line-height:28px;font-weight:700}
.fp-side{display:block}.fp-side .fp-h{width:700px}.fp-side .fp-m{position:absolute;left:760px;right:0;top:0;bottom:0;margin:0}
.fp-cells{display:grid;column-gap:48px;grid-template-rows:auto 1fr}
.fp-cells > div{display:grid;grid-template-rows:subgrid;grid-row:1 / -1;min-width:0}
.cv .fp-cells .fp-h h2{font-size:32px;line-height:42px;padding-top:5px}
.fp-cells .fp-b{font-size:22px;margin-top:12px !important}
.fp-cells .fp-h ol{font-size:22px;margin-top:16px;gap:4px}
.fp-cells .fp-m{margin-top:32px;justify-content:flex-start}
.fp-cells.pairs .fp-m{margin-bottom:40px}
.fp button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
.cv .fp-word h2{margin-top:auto;font:800 160px/1.1 var(--fb);letter-spacing:-0.04em}
.fp-word p:not(.fp-k){font-size:30px;line-height:1.6;max-width:1300px;margin-top:28px}
.cv .fp-word p.big{font-size:56px;line-height:1.4;font-weight:700;margin-top:auto}
.fp-word > :last-child{margin-bottom:auto !important}
.fp-v{flex:1;display:flex;flex-direction:column;justify-content:center;gap:64px}
.fp-v blockquote{font-size:36px;line-height:1.5;font-weight:600;max-width:1500px}
.fp-v figcaption{font-size:22px;font-weight:700;color:var(--brand);margin-top:14px}
.cv .fp-flow .v-sec{margin:0;flex:1;min-height:0}
.cv .fp-flow .v-fl{display:grid;grid-template-columns:8fr 4fr;column-gap:72px;padding:0;margin:0;height:100%;align-items:center}
.cv .fp-flow .v-fl-stage{position:static;height:auto;padding:0;background:none}
.cv .fp-flow .v-fl-stage svg{max-height:780px}
.cv .fp-flow .v-fl-steps{padding:0;display:grid;gap:36px}
.cv .fp-flow .v-fl-step{min-height:0;padding:0;opacity:.4;transition:opacity 300ms ease-in-out}
.cv .fp-flow .v-fl-step.on{opacity:1}
.cv .fp-flow .v-title{font:700 28px/1.4 var(--fb)}
.cv .fp-flow .v-body{font-size:22px;line-height:1.6;max-width:none}
.fp .v-phone{width:100%;height:100%}
.fp .v-live,.fp .v-live > button span{font-family:var(--fb)}
.cv .fp .v-live > button span{font-size:20px;min-height:48px;padding:0 22px;bottom:28px}
.cv .fp .v-live{border-radius:0}
.fp-f .fp-h,.fp-f .fp-m,.fp-f .fp-v{transition:opacity 500ms ease-out 260ms,translate 700ms cubic-bezier(.16,1,.3,1) 260ms}
.fp-f:not(.on) :is(.fp-h,.fp-m,.fp-v){opacity:0;translate:0 28px}
@media (prefers-reduced-motion:reduce){.fp > section,.fp-f *{transition:none !important}}
`
