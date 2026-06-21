import { Leaf } from 'lucide-react'
export function Logo({ light = false }: { light?: boolean }) { return <div className={`logo ${light ? 'logo-light' : ''}`}><span className="logo-mark"><Leaf size={18} strokeWidth={2.5} /></span><span>EcoTrack</span></div> }
