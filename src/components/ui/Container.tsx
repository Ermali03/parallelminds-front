import { ReactNode } from 'react'

export default function Container({
  children,
  className = '',
  size = 'default'
}: {
  children: ReactNode
  className?: string
  size?: 'default' | 'wide'
}) {
  const max = size === 'wide' ? 'max-w-[1440px]' : 'max-w-[1240px]'
  return <div className={`mx-auto w-full ${max} px-5 sm:px-8 ${className}`}>{children}</div>
}
