import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Leaf } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { useEco } from '../context/EcoContext'

const steps = ['Home', 'Travel', 'Food', 'Lifestyle']
export function Onboarding() {
  const { profile, updateProfile } = useEco(); const navigate = useNavigate(); const [step, setStep] = useState(0); const [form, setForm] = useState(profile)
  const finish = () => { updateProfile({ ...form, onboarded: true }); navigate('/app') }
  return <div className="onboarding"><header><Logo/><button className="text-btn" onClick={() => navigate('/app')}>Skip for now</button></header><main><div className="step-line">{steps.map((s,i)=><div className={i<=step?'done':''} key={s}><i>{i<step?<Check size={14}/>:i+1}</i><span>{s}</span></div>)}</div>
    <div className="onboard-card"><span className="onboard-icon"><Leaf /></span><span className="eyebrow">STEP {step+1} OF 4</span>
    {step===0 && <><h1>Let’s start with your home.</h1><p>This gives us a useful baseline. Estimates are fine—you can update anything later.</p><div className="form-grid"><label>Your first name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} maxLength={60}/></label><label>Country<select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}><option>India</option><option>United Kingdom</option><option>United States</option><option>Australia</option></select></label><label>People in your household<input type="number" min="1" max="20" value={form.householdSize} onChange={e=>setForm({...form,householdSize:Number(e.target.value)})}/></label><label>Monthly electricity (kWh)<input type="number" min="0" max="10000" value={form.electricity} onChange={e=>setForm({...form,electricity:Number(e.target.value)})}/></label></div></>}
    {step===1 && <><h1>How do you usually get around?</h1><p>Choose the option that best describes a typical week.</p><Choice value={form.transport} options={['Mostly car','Car and metro','Mostly public transport','Walk or cycle','Work from home']} onChange={transport=>setForm({...form,transport})}/></>}
    {step===2 && <><h1>What does your plate look like?</h1><p>There’s no right answer. This helps tailor practical food suggestions.</p><Choice value={form.diet} options={['Meat most days','Mixed','Low meat','Vegetarian','Vegan']} onChange={diet=>setForm({...form,diet})}/></>}
    {step===3 && <><h1>A little about your lifestyle.</h1><p>Last step—two quick estimates.</p><div className="form-grid one"><label>How often do you buy new items?<select value={form.shopping} onChange={e=>setForm({...form,shopping:e.target.value})}><option>Rarely</option><option>Sometimes</option><option>Often</option></select></label><label>How much household waste do you recycle?<select value={form.waste} onChange={e=>setForm({...form,waste:e.target.value})}><option>Most of it</option><option>Some recycling</option><option>Very little</option></select></label></div></>}
    <div className="onboard-actions"><button className="btn btn-ghost" disabled={step===0} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={18}/> Back</button><button className="btn btn-primary" onClick={()=>step===3?finish():setStep(s=>s+1)}>{step===3?'See my footprint':'Continue'} <ArrowRight size={18}/></button></div></div></main></div>
}
function Choice({value,options,onChange}:{value:string;options:string[];onChange:(v:string)=>void}) { return <div className="choices">{options.map(o=><button className={value===o?'selected':''} onClick={()=>onChange(o)} key={o}><span>{o}</span>{value===o&&<Check size={18}/>}</button>)}</div> }
