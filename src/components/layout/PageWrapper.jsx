import Sidebar from './Sidebar.jsx'

export default function PageWrapper({ children }) {
  return (
    <>
      <Sidebar />
      <div
        style={{
          marginLeft: 'var(--sidebar-width)',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: 'var(--color-gray-50)',
        }}
      >
        {children}
      </div>
    </>
  )
}
