import type { ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return <header className="page-header"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1><p>{description}</p></div>{action}</header>
}
export function Card({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) { return <section id={id} className={`card ${className}`}>{children}</section> }
export function Change({ value, inverse = false }: { value: number; inverse?: boolean }) { const good = inverse ? value > 0 : value < 0; return <span className={`change ${good ? 'good' : 'bad'}`}>{value < 0 ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}{Math.abs(value)}%</span> }
export function Progress({ value, label }: { value: number; label: string }) { return <div className="progress-wrap"><div className="progress-label"><span>{label}</span><strong>{Math.min(100, Math.round(value))}%</strong></div><div className="progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}><span style={{ width: `${Math.min(100, value)}%` }} /></div></div> }
