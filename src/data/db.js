import { SEED_USERS, SEED_PROPERTIES, SEED_BOOKINGS, SEED_REVIEWS } from './seed';

export const db = {
  init() {
    if (!localStorage.getItem('stay_init')) {
      localStorage.setItem('stay_users',      JSON.stringify(SEED_USERS));
      localStorage.setItem('stay_properties', JSON.stringify(SEED_PROPERTIES));
      localStorage.setItem('stay_bookings',   JSON.stringify(SEED_BOOKINGS));
      localStorage.setItem('stay_reviews',    JSON.stringify(SEED_REVIEWS));
      localStorage.setItem('stay_init', '1');
    }
  },
  get:  (key)      => JSON.parse(localStorage.getItem(key) || '[]'),
  set:  (key, val) => localStorage.setItem(key, JSON.stringify(val)),
  users:      () => db.get('stay_users'),
  properties: () => db.get('stay_properties'),
  bookings:   () => db.get('stay_bookings'),
  reviews:    () => db.get('stay_reviews'),
  saveUsers:      (u) => db.set('stay_users', u),
  saveProperties: (p) => db.set('stay_properties', p),
  saveBookings:   (b) => db.set('stay_bookings', b),
  saveReviews:    (r) => db.set('stay_reviews', r),
};
