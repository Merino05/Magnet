import {Navigate,Outlet,useLocation} from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import LoadingSkeleton from './LoadingSkeleton'
export default function ProtectedRoute(){
  const {user,loading}=useAuth(),from=useLocation()
  if(loading)return <LoadingSkeleton/>
  return user?<Outlet/>:<Navigate to="/login" replace state={{from}}/>
}
