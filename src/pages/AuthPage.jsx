import { useState } from 'react'
import { db } from '../utils/db.js'
import { uid } from '../utils/helpers.js'
import { s } from '../styles/shared.js'

export default function AuthPage({ mode, setMode, onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'guest' })
  const [error, setError] = useState('')
  const isLogin = mode === 'login'

  const handle = () => {
    setError('')
    const users = db.users()
    if (isLogin) {
      const found = users.find(u => u.email === form.email && u.password === form.password)
      if (!found) return setError('Invalid email or password.')
      onLogin(found)
    } else {
      if (!form.name || !form.email || !form.password) return setError('All fields are required.')
      if (users.find(u => u.email === form.email)) return setError('Email already registered.')
      const newUser = {
        id: uid(), name: form.name, email: form.email, password: form.password,
        role: form.role, avatar: form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
        joined: new Date().toISOString().split('T')[0], bio: '',
      }
      db.saveUsers([...users, newUser])
      onLogin(newUser)
    }
  }

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="fade-in" style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', padding: 48, width: '100%', maxWidth: 420 }}>
        <h2 style={{ marginBottom: 8 }}>{isLogin ? 'Welcome back' : 'Join StayAway'}</h2>
        <p style={{ color: 'var(--text-soft)', marginBottom: 32 }}>{isLogin ? 'Sign in to your account' : 'Create your free account'}</p>

        {error && <div style={{ background: '#fdecea', color: 'var(--error)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', marginBottom: 20, fontSize: 14 }}>{error}</div>}

        {!isLogin && (
          <div style={s.formGroup}>
            <label style={s.label}>Full Name</label>
            <input style={s.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
          </div>
        )}
        <div style={s.formGroup}>
          <label style={s.label}>Email</label>
          <input style={s.input} type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
        </div>
        <div style={s.formGroup}>
          <label style={s.label}>Password</label>
          <input style={s.input} type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        </div>
        {!isLogin && (
          <div style={s.formGroup}>
            <label style={s.label}>I want to…</label>
            <select style={s.input} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
              <option value="guest">Book stays (Guest)</option>
              <option value="host">List my property (Host)</option>
            </select>
          </div>
        )}

        <button style={{ ...s.btn('primary'), width: '100%', marginBottom: 16 }} onClick={handle}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>
        <p style={{ textAlign: 'center', color: 'var(--text-soft)', fontSize: 14 }}>
          {isLogin ? 'No account? ' : 'Already have one? '}
          <span style={{ color: 'var(--terracotta)', cursor: 'pointer', fontWeight: 600 }} onClick={() => setMode(isLogin ? 'register' : 'login')}>
            {isLogin ? 'Sign up' : 'Log in'}
          </span>
        </p>
        <div style={{ marginTop: 24, padding: 16, background: 'var(--cream)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-soft)' }}>
          <strong>Demo accounts:</strong><br />
          Guest: sophie@stay.com / user123<br />
          Host: elena@stay.com / host123
        </div>
      </div>
    </div>
  )
}
