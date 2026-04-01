import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/',        label: 'Dashboard',         icon: '▤' },
  { to: '/clients', label: 'Clients',            icon: '🏢' },
  { to: '/jobs',    label: 'Job Descriptions',   icon: '📋' },
]

export default function Sidebar() {
  return (
    <aside
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 'var(--sidebar-width)',
        height: '100vh',
        background: '#fff',
        borderRight: '1px solid var(--color-gray-200)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Brand */}
      <div
        style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid var(--color-gray-100)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: 16,
              flexShrink: 0,
            }}
          >
            T
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-gray-900)' }}>TalentMatch</div>
            <div style={{ fontSize: 11, color: 'var(--color-gray-400)' }}>Recruitment Portal</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 10px', flex: 1 }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: 'var(--color-gray-400)', letterSpacing: 1, padding: '4px 10px 8px', textTransform: 'uppercase' }}>
          Main Menu
        </p>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 10px',
              borderRadius: 'var(--radius-md)',
              marginBottom: 2,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--color-primary-dark)' : 'var(--color-gray-600)',
              background: isActive ? 'var(--color-primary-light)' : 'transparent',
              borderLeft: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
              transition: 'all 0.15s',
              fontSize: 14,
            })}
          >
            <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '12px 20px', borderTop: '1px solid var(--color-gray-100)' }}>
        <div style={{ fontSize: 11, color: 'var(--color-gray-400)' }}>© 2026 TalentMatch</div>
      </div>
    </aside>
  )
}
