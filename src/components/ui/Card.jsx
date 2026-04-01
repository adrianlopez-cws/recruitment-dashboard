export default function Card({ children, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        padding: 20,
        cursor: onClick ? 'pointer' : 'default',
        transition: onClick ? 'box-shadow 0.15s' : undefined,
        ...style,
      }}
      onMouseEnter={e => { if (onClick) e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
      onMouseLeave={e => { if (onClick) e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
    >
      {children}
    </div>
  )
}
