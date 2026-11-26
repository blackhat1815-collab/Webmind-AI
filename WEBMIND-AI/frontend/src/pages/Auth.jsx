import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { login, signup } from '../services/api'
import AIOrb from '../components/AIOrb'
export default function Auth({mode='login'}){
 const isSignup=mode==='signup', navigate=useNavigate(), location=useLocation()
 const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState('')
 const [show,setShow]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 async function submit(e){e.preventDefault();setError('');setBusy(true)
  try{const data=isSignup?await signup({name,email,password}):await login({email,password})
   localStorage.setItem('webmind_token',data.access_token);localStorage.setItem('webmind_user',JSON.stringify(data.user))
   navigate(location.state?.from||'/dashboard')
  }catch(err){setError(err.response?.data?.detail||'Could not connect. Check that the backend is running.')}finally{setBusy(false)}
 }
 return <div className="auth-page"><div className="auth-left"><Link to="/" className="brand"><span className="brand-icon">✦</span> WEBMIND <b>AI</b></Link><div className="auth-form-wrap"><div className="section-eyebrow">YOUR INTELLIGENCE WORKSPACE</div><h1>{isSignup?'Create your account':'Welcome back.'}</h1><p className="auth-sub">{isSignup?'Start coordinating your web intelligence.':'Sign in to continue where your workflows left off.'}</p>
 <form onSubmit={submit} className="auth-form">{isSignup&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} required minLength="2" placeholder="Your name"/></label>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label><label>Password<div className="password-wrap"><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={isSignup?8:1} placeholder={isSignup?'At least 8 characters':'Your password'}/><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></div></label>
 {error&&<div className="error-box">{error}</div>}<button className="btn btn-primary btn-large full" disabled={busy}>{busy?'Please wait…':isSignup?'Create account':'Sign in'}</button></form>
 <p className="auth-switch">{isSignup?'Already have an account?':'New to WebMind?'} <Link to={isSignup?'/login':'/signup'}>{isSignup?'Sign in':'Create an account'}</Link></p>
 </div><small className="auth-foot">Secure starter authentication · Do not reuse sensitive passwords</small></div><div className="auth-right"><div className="auth-orb"><AIOrb/></div><div className="auth-message"><div className="section-eyebrow">INTELLIGENCE, IN MOTION</div><h2>Your web, working<br/><span>with you.</span></h2><p>One orchestrator. Seven specialist agents. A clearer path from question to outcome.</p></div></div></div>
}
