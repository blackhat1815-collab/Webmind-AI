import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Activity, Clock3, Layers3, Sparkles } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import CommandBox from '../components/CommandBox'
import AgentCard from '../components/AgentCard'
import { getTasks,runTask } from '../services/api'
const agents=[
 ['WebPilot','Browser navigation and page extraction'],['ResearchMind','Evidence-led research planning'],['WebGuardian','Website trust investigation'],
 ['ApplyMate','Application preparation'],['PriceHunter','Product comparison workflows'],['OpportunityRadar','Opportunity discovery'],['AccessWeb','Voice and accessible web']
]
export default function Dashboard(){
 const [tasks,setTasks]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false),navigate=useNavigate()
 const user=JSON.parse(localStorage.getItem('webmind_user')||'{}')
 async function load(){try{setTasks(await getTasks())}catch(e){setError(e.response?.data?.detail||'Unable to load task history.')}}
 useEffect(()=>{load()},[])
 async function submit(prompt){setBusy(true);setError('');try{const task=await runTask(prompt);setTasks(old=>[task,...old]);navigate('/workspace',{state:{task}})}catch(e){setError(e.response?.data?.detail||'Task could not be started.')}finally{setBusy(false)}}
 return <div className="app-shell"><Sidebar/><main className="app-main"><div className="topbar"><span>INTELLIGENCE CONSOLE / OVERVIEW</span><div><span className="status-pill"><i/> SYSTEM READY</span><span className="avatar">{(user.name||'W').slice(0,1).toUpperCase()}</span></div></div>
 <div className="dashboard-content"><div className="welcome-row"><div><div className="section-eyebrow">YOUR COMMAND CENTER</div><h1>Good to see you, {user.name?.split(' ')[0]||'Explorer'}.</h1><p>What would you like to accomplish today?</p></div><div className="date-chip"><Activity size={15}/> AI SYSTEM <b>ONLINE</b></div></div>
 <CommandBox onSubmit={submit}/>{busy&&<p className="muted-note">Coordinating your request…</p>}{error&&<div className="error-box">{error}</div>}
 <div className="stats-grid"><div className="stat-card"><Layers3/><span>WORKFLOWS</span><strong>{tasks.length}</strong><small>Saved in your account</small></div><div className="stat-card"><Sparkles/><span>AGENT NETWORK</span><strong>07</strong><small>Specialist modules</small></div><div className="stat-card"><Clock3/><span>EXECUTION MODE</span><strong className="stat-demo">AI</strong><small>Provider status available in API health</small></div></div>
 <div className="section-head"><div><div className="section-eyebrow">SPECIALIST NETWORK</div><h2>Your intelligence agents</h2></div></div><div className="agent-grid">{agents.map(([n,d])=><div key={n} onClick={()=>navigate('/module/'+n.toLowerCase())} className="agent-click"><AgentCard name={n} description={d}/></div>)}</div>
 <div className="section-head"><div><div className="section-eyebrow">RECENT ACTIVITY</div><h2>Recent workflows</h2></div><button className="subtle-btn" onClick={()=>navigate('/workspace')}>Open workspace <ArrowUpRight size={15}/></button></div>
 <div className="history-list">{tasks.length===0?<div className="empty-state">No workflows yet. Start with the command box above.</div>:tasks.slice(0,5).map(t=><div className="history-row" key={t.id}><span className="history-icon"><Sparkles size={17}/></span><div><b>{t.prompt}</b><small>Workflow #{t.id} · {t.mode} mode</small></div><span className="history-status">{t.status}</span></div>)}</div>
 </div></main></div>
}
