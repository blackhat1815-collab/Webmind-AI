import { useState } from 'react'
import { ArrowUp, Sparkles } from 'lucide-react'
const examples=['Find legitimate AI internships for beginners','Research a company before applying','Compare laptops across shopping websites','Check whether a website looks suspicious']
export default function CommandBox({onSubmit, compact=false}) {
 const [prompt,setPrompt]=useState('')
 const submit=(e)=>{e.preventDefault();if(prompt.trim())onSubmit(prompt.trim())}
 return <div className={`command-card ${compact?'compact':''}`}>
  <div className="command-kicker"><Sparkles size={15}/> YOUR INTELLIGENCE, ON DEMAND</div>
  <form onSubmit={submit}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="What do you want to accomplish today?" rows={compact?2:3}/>
   <div className="command-footer"><span>WEBMIND will select the relevant agents</span><button className="send-btn" aria-label="Run task" type="submit" disabled={!prompt.trim()}><ArrowUp size={19}/></button></div>
  </form>
  {!compact&&<div className="examples">{examples.map(x=><button key={x} onClick={()=>setPrompt(x)}>{x}</button>)}</div>}
 </div>
}
