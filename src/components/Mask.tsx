import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

/** A line of display type that rises out of a mask on scroll. */
export default function Mask({ children, className = '' }: Props) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <span className="block" data-mask>
        {children}
      </span>
    </span>
  )
}
