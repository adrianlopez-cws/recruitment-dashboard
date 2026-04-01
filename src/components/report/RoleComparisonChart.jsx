import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts'

function fmt(v) {
  return `$${(v / 1000).toFixed(0)}k`
}

export default function RoleComparisonChart({ roleComparison, matchedRoleLabel }) {
  return (
    <div style={{ height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={roleComparison}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
          <XAxis type="number" tickFormatter={fmt} tick={{ fontSize: 11 }} />
          <YAxis type="category" dataKey="role" tick={{ fontSize: 12 }} width={100} />
          <Tooltip formatter={v => [`$${v.toLocaleString()}`, 'Median']} />
          <Bar dataKey="median" radius={[0, 4, 4, 0]}>
            {roleComparison.map(entry => (
              <Cell
                key={entry.role}
                fill={entry.role === matchedRoleLabel ? '#3b82f6' : '#bfdbfe'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
