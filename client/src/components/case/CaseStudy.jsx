// 케이스 스터디 틀. 웹으로 만든 발표(embed)는 자기 화면을 그대로 쓰고, 나머지는 모두 넘김 화면(Flip)을 쓴다. 드르륵칵(page)은 장 목록을 drrrkDeck.js에서 만든다.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { caseCss } from './caseCss.js'
import { fxCss } from './DeckFx.jsx'
import EmbedCase, { embedCss } from './EmbedCase.jsx'
import Flip, { flipCss } from './Flip.jsx'
import { phoneCss, zoomCss } from './PhoneList.jsx'
import { stageCss } from './Stage.jsx'
import { cv } from '../../tokens.js'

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

// 섹션 바탕을 첫 장표 바탕색에 맞추고, 글자와 강조색은 그 위에서 대비 4.5를 넘는 색으로 고른다.
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((k) => { const v = parseInt(h.slice(k, k + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const HEX = /^#[0-9a-f]{6}$/i
const paint = (bg, t) => {
  const pick = (list) => list.find((c) => HEX.test(c || '') && ratio(c, bg) >= 4.5)
  const ink = pick([t.ink, t.altInk, t.deepInk]) || (ratio('#FFFFFF', bg) > ratio('#111111', bg) ? '#FFFFFF' : '#111111')
  const accent = pick([t.accent, t.altAccent, t.deepAccent, t.bandInk]) || ink
  return { '--page': bg, '--ink': ink, '--brand': accent, '--alt-accent': accent, '--deep-ink': ink, '--deep-accent': accent, '--band-ink': ink }
}
// 문장(~다, ~요)으로 끝나는 글에는 항상 마침표를 찍는다. 그림 설명과 주소는 건드리지 않는다.
const SKIP = ['src', 'video', 'alt', 'url', 'label', 'live', 'img', 'type', 'bg', 'logo', 'icon']
const stop = (v, k) => {
  if (typeof v === 'string') return SKIP.includes(k) || !/[가-힣]{1,}[다요][”"']?$/.test(v.trim()) || v.length < 8 ? v : v.trim().replace(/([”"']?)$/, '.$1')
  if (Array.isArray(v)) return v.map((x) => stop(x, k))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([n, x]) => [n, n === 'proto' ? x : stop(x, n)]))
  return v
}

// 글꼴: 프로젝트 원본에서 쓴 서체를 theme.font.css(웹폰트 주소)나 theme.font.faces(public 안 파일)로 불러온다.
function useFonts(f) {
  useEffect(() => {
    const links = (f?.css || []).map((href) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); return l })
    return () => links.forEach((l) => l.remove())
  }, [f])
}
const faces = (f) => (f?.faces || []).map((x) => `@font-face{font-family:'${x.family}';src:url('${x.src}');font-weight:${x.weight || 'normal'};font-display:swap}`).join('')

const isHand = () => window.innerWidth < 900 || window.innerHeight < 500

export default function CaseStudy({ data }) {
  const t = data.theme || {}
  const ref = useReveal(t.motion?.stagger ?? 120, t.motion?.parallax ?? 0)
  useFonts(t.own ? t.font : undefined)
  const page = t.page || cv.page
  // 휴대폰(세로, 가로 모두)에서는 끼워 넣은 발표 사이트 대신 장 그림을 쓴다
  const [hand, setHand] = useState(isHand)
  useEffect(() => { const f = () => setHand(isHand()); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  const flip = !data.embed && !data.page
  const clean = useMemo(() => (flip ? { ...data, blocks: stop(data.blocks || []) } : data), [data, flip])
  // 장 바탕색: 원본 장은 그 장의 색, 만든 장은 원고가 고른 색(alt, deep, band)이나 페이지색
  const tone = useCallback((bg, raw) => {
    const tt = { page, ink: cv.text, deep: cv.dark, deepInk: cv.onDark, band: data.brand, ...t, alt: t.alt || page, accent: t.accent || data.brand }
    return paint(raw && HEX.test(bg || '') ? bg : tt[bg] || page, tt)
  }, [data]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="cv" ref={ref} data-tx={t.motion?.text || 'rise'} data-mx={t.motion?.media || 'rise'} data-layout="left">
      <style>{(t.own ? faces(t.font) : '') + caseCss(data.brand, t) + stageCss + embedCss + flipCss + fxCss + phoneCss + zoomCss}</style>
      {data.embed && !(hand && data.embed.pages) ? <EmbedCase d={data.embed} /> : <Flip key={data.id} data={clean} tone={tone} />}
    </div>
  )
}
