import { useAuth } from '../auth.jsx'

export default function AdminDashboard() {
  const { profile, user } = useAuth()
  const displayName = profile?.fullName?.trim() || user?.email || 'Admin'

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: 16 }}>
      <h1 style={{ marginBottom: 8 }}>Admin Dashboard</h1>
      <p style={{ color: '#555', marginBottom: 24 }}>Welcome, {displayName}!</p>
      
      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Total Students</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#2563eb' }}>124</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Total Teachers</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#10b981' }}>18</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Active Classes</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#f59e0b' }}>12</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Buses</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#dc2626' }}>8</p>
        </div>
      </div>

      {/* Recent Students */}
      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8, marginBottom: 20 }}>
        <h2 style={{ marginBottom: 16 }}>Recent Students</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'grid', gridTemplateColumns: '1fr 200px 100px', gap: 12, alignItems: 'center' }}>
            <div>
              <strong>John Doe</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>john.doe@student.com</p>
            </div>
            <span style={{ color: '#666' }}>Grade 10</span>
            <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold', background: '#d4edda', color: '#155724', textAlign: 'center' }}>Active</span>
          </div>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'grid', gridTemplateColumns: '1fr 200px 100px', gap: 12, alignItems: 'center' }}>
            <div>
              <strong>Jane Smith</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>jane.smith@student.com</p>
            </div>
            <span style={{ color: '#666' }}>Grade 11</span>
            <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold', background: '#d4edda', color: '#155724', textAlign: 'center' }}>Active</span>
          </div>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'grid', gridTemplateColumns: '1fr 200px 100px', gap: 12, alignItems: 'center' }}>
            <div>
              <strong>Mike Johnson</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>mike.j@student.com</p>
            </div>
            <span style={{ color: '#666' }}>Grade 9</span>
            <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold', background: '#d4edda', color: '#155724', textAlign: 'center' }}>Active</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h2 style={{ marginBottom: 16 }}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <button style={{ padding: '12px 16px', border: '1px solid #2563eb', borderRadius: 8, background: '#2563eb', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
            Add Student
          </button>
          <button style={{ padding: '12px 16px', border: '1px solid #10b981', borderRadius: 8, background: '#10b981', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
            Add Teacher
          </button>
          <button style={{ padding: '12px 16px', border: '1px solid #f59e0b', borderRadius: 8, background: '#f59e0b', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
            Manage Classes
          </button>
          <button style={{ padding: '12px 16px', border: '1px solid #dc2626', borderRadius: 8, background: '#dc2626', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
            Track Buses
          </button>
        </div>
      </div>
    </div>
  )
}
