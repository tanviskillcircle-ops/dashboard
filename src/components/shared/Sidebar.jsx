import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store';
import {
  LayoutDashboard, UserPlus, BookOpen, Users, BarChart3,
  LogOut, GraduationCap, ChevronRight, Settings, Bell
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'counsellor'] },
  { path: '/admissions', label: 'Admissions', icon: Users, roles: ['admin', 'counsellor'] },
  { path: '/new-admission', label: 'New Admission', icon: UserPlus, roles: ['admin', 'counsellor'] },
  { path: '/courses', label: 'Courses', icon: BookOpen, roles: ['admin', 'counsellor'] },
  { path: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['admin'] },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { list } = useSelector(s => s.admissions);

  const filteredNav = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <aside
      className="flex flex-col h-full transition-all duration-300 relative"
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #0F2460 50%, #1A3C8F 100%)' }}
    >
      {/* Logo */}
      <div className="p-5 flex items-center gap-3 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #F5C518, #E0B000)' }}>
          <GraduationCap className="w-6 h-6 text-sc-blue-dark" />
        </div>
        {!collapsed && (
          <div className="animate-fade-slide-up">
            <div className="text-white font-display font-bold text-lg leading-none">SkillCircle</div>
            <div className="text-yellow-400 text-[10px] font-medium tracking-widest uppercase mt-0.5">Admission Portal</div>
          </div>
        )}
      </div>

      {/* User Badge */}
      {!collapsed && (
        <div className="mx-4 mt-4 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-sc-blue-dark flex-shrink-0" style={{ background: 'linear-gradient(135deg, #F5C518, #FFD94D)' }}>
              {user?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">{user?.name}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-[10px] text-blue-300 capitalize">{user?.role}</span>
              </div>
            </div>
            <Bell className="w-4 h-4 text-blue-400 flex-shrink-0" />
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {!collapsed && <div className="px-3 py-2 text-[10px] font-semibold text-blue-500 uppercase tracking-widest">Menu</div>}
        {filteredNav.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`sidebar-link ${isActive ? 'active' : 'text-blue-300'}`}
              title={collapsed ? label : ''}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-sc-blue-dark' : ''}`} />
              {!collapsed && (
                <span className="flex-1">{label}</span>
              )}
              {!collapsed && path === '/admissions' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: isActive ? 'rgba(26,60,143,0.2)' : 'rgba(245,197,24,0.2)', color: isActive ? '#0F2460' : '#F5C518' }}>
                  {list.length}
                </span>
              )}
              {!collapsed && !isActive && <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <button className="sidebar-link w-full text-blue-300">
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          onClick={() => dispatch(logout())}
          className="sidebar-link w-full text-red-400 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-sc-yellow text-sc-blue-dark flex items-center justify-center shadow-md hover:scale-110 transition-transform z-50"
      >
        <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
      </button>
    </aside>
  );
}
