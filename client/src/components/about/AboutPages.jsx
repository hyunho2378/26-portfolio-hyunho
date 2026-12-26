import { useEffect, useState } from 'react'
import { color, type as typeToken, space, layout, font } from '../../tokens.js'
import { profile } from '../../data/profile.js'
import SectionLabel from '../ui/SectionLabel.jsx'
import SkillBar from './SkillBar.jsx'

const PHOTO_WIDTH = 'clamp(160px, 18vw, 260px)'

function Block({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space[3] }}>
      <SectionLabel>{label}</SectionLabel>
      {children}
    </div>
  )
}

function Photo() {
  const [err, setErr] = useState(false)
  const ok = profile.photo && !err
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space[3] }}>
      <div
        style={{
          position: 'relative',
          width: PHOTO_WIDTH,
          aspectRatio: '3 / 4',
          borderRadius: layout.radius.card,
          overflow: 'hidden',
          border: `1px solid ${color.line}`,
          backgroundColor: color.ink,
        }}
      >
        {ok ? (
          <img
            src={profile.photo}
            alt={profile.name}
            onError={() => setErr(true)}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
          />
        ) : (
          <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: typeToken.caption.size, fontFamily: font.body, color: color.muted }}>
            PHOTO
          </span>
        )}
      </div>
      <div>
        <p style={{ fontSize: typeToken.bodyLg.size, fontWeight: 700, fontFamily: font.body, color: color.paper }}>{profile.name}</p>
        <p style={{ marginTop: space[1], fontSize: typeToken.small.size, fontFamily: font.body, color: color.muted }}>{profile.nameEn}</p>
      </div>
    </div>
  )
}

function Chip({ label }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: space[8],
        padding: `0 ${space[3]}`,
        border: `1px solid ${color.line}`,
        borderRadius: layout.radius.md,
        fontSize: typeToken.caption.size,
        fontFamily: font.body,
        color: color.muted,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  )
}

function Gpa() {
  const { gpa } = profile
  const row = { display: 'flex', gap: space[4], paddingTop: space[2], paddingBottom: space[2] }
  const label = { width: space[16], flexShrink: 0, fontSize: typeToken.small.size, fontFamily: font.body, color: color.muted }
  const value = { fontSize: typeToken.small.size, fontFamily: font.body, color: color.paper }
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={row}><span style={label}>ALL</span><span style={value}>{gpa.all} / {gpa.max}</span></div>
      <div style={row}><span style={label}>전공</span><span style={value}>{gpa.major} / {gpa.max}</span></div>
      {gpa.ranks.map(({ term, score, rank }) => (
        <div key={term} style={row}>
          <span style={label}>{term}</span>
          <span style={value}>{score}<span style={{ marginLeft: space[3], color: color.muted }}>({rank})</span></span>
        </div>
      ))}
    </div>
  )
}

function Row({ year, text, tier }) {
  return (
    <li className="about-row" style={{ display: 'flex', gap: space[4] }}>
      <span style={{ width: space[10], flexShrink: 0, fontSize: typeToken.caption.size, paddingTop: space[1], fontFamily: font.body, color: color.muted }}>
        {year}
      </span>
      <span style={{ minWidth: 0, fontSize: typeToken.small.size, fontFamily: font.body, lineHeight: typeToken.small.lh, color: tier === 'faint' ? color.muted : color.paper, overflowWrap: 'anywhere' }}>
        {text}
      </span>
    </li>
  )
}

function sortByYear(items) {
  return [...items].sort((a, b) => parseInt(b.year, 10) - parseInt(a.year, 10))
}

// 1페이지: 소개 / 학력·GPA / 도구. 한 화면에 3열.
export function ProfilePage() {
  return (
    <div className="about-profile">
      <Photo />
      <div className="about-col">
        <Block label="ABOUT">
          <p style={{ fontSize: typeToken.bodyLg.size, fontFamily: font.body, color: color.paper, lineHeight: typeToken.bodyLg.lh }}>
            {profile.intro}
          </p>
        </Block>
        <Block label="INTERESTED IN">
          <p style={{ fontSize: typeToken.body.size, fontFamily: font.body, color: color.paper, lineHeight: typeToken.body.lh }}>
            {profile.interests.join(', ')}
          </p>
        </Block>
        <Block label="CHARACTER">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: space[2] }}>
            {profile.character.map((c) => <Chip key={c} label={c} />)}
          </div>
        </Block>
        <Block label="EDUCATION">
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {sortByYear(profile.education).map((it) => <Row key={`${it.year}-${it.text}`} {...it} />)}
          </ul>
        </Block>
      </div>
      <div className="about-profile-tools about-col">
        <Block label="GPA"><Gpa /></Block>
        <Block label="TOOLS"><SkillBar skills={profile.skills} skillTags={profile.skillTags} /></Block>
      </div>
    </div>
  )
}

// 폭에 맞는 단 수. 좁으면 1단, 태블릿 2단, 큰 화면은 지정한 단 수.
function useCols(max) {
  const calc = () => (window.innerWidth < layout.breakpoints.md ? 1 : window.innerWidth < layout.breakpoints.xl ? Math.min(2, max) : max)
  const [n, setN] = useState(calc)
  useEffect(() => {
    const f = () => setN(calc())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  })
  return n
}

// 순서를 지키면서 단마다 줄 수가 비슷하도록 나눈다. 글이 길어 2줄, 3줄이 되는 항목을 함께 센다.
function split(list, n) {
  const w = list.map((it) => 0.9 + Math.ceil(it.text.length / (n === 3 ? 30 : 42)))
  const cut = (max) => list.reduce((a, it, i) => {
    if (a.sum + w[i] > max && a.out.at(-1).length) { a.out.push([]); a.sum = 0 }
    a.out.at(-1).push(it); a.sum += w[i]
    return a
  }, { out: [[]], sum: 0 }).out
  let max = w.reduce((a, b) => a + b, 0) / n
  while (cut(max).length > n) max += 0.2
  return cut(max)
}

// 2~4페이지: 목록 하나를 다단으로 나눠 화면 높이에 맞춰 편다.
export function ListPage({ label, items, cols }) {
  const n = useCols(cols)
  const groups = split(sortByYear(items), n)
  return (
    <div className="about-list">
      <div className="about-list-head" style={{ display: 'flex', alignItems: 'baseline', gap: space[3] }}>
        <SectionLabel>{label}</SectionLabel>
        <span style={{ fontSize: typeToken.small.size, fontFamily: font.body, color: color.muted }}>{items.length}</span>
      </div>
      <div className="about-cols">
        {groups.map((g, c) => (
          <ul key={c}>{g.map((it, i) => <Row key={`${it.year}-${i}`} {...it} />)}</ul>
        ))}
      </div>
    </div>
  )
}
