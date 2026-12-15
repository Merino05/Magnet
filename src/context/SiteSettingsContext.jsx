import {createContext,useContext} from 'react'
import site from '../data/siteConfig'
import siteService from '../services/siteService'
import productService from '../services/productService'
import useFetch from '../hooks/useFetchWithFallback'
const Ctx=createContext(null)
export const useSite=()=>useContext(Ctx)
export function SiteSettingsProvider({children}){
  const settings=useFetch(siteService.settings,site)
  const categories=useFetch(productService.categories,[])
  return <Ctx.Provider value={{settings:settings.data,categories:categories.data,loading:settings.loading}}>{children}</Ctx.Provider>
}
