import api,{tokens,refreshAccess} from './apiClient'
import {USE_STATIC} from '../config/env'
import {adapt} from '../utils/adapters'
// ورود آزمایشی فقط با پرچم صریح؛ قطعی سرور هرگز کاربر را وارد نمی‌کند
const demo={id:0,username:'demo'}
export default {
  async login(credentials){
    if(USE_STATIC){tokens.set({access:'demo',refresh:'demo'});return demo}
    const {data}=await api.post('/auth/token/',credentials,{skipAuth:true})
    tokens.set(data)
    return this.me()
  },
  register:payload=>api.post('/auth/register/',payload,{skipAuth:true}),
  me:async()=>adapt((await api.get('/auth/me/')).data),
  async restore(){
    if(!tokens.refresh)return null
    if(USE_STATIC)return demo
    await refreshAccess()
    return this.me()
  },
  logout:()=>tokens.clear(),
}
