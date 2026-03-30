import React from 'react'
import { twMerge } from 'tailwind-merge'

export function Card({ className, children, ...props }) {
  return (
    <div
      className={twMerge(
        'bg-white rounded-3xl shadow-xl shadow-indigo/5 p-6 border border-indigo-light',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
