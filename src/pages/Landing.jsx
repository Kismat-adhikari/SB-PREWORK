export default function Landing() {
  return (
    <div style={{ maxWidth: 640, margin: '40px auto', padding: 16, textAlign: 'center' }}>
      <h1 style={{ marginBottom: 8 }}>Welcome</h1>
      <p style={{ color: '#555', marginBottom: 24 }}>
        This is a super simple landing page.
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <a href="/login" style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8 }}>Login</a>
        <a href="/signup" style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 8 }}>Sign Up</a>
      </div>
    </div>
  );
}
