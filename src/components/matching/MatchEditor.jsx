import { useState } from 'react'

export default function MatchEditor({ score, onScoreChange }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(score)

  function handleBlur() {
    const clamped = Math.max(0, Math.min(100, parseInt(value) || 0))
    setValue(clamped)
    onScoreChange(clamped)
    setEditing(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleBlur()
    if (e.key === 'Escape') { setValue(score); setEditing(false) }
  }

  if (editing) {
    return (
      <input
        type="number"
        value={value}
        min={0}
        max={100}
        autoFocus
        onChange={e => setValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKey}
        style={{
          width: 60,
          padding: '3px 6px',
          border: '1px solid var(--color-primary)',
          borderRadius: 4,
          fontSize: 13,
          fontWeight: 600,
          textAlign: 'center',
          outline: 'none',
        }}
      />
    )
  }

  return (
    <button
      onClick={() => { setValue(score); setEditing(true) }}
      title="Edit match score"
      style={{
        background: 'none',
        border: '1px dashed var(--color-gray-300)',
        borderRadius: 4,
        padding: '3px 8px',
        fontSize: 12,
        color: 'var(--color-gray-500)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
      }}
    >
      ✏️ Edit %
    </button>
  )
}
