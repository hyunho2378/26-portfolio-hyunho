// 케이스 원고(blocks)를 화면 단위로 묶는다. 휴대폰 1대와 짧은 글만 있는 칸을 하나씩 세로로 늘어놓지 않는다.
// 1) 휴대폰 칸은 케이스 전체에서 모아 한 줄(최대 4대)로 나란히 둔다.
// 2) 바로 이어진 가로 화면 칸은 2칸이나 3칸으로 묶고, 휴대폰이 1대뿐이면 옆 가로 화면과 같은 높이로 묶는다.
// 3) 휴대폰 2대짜리 칸(pair)이 여럿이면 그것도 한 줄로 모은다.
// 4) 이어진 원본 장표는 넘겨 보는 한 화면(최대 8장)으로 묶는다.
export const isDeck = (b) => b.type === 'gallery' && b.images.every((g) => /\/s\//.test(g.src) && !g.video && Math.abs(g.w / g.h - 16 / 9) < 0.02)
const kind = (b) => {
  if (b?.type !== 'split') return null
  const m = b.media
  if (m.phone || m.proto || (m.demo && m.kind === 'phone')) return 'phone'
  return m.pair ? 'pair' : 'flat'
}
const chunk = (a, n) => { const k = Math.ceil(a.length / n), out = []; let i = 0; for (let j = 0; j < k; j++) { const c = Math.ceil((a.length - i) / (k - j)); out.push(a.slice(i, i + c)); i += c } return out }

export function compose(list) {
  let bs = list.slice()
  const ph = bs.filter((b) => kind(b) === 'phone')
  if (ph.length > 1) {
    const at = bs.indexOf(ph[0])
    bs = bs.flatMap((b, k) => (k === at ? chunk(ph, 4).map((items) => ({ type: 'phones', items, media: true, bg: ph[0].bg })) : kind(b) === 'phone' ? [] : [b]))
  }
  const pr = bs.filter((b) => kind(b) === 'pair')
  if (pr.length > 1) {
    const at = bs.indexOf(pr[0])
    bs = bs.flatMap((b, k) => (k === at ? [{ type: 'phones', pairs: true, items: pr, media: true, bg: pr[0].bg }] : kind(b) === 'pair' ? [] : [b]))
  }
  const out = []
  for (let k = 0; k < bs.length; k++) {
    const b = bs[k], t = kind(b)
    if (isDeck(b)) {
      const run = [b]
      while (bs[k + 1] && isDeck(bs[k + 1])) run.push(bs[++k])
      const slides = run.flatMap((r) => r.images.map((g) => ({ ...g, title: g.title || r.title, body: g.title ? undefined : r.body })))
      if (slides.length === 1) out.push({ ...b, whole: true })
      else chunk(slides, 8).forEach((s) => out.push({ type: 'deck', slides: s, images: s }))
    } else if (t === 'flat' || t === 'phone') {
      const run = [b]
      while (['flat', 'phone'].includes(kind(bs[k + 1]))) run.push(bs[++k])
      if (run.length === 1) out.push({ ...b, solo: true })
      else {
        const p = run.find((r) => kind(r) === 'phone')
        let rest = run
        if (p) { const j = run.indexOf(p), f = run[j ? j - 1 : j + 1]; out.push({ type: 'set', duo: true, items: [f, p], media: true, bg: b.bg }); rest = run.filter((r) => r !== p && r !== f) }
        if (rest.length === 1) out.push({ ...rest[0], solo: true })
        else if (rest.length) chunk(rest, 3).forEach((items) => out.push({ type: 'set', items, media: true, bg: b.bg }))
      }
    } else out.push(b)
  }
  return out
}
