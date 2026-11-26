import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Workflow, Globe, Search, ShieldCheck, BriefcaseBusiness, ShoppingBag, Radar, Accessibility, History, LogOut, Orbit } from 'lucide-react'
const links = [
 ['Overview','/dashboard',LayoutDashboard],['AI Workspace','/workspace',Workflow],
 ['WebPilot','/module/webpilot',Globe],['ResearchMind','/module/researchmind',Search],
 ['WebGuardian','/module/webguardian',ShieldCheck],['ApplyMate','/module/applymate',BriefcaseBusiness],
 ['PriceHunter','/module/pricehunter',ShoppingBag],['OpportunityRadar','/module/opportunityradar',Radar],
 ['AccessWeb','/module/accessweb',Accessibility],
]
export default function Sidebar() {
 const navigate=useNavigate()
 return <aside className="sidebar">
  <div className="brand side-brand"><span className="brand-icon"><Orbit size={18}/></span> WEBMIND <b>AI</b></div>
  <div className="side-label">WORKSPACE</div>
  {links.map(([label,path,Icon])=><NavLink key={path} to={path} className={({isActive})=>`side-link ${isActive?'active':''}`}><Icon size={17}/>{label}</NavLink>)}
  <div className="side-bottom"><div className="side-label">ACCOUNT</div><button className="side-link" onClick={()=>{localStorage.removeItem('webmind_token');localStorage.removeItem('webmind_user');navigate('/')}}><LogOut size={17}/> Sign out</button></div>
 </aside>
}
