import ui from '../data/ui'
export function parseApiError(err){
  const {status,data}=err?.response||{}
  const out={status,message:ui.error,fields:{}}
  if(!data||typeof data!=='object'||status>=500)return out
  if(typeof data.detail==='string')out.message=data.detail
  for(const [k,v] of Object.entries(data)){
    if(k==='detail'||k==='code')continue
    const m=[].concat(v).filter(x=>typeof x==='string').join(' ')
    if(k==='non_field_errors')out.message=m;else out.fields[k]=m
  }
  return out
}
