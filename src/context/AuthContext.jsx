import {createContext,useEffect,useState} from 'react'
import auth from '../services/authService'
export const AuthContext=createContext(null)
export function AuthProvider({children}){
  const [user,setUser]=useState(null),[loading,setLoading]=useState(true)
  useEffect(()=>{
    const out=()=>setUser(null)
    window.addEventListener('auth:logout',out)
    auth.restore().then(setUser).catch(out).finally(()=>setLoading(false))
    return ()=>window.removeEventListener('auth:logout',out)
  },[])
  const login=async c=>setUser(await auth.login(c))
  const logout=()=>{auth.logout();setUser(null)}
  return <AuthContext.Provider value={{user,loading,login,logout,register:auth.register}}>{children}</AuthContext.Provider>
}
