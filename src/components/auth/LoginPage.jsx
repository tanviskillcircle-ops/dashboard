import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../../store';
import { MOCK_USERS } from '../../data';
import { Eye, EyeOff, GraduationCap, Shield, Users, BookOpen } from 'lucide-react';

const ROLE_TABS = [
  {
    key: 'staff',
    label: 'Staff Login',
    icon: Shield,
    accent: '#1A3C8F',
    accentLight: '#EEF2FF',
    desc: 'Admin & Counsellors',
    placeholder: 'you@skillcircle.in',
  },
  {
    key: 'student',
    label: 'Student Login',
    icon: BookOpen,
    accent: '#D97706',
    accentLight: '#FFFBEB',
    desc: 'Enroll in a course',
    placeholder: 'you@gmail.com',
  },
];

const QUICK_LOGINS = {
  staff: [
    { label: 'Admin', user: MOCK_USERS[0], icon: Shield, desc: 'Full access' },
    { label: 'Counsellor', user: MOCK_USERS[1], icon: Users, desc: 'Lead management' },
  ],
  student: [
    { label: 'Rohan Verma', user: MOCK_USERS[3], icon: BookOpen, desc: 'Demo student' },
    { label: 'Ananya Singh', user: MOCK_USERS[4], icon: BookOpen, desc: 'Demo student' },
  ],
};

export default function LoginPage() {
  const dispatch = useDispatch();
  const [tab, setTab] = useState('staff');
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedQuick, setSelectedQuick] = useState(null);

  const activeTab = ROLE_TABS.find(t => t.key === tab);

  const handleTabSwitch = (key) => {
    setTab(key);
    setForm({ email: '', password: '' });
    setError('');
    setSelectedQuick(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const user = MOCK_USERS.find(u => u.email === form.email && u.password === form.password);
    if (user) {
      // Prevent staff credentials used in student tab and vice versa
      const isStaffRole = user.role === 'admin' || user.role === 'counsellor';
      if (tab === 'staff' && !isStaffRole) {
        setError('Use the Student Login tab for student accounts.');
        setLoading(false);
        return;
      }
      if (tab === 'student' && user.role !== 'student') {
        setError('Use the Staff Login tab for admin/counsellor accounts.');
        setLoading(false);
        return;
      }
      dispatch(login(user));
    } else {
      setError('Invalid credentials. Please try again.');
    }
    setLoading(false);
  };

  const quickLogin = (user) => {
    setForm({ email: user.email, password: user.password });
    setSelectedQuick(user.id);
  };

  return (
    <div
      className="min-h-screen flex overflow-hidden relative"
      style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0F2460 45%, #1A3C8F 100%)' }}
    >
      {/* Animated BG */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-80 h-80 rounded-full opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/6 w-60 h-60 rounded-full opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #3A6DD8, transparent 70%)', animationDelay: '-3s' }} />
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="absolute top-16 right-16 w-72 h-72 rounded-full border border-yellow-400/10 animate-spin-slow" />
        <div className="absolute top-28 right-28 w-44 h-44 rounded-full border border-yellow-400/15"
          style={{ animation: 'spin-slow 14s linear infinite reverse' }} />
      </div>

      {/* Left Branding Panel */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center p-16 relative z-10">
        <div className="animate-fade-slide-up max-w-md">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #F5C518, #E0B000)' }}>
              <GraduationCap className="w-8 h-8 text-sc-blue-dark" />
            </div>
            <div>
              <div className="text-white font-display text-2xl font-bold tracking-tight">SkillCircle</div>
              <div className="text-yellow-400 text-xs font-medium tracking-widest uppercase">Admission Portal</div>
            </div>
          </div>

          <h1 className="text-5xl font-display font-bold text-white leading-tight mb-6">
            Your Future<br/>
            <span className="text-gradient-gold">Starts Here.</span>
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed mb-12">
            Whether you're a student taking the first step, or a counsellor guiding the journey — this is your portal.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {[
              { val: '12K+', label: 'Students' },
              { val: '98%', label: 'Placement' },
              { val: '50+', label: 'Partners' },
            ].map((s, i) => (
              <div key={i} className="text-center animate-fade-slide-up" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <div className="text-3xl font-display font-bold text-sc-yellow">{s.val}</div>
                <div className="text-blue-300 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md animate-scale-in">
          <div className="rounded-3xl p-8 shadow-2xl" style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)' }}>

            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#F5C518' }}>
                <GraduationCap className="w-6 h-6 text-sc-blue-dark" />
              </div>
              <span className="font-display font-bold text-sc-blue text-xl">SkillCircle</span>
            </div>

            {/* Role Tab Switcher */}
            <div className="flex rounded-2xl p-1 mb-8" style={{ background: '#F4F6FC' }}>
              {ROLE_TABS.map(t => (
                <button
                  key={t.key}
                  onClick={() => handleTabSwitch(t.key)}
                  className="flex-1 flex flex-col items-center gap-1 py-3 px-2 rounded-xl transition-all duration-300 text-center"
                  style={tab === t.key ? {
                    background: 'white',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                    color: t.accent,
                  } : { color: '#94A3B8' }}
                >
                  <t.icon className="w-5 h-5" />
                  <span className="text-xs font-bold">{t.label}</span>
                  <span className="text-[10px] opacity-70 hidden sm:block">{t.desc}</span>
                </button>
              ))}
            </div>

            {/* Animated tab accent bar */}
            <div className="h-1 rounded-full mb-6 transition-all duration-500"
              style={{ background: `linear-gradient(90deg, ${activeTab.accent}, ${activeTab.accent}88)` }} />

            <div className="text-center mb-6">
              <h2 className="text-xl font-display font-bold text-sc-blue-dark">
                {tab === 'student' ? 'Welcome, Future Learner!' : 'Welcome Back'}
              </h2>
              <p className="text-blue-400 text-xs mt-1">
                {tab === 'student'
                  ? 'Sign in to complete your admission process'
                  : 'Sign in to manage admissions & students'}
              </p>
            </div>

            {/* Quick Login */}
            <div className="mb-5">
              <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider mb-2">
                Quick Demo Login
              </p>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_LOGINS[tab].map(({ label, user, icon: Icon, desc }) => (
                  <button
                    key={user.id}
                    onClick={() => quickLogin(user)}
                    className="flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all duration-200 text-left"
                    style={selectedQuick === user.id
                      ? { borderColor: activeTab.accent, background: activeTab.accentLight }
                      : { borderColor: '#EEF2FF' }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{ background: selectedQuick === user.id ? activeTab.accent : '#EEF2FF' }}>
                      <Icon className="w-4 h-4" style={{ color: selectedQuick === user.id ? 'white' : activeTab.accent }} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-sc-blue-dark leading-none">{label}</div>
                      <div className="text-[10px] text-blue-400 mt-0.5">{desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-blue-100" />
              <span className="text-[10px] text-blue-300 font-medium">or enter manually</span>
              <div className="flex-1 h-px bg-blue-100" />
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="sc-label">
                  {tab === 'student' ? 'Your Email' : 'Work Email'}
                </label>
                <input
                  type="email"
                  className="sc-input"
                  placeholder={activeTab.placeholder}
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="sc-label">Password</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    className="sc-input pr-12"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-sc-blue"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
                  <span>⚠️</span> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background: loading
                    ? '#93C5FD'
                    : tab === 'student'
                      ? 'linear-gradient(135deg, #D97706, #F59E0B)'
                      : 'linear-gradient(135deg, #1A3C8F, #2550B8)',
                  color: 'white',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Signing in...
                  </span>
                ) : tab === 'student' ? 'Start My Admission →' : 'Sign In to Portal'}
              </button>
            </form>

            <p className="text-center text-[10px] text-blue-300 mt-5">
              🔒 Secured by SkillCircle • Internal Portal v2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
