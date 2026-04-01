import { useState } from 'react'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import JobList from '../components/jobs/JobList.jsx'
import { useApp } from '../context/AppContext.jsx'

const STATUSES = ['All', 'Draft', 'Pending Analysis', 'Matched', 'Report Ready']

export default function JobsPage() {
  const { jobs, clients } = useApp()
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = statusFilter === 'All' ? jobs : jobs.filter(j => j.status === statusFilter)
  const sorted = [...filtered].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  return (
    <PageWrapper>
      <TopBar title="Job Descriptions" />
      <div style={{ padding: 28, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>All Job Descriptions</h2>
            <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginTop: 2 }}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>
          {/* Status filter tabs */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {STATUSES.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: '1px solid',
                  borderColor: statusFilter === s ? 'var(--color-primary)' : 'var(--color-gray-300)',
                  background: statusFilter === s ? 'var(--color-primary)' : '#fff',
                  color: statusFilter === s ? '#fff' : 'var(--color-gray-600)',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {s}
                <span style={{ marginLeft: 5, opacity: 0.75 }}>
                  ({s === 'All' ? jobs.length : jobs.filter(j => j.status === s).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        <JobList jobs={sorted} clients={clients} emptyMessage={`No job descriptions with status "${statusFilter}".`} />
      </div>
    </PageWrapper>
  )
}
