import { Globe, Search, ShieldCheck, BriefcaseBusiness, ShoppingBag, Radar, Accessibility } from 'lucide-react'
const icons={WebPilot:Globe,ResearchMind:Search,WebGuardian:ShieldCheck,ApplyMate:BriefcaseBusiness,PriceHunter:ShoppingBag,OpportunityRadar:Radar,AccessWeb:Accessibility}
export default function AgentCard({name,description,active=false}) {
 const Icon=icons[name]||Search
 return <div className={`agent-card ${active?'agent-active':''}`}><div className="agent-icon"><Icon size={19}/></div><div><h3>{name}</h3><p>{description}</p></div><span className="agent-dot"/></div>
}
