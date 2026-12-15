import {useEffect,useState} from 'react'
import {parseApiError} from '../utils/errors'
export default function useFetchWithFallback(fetcher,initial,deps=[]){
  const [state,set]=useState({data:initial,loading:true,error:null})
  useEffect(()=>{
    const c=new AbortController()
    set(s=>({...s,loading:true,error:null}))
    fetcher(c.signal)
      .then(data=>!c.signal.aborted&&set({data,loading:false,error:null}))
      .catch(e=>!c.signal.aborted&&set({data:initial,loading:false,error:parseApiError(e)}))
    return ()=>c.abort()
  },deps)
  return state
}
