const STEPS = ['Draft', 'Pending Analysis', 'Matched', 'Report Ready']

export default function StatusTimeline({ status }) {
  const currentIdx = STEPS.indexOf(status)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, margin: '20px 0' }}>
      {STEPS.map((step, i) => {
        const isDone = i < currentIdx
        const isCurrent = i === currentIdx
        return (
          <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                  background: isDone
                    ? 'var(--color-primary)'
                    : isCurrent
                    ? 'var(--color-primary-light)'
                    : 'var(--color-gray-100)',
                  color: isDone
                    ? '#fff'
                    : isCurrent
                    ? 'var(--color-primary)'
                    : 'var(--color-gray-400)',
                  border: isCurrent ? '2px solid var(--color-primary)' : '2px solid transparent',
                  flexShrink: 0,
                }}
              >
                {isDone ? '✓' : i + 1}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 11,
                  fontWeight: isCurrent ? 600 : 400,
                  color: isCurrent ? 'var(--color-primary-dark)' : isDone ? 'var(--color-gray-600)' : 'var(--color-gray-400)',
                  whiteSpace: 'nowrap',
                  textAlign: 'center',
                }}
              >
                {step}
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: isDone ? 'var(--color-primary)' : 'var(--color-gray-200)',
                  margin: '-16px 4px 0',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
