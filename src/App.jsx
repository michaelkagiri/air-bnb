import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { db } from './utils/db.js'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import PropertyPage from './pages/PropertyPage.jsx'
import MyTripsPage from './pages/MyTripsPage.jsx'
import HostDashboard from './pages/HostDashboard.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

db.init()

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()

  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('stay_session')) } catch { return null }
  })
  const [authMode, setAuthMode] = useState('login')
  // Store selected property in state (passed via navigate state)
  const [selectedProperty, setSelectedProperty] = useState(location.state?.property || null)

  const login = (u) => {
    localStorage.setItem('stay_session', JSON.stringify(u))
    setUser(u)
    navigate('/')
  }

  const logout = () => {
    localStorage.removeItem('stay_session')
    setUser(null)
    navigate('/')
  }

  // Resolve property from URL on direct nav
  const getProperty = (id) => {
    if (selectedProperty?.id === id) return selectedProperty
    return db.properties().find(p => p.id === id) || null
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <Navbar user={user} navigate={navigate} onLogout={logout} setAuthMode={setAuthMode} />
      <Routes>
        <Route path="/" element={<HomePage navigate={navigate} />} />
        <Route path="/auth" element={<AuthPage mode={authMode} setMode={setAuthMode} onLogin={login} />} />
        <Route path="/property/:id" element={
          <PropertyPageWrapper getProperty={getProperty} user={user} navigate={navigate} setAuthMode={setAuthMode} setSelected={setSelectedProperty} />
        } />
        <Route path="/trips" element={user ? <MyTripsPage user={user} navigate={navigate} /> : <RedirectAuth navigate={navigate} setAuthMode={setAuthMode} />} />
        <Route path="/dashboard" element={user?.role === 'host' ? <HostDashboard user={user} /> : <RedirectAuth navigate={navigate} setAuthMode={setAuthMode} />} />
        <Route path="/profile" element={user ? <ProfilePage user={user} setUser={setUser} /> : <RedirectAuth navigate={navigate} setAuthMode={setAuthMode} />} />
      </Routes>
    </div>
  )
}

function PropertyPageWrapper({ getProperty, user, navigate, setAuthMode, setSelected }) {
  const location = useLocation()
  const id = location.pathname.split('/').pop()
  const property = location.state?.property || getProperty(id)
  useEffect(() => { if (property) setSelected(property) }, [property])
  if (!property) return <div style={{ padding: 80, textAlign: 'center' }}>Property not found. <button onClick={() => navigate('/')}>Go back</button></div>
  return <PropertyPage property={property} user={user} navigate={navigate} setAuthMode={setAuthMode} />
}

function RedirectAuth({ navigate, setAuthMode }) {
  useEffect(() => { setAuthMode('login'); navigate('/auth') }, [])
  return null
}
