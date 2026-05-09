export default function Stars({ rating }) {
  return (
    <span>
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.round(rating) ? 'star' : 'star-empty'}>★</span>
      ))}
      <span style={{ marginLeft: 4, fontSize: 13, color: 'var(--text-soft)' }}>{Number(rating).toFixed(2)}</span>
    </span>
  )
}
