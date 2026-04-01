import { useState } from 'react'
import Modal from '../ui/Modal.jsx'
import Button from '../ui/Button.jsx'

const EMPTY = { title: '', description: '', requirements: '' }

export default function JobForm({ isOpen, onClose, onSubmit, initialData, clientName }) {
  const [form, setForm] = useState(initialData || EMPTY)
  const [errors, setErrors] = useState({})

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => ({ ...e, [field]: undefined }))
  }

  function validate() {
    const e = {}
    if (!form.title.trim()) e.title = 'Required'
    if (!form.description.trim()) e.description = 'Required'
    if (!form.requirements.trim()) e.requirements = 'Required'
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
    <Modal isOpen={isOpen} onClose={handleClose} title={initialData ? 'Edit Job Description' : 'Add Job Description'} width={600}>
      {clientName && (
        <div style={{ marginBottom: 16, padding: '8px 12px', background: 'var(--color-primary-light)', borderRadius: 6, fontSize: 13, color: 'var(--color-primary-dark)' }}>
          For: <strong>{clientName}</strong>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Field label="Job Title *" error={errors.title}>
            <input
              value={form.title}
              onChange={e => set('title', e.target.value)}
              style={inputStyle(errors.title)}
              placeholder="e.g. Senior React Developer"
            />
          </Field>
          <Field label="Job Description *" error={errors.description}>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              style={{ ...inputStyle(errors.description), resize: 'vertical', minHeight: 100 }}
              placeholder="Describe the role, responsibilities, and team..."
            />
          </Field>
          <Field label="Requirements *" error={errors.requirements}>
            <textarea
              value={form.requirements}
              onChange={e => set('requirements', e.target.value)}
              style={{ ...inputStyle(errors.requirements), resize: 'vertical', minHeight: 100 }}
              placeholder="List required skills, experience, and qualifications..."
            />
          </Field>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button type="submit">{initialData ? 'Save Changes' : 'Add Job Description'}</Button>
        </div>
      </form>
    </Modal>
  )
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
