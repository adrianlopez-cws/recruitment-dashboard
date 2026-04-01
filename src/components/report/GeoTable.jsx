function fmt(v) {
  return `$${v.toLocaleString()}`
}

const TH = { padding: '10px 14px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#4b5563', borderBottom: '2px solid #e5e7eb', background: '#f9fafb' }
const TD = { padding: '9px 14px', fontSize: 13, borderBottom: '1px solid #f3f4f6' }

export default function GeoTable({ geoBreakdown }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
        <thead>
          <tr>
            <th style={TH}>Region</th>
            <th style={{ ...TH, textAlign: 'right' }}>Min</th>
            <th style={{ ...TH, textAlign: 'right', color: '#1d4ed8' }}>Median</th>
            <th style={{ ...TH, textAlign: 'right' }}>Max</th>
          </tr>
        </thead>
        <tbody>
          {geoBreakdown.map((row, i) => (
            <tr key={row.region} style={{ background: i % 2 === 0 ? '#fff' : '#f9fafb' }}>
              <td style={TD}>{row.region}</td>
              <td style={{ ...TD, textAlign: 'right', color: '#6b7280' }}>{fmt(row.min)}</td>
              <td style={{ ...TD, textAlign: 'right', fontWeight: 700, color: '#1d4ed8' }}>{fmt(row.median)}</td>
              <td style={{ ...TD, textAlign: 'right', color: '#6b7280' }}>{fmt(row.max)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
