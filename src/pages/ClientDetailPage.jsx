import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import JobList from '../components/jobs/JobList.jsx'
import JobForm from '../components/jobs/JobForm.jsx'
import ClientForm from '../components/clients/ClientForm.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function ClientDetailPage() {
  const { clientId } = useParams()
  const navigate = useNavigate()
  const { clients, jobs, updateClient, addJob } = useApp()

  const client = clients.find(c => c.id === clientId)
  const clientJobs = jobs.filter(j => j.clientId === clientId)

  const [showJobForm, setShowJobForm] = useState(false)
  const [showEditClient, setShowEditClient] = useState(false)

  if (!client) {
    return (
      <PageWrapper>
        <TopBar title="Client Not Found" />
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-gray-400)' }}>
          <p>This client does not exist.</p>
          <Button variant="ghost" onClick={() => navigate('/clients')} style={{ marginTop: 12 }}>← Back to Clients</Button>
        </div>
      </PageWrapper>
    )
  }

  const breadcrumbs = [
    { label: 'Clients', href: '/clients', onClick: () => navigate('/clients') },
    { label: client.companyName },
  ]

  return (
    <PageWrapper>
      <TopBar breadcrumbs={breadcrumbs} />
      <div style={{ padding: 28, flex: 1 }}>
        {/* Client Info Card */}
        <Card style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 22 }}>
                {client.companyName.charAt(0)}
              </div>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{client.companyName}</h2>
                <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginTop: 2 }}>{client.industry} · {client.companySize} employees</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setShowEditClient(true)}>✏️ Edit</Button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
            <InfoItem label="Address" value={client.address} />
            <InfoItem label="Location" value={client.location} />
            <InfoItem label="Contact" value={client.contactName} />
            <InfoItem label="Email" value={client.contactEmail} />
            <InfoItem label="Phone" value={client.contactPhone} />
            <InfoItem label="Client Since" value={client.createdAt} />
          </div>
        </Card>

        {/* Job Descriptions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600 }}>Job Descriptions</h3>
            <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginTop: 2 }}>{clientJobs.length} position{clientJobs.length !== 1 ? 's' : ''}</p>
          </div>
          <Button onClick={() => setShowJobForm(true)}>+ Add Job Description</Button>
        </div>

        <JobList jobs={clientJobs} clients={[client]} emptyMessage="No job descriptions for this client yet." />
      </div>

      <JobForm
        isOpen={showJobForm}
        onClose={() => setShowJobForm(false)}
        onSubmit={data => addJob({ ...data, clientId })}
        clientName={client.companyName}
      />

      <ClientForm
        isOpen={showEditClient}
        onClose={() => setShowEditClient(false)}
        onSubmit={data => updateClient(clientId, data)}
        initialData={client}
      />
    </PageWrapper>
  )
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-gray-400)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>{label}</p>
      <p style={{ fontSize: 13, color: 'var(--color-gray-700)' }}>{value || '—'}</p>
    </div>
  )
}
