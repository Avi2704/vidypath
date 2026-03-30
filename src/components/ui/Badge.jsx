import React from 'react'
import { twMerge } from 'tailwind-merge'

export function Badge({ className, variant = 'primary', children, ...props }) {
  const variants = {
    primary: 'bg-indigo-light text-indigo',
    secondary: 'bg-saffron-light text-saffron',
    success: 'bg-green-light text-green',
    danger: 'bg-red-100 text-red-600',
    warning: 'bg-yellow-100 text-yellow-600',
    outline: 'border border-indigo-light text-indigo-mid',
  }

  return (
    <span
      className={twMerge(
        'px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider inline-flex items-center justify-center',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
