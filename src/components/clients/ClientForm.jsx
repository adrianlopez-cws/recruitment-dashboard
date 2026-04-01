import { useState } from 'react'
import Modal from '../ui/Modal.jsx'
import Button from '../ui/Button.jsx'

const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-500', '500+']

const EMPTY = {
  companyName: '', industry: '', companySize: '11-50',
  location: '', address: '', contactName: '', contactEmail: '', contactPhone: '',
}

export default function ClientForm({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(initialData || EMPTY)
  const [errors, setErrors] = useState({})

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => ({ ...e, [field]: undefined }))
  }

  function validate() {
    const e = {}
    if (!form.companyName.trim()) e.companyName = 'Required'
    if (!form.industry.trim()) e.industry = 'Required'
    if (!form.contactName.trim()) e.contactName = 'Required'
    if (!form.contactEmail.trim()) e.contactEmail = 'Required'
    return e
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSubmit(form)
    setForm(EMPTY)
    setErrors({})
    onClose()
  }

  function handleClose() {
    setForm(initialData || EMPTY)
    setErrors({})
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={initialData ? 'Edit Client' : 'Add New Client'}>
      <form onSubmit={handleSubmit}>
        <Section label="Company Information">
          <Field label="Company Name *" error={errors.companyName}>
            <input value={form.companyName} onChange={e => set('companyName', e.target.value)} style={inputStyle(errors.companyName)} placeholder="Acme Corp" />
          </Field>
          <Row>
            <Field label="Industry *" error={errors.industry}>
              <input value={form.industry} onChange={e => set('industry', e.target.value)} style={inputStyle(errors.industry)} placeholder="Software & SaaS" />
            </Field>
            <Field label="Company Size">
              <select value={form.companySize} onChange={e => set('companySize', e.target.value)} style={inputStyle()}>
                {COMPANY_SIZES.map(s => <option key={s}>{s}</option>)}
              </select>
            </Field>
          </Row>
          <Field label="Location">
            <input value={form.location} onChange={e => set('location', e.target.value)} style={inputStyle()} placeholder="New York, NY" />
          </Field>
          <Field label="Address">
            <input value={form.address} onChange={e => set('address', e.target.value)} style={inputStyle()} placeholder="123 Main St, Suite 100, New York, NY 10001" />
          </Field>
        </Section>

        <Section label="Contact Person">
          <Field label="Contact Name *" error={errors.contactName}>
            <input value={form.contactName} onChange={e => set('contactName', e.target.value)} style={inputStyle(errors.contactName)} placeholder="Jane Smith" />
          </Field>
          <Row>
            <Field label="Email *" error={errors.contactEmail}>
              <input type="email" value={form.contactEmail} onChange={e => set('contactEmail', e.target.value)} style={inputStyle(errors.contactEmail)} placeholder="jane@acme.com" />
            </Field>
            <Field label="Phone">
              <input value={form.contactPhone} onChange={e => set('contactPhone', e.target.value)} style={inputStyle()} placeholder="+1 212 555 0100" />
            </Field>
          </Row>
        </Section>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button type="submit">{initialData ? 'Save Changes' : 'Add Client'}</Button>
        </div>
      </form>
    </Modal>
  )
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>{label}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>
    </div>
  )
}

function Row({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{children}</div>
}

function Field({ label, error, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-gray-700)', marginBottom: 4 }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: 11, color: 'var(--color-red-700)', marginTop: 3 }}>{error}</p>}
    </div>
  )
}

function inputStyle(error) {
  return {
    width: '100%',
    padding: '8px 10px',
    border: `1px solid ${error ? 'var(--color-red-700)' : 'var(--color-gray-300)'}`,
    borderRadius: 'var(--radius-sm)',
    outline: 'none',
    fontSize: 14,
    color: 'var(--color-gray-900)',
    background: '#fff',
  }
}
