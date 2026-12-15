import axios from 'axios'
import {API_URL,WITH_CREDENTIALS} from '../config/env'
let access=null
export const tokens={
  get refresh(){return sessionStorage.getItem('refresh')},
  set({access:a,refresh:r}){access=a;if(r)sessionStorage.setItem('refresh',r)},
  clear(){access=null;sessionStorage.removeItem('refresh')},
}
const base={baseURL:API_URL,timeout:10000,withCredentials:WITH_CREDENTIALS,xsrfCookieName:'csrftoken',xsrfHeaderName:'X-CSRFToken',withXSRFToken:WITH_CREDENTIALS}
const api=axios.create(base)
api.interceptors.request.use(c=>{if(access&&!c.skipAuth)c.headers.Authorization=`Bearer ${access}`;return c})
// همه درخواست‌های 401 هم‌زمان منتظر همین یک Promise می‌مانند (صف رفرش)
let refreshing=null
export function refreshAccess(){
  refreshing??=axios.post('/auth/token/refresh/',{refresh:tokens.refresh},base)
    .then(({data})=>tokens.set(data))
    .catch(e=>{if([400,401].includes(e.response?.status)){tokens.clear();window.dispatchEvent(new Event('auth:logout'))}throw e})
    .finally(()=>{refreshing=null})
  return refreshing
}
api.interceptors.response.use(r=>r,async err=>{
  const c=err.config
  if(err.response?.status!==401||!c||c._retry||c.skipAuth||!tokens.refresh)throw err
  c._retry=true
  await refreshAccess()
  return api(c)
})
export default api
