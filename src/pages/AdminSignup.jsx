import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signUpAdmin } from '../firebase.jsx'
import { useAuth } from '../auth.jsx'

export default function AdminSignup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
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
    setSuccess('')
    setLoading(true)

    try {
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match')
      }
      await signUpAdmin({ fullName: name, email, password })
      setSuccess('Admin account created and saved')
      navigate('/admin/dashboard')
    } catch (err) {
      const friendly = {
        'auth/email-already-in-use': 'Account already exists for this email',
        'auth/weak-password': 'Password is too weak',
      }
      setError(friendly[err?.code] || err?.message || 'Could not sign up')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 360, margin: '40px auto', padding: 16 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 16 }}>Admin Sign Up</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Full Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
            required
          />
        </label>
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
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Confirm Password</span>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat password"
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
            required
          />
        </label>
        <button type="submit" disabled={loading} style={{ padding: '10px 16px', border: '1px solid #dc2626', borderRadius: 8, background: '#dc2626', color: 'white', fontWeight: 'bold' }}>
          {loading ? 'Creating...' : 'Create Admin Account'}
        </button>
        {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
        {success && <div style={{ color: 'green', fontSize: 14 }}>{success}</div>}
        <a href="/admin/login" style={{ textAlign: 'center', color: '#dc2626' }}>Already have an account? Login</a>
      </form>
    </div>
  )
}
