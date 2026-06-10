import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store';
import { GraduationCap, LogOut, Bell } from 'lucide-react';

export default function StudentLayout({ children }) {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);

  return (
    <div className="min-h-screen bg-mesh flex flex-col">
      {/* Top bar */}
      <header className="h-16 flex items-center justify-between px-6 bg-white/90 backdrop-blur-sm border-b border-blue-50 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
            style={{ background: 'linear-gradient(135deg, #F5C518, #E0B000)' }}>
            <GraduationCap className="w-5 h-5 text-sc-blue-dark" />
          </div>
          <div>
            <div className="font-display font-bold text-sc-blue text-base leading-none">SkillCircle</div>
            <div className="text-[10px] text-yellow-600 font-semibold tracking-wider uppercase">Student Admission</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Student avatar + name */}
          <div className="hidden sm:flex items-center gap-2.5 pr-3 border-r border-blue-100">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-sc-blue-dark"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFD94D)' }}>
              {user?.avatar}
            </div>
            <div>
              <div className="text-xs font-semibold text-sc-blue-dark leading-none">{user?.name}</div>
              <div className="text-[10px] text-blue-400 mt-0.5">Student</div>
            </div>
          </div>
          <button
            onClick={() => dispatch(logout())}
            className="flex items-center gap-2 text-xs font-semibold text-red-400 hover:text-red-500 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-[11px] text-blue-300 border-t border-blue-50 bg-white/50">
        © 2024 SkillCircle • All rights reserved
      </footer>
    </div>
  );
}
