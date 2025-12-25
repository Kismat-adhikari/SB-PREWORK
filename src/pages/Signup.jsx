import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signUpStudent } from '../firebase.jsx'
import { useAuth } from '../auth.jsx'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { user, profile } = useAuth()

  // Redirect if already logged in
  useEffect(() => {
    if (user && profile) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, profile, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match')
      }
      await signUpStudent({ fullName: name, email, password })
      setSuccess('Account created and saved under students')
      navigate('/dashboard')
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
      <h2 style={{ textAlign: 'center', marginBottom: 16 }}>Sign Up</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <span>Name</span>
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
          <button type="submit" disabled={loading} style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8 }}>
          {loading ? 'Creating...' : 'Create account'}
        </button>
        {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
        {success && <div style={{ color: 'green', fontSize: 14 }}>{success}</div>}
        <a href="/login" style={{ textAlign: 'center', color: '#2563eb' }}>Already have an account? Login</a>
      </form>
    </div>
  )
}
