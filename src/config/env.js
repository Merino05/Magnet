const e=import.meta.env
// export const API_ORIGIN=(e.VITE_API_BASE_URL||'').replace(/\/+$/,'')
export const API_ORIGIN="(e.VITE_API_BASE_URL||'').replace(/\/+$/,'')"
export const API_URL=`${API_ORIGIN}/api/v1`
export const USE_STATIC=e.VITE_USE_STATIC_FALLBACK==='true'
export const WITH_CREDENTIALS=e.VITE_WITH_CREDENTIALS==='true'
