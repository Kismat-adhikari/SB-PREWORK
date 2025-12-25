import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInStudent, getStudentProfile, getAdminProfile, logout } from '../firebase.jsx'
import { useAuth } from '../auth.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { user, profile, role } = useAuth()

  // Redirect if already logged in
  useEffect(() => {
    if (user && profile && role) {
      const destination = role === 'admin' ? '/admin/dashboard' : '/dashboard'
      navigate(destination, { replace: true })
    }
  }, [user, profile, role, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await signInStudent({ email, password })
      
      // Check if user is a student
      const studentProfile = await getStudentProfile(user.uid)
      if (studentProfile) {
        navigate('/dashboard')
        return
      }
      
      // Check if user is an admin
      const adminProfile = await getAdminProfile(user.uid)
      if (adminProfile) {
        navigate('/admin/dashboard')
        return
      }
      
      // No profile found - sign out
      await logout()
      throw new Error('No account profile found. Please sign up.')
    } catch (err) {
      const friendly = {
        'auth/invalid-credential': 'Email or password is incorrect',
        'auth/user-not-found': 'Account not found',
        'auth/wrong-password': 'Email or password is incorrect',
      }
      setError(friendly[err?.code] || err?.message || 'Could not sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 360, margin: '40px auto', padding: 16 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 16 }}>Login</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
            required
          />
        </label>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
            required
          />
        </label>
        <button type="submit" disabled={loading} style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8 }}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
        <a href="/signup" style={{ textAlign: 'center', color: '#2563eb' }}>Need an account? Sign up</a>
      </form>
    </div>
  )
}
