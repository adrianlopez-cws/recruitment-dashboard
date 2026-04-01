import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import StatusTimeline from '../components/jobs/StatusTimeline.jsx'
import MatchingPanel from '../components/matching/MatchingPanel.jsx'
import JobForm from '../components/jobs/JobForm.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function JobDetailPage() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { jobs, clients, computeMatching, acceptMatch, updateJob } = useApp()

  const job = jobs.find(j => j.id === jobId)
  const client = job ? clients.find(c => c.id === job.clientId) : null

  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showEdit, setShowEdit] = useState(false)

  if (!job) {
    return (
      <PageWrapper>
        <TopBar title="Job Not Found" />
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-gray-400)' }}>
          <p>This job description does not exist.</p>
          <Button variant="ghost" onClick={() => navigate('/jobs')} style={{ marginTop: 12 }}>← Back to Jobs</Button>
        </div>
      </PageWrapper>
    )
  }

  const breadcrumbs = [
    { label: 'Clients', href: '/clients', onClick: () => navigate('/clients') },
    client ? { label: client.companyName, href: `/clients/${client.id}`, onClick: () => navigate(`/clients/${client.id}`) } : null,
    { label: job.title },
  ].filter(Boolean)

  function handleSubmitForAnalysis() {
    updateJob(jobId, { status: 'Pending Analysis' })
    setIsAnalyzing(true)
    setTimeout(() => {
      computeMatching(jobId)
      setIsAnalyzing(false)
    }, 1800)
  }

  function handleAccept(profileId, finalScore) {
    acceptMatch(jobId, profileId, finalScore)
  }

  return (
    <PageWrapper>
      <TopBar breadcrumbs={breadcrumbs} />
      <div style={{ padding: 28, flex: 1, maxWidth: 860 }}>
        {/* Header */}
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{job.title}</h2>
                <Badge status={job.status} />
              </div>
              {client && (
                <p style={{ fontSize: 13, color: 'var(--color-gray-500)' }}>
                  {client.companyName} · {client.location}
                </p>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {job.status === 'Draft' && (
                <Button variant="secondary" size="sm" onClick={() => setShowEdit(true)}>✏️ Edit</Button>
              )}
              {job.status === 'Report Ready' && (
                <Button onClick={() => navigate(`/jobs/${jobId}/report`)}>📊 View Report</Button>
              )}
            </div>
          </div>

          <StatusTimeline status={isAnalyzing ? 'Pending Analysis' : job.status} />
        </Card>

        {/* Job Details */}
        <Card style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: 'var(--color-gray-700)' }}>Description</h3>
          <p style={{ fontSize: 14, color: 'var(--color-gray-600)', lineHeight: 1.7, marginBottom: 16, whiteSpace: 'pre-wrap' }}>{job.description}</p>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: 'var(--color-gray-700)' }}>Requirements</h3>
          <p style={{ fontSize: 14, color: 'var(--color-gray-600)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{job.requirements}</p>
        </Card>

        {/* Action panels based on status */}
        {job.status === 'Draft' && (
          <Card style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Ready for Analysis?</h3>
            <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginBottom: 20 }}>
              Submit this job description to match it against our knowledge base profiles and generate a compensation report.
            </p>
            <Button onClick={handleSubmitForAnalysis} size="lg">Submit for AI Analysis</Button>
          </Card>
        )}

        {(isAnalyzing || job.status === 'Pending Analysis') && (
          <Card style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 40, marginBottom: 16, animation: 'spin 1s linear infinite' }}>⚙️</div>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Analyzing Job Description...</h3>
            <p style={{ fontSize: 13, color: 'var(--color-gray-400)' }}>Matching against knowledge base profiles. Please wait.</p>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </Card>
        )}

        {!isAnalyzing && job.status === 'Matched' && (
          <Card>
            <MatchingPanel job={job} onAccept={handleAccept} />
          </Card>
        )}

        {!isAnalyzing && job.status === 'Report Ready' && (
          <Card style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>✅</div>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Compensation Report Ready</h3>
            <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginBottom: 20 }}>
              The analysis is complete. View the full compensation report below.
            </p>
            <Button onClick={() => navigate(`/jobs/${jobId}/report`)} size="lg">📊 View Compensation Report</Button>
          </Card>
        )}
      </div>

      <JobForm
        isOpen={showEdit}
        onClose={() => setShowEdit(false)}
        onSubmit={data => updateJob(jobId, data)}
        initialData={job}
        clientName={client?.companyName}
      />
    </PageWrapper>
  )
}
