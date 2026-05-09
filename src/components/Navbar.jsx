import { s } from '../styles/shared.js'

export default function Navbar({ user, navigate, onLogout, setAuthMode }) {
  return (
    <nav style={{ background: 'var(--white)', borderBottom: '1px solid var(--sand)', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: 'var(--terracotta)', cursor: 'pointer' }} onClick={() => navigate('/')}>
        StayAway ✦
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {user ? (
          <>
            {user.role === 'host' && (
              <button style={s.btn('ghost', true)} onClick={() => navigate('/dashboard')}>Host Dashboard</button>
            )}
            <button style={s.btn('ghost', true)} onClick={() => navigate('/trips')}>My Trips</button>
            <button style={s.btn('ghost', true)} onClick={() => navigate('/profile')}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={s.avatar(28)}>{user.avatar}</div>
                <span>{user.name.split(' ')[0]}</span>
              </div>
            </button>
            <button style={s.btn('outline', true)} onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button style={s.btn('ghost', true)} onClick={() => { setAuthMode('login'); navigate('/auth') }}>Log in</button>
            <button style={s.btn('primary', true)} onClick={() => { setAuthMode('register'); navigate('/auth') }}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  )
}
