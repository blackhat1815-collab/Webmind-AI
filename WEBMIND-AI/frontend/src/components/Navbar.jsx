import { Link, useNavigate } from 'react-router-dom'
import { Orbit } from 'lucide-react'
export default function Navbar() {
  const navigate = useNavigate()
  return <header className="navbar">
    <Link to="/" className="brand"><span className="brand-icon"><Orbit size={19}/></span> WEBMIND <b>AI</b></Link>
    <nav><a href="#intelligence">Intelligence</a><a href="#how">How it works</a><a href="#about">About</a></nav>
    <div className="nav-actions"><button className="btn btn-ghost" onClick={() => navigate('/login')}>Sign in</button><button className="btn btn-primary" onClick={() => navigate('/signup')}>Get started <span>↗</span></button></div>
  </header>
}
