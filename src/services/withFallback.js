import {USE_STATIC} from '../config/env'
export const isServerDown=e=>!!e?.isAxiosError&&e.code!=='ERR_CANCELED'&&(!e.response||e.response.status>=500)
export async function withFallback(request,mock){
  if(USE_STATIC)return mock()
  try{
    const {data}=await request()
    if(typeof data!=='object')throw new Error('Invalid API response')
    return data
  }catch(e){if(isServerDown(e))return mock();throw e}
}
