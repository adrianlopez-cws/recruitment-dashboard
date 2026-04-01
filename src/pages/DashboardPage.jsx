import { useNavigate } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Badge from '../components/ui/Badge.jsx'
import { useApp } from '../context/AppContext.jsx'

const STATUSES = ['Draft', 'Pending Analysis', 'Matched', 'Report Ready']

export default function DashboardPage() {
  const { clients, jobs } = useApp()
  const navigate = useNavigate()

  const countByStatus = status => jobs.filter(j => j.status === status).length
  const recentJobs = [...jobs].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6)

  return (
    <PageWrapper>
      <TopBar title="Dashboard" />
      <div style={{ padding: 28, flex: 1 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
          <StatCard label="Total Clients" value={clients.length} icon="🏢" color="#3b82f6" />
          <StatCard label="Total Job Descriptions" value={jobs.length} icon="📋" color="#6366f1" />
          <StatCard label="Draft" value={countByStatus('Draft')} icon="✏️" color="#6b7280" />
          <StatCard label="Pending Analysis" value={countByStatus('Pending Analysis')} icon="🔍" color="#d97706" />
          <StatCard label="Matched" value={countByStatus('Matched')} icon="🎯" color="#3b82f6" />
          <StatCard label="Report Ready" value={countByStatus('Report Ready')} icon="✅" color="#16a34a" />
        </div>

        {/* Recent Activity */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600 }}>Recent Activity</h2>
            <button
              onClick={() => navigate('/jobs')}
              style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}
            >
              View all →
            </button>
          </div>
          {recentJobs.length === 0 ? (
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--color-gray-400)' }}>No job descriptions yet.</div>
          ) : (
            recentJobs.map((job, i) => {
              const client = clients.find(c => c.id === job.clientId)
              return (
                <div
                  key={job.id}
                  onClick={() => navigate(`/jobs/${job.id}`)}
                  style={{
                    padding: '12px 20px',
                    borderBottom: i < recentJobs.length - 1 ? '1px solid var(--color-gray-100)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    cursor: 'pointer',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-gray-50)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {job.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-gray-500)', marginTop: 2 }}>
                      {client?.companyName} · Updated {job.updatedAt}
                    </div>
                  </div>
                  <Badge status={job.status} />
                </div>
              )
            })
          )}
        </div>
      </div>
    </PageWrapper>
  )
}
