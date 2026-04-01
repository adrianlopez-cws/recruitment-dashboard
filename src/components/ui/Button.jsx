const VARIANTS = {
  primary: {
    background: 'var(--color-primary)',
    color: '#fff',
    border: 'none',
  },
  secondary: {
    background: '#fff',
    color: 'var(--color-gray-700)',
    border: '1px solid var(--color-gray-300)',
  },
  danger: {
    background: '#fff',
    color: 'var(--color-red-700)',
    border: '1px solid var(--color-red-700)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-primary)',
    border: 'none',
  },
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  onClick,
  type = 'button',
  style,
}) {
  const v = VARIANTS[variant] || VARIANTS.primary
  const padding = size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px'
  const fontSize = size === 'sm' ? 12 : 14

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding,
        fontSize,
        fontWeight: 500,
        borderRadius: 'var(--radius-md)',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled || loading ? 0.6 : 1,
        transition: 'opacity 0.15s, background 0.15s',
        lineHeight: 1.4,
        ...v,
        ...style,
      }}
    >
      {loading ? '...' : children}
    </button>
  )
}
