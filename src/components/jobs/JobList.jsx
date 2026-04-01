import { useNavigate } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'

export default function JobList({ jobs, clients, emptyMessage = 'No job descriptions yet.' }) {
  const navigate = useNavigate()

  if (!jobs.length) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-gray-400)' }}>
        <div style={{ fontSize: 36, marginBottom: 10 }}>📋</div>
        <p style={{ fontSize: 14 }}>{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {jobs.map(job => {
        const client = clients?.find(c => c.id === job.clientId)
        return (
          <div
            key={job.id}
            onClick={() => navigate(`/jobs/${job.id}`)}
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--color-gray-200)',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              cursor: 'pointer',
              transition: 'box-shadow 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'var(--color-gray-100)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              📄
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-gray-900)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {job.title}
              </div>
              {client && (
                <div style={{ fontSize: 12, color: 'var(--color-gray-500)' }}>{client.companyName}</div>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
              <Badge status={job.status} />
              <span style={{ fontSize: 12, color: 'var(--color-gray-400)' }}>{job.updatedAt}</span>
              <span style={{ color: 'var(--color-gray-300)' }}>›</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
