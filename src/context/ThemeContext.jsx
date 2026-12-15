import {createContext,useContext,useEffect,useState} from 'react'
const Ctx=createContext(null)
export const useTheme=()=>useContext(Ctx)
export function ThemeProvider({children}){
  const [theme,set]=useState(()=>document.documentElement.dataset.theme||'light')
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme)}catch{/* بدون ذخیره */}},[theme])
  return <Ctx.Provider value={{theme,toggle:()=>set(t=>t==='dark'?'light':'dark')}}>{children}</Ctx.Provider>
}
