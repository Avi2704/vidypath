import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function Button({ className, variant = 'primary', size = 'md', ...props }) {
  const variants = {
    primary: 'bg-indigo text-white hover:bg-indigo-mid',
    secondary: 'bg-saffron text-white hover:bg-saffron-mid',
    outline: 'border-2 border-indigo text-indigo hover:bg-indigo-light',
    ghost: 'text-indigo hover:bg-indigo-light',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      className={twMerge(
        'rounded-xl font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
