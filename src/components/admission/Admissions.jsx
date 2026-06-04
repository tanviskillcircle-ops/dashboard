import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteAdmission } from '../../store';
import { Link } from 'react-router-dom';
import { Search, Filter, Download, Trash2, Eye, UserPlus, ChevronUp, ChevronDown } from 'lucide-react';

const STATUS_COLORS = {
  Active: 'bg-green-100 text-green-700 border border-green-200',
  Pending: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
  Cancelled: 'bg-red-100 text-red-500 border border-red-200',
};

export default function Admissions() {
  const { list } = useSelector(s => s.admissions);
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCity, setFilterCity] = useState('All');
  const [sortField, setSortField] = useState('admissionDate');
  const [sortDir, setSortDir] = useState('desc');
  const [selected, setSelected] = useState(null);

  const myAdmissions = user?.role === 'counsellor'
    ? list.filter(a => a.counsellorEmail === user.email)
    : list;

  const cities = ['All', ...new Set(list.map(a => a.city))];

  const filtered = myAdmissions
    .filter(a => {
      const q = search.toLowerCase();
      return (
        (a.studentName?.toLowerCase().includes(q) ||
         a.course?.toLowerCase().includes(q) ||
         a.phone?.includes(q) ||
         a.id?.toLowerCase().includes(q)) &&
        (filterStatus === 'All' || a.status === filterStatus) &&
        (filterCity === 'All' || a.city === filterCity)
      );
    })
    .sort((a, b) => {
      const av = a[sortField] ?? '';
      const bv = b[sortField] ?? '';
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const SortIcon = ({ field }) => (
    <span className="inline-flex flex-col ml-1 opacity-50">
      <ChevronUp className={`w-2.5 h-2.5 -mb-0.5 ${sortField === field && sortDir === 'asc' ? 'opacity-100 text-sc-yellow' : ''}`} />
      <ChevronDown className={`w-2.5 h-2.5 ${sortField === field && sortDir === 'desc' ? 'opacity-100 text-sc-yellow' : ''}`} />
    </span>
  );

  const totalFee = filtered.reduce((s, a) => s + (Number(a.courseFee) || 0), 0);

  return (
    <div className="space-y-5 animate-fade-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-sc-blue-dark">Admissions</h1>
          <p className="text-blue-400 text-sm mt-0.5">{filtered.length} records • ₹{(totalFee / 100000).toFixed(1)}L total fee</p>
        </div>
        <Link to="/new-admission" className="sc-btn-yellow flex items-center gap-2 text-sm">
          <UserPlus className="w-4 h-4" /> New Admission
        </Link>
      </div>

      {/* Filters */}
      <div className="sc-card flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
          <input
            className="sc-input pl-9"
            placeholder="Search student, course, phone, ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-300" />
          <select className="sc-input w-auto text-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            {['All', 'Active', 'Pending', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="sc-input w-auto text-sm" value={filterCity} onChange={e => setFilterCity(e.target.value)}>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button className="flex items-center gap-2 text-sm text-sc-blue font-semibold px-4 py-2 rounded-xl border-2 border-blue-100 hover:border-sc-blue transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Table */}
      <div className="sc-card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead style={{ background: 'linear-gradient(135deg, #0F2460, #1A3C8F)' }}>
              <tr>
                {[
                  { label: 'ID', field: 'id' },
                  { label: 'Student', field: 'studentName' },
                  { label: 'Course', field: 'course' },
                  { label: 'City', field: 'city' },
                  { label: 'Counsellor', field: 'counsellorName' },
                  { label: 'Fee', field: 'courseFee' },
                  { label: 'Payment', field: 'paymentMode' },
                  { label: 'Status', field: 'status' },
                  { label: 'Actions', field: null },
                ].map(col => (
                  <th
                    key={col.label}
                    onClick={() => col.field && toggleSort(col.field)}
                    className={`px-4 py-3.5 text-left text-xs font-semibold text-blue-200 uppercase tracking-wider whitespace-nowrap ${col.field ? 'cursor-pointer hover:text-white' : ''}`}
                  >
                    {col.label}
                    {col.field && <SortIcon field={col.field} />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-16 text-blue-300">
                    <div className="text-4xl mb-3">🔍</div>
                    <div className="font-semibold">No admissions found</div>
                    <div className="text-xs mt-1">Try adjusting your search or filters</div>
                  </td>
                </tr>
              ) : filtered.map((a, i) => (
                <tr key={a.id} className="hover:bg-blue-50/30 transition-colors animate-fade-slide-up" style={{ animationDelay: `${i * 0.04}s` }}>
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs font-bold text-sc-blue bg-blue-50 px-2 py-1 rounded-lg">{a.id}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg, #1A3C8F, #3A6DD8)' }}>
                        {a.studentName?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-semibold text-sc-blue-dark whitespace-nowrap">{a.studentName}</div>
                        <div className="text-[10px] text-blue-400">{a.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-sc-blue-dark text-xs max-w-[140px] leading-tight">{a.course}</div>
                    <div className="text-[10px] text-blue-400 mt-0.5">{a.batchMode}</div>
                  </td>
                  <td className="px-4 py-3.5 text-blue-600 text-xs font-medium">{a.city}</td>
                  <td className="px-4 py-3.5">
                    <div className="text-xs text-sc-blue-dark font-medium">{a.counsellorName}</div>
                    <div className="text-[10px] text-blue-400">{a.counsellorEmail}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-bold text-sc-blue-dark">₹{Number(a.courseFee).toLocaleString('en-IN')}</div>
                    {a.registrationAmount > 0 && <div className="text-[10px] text-blue-400">Reg: ₹{Number(a.registrationAmount).toLocaleString('en-IN')}</div>}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{a.paymentMode}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`badge ${STATUS_COLORS[a.status]}`}>{a.status}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSelected(selected?.id === a.id ? null : a)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-100 text-blue-400 hover:text-sc-blue transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {user?.role === 'admin' && (
                        <button
                          onClick={() => { if (confirm('Delete this admission?')) dispatch(deleteAdmission(a.id)); }}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-blue-300 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="sc-card border-l-4 border-sc-blue animate-scale-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-sc-blue-dark">Admission Details — {selected.id}</h3>
            <button onClick={() => setSelected(null)} className="text-blue-300 hover:text-sc-blue text-xl leading-none">×</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              ['Student', selected.studentName], ['Phone', selected.phone],
              ['Course', selected.course], ['City', selected.city],
              ['Batch', selected.batchMode], ['Lead Source', selected.leadGenerated || '—'],
              ['Counsellor', selected.counsellorName], ['Counsellor Email', selected.counsellorEmail],
              ['Course Fee', `₹${Number(selected.courseFee).toLocaleString('en-IN')}`],
              ['Registration', selected.registrationAmount ? `₹${Number(selected.registrationAmount).toLocaleString('en-IN')}` : '—'],
              ['Payment Mode', selected.paymentMode], ['Status', selected.status],
              ['Aadhaar', selected.aadhar || '—'], ['Reference', selected.reference || '—'],
              ['Affiliate', selected.affiliate || '—'], ['Date', selected.admissionDate],
            ].map(([k, v]) => (
              <div key={k} className="p-3 bg-blue-50/50 rounded-xl">
                <div className="text-[10px] text-blue-400 uppercase font-semibold">{k}</div>
                <div className="text-sm font-semibold text-sc-blue-dark mt-0.5 break-words">{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
