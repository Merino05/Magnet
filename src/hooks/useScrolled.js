import {useEffect,useState} from 'react'
export default function useScrolled(y=10){
  const [s,set]=useState(false)
  useEffect(()=>{
    const f=()=>set(scrollY>y)
    f()
    addEventListener('scroll',f,{passive:true})
    return ()=>removeEventListener('scroll',f)
  },[y])
  return s
}