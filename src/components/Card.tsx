import type { HTMLAttributes, ReactNode } from 'react'
import './components.css'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export default function Card({ children, className = '', style, ...rest }: CardProps) {
  return (
    <div className={`kp-card ${className}`} style={style} {...rest}>
      {children}
    </div>
  )
}
