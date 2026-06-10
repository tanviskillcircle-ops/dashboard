import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './components/auth/LoginPage';
import Layout from './components/shared/Layout';
import StudentLayout from './components/shared/StudentLayout';
import Dashboard from './components/dashboard/Dashboard';
import Admissions from './components/admission/Admissions';
import NewAdmission from './components/admission/NewAdmission';
import StudentAdmission from './components/admission/StudentAdmission';
import Courses from './components/courses/Courses';
import Analytics from './components/dashboard/Analytics';

function ProtectedRoute({ children, adminOnly }) {
  const { isAuthenticated, role } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (adminOnly && role !== 'admin') return <Navigate to="/" />;
  return children;
}

function StudentRoute({ children }) {
  const { isAuthenticated, role } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role !== 'student') return <Navigate to="/" />;
  return children;
}

function RootRedirect() {
  const { isAuthenticated, role } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role === 'student') return <Navigate to="/student" />;
  return null; // will render dashboard below
}

export default function App() {
  const { isAuthenticated, role } = useSelector(s => s.auth);

  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={
            !isAuthenticated
              ? <LoginPage />
              : role === 'student'
                ? <Navigate to="/student" />
                : <Navigate to="/" />
          }
        />

        {/* Student Portal — standalone, no sidebar */}
        <Route
          path="/student"
          element={
            <StudentRoute>
              <StudentLayout>
                <StudentAdmission />
              </StudentLayout>
            </StudentRoute>
          }
        />

        {/* Staff Portal — with sidebar */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="new-admission" element={<NewAdmission />} />
          <Route path="courses" element={<Courses />} />
          <Route path="analytics" element={
            <ProtectedRoute adminOnly><Analytics /></ProtectedRoute>
          } />
        </Route>

        <Route path="*" element={
          isAuthenticated
            ? role === 'student'
              ? <Navigate to="/student" />
              : <Navigate to="/" />
            : <Navigate to="/login" />
        } />
      </Routes>
    </BrowserRouter>
  );
}
