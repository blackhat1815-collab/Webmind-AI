import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Search, Globe, Zap, Network, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import AIOrb from '../components/AIOrb'
import CommandBox from '../components/CommandBox'
const features=[
 ['WebPilot','Navigate websites and coordinate browser workflows.',Globe],
 ['ResearchMind','Turn scattered sources into structured evidence.',Search],
 ['WebGuardian','Investigate suspicious sites with transparent findings.',ShieldCheck],
 ['OpportunityRadar','Organize opportunities, eligibility and deadlines.',Zap],
]
export default function Home(){
 const navigate=useNavigate()
 const start=(prompt)=>{sessionStorage.setItem('webmind_prompt',prompt);navigate('/workspace')}
 return <div className="landing"><Navbar/>
  <section className="hero container">
   <div className="hero-copy"><div className="eyebrow"><span className="live-pulse"/> THE AUTONOMOUS INTELLIGENCE LAYER</div>
    <h1>Stop Browsing.<br/><span>Start Accomplishing.</span></h1>
    <p className="hero-sub">One intelligent AI platform that explores the web, organizes research, investigates trust and turns your intentions into actionable workflows.</p>
    <div className="hero-buttons"><button className="btn btn-primary btn-large" onClick={()=>navigate('/signup')}>Launch WebMind <ArrowRight size={17}/></button><a className="text-link" href="#intelligence">Explore intelligence <span>↓</span></a></div>
    <div className="hero-proof"><span><CheckCircle2 size={15}/> Seven specialized agents</span><span><Network size={15}/> One orchestrator</span></div>
   </div>
   <div className="hero-visual"><div className="orb-glow"/><AIOrb/><div className="float-chip chip-one"><span className="mini-dot cyan"/> ResearchMind <small>ready</small></div><div className="float-chip chip-two"><span className="mini-dot violet"/> WebGuardian <small>standby</small></div><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/></div>
  </section>
  <section className="container command-section"><div className="section-eyebrow">START WITH AN INTENTION</div><h2>One request. The right intelligence.</h2><CommandBox onSubmit={start}/></section>
  <section id="intelligence" className="container feature-section"><div className="section-eyebrow">THE AGENT NETWORK</div><h2>Seven capabilities.<br/><span>One connected system.</span></h2><div className="feature-grid">{features.map(([name,desc,Icon])=><div className="feature-card" key={name}><div className="feature-icon"><Icon size={21}/></div><h3>{name}</h3><p>{desc}</p><span className="feature-arrow">↗</span></div>)}</div><p className="muted-note">Also includes ApplyMate, PriceHunter and AccessWeb in the workspace.</p></section>
  <section id="how" className="how-section"><div className="container how-inner"><div><div className="section-eyebrow">HOW IT WORKS</div><h2>From intention<br/>to <span>informed action.</span></h2></div><div className="steps"><div><b>01</b><section><h3>Describe your goal</h3><p>Use natural language. No complicated workflow setup.</p></section></div><div><b>02</b><section><h3>Agents coordinate</h3><p>The orchestrator selects specialist modules and creates a plan.</p></section></div><div><b>03</b><section><h3>Review the outcome</h3><p>See the result, limitations, sources and actions requiring approval.</p></section></div></div></div></section>
  <footer id="about" className="container footer"><div className="brand"><span className="brand-icon">✦</span> WEBMIND <b>AI</b></div><span>Don't browse the internet. Get things done.</span><span>© 2026 WEBMIND AI</span></footer>
 </div>
}
