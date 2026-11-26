import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Workspace from './pages/Workspace'
import Module from './pages/Module'

function Protected({children}){
 const location=useLocation()
 return localStorage.getItem('webmind_token')?children:<Navigate to="/login" replace state={{from:location.pathname}}/>
}
export default function App(){
 return <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/login" element={<Auth mode="login"/>}/>
  <Route path="/signup" element={<Auth mode="signup"/>}/>
  <Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/>
  <Route path="/workspace" element={<Protected><Workspace/></Protected>}/>
  <Route path="/module/:moduleId" element={<Protected><Module/></Protected>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}
