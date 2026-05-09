import { useState, useEffect } from 'react'
import { db } from '../utils/db.js'
import { s } from '../styles/shared.js'
import PropertyCard from '../components/PropertyCard.jsx'

function SearchBar({ filters, setFilters }) {
  return (
    <div style={{ background: 'var(--white)', borderRadius: 50, boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', overflow: 'hidden', border: '1px solid var(--sand)' }}>
      {[
        { key: 'location', placeholder: 'Where to?', icon: '📍' },
        { key: 'checkIn', placeholder: 'Check in', icon: '📅', type: 'date' },
        { key: 'checkOut', placeholder: 'Check out', icon: '📅', type: 'date' },
      ].map(f => (
        <div key={f.key} style={{ flex: 1, borderRight: '1px solid var(--sand)', padding: '14px 20px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 2 }}>{f.icon} {f.placeholder.toUpperCase()}</div>
          <input style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%', background: 'transparent' }} type={f.type || 'text'} placeholder={f.placeholder} value={filters[f.key] || ''} onChange={e => setFilters({ ...filters, [f.key]: e.target.value })} />
        </div>
      ))}
      <div style={{ padding: '14px 20px', borderRight: '1px solid var(--sand)' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 2 }}>👥 GUESTS</div>
        <input style={{ border: 'none', outline: 'none', fontSize: 14, width: 60, background: 'transparent' }} type="number" min={1} placeholder="Add" value={filters.guests || ''} onChange={e => setFilters({ ...filters, guests: e.target.value })} />
      </div>
      <div style={{ padding: 8 }}>
        <button style={{ ...s.btn('primary'), borderRadius: 50, padding: '12px 24px' }}>Search</button>
      </div>
    </div>
  )
}

export default function HomePage({ navigate }) {
  const [filters, setFilters] = useState({ location: '', checkIn: '', checkOut: '', guests: '' })
  const [properties, setProperties] = useState([])
  const [types, setTypes] = useState([])
  const [activeType, setActiveType] = useState('All')

  useEffect(() => {
    const props = db.properties()
    setProperties(props)
    setTypes(['All', ...new Set(props.map(p => p.type))])
  }, [])

  const filtered = properties.filter(p => {
    if (activeType !== 'All' && p.type !== activeType) return false
    if (filters.location && !p.location.toLowerCase().includes(filters.location.toLowerCase()) && !p.title.toLowerCase().includes(filters.location.toLowerCase())) return false
    if (filters.guests && p.guests < parseInt(filters.guests)) return false
    return true
  })

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, var(--forest) 0%, #1a3028 100%)', padding: '80px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(196,113,74,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(196,113,74,0.1) 0%, transparent 50%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'var(--white)', fontSize: 52, lineHeight: 1.15, marginBottom: 16 }}>
            Find your perfect<br /><span style={{ color: 'var(--terracotta-light)' }}>escape</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, marginBottom: 40 }}>Handpicked stays in extraordinary places</p>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            <SearchBar filters={filters} setFilters={setFilters} />
          </div>
        </div>
      </div>

      <div style={s.page}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, overflowX: 'auto', paddingBottom: 4 }}>
          {types.map(t => (
            <button key={t} style={{ ...s.btn(activeType === t ? 'primary' : 'secondary', true), whiteSpace: 'nowrap' }} onClick={() => setActiveType(t)}>{t}</button>
          ))}
        </div>

        <h2 style={{ marginBottom: 24 }}>{filtered.length} stays available</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
          {filtered.map(p => (
            <PropertyCard key={p.id} property={p} onClick={prop => navigate(`/property/${prop.id}`, { state: { property: prop } })} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-soft)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3>No properties found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
