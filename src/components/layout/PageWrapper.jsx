import React from 'react'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function PageWrapper({ children }) {
  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <div className="lg:pl-64 min-h-screen">
        {children}
        <BottomNav />
      </div>
    </div>
  )
}
