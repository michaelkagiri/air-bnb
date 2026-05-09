export const s = {
  btn: (variant = 'primary', sm = false) => ({
    padding: sm ? '8px 18px' : '12px 28px',
    borderRadius: 50,
    border: 'none',
    fontSize: sm ? 13 : 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    ...(variant === 'primary' ? { background: 'var(--terracotta)', color: 'var(--white)' }
      : variant === 'secondary' ? { background: 'var(--sand)', color: 'var(--text)' }
      : variant === 'outline' ? { background: 'transparent', color: 'var(--terracotta)', border: '2px solid var(--terracotta)' }
      : { background: 'transparent', color: 'var(--text-soft)', border: '1px solid var(--sand-dark)' }),
  }),
  card: { background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'pointer' },
  input: { width: '100%', padding: '12px 16px', border: '1.5px solid var(--sand-dark)', borderRadius: 'var(--radius-sm)', fontSize: 15, background: 'var(--white)', outline: 'none' },
  label: { display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14, color: 'var(--text)' },
  formGroup: { marginBottom: 20 },
  badge: (color = 'terracotta') => ({ display: 'inline-block', padding: '4px 12px', borderRadius: 50, fontSize: 12, fontWeight: 600, background: color === 'terracotta' ? 'var(--terracotta)' : color === 'forest' ? 'var(--forest)' : 'var(--sand)', color: color === 'sand' ? 'var(--text)' : 'var(--white)' }),
  tag: { display: 'inline-block', padding: '6px 14px', borderRadius: 50, fontSize: 13, background: 'var(--sand)', color: 'var(--text)', marginRight: 8, marginBottom: 8 },
  divider: { height: 1, background: 'var(--sand)', margin: '24px 0' },
  avatar: (size = 40) => ({ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg, var(--terracotta), var(--terracotta-dark))', color: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.35, flexShrink: 0 }),
  page: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
}
