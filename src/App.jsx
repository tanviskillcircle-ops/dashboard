import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginPage from './components/auth/LoginPage';
import Layout from './components/shared/Layout';
import Dashboard from './components/dashboard/Dashboard';
import Admissions from './components/admission/Admissions';
import NewAdmission from './components/admission/NewAdmission';
import Courses from './components/courses/Courses';
import Analytics from './components/dashboard/Analytics';

function ProtectedRoute({ children, adminOnly }) {
  const { isAuthenticated, role } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (adminOnly && role !== 'admin') return <Navigate to="/" />;
  return children;
}

export default function App() {
  const { isAuthenticated } = useSelector(s => s.auth);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="new-admission" element={<NewAdmission />} />
          <Route path="courses" element={<Courses />} />
          <Route path="analytics" element={<ProtectedRoute adminOnly><Analytics /></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
