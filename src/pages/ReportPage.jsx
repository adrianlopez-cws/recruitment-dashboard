import { useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import ReportView from '../components/report/ReportView.jsx'
import Button from '../components/ui/Button.jsx'
import { useApp } from '../context/AppContext.jsx'
import { exportReportPDF } from '../utils/pdfExport.js'

export default function ReportPage() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { jobs, clients } = useApp()
  const reportRef = useRef(null)
  const [isExporting, setIsExporting] = useState(false)

  const job = jobs.find(j => j.id === jobId)
  const client = job ? clients.find(c => c.id === job.clientId) : null

  if (!job || job.status !== 'Report Ready') {
    return (
      <PageWrapper>
        <TopBar title="Report Not Available" />
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-gray-400)' }}>
          <p>No report is available for this job description.</p>
          <Button variant="ghost" onClick={() => navigate('/jobs')} style={{ marginTop: 12 }}>← Back to Jobs</Button>
        </div>
      </PageWrapper>
    )
  }

  const breadcrumbs = [
    { label: 'Jobs', href: '/jobs', onClick: () => navigate('/jobs') },
    { label: job.title, href: `/jobs/${jobId}`, onClick: () => navigate(`/jobs/${jobId}`) },
    { label: 'Compensation Report' },
  ]

  async function handleExport() {
    setIsExporting(true)
    try {
      const filename = `CompensationReport_${(client?.companyName || 'Report').replace(/\s+/g, '_')}.pdf`
      await exportReportPDF(reportRef, filename)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <PageWrapper>
      <TopBar breadcrumbs={breadcrumbs} />
      <div style={{ padding: 28, flex: 1 }}>
        {/* Actions bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <Button variant="secondary" onClick={() => navigate(`/jobs/${jobId}`)}>← Back to Job</Button>
          <Button onClick={handleExport} loading={isExporting} disabled={isExporting}>
            {isExporting ? 'Generating PDF...' : '⬇ Export PDF'}
          </Button>
        </div>

        {/* Report card wrapper */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <ReportView ref={reportRef} job={job} client={client} />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
