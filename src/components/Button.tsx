import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './components.css'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  fullWidth?: boolean
  children: ReactNode
}

export default function Button({
  variant = 'primary',
  fullWidth,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`kp-btn kp-btn-${variant} ${fullWidth ? 'kp-btn-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
