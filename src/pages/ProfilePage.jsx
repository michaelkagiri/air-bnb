import { useState } from 'react'
import { db } from '../utils/db.js'
import { s } from '../styles/shared.js'

export default function ProfilePage({ user, setUser }) {
  const [form, setForm] = useState({ name: user.name, bio: user.bio || '', email: user.email })
  const [saved, setSaved] = useState(false)

  const save = () => {
    const users = db.users().map(u => u.id === user.id ? { ...u, ...form } : u)
    db.saveUsers(users)
    const updated = { ...user, ...form }
    setUser(updated)
    localStorage.setItem('stay_session', JSON.stringify(updated))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const stats = [
    { label: 'Member since', value: user.joined },
    { label: 'Role', value: user.role.charAt(0).toUpperCase() + user.role.slice(1) },
    { label: 'Trips', value: db.bookings().filter(b => b.guestId === user.id).length },
    { label: 'Reviews', value: db.reviews().filter(r => r.guestId === user.id).length },
  ]

  return (
    <div style={s.page} className="fade-in">
      <h1 style={{ marginBottom: 32 }}>My Profile</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 32, alignItems: 'start' }}>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: 32, textAlign: 'center' }}>
          <div style={{ ...s.avatar(80), margin: '0 auto 16px', fontSize: 28 }}>{user.avatar}</div>
          <h2 style={{ marginBottom: 4 }}>{user.name}</h2>
          <p style={{ color: 'var(--text-soft)', fontSize: 14, marginBottom: 24 }}>{user.email}</p>
          <div style={s.divider} />
          {stats.map(st => (
            <div key={st.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: 'var(--text-soft)' }}>{st.label}</span>
              <span style={{ fontWeight: 600 }}>{st.value}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: 32 }}>
          <h3 style={{ marginBottom: 24 }}>Edit Profile</h3>
          {[['name', 'Full Name', 'text'], ['email', 'Email', 'email']].map(([k, l, t]) => (
            <div key={k} style={s.formGroup}>
              <label style={s.label}>{l}</label>
              <input style={s.input} type={t} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
            </div>
          ))}
          <div style={s.formGroup}>
            <label style={s.label}>Bio</label>
            <textarea style={{ ...s.input, minHeight: 100 }} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Tell us about yourself..." />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button style={s.btn('primary')} onClick={save}>Save Changes</button>
            {saved && <span style={{ color: 'var(--success)', fontWeight: 600 }}>✓ Saved!</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
