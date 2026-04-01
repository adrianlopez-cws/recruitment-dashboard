import { useNavigate } from 'react-router-dom'
import Card from '../ui/Card.jsx'

export default function ClientList({ clients }) {
  const navigate = useNavigate()

  if (!clients.length) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-gray-400)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🏢</div>
        <p style={{ fontSize: 15 }}>No clients yet. Add your first client to get started.</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
      {clients.map(client => (
        <Card key={client.id} onClick={() => navigate(`/clients/${client.id}`)}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 18,
                flexShrink: 0,
              }}
            >
              {client.companyName.charAt(0)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-gray-900)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {client.companyName}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-gray-500)' }}>{client.industry}</div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <InfoRow icon="📍" text={client.location} />
            <InfoRow icon="👤" text={client.contactName} />
            <InfoRow icon="✉️" text={client.contactEmail} />
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--color-gray-100)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-gray-400)' }}>
            <span>{client.companySize} employees</span>
            <span>Since {client.createdAt}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function InfoRow({ icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-gray-600)', overflow: 'hidden' }}>
      <span style={{ fontSize: 13, flexShrink: 0 }}>{icon}</span>
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{text}</span>
    </div>
  )
}
