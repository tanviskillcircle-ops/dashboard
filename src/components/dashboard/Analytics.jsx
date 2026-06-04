import { useSelector } from 'react-redux';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { TrendingUp, Award, MapPin, Calendar } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="bg-white rounded-xl shadow-xl border border-blue-50 p-3 text-xs">
      <p className="font-bold text-sc-blue-dark mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <strong>{typeof p.value === 'number' && p.value > 1000 ? `₹${(p.value/1000).toFixed(0)}K` : p.value}</strong></p>)}
    </div>
  );
  return null;
};

export default function Analytics() {
  const { list } = useSelector(s => s.admissions);

  const cityData = Object.entries(list.reduce((acc, a) => {
    acc[a.city] = (acc[a.city] || 0) + 1;
    return acc;
  }, {})).map(([city, count]) => ({ city, count })).sort((a, b) => b.count - a.count);

  const counsellorData = Object.entries(list.reduce((acc, a) => {
    const name = a.counsellorName?.split(' ')[0] || 'Unknown';
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {})).map(([name, count]) => ({ name, count }));

  const revenueBySource = [
    { source: 'Website', revenue: 1850000, leads: 42 },
    { source: 'Social', revenue: 1350000, leads: 35 },
    { source: 'YouTube', revenue: 980000, leads: 28 },
    { source: 'Referral', revenue: 750000, leads: 22 },
    { source: 'Walk-in', revenue: 420000, leads: 15 },
  ];

  const paymentModeData = Object.entries(list.reduce((acc, a) => {
    acc[a.paymentMode] = (acc[a.paymentMode] || 0) + 1;
    return acc;
  }, {})).map(([mode, count]) => ({ mode, count }));

  const COLORS = ['#1A3C8F', '#F5C518', '#3A6DD8', '#FFD94D', '#2550B8', '#E0B000'];

  const conversionRate = Math.round((list.filter(a => a.status === 'Active').length / list.length) * 100);
  const avgFee = Math.round(list.reduce((s, a) => s + Number(a.courseFee || 0), 0) / list.length);

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div>
        <h1 className="text-2xl font-display font-bold text-sc-blue-dark">Analytics</h1>
        <p className="text-blue-400 text-sm mt-0.5">Deep insights into admissions, revenue and performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Conversion Rate', value: `${conversionRate}%`, icon: TrendingUp, color: '#1A3C8F', bg: '#EEF2FF', sub: 'Active/Total' },
          { label: 'Avg Course Fee', value: `₹${(avgFee/1000).toFixed(1)}K`, icon: Award, color: '#D97706', bg: '#FFFBEB', sub: 'Per student' },
          { label: 'Top City', value: cityData[0]?.city || '—', icon: MapPin, color: '#16A34A', bg: '#F0FDF4', sub: `${cityData[0]?.count} admissions` },
          { label: 'This Month', value: '88', icon: Calendar, color: '#7C3AED', bg: '#F5F3FF', sub: '+20% vs last' },
        ].map((k, i) => (
          <div key={i} className="stat-card animate-fade-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: k.bg }}>
              <k.icon className="w-5 h-5" style={{ color: k.color }} />
            </div>
            <div className="text-2xl font-display font-bold text-sc-blue-dark">{k.value}</div>
            <div className="text-xs font-semibold text-sc-blue-dark">{k.label}</div>
            <div className="text-[10px] text-blue-400">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="sc-card animate-fade-slide-up delay-200">
          <h3 className="font-display font-bold text-sc-blue-dark mb-1">Admissions by City</h3>
          <p className="text-xs text-blue-400 mb-4">Geographic distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cityData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="city" type="category" tick={{ fontSize: 11, fill: '#1A3C8F' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} name="Admissions">
                {cityData.map((_, i) => <Cell key={i} fill={i % 2 === 0 ? '#1A3C8F' : '#F5C518'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="sc-card animate-fade-slide-up delay-300">
          <h3 className="font-display font-bold text-sc-blue-dark mb-1">Revenue by Lead Source</h3>
          <p className="text-xs text-blue-400 mb-4">Revenue generated per channel</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueBySource}>
              <XAxis dataKey="source" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/100000).toFixed(0)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#1A3C8F" radius={[6, 6, 0, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="sc-card animate-fade-slide-up delay-300">
          <h3 className="font-display font-bold text-sc-blue-dark mb-1">Payment Modes</h3>
          <p className="text-xs text-blue-400 mb-3">Breakdown by method</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={paymentModeData} dataKey="count" nameKey="mode" cx="50%" cy="50%" outerRadius={65} paddingAngle={3}>
                {paymentModeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [v, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {paymentModeData.map((p, i) => (
              <div key={p.mode} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-blue-600">{p.mode}</span>
                </div>
                <span className="font-bold text-sc-blue-dark">{p.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sc-card lg:col-span-2 animate-fade-slide-up delay-400">
          <h3 className="font-display font-bold text-sc-blue-dark mb-1">Counsellor Performance</h3>
          <p className="text-xs text-blue-400 mb-4">Admissions closed per counsellor</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={counsellorData}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#F5C518" radius={[6, 6, 0, 0]} name="Admissions" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
