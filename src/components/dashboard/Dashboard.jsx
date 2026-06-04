import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Users, TrendingUp, DollarSign, BookOpen, UserPlus,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle, XCircle
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const monthlyData = [
  { month: 'Oct', admissions: 38, revenue: 1620000 },
  { month: 'Nov', admissions: 52, revenue: 2340000 },
  { month: 'Dec', admissions: 45, revenue: 2025000 },
  { month: 'Jan', admissions: 61, revenue: 2745000 },
  { month: 'Feb', admissions: 73, revenue: 3285000 },
  { month: 'Mar', admissions: 88, revenue: 3960000 },
];

const courseDistribution = [
  { name: 'Full Stack', value: 32, color: '#1A3C8F' },
  { name: 'Data Science', value: 24, color: '#F5C518' },
  { name: 'UI/UX', value: 18, color: '#3A6DD8' },
  { name: 'DevOps', value: 14, color: '#2550B8' },
  { name: 'Others', value: 12, color: '#FFD94D' },
];

const leadSourceData = [
  { source: 'Website', count: 42 },
  { source: 'Social Media', count: 35 },
  { source: 'YouTube', count: 28 },
  { source: 'Referral', count: 22 },
  { source: 'Walk-in', count: 15 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white rounded-xl shadow-xl border border-blue-50 p-3 text-xs">
        <p className="font-bold text-sc-blue-dark mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-semibold">{p.name === 'revenue' ? `₹${(p.value / 100000).toFixed(1)}L` : p.value}</span></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useSelector(s => s.auth);
  const { list: admissions } = useSelector(s => s.admissions);

  const activeCount = admissions.filter(a => a.status === 'Active').length;
  const pendingCount = admissions.filter(a => a.status === 'Pending').length;
  const totalRevenue = admissions.reduce((sum, a) => sum + (a.courseFee || 0), 0);

  const recentAdmissions = admissions.slice(0, 5);

  const statusColors = {
    Active: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Cancelled: 'bg-red-100 text-red-600',
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-blue-400 text-sm font-medium">{greeting()}, {user?.name?.split(' ')[0]} 👋</p>
          <h1 className="text-2xl font-display font-bold text-sc-blue-dark mt-0.5">
            {user?.role === 'admin' ? 'Command Center' : 'My Dashboard'}
          </h1>
          <p className="text-blue-400 text-sm mt-1">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
        <Link to="/new-admission" className="sc-btn-yellow flex items-center gap-2 text-sm">
          <UserPlus className="w-4 h-4" />
          New Admission
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Admissions', value: admissions.length, icon: Users,
            change: '+12%', up: true, color: '#1A3C8F', bg: '#EEF2FF'
          },
          {
            label: 'Active Students', value: activeCount, icon: CheckCircle,
            change: '+8%', up: true, color: '#16A34A', bg: '#F0FDF4'
          },
          {
            label: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign,
            change: '+20%', up: true, color: '#D97706', bg: '#FFFBEB'
          },
          {
            label: 'Pending', value: pendingCount, icon: Clock,
            change: '-3%', up: false, color: '#DC2626', bg: '#FFF1F0'
          },
        ].map((stat, i) => (
          <div key={i} className="stat-card animate-fade-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${stat.up ? 'text-green-500' : 'text-red-400'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-display font-bold text-sc-blue-dark">{stat.value}</div>
              <div className="text-xs text-blue-400 mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Area Chart */}
        <div className="sc-card lg:col-span-2 animate-fade-slide-up delay-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-sc-blue-dark">Admission Trend</h3>
              <p className="text-xs text-blue-400 mt-0.5">Last 6 months performance</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs text-blue-400">
                <span className="w-2 h-2 rounded-full bg-sc-blue" />Admissions
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A3C8F" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#1A3C8F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="admissions" stroke="#1A3C8F" strokeWidth={2.5} fill="url(#blueGrad)" dot={{ fill: '#1A3C8F', r: 4 }} activeDot={{ r: 6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="sc-card animate-fade-slide-up delay-300">
          <h3 className="font-display font-bold text-sc-blue-dark mb-1">Course Mix</h3>
          <p className="text-xs text-blue-400 mb-3">By enrollment count</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={courseDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {courseDistribution.map((c, i) => (
                  <Cell key={i} fill={c.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {courseDistribution.map((c, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                  <span className="text-blue-600">{c.name}</span>
                </div>
                <span className="font-semibold text-sc-blue-dark">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Lead Sources */}
        <div className="sc-card animate-fade-slide-up delay-300">
          <h3 className="font-display font-bold text-sc-blue-dark mb-4">Lead Sources</h3>
          <div className="space-y-3">
            {leadSourceData.map((item, i) => {
              const pct = Math.round((item.count / 42) * 100);
              return (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-blue-600 font-medium">{item.source}</span>
                    <span className="text-sc-blue-dark font-bold">{item.count}</span>
                  </div>
                  <div className="h-2 bg-blue-50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full progress-bar-inner"
                      style={{
                        width: `${pct}%`,
                        background: i % 2 === 0 ? '#1A3C8F' : '#F5C518'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Admissions */}
        <div className="sc-card lg:col-span-2 animate-fade-slide-up delay-400">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-sc-blue-dark">Recent Admissions</h3>
            <Link to="/admissions" className="text-xs text-sc-blue font-semibold hover:underline">View All →</Link>
          </div>
          <div className="space-y-3">
            {recentAdmissions.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50/50 transition-colors">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg, #1A3C8F, #3A6DD8)' }}>
                  {a.studentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-sc-blue-dark truncate">{a.studentName}</div>
                  <div className="text-xs text-blue-400 truncate">{a.course} · {a.city}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`badge ${statusColors[a.status]}`}>{a.status}</span>
                  <div className="text-xs text-blue-400 mt-1">₹{(a.courseFee / 1000).toFixed(0)}K</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
