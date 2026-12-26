import { X, Mail, AtSign } from 'lucide-react'
import { color, type as typeToken, space, layout, font, ios } from '../../tokens.js'
import { profile } from '../../data/profile.js'
import { useLayer } from '../../lib/useLayer.js'
import IconButton from '../ui/IconButton.jsx'

// GitHub 공식 마크. lucide에 브랜드 아이콘이 없어 직접 그린다.
function GitHubMark({ size = 18, ...p }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" {...p}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

const DUR = 350
const PANEL_MAX = '440px'

export default function ContactLayer({ open, onClose }) {
  const { mounted, shown, reduced, ref } = useLayer({ open, onClose, dur: DUR })
  if (!mounted) return null

  const { email, github, instagram } = profile.contacts
  const githubId = github.split('/').filter(Boolean).pop()
  const ITEMS = [
    { icon: Mail, label: '이메일', href: `mailto:${email}`, text: email },
    { icon: GitHubMark, label: 'GitHub', href: github, text: `GitHub @${githubId}` },
    {
      icon: AtSign,
      label: 'Instagram',
      href: instagram ? `https://www.instagram.com/${instagram}/` : null,
      text: instagram ? `Instagram @${instagram}` : 'Instagram 준비 중',
    },
  ]

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Contact"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        backgroundColor: color.overlay.base,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `0 clamp(${ios.margin}, 5vw, ${layout.pagePadX.xl}) ${ios.tabBar.space}`,
        opacity: shown ? 1 : 0,
        transition: reduced ? 'none' : `opacity ${DUR}ms ease`,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: PANEL_MAX,
          backgroundColor: color.ink,
          border: `1px solid ${color.line}`,
          borderRadius: layout.radius.card,
          padding: `${space[8]} ${space[8]} ${space[10]}`,
          transform: reduced ? 'none' : shown ? 'translateY(0px)' : `translateY(${space[6]})`,
          transition: reduced ? 'none' : `transform ${DUR}ms ${ios.sheetEase}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: space[8] }}>
          <span style={{ fontSize: typeToken.label.size, fontWeight: typeToken.label.weight, fontFamily: font.body, letterSpacing: typeToken.label.ls, color: color.accent }}>
            CONTACT
          </span>
          <IconButton label="닫기" onClick={onClose} bordered={false} data-autofocus>
            <X size={18} aria-hidden="true" />
          </IconButton>
        </div>

        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: space[2] }}>
          {ITEMS.map(({ icon: Icon, label, href, text }) => {
            const inner = (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: space[3], minHeight: layout.touch, fontSize: typeToken.body.size, fontFamily: font.body, color: href ? color.paper : color.muted }}>
                <Icon size={18} aria-hidden="true" />
                <span>{text}</span>
              </span>
            )
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="hover:opacity-70"
                    style={{ textDecoration: 'none', display: 'inline-flex', borderRadius: layout.radius.sm }}
                  >
                    {inner}
                  </a>
                ) : inner}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
