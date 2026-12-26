// 케이스 원고(blocks)를 넘겨 보는 장 목록으로 바꾼다. 장 1개가 화면 1개다.
// 표지는 원본 발표 1쪽(cover-orig.webp)이나 원본 포스터 전체를 그대로 쓴다. 새로 꾸민 표지를 만들지 않는다.
import meta from '../../data/slideMeta.json'
import boxes from '../../data/stageBoxes.json'
import { isDeck } from './compose.js'
import { liveOf } from '../../data/live.js'

const pad = (n) => String(n).padStart(2, '0')
// 발표 자료가 없는 작업의 첫 장: 잘라 만든 표지 대신 원본 전체
const WHOLE = {
  'against-the-flow-poster': 'full', 'dorm-eco-campaign': 'poster', 'fromis9-album': 'poster', 'glow-in-poster': 'poster', 'soft-petals-poster': 'full',
  'one-star-per-house': 'full', 'orbital-poster': 's-poster', wellow: 'poster', 'dah-leaflet': 'v26-outside', 'gangwon-leaflet': 'orig-out',
  'dah-character': 'v/ch-home', 'dah-exhibition': 'v/ex-home', 'lucid-link': 'v/dtour', 'gangwon-ci': 'man-01', 'lucid-instagram': 'f-cover',
}
const chunk = (a, n) => { const k = Math.ceil(a.length / n), out = []; let i = 0; for (let j = 0; j < k; j++) { const c = Math.ceil((a.length - i) / (k - j)); out.push(a.slice(i, i + c)); i += c } return out }
const kind = (b) => { const m = b.type === 'split' && b.media; return !m ? null : m.phone || m.proto || (m.demo && m.kind === 'phone') ? 'phone' : m.pair ? 'pair' : 'flat' }
const txt = (b) => ({ kicker: b.kicker, title: b.title, lead: b.lead, body: b.body, list: b.list })
const hasText = (b) => !!(b.lead || b.body?.length || b.list)

export function build(data) {
  const { id, blocks: bs } = data
  const all = []; JSON.stringify(bs, (k, v) => { if (v?.src && v.w) all.push(v); return v })
  const find = (n) => all.find((g) => g.src === `/case/${id}/${n}.webp`)
  const slide = (g) => ({ t: 'image', img: g, m: meta[g.src] || {} })
  // 웹 화면(실제 앱, 16:10 캡처와 녹화)과 CI 매뉴얼 원본 쪽은 틀에 넣지 않고 화면 전체로 쓴다
  const web = (g) => g.w > g.h && (/\/gangwon-ci\/(man-|ci-)/.test(g.src) || liveOf(g) || (g.w >= 1440 && Math.abs(g.w / g.h - 1.6) < 0.02))
  const wide = (g, b = {}) => (web(g) && !hasText(b) ? { t: 'full', img: g, ...txt(b), bg: b.bg } : { t: 'media', imgs: [g], ...txt(b), bg: b.bg })
  const out = []

  const st = bs.find((b) => b.type === 'stage')
  if (st) boxes[st.id].forEach((s, k) => { const src = `/case/${st.id}/deck/${pad(k + 1)}.webp`; out.push({ t: 'stage', src, s, m: { ...meta[src], bg: s.bg } }) })
  else if (meta[`/case/${id}/cover-orig.webp`]) out.push(slide({ src: `/case/${id}/cover-orig.webp`, w: 2400, h: 1350, alt: `${data.title || bs[0].title} 표지` }))
  else { const h = bs[0], g = find(WHOLE[id]) || h.kv || h.cover || h.screen || h.phones?.[0] || h.objects?.[0]; out.push(web(g) || g.video ? { t: 'full', img: g } : { t: 'media', imgs: [g] }) }
  const cover = (out[0].img || out[0].imgs?.[0])?.src

  // 기간, 역할, 링크 같은 소개 정보는 포트폴리오 페이지에 있으므로 여기에 장을 더하지 않는다.
  const phones = bs.filter((b) => kind(b) === 'phone'), pairs = bs.filter((b) => kind(b) === 'pair')
  const cell = (b) => ({ ...txt(b), m: b.media })
  bs.forEach((b) => {
    if (['hero', 'lead', 'credits', 'stage'].includes(b.type)) return
    if (isDeck(b)) return b.images.forEach((g) => out.push(liveOf(g) ? { t: 'full', img: g } : slide(g)))
    const k = kind(b)
    if (k === 'phone') { if (b === phones[0]) { if (phones.length === 1) out.push({ t: 'side', ...txt(b), m: b.media, bg: b.bg }); else chunk(phones, 4).forEach((c) => out.push({ t: 'cells', cells: c.map(cell), bg: b.bg })) } return }
    if (k === 'pair') { if (b === pairs[0]) chunk(pairs, 2).forEach((c) => out.push({ t: 'cells', pairs: 1, cells: c.map(cell), bg: b.bg })); return }
    if (k === 'flat') {
      const g = b.media.screen || b.media.photo
      if (!g) return out.push({ t: 'side', ...txt(b), m: b.media, bg: b.bg })
      if (g.w / g.h > 1.7 && /\/s\/s\d+\.webp$/.test(g.src) && meta[g.src]) return out.push(slide(g))
      if (g.w / g.h < 1.15) return out.push({ t: 'side', ...txt(b), m: b.media, bg: b.bg })
      return out.push(wide(g, b))
    }
    if (b.type === 'gallery') {
      const im = b.images.filter((g) => (g.src !== cover || hasText(b)) && !(id === 'orbital-poster' && g.w === 800))
      if (!im.length) return
      if (im.length === 1) { const g = im[0]; return out.push(g.w / g.h < 1.15 && (b.title || hasText(b)) ? { t: 'side', ...txt(b), m: { photo: g }, bg: b.bg } : wide(g, b)) }
      if (im.every((g) => g.w / g.h > 1.3)) return im.forEach((g) => out.push(wide(g, b)))
      return out.push({ t: 'media', imgs: im, ...txt(b), bg: b.bg })
    }
    if (b.type === 'chapter') return out.push({ t: 'word', word: b.word, ...txt(b), img: b.img, bg: b.bg })
    const tone = b.type === 'band' ? (b.tone === 'brand' ? 'band' : 'deep') : b.bg
    if (b.phones) return out.push({ t: 'media', ...txt(b), imgs: b.phones, phone: 1, bg: tone })
    if (b.screens) return b.screens.forEach((g) => out.push(wide(g, { ...b, bg: tone })))
    if (b.type === 'voices') return out.push({ t: 'voices', ...txt(b), quotes: b.quotes, bg: tone })
    if (b.type === 'flowscene') return out.push({ t: 'flow', b, ...txt(b), bg: tone })
    if (b.type === 'demo') return out.push({ t: 'side', ...txt(b), m: { demo: b.frames, kind: b.kind }, bg: tone })
    return out.push({ t: 'word', word: b.word, ...txt(b), bg: tone })
  })
  // 표지와 같은 화면이 곧바로 다시 나오지 않게 한다
  const key = (s) => s.t === 'full' && (liveOf(s.img) || s.img.src)
  return out.filter((s, k) => !key(s) || out.findIndex((x) => key(x) === key(s)) === k)
}
