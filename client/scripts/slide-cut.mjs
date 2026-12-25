// 발표 장표 위쪽 머리말(소제목과 제목) 높이를 재서 src/data/slideCut.json에 적고, 위쪽 바탕색도 함께 적는다. 케이스 제목 바로 아래 첫 장에서만 이만큼 잘라 보여 준다.
import fs from 'fs'
import sharp from 'sharp'
const out = {}
let n = 0
for (const id of fs.readdirSync('public/case')) {
  const dir = `public/case/${id}/s`
  if (!fs.existsSync(dir)) continue
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.webp'))) {
    n++
    const m = await sharp(`${dir}/${f}`).metadata()
    if (Math.abs(m.width / m.height - 16 / 9) > 0.02) continue
    const px = await sharp(`${dir}/${f}`).resize(1920, 1080, { fit: 'fill' }).removeAlpha().raw().toBuffer()
    // 맨 윗줄 색이 고르면 그 색을 섹션 바탕색으로 쓴다
    const top = Array.from({ length: 96 }, (_, k) => { const o = (6 * 1920 + 10 + k * 20) * 3; return [px[o], px[o + 1], px[o + 2]] })
    const med = [0, 1, 2].map((c) => top.map((v) => v[c]).sort((a, b) => a - b)[48])
    const even = top.filter((v) => v.every((x, c) => Math.abs(x - med[c]) <= 8)).length / 96 > 0.97
    const key = `/case/${id}/s/${f}`
    if (even) out[key] = { bg: '#' + med.map((v) => v.toString(16).padStart(2, '0')).join('') }
    const rows = []
    for (let y = 0; y < 420; y++) {
      const o = y * 1920 * 3
      const c = [0, 1, 2].map((k) => px[o + 12 * 3 + k])
      let hit = 0, min = 1920
      for (let x = 12; x < 1908; x++) { const q = o + x * 3; if (Math.abs(px[q] - c[0]) + Math.abs(px[q + 1] - c[1]) + Math.abs(px[q + 2] - c[2]) > 48) { hit++; if (x < min) min = x } }
      rows.push(hit > 2 ? min : -1)
    }
    const bands = []
    let s = -1
    rows.forEach((v, y) => { if (v >= 0 && s < 0) s = y; if ((v < 0 || y === 419) && s >= 0) { bands.push([s, y, Math.min(...rows.slice(s, y).filter((z) => z >= 0))]); s = -1 } })
    if (!bands.length || bands[0][0] < 40 || bands[0][0] > 130) continue
    // 머리말: 위에서부터 글자 줄 높이(60 이하)이고 왼쪽 여백에서 시작하는 줄이 이어지는 동안
    let e = 0
    while (e < 4 && e < bands.length && bands[e][1] <= 235 && bands[e][1] - bands[e][0] <= 62 && bands[e][2] < 200) {
      if (e && bands[e][0] - bands[e - 1][1] > (e === 1 && bands[0][1] - bands[0][0] <= 36 ? 70 : 26)) break
      e++
    }
    if (!e || e >= bands.length && bands[e - 1][1] < 419 && rows.slice(bands[e - 1][1]).some((v) => v >= 0)) continue
    const end = bands[e - 1][1]
    const next = e < bands.length ? bands[e][0] : 419
    if (next - end < 20) continue
    out[key] = { ...out[key], cut: Math.round((Math.max(end + 8, next - 44)) * m.height / 1080) }
  }
}
fs.writeFileSync('src/data/slideCut.json', JSON.stringify(out, null, 1) + '\n')
console.log('장표', n, '머리말 찾음', Object.values(out).filter((v) => v.cut).length, '바탕색', Object.values(out).filter((v) => v.bg).length)
