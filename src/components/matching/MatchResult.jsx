import MatchEditor from './MatchEditor.jsx'

function scoreColor(score) {
  if (score >= 80) return '#16a34a'
  if (score >= 60) return '#d97706'
  return '#dc2626'
}

function scoreBg(score) {
  if (score >= 80) return '#dcfce7'
  if (score >= 60) return '#fef3c7'
  return '#fee2e2'
}

export default function MatchResult({ profile, result, isSelected, onSelect, onScoreChange, autoSuggested }) {
  const displayScore = result.score

  return (
    <div
      onClick={onSelect}
      style={{
        border: `2px solid ${isSelected ? 'var(--color-primary)' : autoSuggested ? '#16a34a' : 'var(--color-gray-200)'}`,
        borderRadius: 'var(--radius-md)',
        padding: '16px 18px',
        background: isSelected
          ? 'var(--color-primary-light)'
          : autoSuggested
          ? '#f0fdf4'
          : '#fff',
        cursor: 'pointer',
        transition: 'all 0.15s',
        marginBottom: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Radio */}
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-gray-300)'}`,
            background: isSelected ? 'var(--color-primary)' : '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {isSelected && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
        </div>

        {/* Profile info */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>{profile.label}</span>
            {autoSuggested && (
              <span style={{ fontSize: 11, background: '#dcfce7', color: '#15803d', padding: '1px 8px', borderRadius: 20, fontWeight: 600 }}>
                ✓ Auto-suggested
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-gray-500)' }}>{profile.summary}</div>
        </div>

        {/* Score pill */}
        <div
          style={{
            background: scoreBg(displayScore),
            color: scoreColor(displayScore),
            fontWeight: 700,
            fontSize: 18,
            padding: '4px 12px',
            borderRadius: 20,
            flexShrink: 0,
          }}
        >
          {displayScore}%
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginTop: 12, marginLeft: 30 }}>
        <div style={{ height: 6, background: 'var(--color-gray-100)', borderRadius: 3, overflow: 'hidden' }}>
          <div
            style={{
              width: `${displayScore}%`,
              height: '100%',
              background: scoreColor(displayScore),
              borderRadius: 3,
              transition: 'width 0.4s',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--color-gray-400)' }}>
            {result.hits} of {result.total} keywords matched
          </span>
          <div onClick={e => e.stopPropagation()}>
            <MatchEditor score={displayScore} onScoreChange={onScoreChange} />
          </div>
        </div>
      </div>
    </div>
  )
}
