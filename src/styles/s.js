export const btn = (variant = 'primary', sm = false) => ({
  padding:      sm ? '8px 18px' : '12px 28px',
  borderRadius: 50,
  border:       'none',
  fontSize:     sm ? 13 : 15,
  fontWeight:   600,
  cursor:       'pointer',
  transition:   'all 0.2s',
  ...(variant === 'primary'
    ? { background: 'var(--terracotta)', color: 'var(--white)' }
    : variant === 'secondary'
    ? { background: 'var(--sand)', color: 'var(--text)' }
    : variant === 'outline'
    ? { background: 'transparent', color: 'var(--terracotta)', border: '2px solid var(--terracotta)' }
    : variant === 'ghost'
    ? { background: 'transparent', color: 'var(--text-soft)', border: '1px solid var(--sand-dark)' }
    : {}),
});

export const card = {
  background:   'var(--white)',
  borderRadius: 'var(--radius)',
  boxShadow:    'var(--shadow)',
  overflow:     'hidden',
  transition:   'transform 0.2s, box-shadow 0.2s',
  cursor:       'pointer',
};

export const input = {
  width:        '100%',
  padding:      '12px 16px',
  border:       '1.5px solid var(--sand-dark)',
  borderRadius: 'var(--radius-sm)',
  fontSize:     15,
  background:   'var(--white)',
  outline:      'none',
  transition:   'border-color 0.2s',
};

export const label = {
  display:      'block',
  marginBottom: 6,
  fontWeight:   500,
  fontSize:     14,
  color:        'var(--text)',
};

export const formGroup = { marginBottom: 20 };

export const badge = (color = 'terracotta') => ({
  display:      'inline-block',
  padding:      '4px 12px',
  borderRadius: 50,
  fontSize:     12,
  fontWeight:   600,
  background:
    color === 'terracotta' ? 'var(--terracotta)'
    : color === 'forest'   ? 'var(--forest)'
    : 'var(--sand)',
  color: color === 'sand' ? 'var(--text)' : 'var(--white)',
});

export const tag = {
  display:      'inline-block',
  padding:      '6px 14px',
  borderRadius: 50,
  fontSize:     13,
  background:   'var(--sand)',
  color:        'var(--text)',
  marginRight:  8,
  marginBottom: 8,
};

export const divider = { height: 1, background: 'var(--sand)', margin: '24px 0' };

export const avatar = (size = 40) => ({
  width:          size,
  height:         size,
  borderRadius:   '50%',
  background:     'linear-gradient(135deg, var(--terracotta), var(--terracotta-dark))',
  color:          'var(--white)',
  display:        'flex',
  alignItems:     'center',
  justifyContent: 'center',
  fontWeight:     700,
  fontSize:       size * 0.35,
  flexShrink:     0,
});

export const page = {
  maxWidth: 1200,
  margin:   '0 auto',
  padding:  '32px 24px',
};
