export default function TopBar({ title, breadcrumbs }) {
  return (
    <div
      style={{
        height: 56,
        background: '#fff',
        borderBottom: '1px solid var(--color-gray-200)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 28px',
        gap: 8,
        flexShrink: 0,
      }}
    >
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {i > 0 && <span style={{ color: 'var(--color-gray-400)' }}>/</span>}
              {crumb.href ? (
                <a
                  href={crumb.href}
                  style={{ color: 'var(--color-primary)', fontWeight: 500 }}
                  onClick={e => { e.preventDefault(); crumb.onClick?.() }}
                >
                  {crumb.label}
                </a>
              ) : (
                <span style={{ color: 'var(--color-gray-600)', fontWeight: i === breadcrumbs.length - 1 ? 600 : 400 }}>
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </div>
      ) : (
        <h1 style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-gray-900)' }}>{title}</h1>
      )}
    </div>
  )
}
