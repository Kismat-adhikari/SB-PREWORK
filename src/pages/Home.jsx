import { useAuth } from '../auth.jsx'
import { Link } from 'react-router-dom'

export default function Home({ section = 'dashboard' }) {
  const { profile, user } = useAuth()
  const displayName = profile?.fullName?.trim() || user?.email || 'Student'

  return (
    <div style={{ maxWidth: 960, margin: '40px auto', padding: 16 }}>
      <h1 style={{ marginBottom: 8 }}>
        {section === 'dashboard' && 'Dashboard'}
        {section === 'profile' && 'Profile'}
        {section === 'routine' && 'Class Routine'}
        {section === 'assignments' && 'Assignments'}
        {section === 'grades' && 'Grades'}
      </h1>
      <p style={{ color: '#555', marginBottom: 24 }}>Welcome back, {displayName}!</p>
      
      {/* Content Sections */}
      {section === 'dashboard' && <DashboardSection displayName={displayName} />}
      {section === 'profile' && <ProfileSection profile={profile} user={user} />}
      {section === 'routine' && <RoutineSection />}
      {section === 'assignments' && <AssignmentsSection />}
      {section === 'grades' && <GradesSection />}
    </div>
  )
}

function DashboardSection({ displayName }) {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Total Assignments</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#2563eb' }}>3</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Pending</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#f59e0b' }}>2</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Average Grade</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#10b981' }}>A-</p>
        </div>
        <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb' }}>
          <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Classes Today</h3>
          <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#6366f1' }}>2</p>
        </div>
        <Link to="/bus" style={{ textDecoration: 'none' }}>
          <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb', cursor: 'pointer', transition: 'all 0.2s', ':hover': { boxShadow: '0 4px 6px rgba(0,0,0,0.1)' } }}>
            <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Bus Tracking</h3>
            <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#dc2626' }}>🚌</p>
          </div>
        </Link>
        <Link to="/Mrpasa" style={{ textDecoration: 'none' }}>
          <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8, background: '#f9fafb', cursor: 'pointer', transition: 'all 0.2s', ':hover': { boxShadow: '0 4px 6px rgba(0,0,0,0.1)' } }}>
            <h3 style={{ margin: 0, fontSize: 16, color: '#666' }}>Mr.Pasa AI</h3>
            <p style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 'bold', color: '#3b82f6' }}>🤖</p>
          </div>
        </Link>
      </div>

      {/* Today's Schedule */}
      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h2 style={{ marginBottom: 16 }}>Today's Schedule</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Mathematics</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Room 101</p>
            </div>
            <span style={{ color: '#666' }}>9:00 AM - 10:30 AM</span>
          </div>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Physics</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Lab 2</p>
            </div>
            <span style={{ color: '#666' }}>11:00 AM - 12:30 PM</span>
          </div>
        </div>
      </div>

      {/* Upcoming Assignments */}
      <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h2 style={{ marginBottom: 16 }}>Upcoming Assignments</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Math Assignment 1</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Due: Dec 30, 2025</p>
            </div>
            <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold', background: '#fff3cd', color: '#856404' }}>Pending</span>
          </div>
          <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>English Essay</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Due: Jan 5, 2026</p>
            </div>
            <span style={{ padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold', background: '#fff3cd', color: '#856404' }}>Pending</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfileSection({ profile, user }) {
  return (
    <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Profile Information</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        <div>
          <strong>Name:</strong>
          <p style={{ margin: '4px 0', color: '#555' }}>{profile?.fullName || 'N/A'}</p>
        </div>
        <div>
          <strong>Email:</strong>
          <p style={{ margin: '4px 0', color: '#555' }}>{user?.email || 'N/A'}</p>
        </div>
        <div>
          <strong>Role:</strong>
          <p style={{ margin: '4px 0', color: '#555' }}>{profile?.role || 'Student'}</p>
        </div>
        <div>
          <strong>Member Since:</strong>
          <p style={{ margin: '4px 0', color: '#555' }}>
            {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  )
}

function RoutineSection() {
  const schedule = [
    { day: 'Monday', time: '9:00 AM - 10:30 AM', subject: 'Mathematics', room: 'Room 101' },
    { day: 'Monday', time: '11:00 AM - 12:30 PM', subject: 'Physics', room: 'Lab 2' },
    { day: 'Tuesday', time: '9:00 AM - 10:30 AM', subject: 'Chemistry', room: 'Lab 1' },
    { day: 'Tuesday', time: '11:00 AM - 12:30 PM', subject: 'English', room: 'Room 203' },
    { day: 'Wednesday', time: '9:00 AM - 10:30 AM', subject: 'Computer Science', room: 'Lab 3' },
  ]

  return (
    <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Class Routine</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {schedule.map((item, idx) => (
          <div
            key={idx}
            style={{
              padding: 12,
              border: '1px solid #ddd',
              borderRadius: 6,
              display: 'grid',
              gridTemplateColumns: '100px 150px 1fr 100px',
              gap: 12,
              alignItems: 'center',
            }}
          >
            <strong style={{ color: '#2563eb' }}>{item.day}</strong>
            <span style={{ color: '#666', fontSize: 14 }}>{item.time}</span>
            <span>{item.subject}</span>
            <span style={{ color: '#888', fontSize: 14 }}>{item.room}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AssignmentsSection() {
  const assignments = [
    { title: 'Math Assignment 1', due: '2025-12-30', status: 'Pending' },
    { title: 'Physics Lab Report', due: '2025-12-28', status: 'Submitted' },
    { title: 'English Essay', due: '2026-01-05', status: 'Pending' },
  ]

  return (
    <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Assignments</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {assignments.map((item, idx) => (
          <div
            key={idx}
            style={{
              padding: 12,
              border: '1px solid #ddd',
              borderRadius: 6,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <strong>{item.title}</strong>
              <p style={{ margin: '4px 0', fontSize: 14, color: '#666' }}>Due: {item.due}</p>
            </div>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 'bold',
                background: item.status === 'Submitted' ? '#d4edda' : '#fff3cd',
                color: item.status === 'Submitted' ? '#155724' : '#856404',
              }}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function GradesSection() {
  const grades = [
    { subject: 'Mathematics', grade: 'A', score: '92%' },
    { subject: 'Physics', grade: 'B+', score: '87%' },
    { subject: 'Chemistry', grade: 'A-', score: '90%' },
    { subject: 'English', grade: 'B', score: '85%' },
    { subject: 'Computer Science', grade: 'A+', score: '95%' },
  ]

  return (
    <div style={{ padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Grades</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {grades.map((item, idx) => (
          <div
            key={idx}
            style={{
              padding: 12,
              border: '1px solid #ddd',
              borderRadius: 6,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <strong>{item.subject}</strong>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <span style={{ color: '#666' }}>{item.score}</span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 6,
                  fontWeight: 'bold',
                  background: item.grade.startsWith('A') ? '#d4edda' : '#fff3cd',
                  color: item.grade.startsWith('A') ? '#155724' : '#856404',
                }}
              >
                {item.grade}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
