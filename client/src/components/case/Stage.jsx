// 원본 발표 장을 순서 그대로 한 화면에 고정해 두고, 스크롤하면 다음 장으로 넘긴다.
// 장 그림은 고치지 않는다. 장 안의 글과 그림 덩어리 좌표(stageBoxes.json)를 따라 차례로 떠오르고, 끝나면 원본 장 한 장으로 합쳐진다.
import { useEffect, useRef, useState } from 'react'
import boxes from '../../data/stageBoxes.json'

const pad = (n) => String(n).padStart(2, '0')
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Slide({ src, s, on, past, alt }) {
  const pos = ([x, y, w, h]) => ({
    left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`,
    backgroundImage: `url(${src})`, backgroundSize: `${10000 / w}% ${10000 / h}%`,
    backgroundPosition: `${w >= 100 ? 0 : (x / (100 - w)) * 100}% ${h >= 100 ? 0 : (y / (100 - h)) * 100}%`,
  })
  return (
    <div className={`st-s${on ? ' on' : ''}${past ? ' past' : ''}${s.b.length ? '' : ' whole'}`} style={{ background: s.bg, '--n': s.b.length }} aria-hidden={!on}>
      {s.b.map((b, k) => <i key={k} style={{ ...pos(b), '--k': k }} />)}
      <img src={src} width="2400" height="1350" alt={alt} decoding="async" />
    </div>
  )
}

export default function Stage({ id, title }) {
  const list = boxes[id], n = list.length
  const root = useRef(null)
  const [k, setK] = useState(0)
  const [wide, setWide] = useState(() => window.innerWidth >= 900)
  const src = (i) => `/case/${id}/deck/${pad(i + 1)}.webp`
  useEffect(() => { const f = () => setWide(window.innerWidth >= 900); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  useEffect(() => {
    const el = root.current
    if (!wide) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.firstChild.classList.add('on'); io.unobserve(e.target) } }), { threshold: 0.35 })
      el.querySelectorAll('.st-m').forEach((x) => io.observe(x))
      return () => io.disconnect()
    }
    const at = () => { const r = el.getBoundingClientRect(), H = window.innerHeight; return Math.max(0, Math.min(n - 1, Math.floor((-r.top / Math.max(1, r.height - H)) * n))) }
    const on = () => setK(at())
    const go = (d) => { const r = el.getBoundingClientRect(), H = window.innerHeight, t = at() + d; if (t < 0 || t >= n) return false; const dy = r.top + ((t + 0.5) / n) * (r.height - H); for (const c of [document.documentElement, document.body]) c.scrollTop += dy; return true }
    const key = (e) => { const r = el.getBoundingClientRect(); if (r.top > 1 || r.bottom < window.innerHeight - 1) return; const d = ['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0; if (d && e.target.tagName !== 'BUTTON' && go(d)) e.preventDefault() }
    el.go = go
    on()
    document.addEventListener('scroll', on, { passive: true, capture: true })
    window.addEventListener('keydown', key)
    return () => { document.removeEventListener('scroll', on, { capture: true }); window.removeEventListener('keydown', key) }
  }, [n, wide])
  if (!wide) return (
    <section className="st st-list" ref={root}>
      <h1 className="v-sr">{title}</h1>
      {list.map((s, i) => <div key={i} className="st-m"><Slide src={src(i)} s={s} alt={`${title} ${i + 1}번째 장`} /></div>)}
    </section>
  )
  return (
    <section className="st" ref={root} style={{ height: `${100 + n * 48}svh`, background: list[k].bg }} data-still={still() ? '' : undefined}>
      <h1 className="v-sr">{title}</h1>
      <div className="st-pin" onClick={() => root.current.go(1)}>
        <div className="st-f">
          {list.map((s, i) => (Math.abs(i - k) < 3 ? <Slide key={i} src={src(i)} s={s} on={i === k} past={i < k} alt={`${title} ${i + 1}번째 장`} /> : null))}
        </div>
      </div>
    </section>
  )
}

export const stageCss = `
.cv .v-tone.stage,.cv main:has(.st),.cv .v-tone.stage > .st{padding:0;margin:0}
.st{position:relative;transition:background-color 500ms ease-in-out}
.st-pin{position:sticky;top:0;height:100svh;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}
.st-f{position:relative;width:min(100vw,177.78svh);aspect-ratio:16/9;overflow:hidden}
.st-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity 400ms ease-in-out,visibility 0s 400ms}
.st-s.on{opacity:1;visibility:visible;z-index:1;transition:opacity 400ms ease-in-out,visibility 0s}
.st-s i{position:absolute;display:block;background-repeat:no-repeat;opacity:0;transform:translateY(36px);transition:opacity 0s 400ms,transform 0s 400ms}
.st-s.on i{opacity:1;transform:none;transition:opacity 620ms ease-out calc(180ms + var(--k)*85ms),transform 900ms cubic-bezier(.16,1,.3,1) calc(180ms + var(--k)*85ms)}
.cv .st-s img{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 0s 400ms}
.cv .st-s.on img{opacity:1;transition:opacity 200ms linear calc(1080ms + var(--n)*85ms)}
.cv .st-s.whole img{opacity:1;clip-path:inset(0 0 0 100%);transition:clip-path 0s 400ms}
.cv .st-s.whole.past img{clip-path:inset(0)}
.cv .st-s.whole.on img{clip-path:inset(0);transition:clip-path 1000ms cubic-bezier(.16,1,.3,1)}
.st-list .st-m{position:relative;aspect-ratio:16/9;overflow:hidden}
.st-list .st-s{visibility:visible;opacity:1}
.st-list .st-s i{transform:translateY(16px)}
@media (prefers-reduced-motion:reduce){.st-s,.st-s i,.cv .st-s img{transition:none!important;transform:none!important;clip-path:none!important}.cv .st-s img{opacity:1!important}}
`
