import { useState, useEffect } from 'react'
import { db } from '../utils/db.js'
import { uid, nights, fmt } from '../utils/helpers.js'
import { s } from '../styles/shared.js'
import Stars from '../components/Stars.jsx'

export default function PropertyPage({ property, user, navigate, setAuthMode }) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [bookingMsg, setBookingMsg] = useState('')
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })
  const [showReviewForm, setShowReviewForm] = useState(false)

  useEffect(() => {
    setReviews(db.reviews().filter(r => r.propertyId === property.id))
  }, [property.id])

  const numNights = nights(checkIn, checkOut)
  const total = numNights * property.price

  const book = () => {
    if (!user) { setAuthMode('login'); navigate('/auth'); return }
    if (!checkIn || !checkOut || numNights < 1) return setBookingMsg('Please select valid dates.')
    if (guests > property.guests) return setBookingMsg(`Max ${property.guests} guests.`)
    db.saveBookings([...db.bookings(), { id: uid(), propertyId: property.id, guestId: user.id, checkIn, checkOut, guests, total, status: 'confirmed', bookedAt: new Date().toISOString().split('T')[0] }])
    setBookingMsg('✅ Booking confirmed! Check My Trips for details.')
  }

  const submitReview = () => {
    if (!user) { setAuthMode('login'); navigate('/auth'); return }
    if (!newReview.comment.trim()) return
    const rev = { id: uid(), propertyId: property.id, guestId: user.id, guestName: user.name.split(' ')[0] + ' ' + user.name.split(' ').slice(-1)[0][0] + '.', rating: newReview.rating, comment: newReview.comment, date: new Date().toISOString().split('T')[0] }
    const updated = [...db.reviews(), rev]
    db.saveReviews(updated)
    setReviews(updated.filter(r => r.propertyId === property.id))
    setNewReview({ rating: 5, comment: '' })
    setShowReviewForm(false)
  }

  return (
    <div style={s.page} className="fade-in">
      <button style={{ ...s.btn('ghost', true), marginBottom: 24 }} onClick={() => navigate('/')}>← Back to listings</button>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>
        {/* Left */}
        <div>
          <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: 32, position: 'relative' }}>
            <img src={property.image} alt={property.title} style={{ width: '100%', height: 460, objectFit: 'cover' }} />
            <div style={{ position: 'absolute', top: 16, left: 16 }}><span style={s.badge('forest')}>{property.type}</span></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <h1 style={{ fontSize: 32, marginBottom: 8 }}>{property.title}</h1>
              <p style={{ color: 'var(--text-soft)', fontSize: 16 }}>📍 {property.location}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Stars rating={property.rating} />
              <div style={{ color: 'var(--text-soft)', fontSize: 13, marginTop: 4 }}>{property.reviews} reviews</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 24, padding: '20px 0', borderTop: '1px solid var(--sand)', borderBottom: '1px solid var(--sand)', marginBottom: 24 }}>
            {[['🛏', `${property.beds} Bedrooms`], ['🚿', `${property.baths} Bathrooms`], ['👥', `Up to ${property.guests} guests`]].map(([icon, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22 }}>{icon}</div>
                <div style={{ fontSize: 13, color: 'var(--text-soft)', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>

          <p style={{ lineHeight: 1.8, color: 'var(--text-soft)', marginBottom: 28 }}>{property.description}</p>

          <h3 style={{ marginBottom: 16 }}>Amenities</h3>
          <div style={{ marginBottom: 32 }}>{property.amenities.map(a => <span key={a} style={s.tag}>✓ {a}</span>)}</div>

          <div style={s.divider} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3>Guest Reviews ({reviews.length})</h3>
            <button style={s.btn('outline', true)} onClick={() => setShowReviewForm(!showReviewForm)}>Write a Review</button>
          </div>

          {showReviewForm && (
            <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-sm)', padding: 20, marginBottom: 24 }}>
              <div style={s.formGroup}>
                <label style={s.label}>Rating</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1,2,3,4,5].map(n => (
                    <span key={n} style={{ fontSize: 24, cursor: 'pointer' }} onClick={() => setNewReview({ ...newReview, rating: n })}>
                      {n <= newReview.rating ? '⭐' : '☆'}
                    </span>
                  ))}
                </div>
              </div>
              <div style={s.formGroup}>
                <label style={s.label}>Your review</label>
                <textarea style={{ ...s.input, minHeight: 100, resize: 'vertical' }} value={newReview.comment} onChange={e => setNewReview({ ...newReview, comment: e.target.value })} placeholder="Share your experience..." />
              </div>
              <button style={s.btn('primary', true)} onClick={submitReview}>Submit Review</button>
            </div>
          )}

          {reviews.map(r => (
            <div key={r.id} style={{ padding: '20px 0', borderBottom: '1px solid var(--sand)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={s.avatar(36)}>{r.guestName.split(' ').map(w => w[0]).join('')}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{r.guestName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-soft)' }}>{r.date}</div>
                  </div>
                </div>
                <Stars rating={r.rating} />
              </div>
              <p style={{ color: 'var(--text-soft)', lineHeight: 1.7, fontSize: 14 }}>{r.comment}</p>
            </div>
          ))}
          {reviews.length === 0 && <p style={{ color: 'var(--text-soft)' }}>No reviews yet. Be the first!</p>}
        </div>

        {/* Booking Panel */}
        <div style={{ position: 'sticky', top: 90 }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', padding: 28 }}>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--terracotta)' }}>{fmt(property.price)}</span>
              <span style={{ color: 'var(--text-soft)' }}> / night</span>
            </div>
            <div style={{ border: '1.5px solid var(--sand-dark)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--sand-dark)' }}>
                <div style={{ padding: '12px 16px', borderRight: '1px solid var(--sand-dark)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 4 }}>CHECK-IN</div>
                  <input type="date" style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%' }} value={checkIn} onChange={e => setCheckIn(e.target.value)} />
                </div>
                <div style={{ padding: '12px 16px' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 4 }}>CHECK-OUT</div>
                  <input type="date" style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%' }} value={checkOut} onChange={e => setCheckOut(e.target.value)} />
                </div>
              </div>
              <div style={{ padding: '12px 16px' }}>
                <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 4 }}>GUESTS</div>
                <input type="number" min={1} max={property.guests} style={{ border: 'none', outline: 'none', fontSize: 14, width: '100%' }} value={guests} onChange={e => setGuests(parseInt(e.target.value))} />
              </div>
            </div>

            {numNights > 0 && (
              <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-sm)', padding: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
                  <span>{fmt(property.price)} × {numNights} nights</span>
                  <span>{fmt(numNights * property.price)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-soft)' }}>
                  <span>Service fee</span><span>{fmt(Math.round(total * 0.12))}</span>
                </div>
                <div style={s.divider} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>Total</span><span>{fmt(total + Math.round(total * 0.12))}</span>
                </div>
              </div>
            )}

            {bookingMsg && (
              <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-sm)', marginBottom: 12, fontSize: 14, background: bookingMsg.includes('✅') ? '#eafaf1' : '#fdecea', color: bookingMsg.includes('✅') ? 'var(--success)' : 'var(--error)' }}>{bookingMsg}</div>
            )}

            <button style={{ ...s.btn('primary'), width: '100%', fontSize: 16, padding: 15 }} onClick={book}>
              {user ? 'Reserve Now' : 'Sign in to Book'}
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-soft)', marginTop: 12 }}>You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  )
}
