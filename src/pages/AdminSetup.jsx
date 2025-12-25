import { useState } from 'react'
import { auth } from '../firebase.jsx'
import { getDatabase, ref, set } from 'firebase/database'

export default function AdminSetup() {
  const [email, setEmail] = useState('admin@school.com')
  const [uid, setUid] = useState('')
  const [name, setName] = useState('System Administrator')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSetup = async () => {
    setMessage('')
    setError('')
    
    if (!uid.trim()) {
      setError('Please enter the UID from Firebase Authentication')
      return
    }

    try {
      const db = getDatabase()
      const adminRef = ref(db, `admins/${uid.trim()}`)
      
      await set(adminRef, {
        uid: uid.trim(),
        email: email.trim(),
        fullName: name.trim(),
        role: 'admin',
        createdAt: new Date().toISOString(),
      })
      
      setMessage('✅ Admin account created successfully in Realtime Database!')
    } catch (err) {
      setError(err?.message || 'Failed to create admin account')
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 20 }}>
      <h1>Admin Account Setup</h1>
      <p style={{ color: '#666', marginBottom: 24 }}>
        First, create the admin user in Firebase Authentication, then paste the UID here to add the admin profile to the database.
      </p>
      
      <div style={{ padding: 20, background: '#f9fafb', borderRadius: 8, marginBottom: 24 }}>
        <h3>Step 1: Create Auth User</h3>
        <ol style={{ color: '#666', lineHeight: 1.8 }}>
          <li>Go to Firebase Console → Authentication → Users</li>
          <li>Click "Add User"</li>
          <li>Email: <code>admin@school.com</code></li>
          <li>Password: <code>Admin@123</code> (or your choice)</li>
          <li>Click "Add User"</li>
          <li><strong>Copy the UID</strong> from the created user</li>
        </ol>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        <h3>Step 2: Add to Database</h3>
        
        <label style={{ display: 'grid', gap: 6 }}>
          <strong>User UID (from Firebase Auth):</strong>
          <input
            type="text"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            placeholder="Paste UID here"
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8, fontFamily: 'monospace' }}
          />
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <strong>Email:</strong>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
          />
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <strong>Full Name:</strong>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: 10, border: '1px solid #ddd', borderRadius: 8 }}
          />
        </label>

        <button
          onClick={handleSetup}
          style={{
            padding: '12px 20px',
            background: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Create Admin Profile in Database
        </button>

        {message && (
          <div style={{ padding: 12, background: '#d4edda', color: '#155724', borderRadius: 8 }}>
            {message}
          </div>
        )}
        
        {error && (
          <div style={{ padding: 12, background: '#f8d7da', color: '#721c24', borderRadius: 8 }}>
            {error}
          </div>
        )}
      </div>

      {message && (
        <div style={{ marginTop: 24, padding: 16, background: '#fff3cd', borderRadius: 8 }}>
          <h3>Next Steps:</h3>
          <ol style={{ color: '#856404', lineHeight: 1.8 }}>
            <li>Go to <a href="/admin/login" style={{ color: '#dc2626' }}>/admin/login</a></li>
            <li>Login with: <code>{email}</code></li>
            <li>You'll see the Admin Dashboard</li>
          </ol>
        </div>
      )}
    </div>
  )
}
