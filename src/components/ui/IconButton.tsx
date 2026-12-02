import type { ComponentProps } from 'react'
import { iconButtonClass } from '@/lib/styles'

type Props = ComponentProps<'button'> & { label: string }

export function IconButton({ label, className = '', children, ...rest }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`${iconButtonClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}