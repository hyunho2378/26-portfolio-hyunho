// 케이스 스터디 렌더러 v3. 블록마다 옮겨 온 플러스엑스 구간을 적었다(tmp/ref/plusx/REPORT.md 2절).
// hero=musinsa 1, lead=musinsa 2, chapter=musinsa 3 + kolonmall 풀폭, split=musinsa 6, band=airpremia 6과 lpoint1 결론,
// over=airpremia 26, flow=airpremia 4, voices=airpremia 7, list=airpremia OVERVIEW, credits=musinsa 18
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ArrowUpRight } from 'lucide-react'
import { caseCss } from './caseCss.js'
import FlowScene from './FlowScene.jsx'
import LivePhone from './LivePhone.jsx'
import Dev from './Device.jsx'
import DeckView from './DeckView.jsx'
import { compose, isDeck } from './compose.js'
import Proto from './Proto.jsx'
import { liveOf } from '../../data/live.js'
import DrrrkCase from './DrrrkCase.jsx'
import Stage, { stageCss } from './Stage.jsx'
import EmbedCase, { embedCss } from './EmbedCase.jsx'
import { cv } from '../../tokens.js'
import slideCut from '../../data/slideCut.json'

// 문법 1, 2: 화면 아래쪽에 닿으면 한 번 재생. 같은 때 들어온 묶음은 stagger 간격으로 차례로 켠다.
function useReveal(stagger = 0, parallax = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    const els = root?.querySelectorAll('.rv') || []
    const io = new IntersectionObserver((es) => {
      let k = 0
      es.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.style.transitionDelay = `${k++ * stagger}ms`
        e.target.classList.add('in'); io.unobserve(e.target)
      })
    }, { rootMargin: '0px 0px -12% 0px' })
    els.forEach((el) => io.observe(el))
    // 문법 3: 표지 그림만 스크롤보다 느리게 올라간다. 줄임 동작 설정이면 끈다.
    let raf = 0
    const par = parallax && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? [...root.querySelectorAll('.v-par')] : []
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const y = Math.max(window.scrollY, document.body.scrollTop, document.documentElement.scrollTop); if (y < window.innerHeight * 1.5) par.forEach((el) => { el.style.transform = `translateY(${(y * parallax).toFixed(1)}px)` }) }) }
    // 이 사이트는 body가 스크롤되므로 문서 전체 스크롤을 capture로 받는다.
    if (par.length) document.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => { io.disconnect(); document.removeEventListener('scroll', onScroll, { capture: true }); cancelAnimationFrame(raf) }
  }, [stagger, parallax])
  return ref
}

// 단위가 붙은 숫자(68명, 48.6%, 13,021곳)만 강조한다. 연월일은 강조하지 않는다.
const NUM = /(\d[\d,.]*\s?(?:%|퍼센트|명|곳|개|점|건|배|회|분|초|원|만|억|천|위|가구|세대|장|쪽|곡|편|시간|주|개월|팀|표|대|권|종|km|m)(?!\d))/g
const N = ({ t }) => {
  if (typeof t !== 'string') return t
  const parts = t.split(NUM)
  return parts.length < 2 ? t : parts.map((x, k) => (k % 2 ? <strong key={k} className="v-num">{x}</strong> : x))
}

// 플러스엑스 문법 10: 영상은 화면에 들어왔을 때만 재생하고 나가면 멈춘다. 줄임 동작 설정이면 첫 장면만 보인다.
function Vid({ i }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current; if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.play().catch(() => {}) } else v.pause() }, { threshold: 0.25 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={ref} src={i.video} poster={i.src} width={i.w} height={i.h} muted loop playsInline preload="metadata" aria-label={i.alt || undefined} />
}
const Still = ({ i }) => (i.video ? <Vid i={i} /> : <img src={i.src} width={i.w} height={i.h} alt={i.alt || ''} loading="lazy" decoding="async" />)
const Pic = ({ i }) => { const url = liveOf(i); return url ? <LivePhone i={i} url={url}><Still i={i} /></LivePhone> : <Still i={i} /> }
const Phone = ({ i }) => (i.w / i.h > 0.36 && i.w / i.h < 0.5 ? <Dev><Pic i={i} /></Dev> : <div className="v-plain"><Pic i={i} /></div>)
// 실제 앱을 끼운 자리의 설명에서는 '녹화' 표기를 뺀다.
const cap = (i) => (liveOf(i) ? (i.alt || '').replace(/,?\s*[^,]*녹화$/, '') : i.alt)
const Body = ({ list = [] }) => list.map((p, k) => <p key={k} className="v-body"><N t={p} /></p>)
const Txt = ({ b }) => (
  <>
    {(b.kicker || b.icon || b.title) && <div className="v-th">
      {b.kicker && <p className="v-kick">{b.kicker}</p>}
      {b.icon && <img className="v-ico" src={b.icon} alt="" aria-hidden="true" />}
      {b.title && <h2 className="v-title">{b.title}</h2>}
    </div>}
    {(b.lead || b.body) && <div className="v-tb">
      {b.lead && <p className="v-lead"><N t={b.lead} /></p>}
      <Body list={b.body} />
    </div>}
  </>
)
const Links = ({ list }) => (
  <div className="v-links">
    {list.map((l) => <a key={l.url} className="v-link" href={l.url} target="_blank" rel="noreferrer">{l.label}<ArrowUpRight size={18} aria-hidden="true" /></a>)}
  </div>
)
const Meta = ({ b }) => (
  <div className="v-meta">
    <dl className="v-dl">{b.dl.map(([k, v]) => [<dt key={k + 't'}>{k}</dt>, <dd key={k + 'd'}><N t={v} /></dd>])}</dl>
    {b.links && <Links list={b.links} />}
  </div>
)
const Shot = ({ i }) => <figure className="v-screen rv rm"><Pic i={i} />{cap(i) && <figcaption className="v-cap">{cap(i)}</figcaption>}</figure>


// 검수 3차 1항 (3): 실제 캡처 여러 장을 같은 자리에서 차례로 바꿔 흐름을 저절로 보여 준다. 화면에 들어오면 재생, 나가면 정지.
function Demo({ frames, kind }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || frames.length < 2) return
    let t = null
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t)
      if (e.isIntersecting) t = setInterval(() => setN((v) => (v + 1) % frames.length), 2600)
    }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(t) }
  }, [frames.length])
  const stack = (
    <div className="v-demo-stack">
      {frames.map((f, k) => (f.video
        ? <video key={k} src={f.video} poster={f.src} width={f.w} height={f.h} muted loop playsInline autoPlay={k === n} preload="metadata" aria-hidden={k !== n} className={k === n ? 'on' : ''} />
        : <img key={k} src={f.src} width={f.w} height={f.h} alt={k === n ? f.alt || '' : ''} aria-hidden={k !== n} className={k === n ? 'on' : ''} loading="lazy" decoding="async" />))}
    </div>
  )
  return (
    <figure ref={ref} className={`v-demo ${kind || 'screen'}`} data-free>
      {kind === 'phone' ? <Dev>{stack}</Dev> : <div className="v-screen">{stack}</div>}
      <figcaption className="v-cap" aria-live="off">{frames[n].alt}</figcaption>
    </figure>
  )
}

const media = (m) => {
  if (m.demo) return <div className={`v-split-m ${m.kind === 'phone' ? 'phone' : 'screen'} rv rm`}><Demo frames={m.demo} kind={m.kind} /></div>
  if (m.screen) return <div className="v-split-m screen rv rm"><Shot i={m.screen} /></div>
  if (m.proto) return <div className="v-split-m phone rv rm"><Dev><Proto p={m.proto} /></Dev></div>
  if (m.photo) return <figure className="v-split-m photo rv rm"><Pic i={m.photo} />{m.photo.alt && <figcaption>{m.photo.alt}</figcaption>}</figure>
  if (m.phone) return <figure className="v-split-m phone rv rm"><Phone i={m.phone} /></figure>
  if (m.pair) return (
    <div className="v-split-m pair rv rm" data-free>
      {m.pair.map((p, k) => <figure key={k}><Phone i={p} /><figcaption>{(m.labels || ['개선 전', '개선 후'])[k]}</figcaption></figure>)}
    </div>
  )
  return null
}


// 섹션 바탕을 첫 장표 바탕색에 맞추고, 글자와 강조색은 그 위에서 대비 4.5를 넘는 색으로 고른다.
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((k) => { const v = parseInt(h.slice(k, k + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const HEX = /^#[0-9a-f]{6}$/i
const near = (a, b) => HEX.test(a || '') && HEX.test(b || '') && [1, 3, 5].every((k) => Math.abs(parseInt(a.slice(k, k + 2), 16) - parseInt(b.slice(k, k + 2), 16)) <= 10)
const paint = (bg, t) => {
  const pick = (list) => list.find((c) => HEX.test(c || '') && ratio(c, bg) >= 4.5)
  const ink = pick([t.ink, t.altInk, t.deepInk]) || (ratio('#FFFFFF', bg) > ratio('#111111', bg) ? '#FFFFFF' : '#111111')
  const accent = pick([t.accent, t.altAccent, t.deepAccent, t.bandInk]) || ink
  return { '--page': bg, '--ink': ink, '--brand': accent, '--alt-accent': accent, '--deep-ink': ink, '--deep-accent': accent, '--band-ink': ink }
}
// 페이지 전체 바탕 흐름을 정한다.
// 1) 장표 바탕이 페이지색과 거의 같으면 페이지색을 장표색으로 바꿔 한 색으로 만든다.
// 2) 색 지정이 없는 글 칸은 바로 앞 장표의 마지막 색을 이어받는다.
// 3) 그림 없이 글만 있는 칸은 바탕을 바꾸지 않는다. 좁은 색 띠가 얼룩처럼 보이기 때문이다.
// 4) 색이 달라지는 자리는 그라데이션 없이 단색으로 바로 바꾼다.
const flowTones = (list, t) => {
  const isD = (b) => b.type === 'deck' || isDeck(b)
  const slides = list.filter(isD).flatMap((b) => b.images.map((g) => slideCut[g.src]?.bg)).filter(Boolean)
  const count = (c) => slides.filter((x) => x === c).length
  const page = [...new Set(slides)].filter((c) => near(c, t.page)).sort((a, b) => count(b) - count(a))[0] || t.page
  const snap = (c) => (near(c, page) ? page : c)
  let prev = page, carry = page
  return { page, tones: list.map((b) => {
    let bg, out
    if (isD(b)) {
      bg = snap(slideCut[b.images[0].src]?.bg || carry); out = snap(slideCut[b.images[b.images.length - 1].src]?.bg || bg); carry = out
    } else {
      const art = b.items && b.media || b.img || b.images || b.media || b.phones || b.screens || b.frames
      const own = art && (b.type === 'band' ? (b.tone === 'brand' ? t.band : t.deep) : t[b.bg])
      bg = own || (b.type === 'hero' || b.type === 'lead' ? page : carry)
      if (own) carry = page
      bg = out = snap(bg || page)
    }
    const from = prev; prev = out
    return { bg, from, join: from !== bg, deck: isD(b), out }
  }) }
}

// 문장(~다, ~요)으로 끝나는 글에는 항상 마침표를 찍는다. 그림 설명과 주소는 건드리지 않는다.
const SKIP = ['src', 'video', 'alt', 'url', 'label', 'live', 'img', 'type', 'bg', 'logo', 'icon']
const stop = (v, k) => {
  if (typeof v === 'string') return SKIP.includes(k) || !/[가-힣]{1,}[다요][”"']?$/.test(v.trim()) || v.length < 8 ? v : v.trim().replace(/([”"']?)$/, '.$1')
  if (Array.isArray(v)) return v.map((x) => stop(x, k))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([n, x]) => [n, n === 'proto' ? x : stop(x, n)]))
  return v
}

const blocks = {
  hero: (b) => (
    <section className={`v-hero${b.kv ? ' kv' : ''}`} data-kvfit={b.kv?.fit || 'cover'} data-kvblend={b.kv?.blend || 'normal'}>
      {b.kv && <div className="v-kvbg" aria-hidden="true"><Pic i={b.kv} /></div>}
      {b.logo && <div className={`v-logo${b.logoTitle ? ' big' : ''}`}><img src={b.logo} alt="" aria-hidden="true" /></div>}
      {/* 로고 글자가 제목과 같으면(logoTitle) 제목은 읽기 프로그램에만 남긴다. 어절마다 묶어 단어 중간 줄바꿈을 막는다. */}
      <h1 className={b.logoTitle ? 'v-sr' : undefined}>{String(b.title).split(' ').map((w, k, a) => <span key={k} className="v-w">{w}{k < a.length - 1 ? ' ' : ''}</span>)}</h1>
      <p className="v-lead">{b.sub}</p>
      {b.objects && (
        <div className="v-hero-media objs v-par" aria-hidden="true">
          {b.objects.map((o, k) => <div key={k} style={o.style}><Pic i={o} /></div>)}
        </div>
      )}
      {b.screen && <div className="v-hero-media v-par"><Pic i={b.screen} /></div>}
      {b.cover && <div className="v-hero-cover"><div className="v-par"><Pic i={b.cover} /></div></div>}
      {b.phones && <div className={`v-hero-media phones ${b.layout || 'fan'} v-par`} data-free>{b.phones.map((p, k) => <Phone key={k} i={p} />)}</div>}
    </section>
  ),
  lead: (b) => (
    <section className="v-sec">
      <div className="v-lead2 rv rt">
        <div><p className="v-lead">{b.lead}</p><Body list={b.body} /></div>
        <Meta b={b} />
      </div>
    </section>
  ),
  chapter: (b) => (
    <section className="v-sec v-chap">
      {b.word && <p className="v-giant rv rt">{b.word}</p>}
      {b.img && <div className="v-chap-img rv rm"><Pic i={b.img} /></div>}
      {(b.title || b.lead || b.body) && <div className={`${b.word || b.img ? 'v-after ' : ''}v-pad rv rt`}><Txt b={b} /></div>}
    </section>
  ),
  // 휴대폰 여러 대를 한 화면에 나란히. 글은 자기 휴대폰 바로 위에 붙인다.
  phones: (b) => (
    <section className="v-sec">
      <div className={`v-row n${b.items.length}${b.pairs ? ' pairs' : ''}`} data-free>
        {b.items.map((x, k) => <div key={k} className="v-cell"><div className="v-cell-t rv rt"><Txt b={x} /></div>{media(x.media)}</div>)}
      </div>
    </section>
  ),
  // 가로 화면 2~3장, 또는 가로 화면과 휴대폰을 같은 높이로.
  set: (b) => {
    const tall = b.items.every((x) => { const g = x.media.photo || x.media.screen; return g && g.h >= g.w })
    return (
      <section className="v-sec">
        <div className={`v-set n${b.items.length}${b.duo ? ' duo' : ''}${tall ? ' tall' : ''}`} data-free>
          {b.items.map((x, k) => <div key={k} className={`v-cell${x.media.phone || x.media.proto ? ' ph' : ''}`}>{media(x.media)}<div className="v-cell-t rv rt"><Txt b={x} />{x.list && <ol>{x.list.map((c, j) => <li key={j}>{c}</li>)}</ol>}</div></div>)}
        </div>
      </section>
    )
  },
  stage: (b) => <Stage id={b.id} title={b.title} />,
  deck: (b) => <DeckSec b={b} />,
  split: (b) => (b.solo && ((!b.media.phone && !b.media.proto && !b.media.photo) || (!b.body && !b.list && String(b.title || '').length < 24)) ? (
    <section className="v-sec v-solo">
      <div className="v-pad rv rt"><Txt b={b} />{b.list && <ol>{b.list.map((c, k) => <li key={k}>{c}</li>)}</ol>}</div>
      <div className={`v-solo-m${b.media.photo ? ' ph' : b.media.phone || b.media.proto ? ' one' : ''}`}>{media(b.media)}</div>
    </section>
  ) : (
    <section className="v-sec">
      <div className={`v-split${b.solo || b.media.pair ? ' solo' : ''}${b.side === 'r' ? ' r' : ''}${b.media.screen || b.media.pair || (b.media.demo && b.media.kind !== 'phone') ? ' wide' : ''}`}>
        <div className="v-split-t rv rt">
          <Txt b={b} />
          {b.list && <ol>{b.list.map((c, k) => <li key={k}>{c}</li>)}</ol>}
        </div>
        {media(b.media)}
      </div>
    </section>
  )),
  band: (b) => (
    <section className={`v-sec v-band v-on ${b.tone || 'dark'}`}>
      <div className={b.statement ? 'v-state rv rt' : 'v-pad rv rt'}><Txt b={b} /></div>
      {(b.screens || []).map((s, k) => <div key={k} className="v-inset"><Shot i={s} /></div>)}
      {b.phones && <div className="v-flow" style={{ '--n': b.phones.length }} tabIndex={0} aria-label="화면 목록" data-free>{b.phones.map((p, k) => <figure key={k} className="rv rm"><Phone i={p} /><figcaption>{p.alt}</figcaption></figure>)}</div>}
      {b.items && <List items={b.items} />}
      {b.links && <div className="v-pad"><Links list={b.links} /></div>}
    </section>
  ),
  over: (b) => (
    <section className="v-sec">
      <div className="v-pad rv rt"><Txt b={b} /></div>
      <div className="v-over" data-free>
        {b.screens.map((s, k) => <Shot key={k} i={s} />)}
      </div>
    </section>
  ),
  flow: (b) => (
    <section className="v-sec">
      <div className="v-pad rv rt"><Txt b={b} /></div>
      <div className="v-flow" style={{ '--n': b.phones.length }} tabIndex={0} aria-label="화면 목록" data-free>{b.phones.map((p, k) => <figure key={k} className="rv rm"><Phone i={p} /><figcaption>{p.alt}</figcaption></figure>)}</div>
    </section>
  ),
  voices: (b) => (
    <section className="v-sec">
      <div className="v-pad rv rt"><Txt b={b} /></div>
      <div className="v-voices" data-free>
        {b.quotes.map(([q, who], k) => <figure key={k} className="v-voice rv rt"><blockquote><N t={q} /></blockquote><figcaption>{who}</figcaption></figure>)}
      </div>
      {b.photos && <div className="v-photos" data-free>{b.photos.map((p, k) => <figure key={k} className="rv rm"><Pic i={p} /><figcaption>{p.alt}</figcaption></figure>)}</div>}
    </section>
  ),
  list: (b) => (
    <section className="v-sec">
      <div className="v-pad rv rt"><Txt b={b} /></div>
      <List items={b.items} />
    </section>
  ),
  gallery: (b) => (isDeck(b) ? (
    <section className="v-sec v-decksec">
      <div className="v-deck" data-free>{b.images.map((g, k) => <figure key={k}><Pic i={{ ...g, alt: g.alt || b.title }} /></figure>)}</div>
      <div className="v-dv-t">{b.title && <h2>{b.title}</h2>}<Body list={b.body} /></div>
    </section>
  ) : (
    <section className="v-sec">
      {(b.title || b.lead || b.body) && <div className="v-pad rv rt"><Txt b={b} /></div>}
      <div className={`v-gal c${b.cols || 1}${b.full ? ' full' : ''}${b.images.every((g) => g.h > g.w * 1.1) ? ' tall' : ''}`} data-free>
        {b.images.map((g, k) => <figure key={k} className="rv rm"><Pic i={g} />{cap(g) && <figcaption className="v-cap">{cap(g)}</figcaption>}</figure>)}
      </div>
    </section>
  )),
  demo: (b) => (
    <section className="v-sec">
      {(b.title || b.lead || b.body) && <div className="v-pad rv rt"><Txt b={b} /></div>}
      <div className={`v-demo-wrap ${b.kind || 'screen'} rv rm`}><Demo frames={b.frames} kind={b.kind} /></div>
    </section>
  ),
  flowscene: (b) => <FlowScene b={b}><div className="v-pad rv rt"><Txt b={b} /></div></FlowScene>,
  credits: (b) => (
    <section className="v-sec v-end">
      <div className="v-lead2 rv rt">
        <div><h2 className="v-title">{b.title}</h2><Body list={b.body} /></div>
        <Meta b={b} />
      </div>
    </section>
  ),
}

// 넘겨 보는 동안 섹션 바탕도 보고 있는 장의 바탕색으로 바뀐다.
function DeckSec({ b }) {
  const ref = useRef(null)
  const turn = (k) => { const c = slideCut[b.slides[k].src]?.bg, el = ref.current?.closest('.v-tone'); if (c && el) { el.style.setProperty('--page', c); const [r, g, z] = [1, 3, 5].map((j) => parseInt(c.slice(j, j + 2), 16)); el.style.setProperty('--ink', 0.299 * r + 0.587 * g + 0.114 * z > 140 ? '#111111' : '#FFFFFF') } }
  return <section className="v-sec v-decksec" ref={ref}><DeckView slides={b.slides} onTurn={turn} /></section>
}

function List({ items }) {
  return (
    <dl className="v-list" data-free>
      {items.map((x, k) => (
        <div key={k} className="v-item rv rt">
          <dt>{x.k}</dt>
          <dd>{x.icon && <img className="v-ico" src={x.icon} alt="" aria-hidden="true" />}<p className="v-lead"><N t={x.t} /></p>{x.b && <p className="v-body"><N t={x.b} /></p>}</dd>
        </div>
      ))}
    </dl>
  )
}

// 작업 목록 단추는 내려 읽는 동안 숨고, 위로 올리면 다시 나온다.
function useTopBar(ref) {
  useEffect(() => {
    const nav = ref.current?.querySelector('.v-top')
    let last = 0
    const on = () => {
      const y = Math.max(window.scrollY, document.body.scrollTop, document.documentElement.scrollTop)
      if (Math.abs(y - last) < 6) return
      nav?.classList.toggle('hide', y > last && y > 120); last = y
    }
    document.addEventListener('scroll', on, { passive: true, capture: true })
    return () => document.removeEventListener('scroll', on, { capture: true })
  }, [ref])
}

// 글꼴: 프로젝트 원본에서 쓴 서체를 theme.font.css(웹폰트 주소)나 theme.font.faces(public 안 파일)로 불러온다.
function useFonts(f) {
  useEffect(() => {
    const links = (f?.css || []).map((href) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); return l })
    return () => links.forEach((l) => l.remove())
  }, [f])
}
const faces = (f) => (f?.faces || []).map((x) => `@font-face{font-family:'${x.family}';src:url('${x.src}');font-weight:${x.weight || 'normal'};font-display:swap}`).join('')

export default function CaseStudy({ data }) {
  const t = data.theme || {}
  const ref = useReveal(t.motion?.stagger ?? 120, t.motion?.parallax ?? 0)
  useFonts(t.own ? t.font : undefined)
  const tt = { page: cv.page, ink: cv.text, deep: cv.dark, deepInk: cv.onDark, band: data.brand, ...t, accent: t.accent || data.brand }
  tt.alt = t.alt || tt.page
  const list = compose(stop(data.blocks || []))
  const { page, tones } = flowTones(list, tt)
  useTopBar(ref)
  return (
    <div className="cv" ref={ref} data-tx={t.motion?.text || 'rise'} data-mx={t.motion?.media || 'rise'} data-dev={t.device || 'bezel'} data-flow={t.flow || 'stagger'} data-layout={(t.own && t.layout) || 'left'} data-glow={t.glow ? 'on' : 'off'}>
      <style>{(t.own ? faces(t.font) : '') + caseCss(data.brand, { ...t, page }) + stageCss + embedCss}</style>
      {!data.embed && <nav className="v-top"><Link to="/"><ChevronLeft size={18} aria-hidden="true" />작업 목록</Link></nav>}
      {data.embed ? <EmbedCase d={data.embed} /> : data.page ? <DrrrkCase d={data.page} /> : (
        <main style={paint(page, tt)}>
          {list.map((b, k) => {
            const n = tones[k], next = tones[k + 1]
            return (
              <div key={k} className={`v-tone ${b.type}${n.deck ? ' deck' : ''}${n.join ? ' join' : ''}${next?.join ? ' last' : ''}`} style={paint(n.bg, tt)}>
                {blocks[b.type](b, tt)}
              </div>
            )
          })}
        </main>
      )}
    </div>
  )
}
