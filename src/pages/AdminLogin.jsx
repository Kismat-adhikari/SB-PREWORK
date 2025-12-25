import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInAdmin, getAdminProfile, logout } from '../firebase.jsx'
import { useAuth } from '../auth.jsx'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { user, profile, role } = useAuth()

  // Redirect if already logged in as admin
  useEffect(() => {
    if (user && profile && role === 'admin') {
      navigate('/admin/dashboard', { replace: true })
    }
  }, [user, profile, role, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await signInAdmin({ email, password })
      const profile = await getAdminProfile(user.uid)
      if (!profile) {
        // Sign out immediately if no admin record exists
        await logout()
        throw new Error('Admin record not found for this account')
      }
      navigate('/admin/dashboard')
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
      <h2 style={{ textAlign: 'center', marginBottom: 16 }}>Admin Login</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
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
          {loading ? 'Signing in...' : 'Sign in as Admin'}
        </button>
        {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
        <a href="/admin/signup" style={{ textAlign: 'center', color: '#dc2626' }}>Need an admin account? Sign up</a>
      </form>
    </div>
  )
}
