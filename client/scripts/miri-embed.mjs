// 미리 케이스 스터디를 포트폴리오 안(public/embed/miri)에 복사한다. 원래 사이트가 닫혀도 이 사본으로 열린다.
// 1) 미리 case 폴더에서: npx vite build --base=/embed/miri/ --outDir <임시 폴더> --emptyOutDir
// 2) 여기서: node scripts/miri-embed.mjs <임시 폴더>
// 케이스 본문이 실제로 쓰는 파일만 옮긴다. 휴대폰용 장 그림(public/case/miri/d)은 따로 다시 찍어야 한다.
import fs from 'node:fs'
import path from 'node:path'

const from = process.argv[2], to = path.resolve(import.meta.dirname, '../public/embed/miri'), base = '/embed/miri'
fs.rmSync(to, { recursive: true, force: true })
const put = (rel, body) => { const f = path.join(to, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); body === undefined ? fs.copyFileSync(path.join(from, rel), f) : fs.writeFileSync(f, body) }
const all = fs.readdirSync(from, { recursive: true }).filter((f) => fs.statSync(path.join(from, f)).isFile())
const media = all.filter((f) => /\.(webp|jpe?g|png|svg|mp4|webm|json|pdf|woff2?|bin|gif)$/.test(f) && !f.startsWith('assets/'))
const used = new Set(), seen = new Set()

const fix = (s) => s.replace(/(["'`(])(?:\/embed\/miri)?\/([A-Za-z0-9_-]+(?:\/[^"'`()\s]*)?\.?[A-Za-z0-9]*)/g, (m, q, p) => {
  const head = p.split('${')[0]
  const hit = p.includes('${') ? media.filter((f) => f.startsWith(head) && head.includes('/')) : media.filter((f) => f === p)
  if (!hit.length) return m
  hit.forEach((f) => used.add(f))
  return `${q}${base}/${p}`
})
const walk = (name) => {
  if (seen.has(name)) return
  seen.add(name)
  const s = fs.readFileSync(path.join(from, 'assets', name), 'utf8')
  put(`assets/${name}`, fix(s))
  for (const [, n] of s.matchAll(/(?:\.\/|assets\/)([A-Za-z0-9_.-]+\.(?:js|css))/g)) if (fs.existsSync(path.join(from, 'assets', n))) walk(n)
  for (const [, n] of s.matchAll(/assets\/([A-Za-z0-9_.-]+\.(?:woff2?|png|jpe?g|webp|svg|mp4))/g)) if (fs.existsSync(path.join(from, 'assets', n))) put(`assets/${n}`)
}
let html = fs.readFileSync(path.join(from, 'index.html'), 'utf8')
for (const [, n] of html.matchAll(/assets\/([A-Za-z0-9_.-]+\.(?:js|css))/g)) walk(n)
// 실제 서비스 화면은 켜졌다는 신호가 온 뒤에만 보이고, 그 전이나 서비스가 닫힌 뒤에는 화면 사진이 보인다
html = fix(html).replace('</head>', `<style>html body img:has(+ .slv){opacity:1 !important;visibility:visible !important}html body .slv.slv{background:none !important}html body .slv .slv-f:not(.rdy){opacity:0 !important}</style>
<script>addEventListener('message',(e)=>{if(e.data&&e.data.miriPlay==='ready')document.querySelectorAll('.slv-f').forEach((f)=>{if(f.contentWindow===e.source)f.classList.add('rdy')})})</script>
</head>`)
put('index.html', html)
used.forEach((f) => put(f))
console.log('코드', seen.size, '그림', used.size)
