import { useState } from 'react'
import { knowledgeBase } from '../../data/knowledgeBase.js'
import MatchResult from './MatchResult.jsx'
import Button from '../ui/Button.jsx'

export default function MatchingPanel({ job, onAccept }) {
  const { matchResults } = job

  // Find auto-suggested profile (highest score >= 80)
  const scores = knowledgeBase.map(p => ({ profile: p, score: matchResults[p.id]?.score ?? 0 }))
  const topScore = Math.max(...scores.map(s => s.score))
  const autoProfile = topScore >= 80 ? scores.find(s => s.score === topScore)?.profile : null

  const [selectedId, setSelectedId] = useState(autoProfile?.id ?? null)
  const [overrides, setOverrides] = useState({})

  function getDisplayScore(profileId) {
    return overrides[profileId] !== undefined ? overrides[profileId] : matchResults[profileId]?.score ?? 0
  }

  function handleAccept() {
    if (!selectedId) return
    onAccept(selectedId, getDisplayScore(selectedId))
  }

  const hasNoStrongMatch = topScore < 80

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Match Results</h3>
        <p style={{ fontSize: 13, color: 'var(--color-gray-500)' }}>
          The job description was compared against our knowledge base profiles.
          {hasNoStrongMatch
            ? ' No automatic match found — please select a profile manually.'
            : ' A strong match was found automatically.'}
        </p>
      </div>

      {hasNoStrongMatch && (
        <div
          style={{
            background: 'var(--color-amber-100)',
            color: 'var(--color-amber-700)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            fontSize: 13,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          ⚠️ No profile scored 80% or above. Please select the best match manually and confirm.
        </div>
      )}

      {knowledgeBase.map(profile => (
        <MatchResult
          key={profile.id}
          profile={profile}
          result={{
            ...matchResults[profile.id],
            score: getDisplayScore(profile.id),
          }}
          isSelected={selectedId === profile.id}
          autoSuggested={autoProfile?.id === profile.id}
          onSelect={() => setSelectedId(profile.id)}
          onScoreChange={score => setOverrides(o => ({ ...o, [profile.id]: score }))}
        />
      ))}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
        <Button
          disabled={!selectedId}
          onClick={handleAccept}
          style={{ gap: 8 }}
        >
          ✓ Accept Match &amp; Generate Report
        </Button>
      </div>
    </div>
  )
}
