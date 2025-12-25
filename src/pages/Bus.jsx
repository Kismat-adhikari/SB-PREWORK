import { useAuth } from '../auth.jsx'

export default function Bus() {
  const { profile } = useAuth()

  return (
    <div style={{ maxWidth: 960, margin: '40px auto', padding: 16 }}>
      <h1 style={{ marginBottom: 8 }}>Bus Tracking</h1>
      <p style={{ color: '#555', marginBottom: 24 }}>Track your school bus in real-time</p>
      
      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8, marginBottom: 20 }}>
        <h2 style={{ marginBottom: 16 }}>Your Bus Route</h2>
        <div style={{ padding: 16, background: '#f9fafb', borderRadius: 8 }}>
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <strong>Bus Number:</strong>
              <p style={{ margin: '4px 0', color: '#555' }}>Bus #12</p>
            </div>
            <div>
              <strong>Driver:</strong>
              <p style={{ margin: '4px 0', color: '#555' }}>John Smith</p>
            </div>
            <div>
              <strong>Route:</strong>
              <p style={{ margin: '4px 0', color: '#555' }}>Route A - Downtown → School</p>
            </div>
            <div>
              <strong>Current Status:</strong>
              <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 14, fontWeight: 'bold', background: '#d4edda', color: '#155724' }}>
                On Time
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h2 style={{ marginBottom: 16 }}>Schedule</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Morning Pickup</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Your Stop: Main Street</p>
            </div>
            <span style={{ color: '#2563eb', fontWeight: 'bold' }}>7:30 AM</span>
          </div>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Afternoon Drop-off</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Your Stop: Main Street</p>
            </div>
            <span style={{ color: '#2563eb', fontWeight: 'bold' }}>3:45 PM</span>
          </div>
        </div>
      </div>
    </div>
  )
}
