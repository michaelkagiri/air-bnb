import { useState, useEffect } from 'react'
import { db } from '../utils/db.js'
import { uid, fmt } from '../utils/helpers.js'
import { s } from '../styles/shared.js'

export default function HostDashboard({ user }) {
  const [myProps, setMyProps] = useState([])
  const [myBookings, setMyBookings] = useState([])
  const [tab, setTab] = useState('overview')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', location: '', price: '', type: 'Villa', guests: 2, beds: 1, baths: 1, description: '', amenities: '', image: '' })

  const load = () => {
    const props = db.properties().filter(p => p.hostId === user.id)
    setMyProps(props)
    const users = db.users()
    const bkgs = db.bookings()
      .filter(b => props.map(p => p.id).includes(b.propertyId))
      .map(b => ({ ...b, property: props.find(p => p.id === b.propertyId), guest: users.find(u => u.id === b.guestId) }))
    setMyBookings(bkgs)
  }

  useEffect(load, [user.id])

  const addProperty = () => {
    if (!form.title || !form.location || !form.price) return
    const prop = { id: uid(), hostId: user.id, title: form.title, location: form.location, price: parseInt(form.price), type: form.type, guests: Number(form.guests), beds: Number(form.beds), baths: Number(form.baths), description: form.description, amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean), rating: 0, reviews: 0, image: form.image || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80' }
    db.saveProperties([...db.properties(), prop])
    load()
    setShowForm(false)
    setForm({ title: '', location: '', price: '', type: 'Villa', guests: 2, beds: 1, baths: 1, description: '', amenities: '', image: '' })
  }

  const revenue = myBookings.reduce((sum, b) => sum + (b.total || 0), 0)
  const stats = [
    { label: 'Properties', value: myProps.length, icon: '🏠' },
    { label: 'Total Bookings', value: myBookings.length, icon: '📅' },
    { label: 'Total Revenue', value: fmt(revenue), icon: '💰' },
    { label: 'Avg Rating', value: myProps.length ? (myProps.reduce((s, p) => s + (p.rating || 0), 0) / myProps.length).toFixed(1) : '—', icon: '⭐' },
  ]

  return (
    <div style={s.page} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>Host Dashboard</h1>
          <p style={{ color: 'var(--text-soft)' }}>Welcome back, {user.name.split(' ')[0]}</p>
        </div>
        <button style={s.btn('primary')} onClick={() => setShowForm(!showForm)}>+ List Property</button>
      </div>

      {showForm && (
        <div className="fade-in" style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: 32, marginBottom: 32 }}>
          <h3 style={{ marginBottom: 24 }}>Add New Property</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[['title', 'Property Name'], ['location', 'Location'], ['price', 'Price per Night ($)'], ['image', 'Image URL (optional)']].map(([k, l]) => (
              <div key={k} style={s.formGroup}>
                <label style={s.label}>{l}</label>
                <input style={s.input} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} placeholder={l} />
              </div>
            ))}
            <div style={s.formGroup}>
              <label style={s.label}>Type</label>
              <select style={s.input} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                {['Villa', 'Cabin', 'Apartment', 'House', 'Chalet', 'Unique'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              {[['guests', 'Guests'], ['beds', 'Beds'], ['baths', 'Baths']].map(([k, l]) => (
                <div key={k} style={{ flex: 1 }}>
                  <label style={s.label}>{l}</label>
                  <input type="number" min={1} style={s.input} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
                </div>
              ))}
            </div>
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Description</label>
            <textarea style={{ ...s.input, minHeight: 80 }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe your property..." />
          </div>
          <div style={s.formGroup}>
            <label style={s.label}>Amenities (comma-separated)</label>
            <input style={s.input} value={form.amenities} onChange={e => setForm({ ...form, amenities: e.target.value })} placeholder="WiFi, Pool, Kitchen..." />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button style={s.btn('primary')} onClick={addProperty}>Add Property</button>
            <button style={s.btn('secondary')} onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 32 }}>
        {stats.map(st => (
          <div key={st.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius)', padding: 24, boxShadow: 'var(--shadow)' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{st.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>{st.value}</div>
            <div style={{ color: 'var(--text-soft)', fontSize: 14 }}>{st.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {['overview', 'bookings'].map(t => (
          <button key={t} style={s.btn(tab === t ? 'primary' : 'secondary', true)} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {myProps.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: 'var(--text-soft)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🏠</div>
              <h3>No properties yet</h3>
              <p>Click "+ List Property" to add your first listing</p>
            </div>
          ) : myProps.map(p => (
            <div key={p.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
              <img src={p.image} alt={p.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
              <div style={{ padding: 20 }}>
                <h3 style={{ marginBottom: 4, fontSize: 16 }}>{p.title}</h3>
                <p style={{ color: 'var(--text-soft)', fontSize: 13, marginBottom: 12 }}>📍 {p.location}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span style={{ fontWeight: 700, color: 'var(--terracotta)' }}>{fmt(p.price)}/night</span>
                  <span style={{ color: 'var(--text-soft)' }}>{myBookings.filter(b => b.propertyId === p.id).length} bookings</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'bookings' && (
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
          {myBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-soft)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
              <h3>No bookings yet</h3>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--cream)' }}>
                  {['Property', 'Guest', 'Check-In', 'Check-Out', 'Guests', 'Total', 'Status'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--text-soft)', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myBookings.map((b, i) => (
                  <tr key={b.id} style={{ borderTop: '1px solid var(--sand)', background: i % 2 === 0 ? 'var(--white)' : 'rgba(250,247,242,0.5)' }}>
                    <td style={{ padding: '14px 20px', fontSize: 14 }}>{b.property?.title}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14 }}>{b.guest?.name || 'Guest'}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14 }}>{b.checkIn}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14 }}>{b.checkOut}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14 }}>{b.guests}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: 'var(--terracotta)' }}>{fmt(b.total)}</td>
                    <td style={{ padding: '14px 20px' }}><span style={s.badge('forest')}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
