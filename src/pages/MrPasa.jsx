import { useState } from 'react'
import { useAuth } from '../auth.jsx'

export default function MrPasa() {
  const { profile } = useAuth()
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I am Mr.Pasa, your AI assistant. How can I help you today?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    const userMessage = { id: Date.now(), text: input, sender: 'user' }
    setMessages(prev => [...prev, userMessage])

    // Simulate bot response
    setTimeout(() => {
      const botMessage = { 
        id: Date.now() + 1, 
        text: 'This is a demo response. Full AI integration coming soon!', 
        sender: 'bot' 
      }
      setMessages(prev => [...prev, botMessage])
    }, 1000)

    setInput('')
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ 
        background: '#fff', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        height: '600px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '20px', 
          borderBottom: '1px solid #e5e7eb',
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          borderRadius: '12px 12px 0 0'
        }}>
          <h2 style={{ margin: 0, color: '#fff', fontSize: '24px' }}>🤖 Mr.Pasa AI Assistant</h2>
          <p style={{ margin: '5px 0 0 0', color: '#e0e7ff', fontSize: '14px' }}>
            Hi {profile?.fullName}! Ask me anything about your studies.
          </p>
        </div>

        {/* Messages Area */}
        <div style={{ 
          flex: 1, 
          padding: '20px', 
          overflowY: 'auto',
          background: '#f9fafb'
        }}>
          {messages.map(msg => (
            <div 
              key={msg.id}
              style={{ 
                marginBottom: '15px',
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start'
              }}
            >
              <div style={{
                maxWidth: '70%',
                padding: '12px 16px',
                borderRadius: '12px',
                background: msg.sender === 'user' ? '#3b82f6' : '#fff',
                color: msg.sender === 'user' ? '#fff' : '#333',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <form 
          onSubmit={handleSend}
          style={{ 
            padding: '20px', 
            borderTop: '1px solid #e5e7eb',
            background: '#fff',
            borderRadius: '0 0 12px 12px'
          }}
        >
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              style={{
                flex: 1,
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
            <button
              type="submit"
              style={{
                padding: '12px 24px',
                background: '#3b82f6',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = '#2563eb'}
              onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
