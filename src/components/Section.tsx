import type { ReactNode } from 'react';
export function Section({id, label, children, className = ''}: {id:string;label:string;children:ReactNode;className?:string}) {return <section id={id} className={`section ${className}`} data-effect="section"><div className="section-label"><span>{label}</span><span>HARSHINI AGGARWAL ↗</span></div>{children}</section>}
