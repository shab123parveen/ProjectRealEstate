'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { PropertyProvider } from '@/context/property-context'
import { useAuth } from '@/context/auth-context'
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar'
import { Toaster } from '@/components/ui/toaster'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <PropertyProvider>
      <div className="min-h-screen bg-gray-50">
        <DashboardSidebar />
        <main className="ml-64">
          {children}
        </main>
        <Toaster />
      </div>
    </PropertyProvider>
  )
}
