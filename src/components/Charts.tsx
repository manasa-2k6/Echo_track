import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Category } from '../types'

const COLORS = ['#225c4b', '#69a98f', '#e0a85a', '#8c725e', '#b5c99a']
export function FootprintDonut({ totals }: { totals: Record<Category, number> }) {
  const data = Object.entries(totals).map(([name, value]) => ({ name, value }))
  const total = data.reduce((s, d) => s + d.value, 0)
  return <div className="donut-layout"><div className="chart-box" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" innerRadius={62} outerRadius={88} paddingAngle={3} stroke="none">{data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}</Pie><Tooltip formatter={(v) => `${v} kg CO₂e`} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{total.toFixed(0)}</strong><span>kg CO₂e</span></div></div><div className="legend" aria-label={`Footprint breakdown: ${data.map(d => `${d.name} ${d.value} kilograms CO2 equivalent`).join(', ')}`}>{data.map((d, i) => <div key={d.name}><i style={{ background: COLORS[i] }} /><span>{d.name}</span><strong>{total ? Math.round(d.value / total * 100) : 0}%</strong></div>)}</div></div>
}
const trend = [{ day: 'Mon', value: 13 }, { day: 'Tue', value: 11 }, { day: 'Wed', value: 14 }, { day: 'Thu', value: 9 }, { day: 'Fri', value: 10 }, { day: 'Sat', value: 7 }, { day: 'Sun', value: 8 }]
export function TrendChart() { return <div className="trend-chart" role="img" aria-label="Weekly emissions trend declined from 13 kilograms Monday to 8 kilograms Sunday"><ResponsiveContainer width="100%" height="100%"><LineChart data={trend} margin={{ left: -28, right: 12 }}><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#7a817d', fontSize: 12 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#7a817d', fontSize: 11 }} /><Tooltip formatter={(v) => `${v} kg CO₂e`} /><Line type="monotone" dataKey="value" stroke="#2c725c" strokeWidth={3} dot={{ fill: '#fff', stroke: '#2c725c', strokeWidth: 2, r: 4 }} /></LineChart></ResponsiveContainer></div> }
