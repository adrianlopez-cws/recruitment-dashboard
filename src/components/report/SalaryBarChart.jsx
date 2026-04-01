import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function fmt(v) {
  return `$${(v / 1000).toFixed(0)}k`
}

export default function SalaryBarChart({ salaryRange }) {
  const data = [
    {
      name: 'Salary Range',
      Min: salaryRange.min,
      Median: salaryRange.median,
      Max: salaryRange.max,
    },
  ]

  return (
    <div style={{ height: 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 12 }} />
          <Tooltip formatter={v => [`$${v.toLocaleString()}`, '']} />
          <Legend />
          <Bar dataKey="Min" fill="#bfdbfe" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Median" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Max" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
