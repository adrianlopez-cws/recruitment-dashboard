import { useState } from 'react'
import PageWrapper from '../components/layout/PageWrapper.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import ClientList from '../components/clients/ClientList.jsx'
import ClientForm from '../components/clients/ClientForm.jsx'
import Button from '../components/ui/Button.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function ClientsPage() {
  const { clients, addClient } = useApp()
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)

  const filtered = clients.filter(c =>
    c.companyName.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageWrapper>
      <TopBar title="Clients" />
      <div style={{ padding: 28, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Client Companies</h2>
            <p style={{ fontSize: 13, color: 'var(--color-gray-500)', marginTop: 2 }}>
              {clients.length} client{clients.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search clients..."
              style={{
                padding: '8px 12px',
                border: '1px solid var(--color-gray-300)',
                borderRadius: 'var(--radius-md)',
                fontSize: 14,
                width: 220,
                outline: 'none',
              }}
            />
            <Button onClick={() => setShowForm(true)}>+ Add Client</Button>
          </div>
        </div>

        <ClientList clients={filtered} />
      </div>

      <ClientForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={addClient}
      />
    </PageWrapper>
  )
}
