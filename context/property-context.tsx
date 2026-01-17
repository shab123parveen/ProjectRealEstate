'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Property, properties as initialProperties, agents } from '@/lib/mock-data'
import { generateId } from '@/lib/utils'

interface PropertyContextType {
  properties: Property[]
  addProperty: (property: Omit<Property, 'id' | 'agent' | 'views' | 'createdAt'>) => void
  updateProperty: (id: string, updates: Partial<Property>) => void
  deleteProperty: (id: string) => void
  getProperty: (id: string) => Property | undefined
  loading: boolean
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined)

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load from localStorage or use initial data
    const stored = localStorage.getItem('realestate-properties')
    if (stored) {
      setProperties(JSON.parse(stored))
    } else {
      setProperties(initialProperties)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    // Persist to localStorage
    if (!loading && properties.length > 0) {
      localStorage.setItem('realestate-properties', JSON.stringify(properties))
    }
  }, [properties, loading])

  const addProperty = (propertyData: Omit<Property, 'id' | 'agent' | 'views' | 'createdAt'>) => {
    const newProperty: Property = {
      ...propertyData,
      id: `prop-${generateId()}`,
      agent: agents[Math.floor(Math.random() * agents.length)],
      views: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }
    setProperties(prev => [newProperty, ...prev])
  }

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    )
  }

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id))
  }

  const getProperty = (id: string) => {
    return properties.find(p => p.id === id)
  }

  return (
    <PropertyContext.Provider
      value={{ properties, addProperty, updateProperty, deleteProperty, getProperty, loading }}
    >
      {children}
    </PropertyContext.Provider>
  )
}

export function useProperties() {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error('useProperties must be used within PropertyProvider')
  }
  return context
}
