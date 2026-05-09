import { useState, useEffect } from 'react'
import { db } from '../utils/db.js'
import { fmt } from '../utils/helpers.js'
import { s } from '../styles/shared.js'

export default function MyTripsPage({ user, navigate }) {
  const [bookings, setBookings] = useState([])
  const [tab, setTab] = useState('upcoming')

  useEffect(() => {
    if (!user) return
    const props = db.properties()
    const enriched = db.bookings()
      .filter(b => b.guestId === user.id)
      .map(b => ({ ...b, property: props.find(p => p.id === b.propertyId) }))
    setBookings(enriched)
  }, [user])

  const today = new Date().toISOString().split('T')[0]
  const upcoming = bookings.filter(b => b.checkOut >= today)
  const past = bookings.filter(b => b.checkOut < today)
  const shown = tab === 'upcoming' ? upcoming : past

  return (
    <div style={s.page} className="fade-in">
      <h1 style={{ marginBottom: 8 }}>My Trips</h1>
      <p style={{ color: 'var(--text-soft)', marginBottom: 32 }}>Your travel adventures</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {['upcoming', 'past'].map(t => (
          <button key={t} style={s.btn(tab === t ? 'primary' : 'secondary', true)} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)} ({(t === 'upcoming' ? upcoming : past).length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>✈️</div>
          <h3>No {tab} trips</h3>
          <p style={{ color: 'var(--text-soft)', marginBottom: 24 }}>Time to plan your next adventure</p>
          <button style={s.btn('primary')} onClick={() => navigate('/')}>Explore Stays</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {shown.map(b => b.property && (
            <div key={b.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden', display: 'flex' }}>
              <img src={b.property.image} alt={b.property.title} style={{ width: 200, objectFit: 'cover', flexShrink: 0 }} />
              <div style={{ padding: 24, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ marginBottom: 4 }}>{b.property.title}</h3>
                    <p style={{ color: 'var(--text-soft)', fontSize: 14 }}>📍 {b.property.location}</p>
                  </div>
                  <span style={s.badge('forest')}>{b.status}</span>
                </div>
                <div style={s.divider} />
                <div style={{ display: 'flex', gap: 32, fontSize: 14 }}>
                  {[['CHECK-IN', b.checkIn], ['CHECK-OUT', b.checkOut], ['GUESTS', b.guests], ['TOTAL', fmt(b.total)]].map(([label, val]) => (
                    <div key={label}>
                      <div style={{ color: 'var(--text-soft)', fontSize: 12, marginBottom: 4 }}>{label}</div>
                      <strong style={label === 'TOTAL' ? { color: 'var(--terracotta)' } : {}}>{val}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
