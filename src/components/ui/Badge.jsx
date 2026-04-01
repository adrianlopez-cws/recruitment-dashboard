const STATUS_STYLES = {
  'Draft':            { background: '#f3f4f6', color: '#374151' },
  'Pending Analysis': { background: '#fef3c7', color: '#92400e' },
  'Matched':          { background: '#dbeafe', color: '#1e40af' },
  'Report Ready':     { background: '#d1fae5', color: '#065f46' },
}

export default function Badge({ status, style }) {
  const s = STATUS_STYLES[status] || { background: '#f3f4f6', color: '#374151' }
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 0.2,
        whiteSpace: 'nowrap',
        ...s,
        ...style,
      }}
    >
      {status}
    </span>
  )
}
