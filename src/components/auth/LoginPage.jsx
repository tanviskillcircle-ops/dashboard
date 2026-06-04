import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../../store';
import { MOCK_USERS } from '../../data';
import { Eye, EyeOff, GraduationCap, Shield, Users } from 'lucide-react';

export default function LoginPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const user = MOCK_USERS.find(u => u.email === form.email && u.password === form.password);
    if (user) {
      dispatch(login(user));
    } else {
      setError('Invalid credentials. Please try again.');
    }
    setLoading(false);
  };

  const quickLogin = (user) => {
    setForm({ email: user.email, password: user.password });
    setSelectedRole(user.role);
  };

  return (
    <div className="min-h-screen flex overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0F2460 40%, #1A3C8F 100%)' }}>
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 animate-float" style={{ background: 'radial-gradient(circle, #F5C518, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 animate-float" style={{ background: 'radial-gradient(circle, #3A6DD8, transparent 70%)', animationDelay: '-3s' }} />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Orbit rings */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-yellow-400/10 animate-spin-slow" />
        <div className="absolute top-32 right-32 w-40 h-40 rounded-full border border-yellow-400/15" style={{ animation: 'spin-slow 12s linear infinite reverse' }} />
      </div>

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center p-16 relative z-10">
        <div className="animate-fade-slide-up">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl" style={{ background: 'linear-gradient(135deg, #F5C518, #E0B000)' }}>
              <GraduationCap className="w-8 h-8 text-sc-blue-dark" />
            </div>
            <div>
              <div className="text-white font-display text-2xl font-bold tracking-tight">SkillCircle</div>
              <div className="text-yellow-400 text-xs font-medium tracking-widest uppercase">Admission Portal</div>
            </div>
          </div>

          <h1 className="text-5xl font-display font-bold text-white leading-tight mb-6">
            Empower Every<br/>
            <span className="text-gradient-gold">Student Journey</span>
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed mb-12 max-w-md">
            A unified platform for counsellors and admins to manage admissions, track leads, and help students find their path.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { val: '12K+', label: 'Students Enrolled' },
              { val: '98%', label: 'Placement Rate' },
              { val: '50+', label: 'Partner Companies' },
            ].map((s, i) => (
              <div key={i} className="text-center animate-fade-slide-up" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <div className="text-3xl font-display font-bold text-sc-yellow">{s.val}</div>
                <div className="text-blue-300 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md animate-scale-in">
          <div className="rounded-3xl p-8 shadow-2xl" style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)' }}>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="lg:hidden flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#F5C518' }}>
                  <GraduationCap className="w-6 h-6 text-sc-blue-dark" />
                </div>
                <span className="font-display font-bold text-sc-blue text-xl">SkillCircle</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-sc-blue-dark">Welcome Back</h2>
              <p className="text-blue-400 text-sm mt-1">Sign in to your portal account</p>
            </div>

            {/* Quick Login Pills */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Quick Login As</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Admin', user: MOCK_USERS[0], icon: Shield, desc: 'Full access' },
                  { label: 'Counsellor', user: MOCK_USERS[1], icon: Users, desc: 'Lead management' },
                ].map(({ label, user, icon: Icon, desc }) => (
                  <button
                    key={label}
                    onClick={() => quickLogin(user)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left ${selectedRole === user.role ? 'border-sc-blue bg-blue-50' : 'border-blue-100 hover:border-sc-blue-light hover:bg-blue-50/50'}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${selectedRole === user.role ? 'bg-sc-blue' : 'bg-blue-100'}`}>
                      <Icon className={`w-4 h-4 ${selectedRole === user.role ? 'text-white' : 'text-sc-blue'}`} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-sc-blue-dark">{label}</div>
                      <div className="text-[10px] text-blue-400">{desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-blue-100" />
              <span className="text-xs text-blue-300 font-medium">or enter credentials</span>
              <div className="flex-1 h-px bg-blue-100" />
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="sc-label">Email Address</label>
                <input
                  type="email"
                  className="sc-input"
                  placeholder="you@skillcircle.in"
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
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-sc-blue">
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
                className="w-full sc-btn-primary py-4 text-base relative overflow-hidden"
                style={{ background: loading ? '#93C5FD' : 'linear-gradient(135deg, #1A3C8F, #2550B8)' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Signing in...
                  </span>
                ) : 'Sign In to Portal'}
              </button>
            </form>

            <p className="text-center text-xs text-blue-300 mt-6">
              🔒 Secured by SkillCircle • Internal Portal v2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
