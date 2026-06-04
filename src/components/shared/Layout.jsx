import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../shared/Sidebar';
import { Bell, Search, Menu } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useSelector(s => s.auth);

  return (
    <div className="flex h-screen overflow-hidden bg-mesh">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative z-50 lg:z-auto h-full transition-all duration-300 flex-shrink-0
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${collapsed ? 'w-16' : 'w-64'}
      `}>
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-6 bg-white/80 backdrop-blur-sm border-b border-blue-50 flex-shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="w-5 h-5 text-sc-blue" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
              <input
                className="pl-9 pr-4 py-2 text-sm bg-blue-50 border-0 rounded-xl text-sc-blue-dark placeholder:text-blue-300 focus:outline-none focus:ring-2 focus:ring-sc-blue-light w-60"
                placeholder="Quick search..."
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-blue-50 transition-colors">
              <Bell className="w-5 h-5 text-blue-400" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sc-yellow rounded-full border border-white" />
            </button>
            <div className="flex items-center gap-2.5 pl-3 border-l border-blue-100">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-sc-blue-dark" style={{ background: 'linear-gradient(135deg, #F5C518, #FFD94D)' }}>
                {user?.avatar}
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-sc-blue-dark leading-none">{user?.name?.split(' ')[0]}</div>
                <div className="text-[10px] text-blue-400 capitalize mt-0.5">{user?.role}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
