import { s } from '../styles/shared.js'
import { fmt } from '../utils/helpers.js'

export default function PropertyCard({ property, onClick }) {
  return (
    <div
      style={s.card}
      className="fade-in"
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow)' }}
      onClick={() => onClick(property)}
    >
      <div style={{ position: 'relative', paddingBottom: '65%', overflow: 'hidden' }}>
        <img
          src={property.image} alt={property.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'none'}
        />
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span style={s.badge('forest')}>{property.type}</span>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: 'white', borderRadius: 50, padding: '6px 12px', fontSize: 13, fontWeight: 600 }}>
          ⭐ {property.rating}
        </div>
      </div>
      <div style={{ padding: 20 }}>
        <h3 style={{ fontSize: 17, marginBottom: 4 }}>{property.title}</h3>
        <p style={{ color: 'var(--text-soft)', fontSize: 13, marginBottom: 12 }}>📍 {property.location}</p>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-soft)', marginBottom: 16 }}>
          <span>🛏 {property.beds} beds</span>
          <span>🚿 {property.baths} baths</span>
          <span>👥 Up to {property.guests}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--terracotta)' }}>{fmt(property.price)}</span>
            <span style={{ color: 'var(--text-soft)', fontSize: 13 }}> / night</span>
          </div>
          <span style={{ fontSize: 13, color: 'var(--text-soft)' }}>{property.reviews} reviews</span>
        </div>
      </div>
    </div>
  )
}
