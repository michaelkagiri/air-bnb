import * as s from '../styles/s';

export default function SearchBar({ filters, setFilters }) {
  return (
    <div style={{ background: 'var(--white)', borderRadius: 50, boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', overflow: 'hidden', border: '1px solid var(--sand)' }}>
      {[
        { key: 'location', label: 'WHERE TO?',   icon: '📍', type: 'text',  placeholder: 'Destination' },
        { key: 'checkIn',  label: 'CHECK IN',    icon: '📅', type: 'date',  placeholder: '' },
        { key: 'checkOut', label: 'CHECK OUT',   icon: '📅', type: 'date',  placeholder: '' },
      ].map((f) => (
        <div key={f.key} style={{ flex: 1, borderRight: '1px solid var(--sand)', padding: '14px 20px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 2 }}>
            {f.icon} {f.label}
          </div>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={filters[f.key] || ''}
            onChange={(e) => setFilters({ ...filters, [f.key]: e.target.value })}
            style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%', background: 'transparent' }}
          />
        </div>
      ))}

      <div style={{ padding: '14px 20px', borderRight: '1px solid var(--sand)' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 2 }}>👥 GUESTS</div>
        <input
          type="number" min={1} max={20}
          placeholder="Add"
          value={filters.guests || ''}
          onChange={(e) => setFilters({ ...filters, guests: e.target.value })}
          style={{ border: 'none', outline: 'none', fontSize: 14, width: 60, background: 'transparent' }}
        />
      </div>

      <div style={{ padding: '0 12px' }}>
        <button style={{ ...s.btn('primary'), borderRadius: 50, padding: '12px 24px' }}>
          Search
        </button>
      </div>
    </div>
  );
}
