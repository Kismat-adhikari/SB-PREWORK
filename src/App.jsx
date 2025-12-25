import { Link, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import Bus from './pages/Bus.jsx'
import MrPasa from './pages/MrPasa.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminSignup from './pages/AdminSignup.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminSetup from './pages/AdminSetup.jsx'
import { useAuth } from './auth.jsx'
import { logout } from './firebase.jsx'

function ProtectedRoute({ children, requiredRole = 'student' }) {
  const { user, profile, role, loading } = useAuth()
  if (loading) return <div style={{ padding: 24 }}>Loading...</div>
  if (!user) return <Navigate to="/login" replace />
  if (!profile) return <Navigate to="/login" replace />
  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />
  }
  return children
}

function App() {
  const { user, role, loading } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div>
      {/* Navbar for unauthenticated users */}
      {!loading && !user && (
        <header style={{ padding: 12, borderBottom: '1px solid #eee', display: 'flex', gap: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </header>
      )}
      
      {/* Navbar for authenticated students */}
      {!loading && user && role === 'student' && (
        <header style={{ padding: 12, borderBottom: '1px solid #eee', display: 'flex', gap: 16, alignItems: 'center' }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/routine">Routine</Link>
          <Link to="/assignments">Assignments</Link>
          <Link to="/grades">Grades</Link>
          <button onClick={handleLogout} style={{ marginLeft: 'auto', padding: '6px 12px', border: '1px solid #ddd', borderRadius: 6, cursor: 'pointer' }}>Logout</button>
        </header>
      )}
      
      {/* Navbar for authenticated admins */}
      {!loading && user && role === 'admin' && (
        <header style={{ padding: 12, borderBottom: '1px solid #eee', display: 'flex', gap: 16, alignItems: 'center', background: '#fef2f2' }}>
          <Link to="/admin/dashboard">Admin Dashboard</Link>
          <Link to="/admin/students">Students</Link>
          <Link to="/admin/teachers">Teachers</Link>
          <Link to="/admin/buses">Buses</Link>
          <button onClick={handleLogout} style={{ marginLeft: 'auto', padding: '6px 12px', border: '1px solid #dc2626', borderRadius: 6, cursor: 'pointer', background: '#dc2626', color: 'white' }}>Logout</button>
        </header>
      )}
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Home section="dashboard" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Home section="profile" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/routine"
            element={
              <ProtectedRoute>
                <Home section="routine" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assignments"
            element={
              <ProtectedRoute>
                <Home section="assignments" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/grades"
            element={
              <ProtectedRoute>
                <Home section="grades" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bus"
            element={
              <ProtectedRoute requiredRole="student">
                <Bus />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Mrpasa"
            element={
              <ProtectedRoute requiredRole="student">
                <MrPasa />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin/setup" element={<AdminSetup />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute requiredRole="admin">
                <div style={{ padding: 40 }}><h1>Students Management</h1><p>Coming soon...</p></div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/teachers"
            element={
              <ProtectedRoute requiredRole="admin">
                <div style={{ padding: 40 }}><h1>Teachers Management</h1><p>Coming soon...</p></div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/buses"
            element={
              <ProtectedRoute requiredRole="admin">
                <div style={{ padding: 40 }}><h1>Bus Management</h1><p>Coming soon...</p></div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
