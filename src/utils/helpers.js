export const uid = () => Math.random().toString(36).slice(2, 10)
export const nights = (ci, co) => Math.max(0, (new Date(co) - new Date(ci)) / 86400000)
export const fmt = (n) => `$${Number(n).toLocaleString()}`
