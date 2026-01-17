'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PropertyCard } from '@/components/property/property-card'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { properties } from '@/lib/mock-data'

export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  const [bedroomFilter, setBedroomFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        if (!property.title.toLowerCase().includes(query) &&
            !property.location.toLowerCase().includes(query) &&
            !property.description.toLowerCase().includes(query)) {
          return false
        }
      }

      // Status filter
      if (statusFilter !== 'all' && property.status !== statusFilter) {
        return false
      }

      // Type filter
      if (typeFilter !== 'all' && property.type !== typeFilter) {
        return false
      }

      // Price filter
      if (priceFilter !== 'all') {
        const price = property.price
        switch (priceFilter) {
          case 'under-1m':
            if (price >= 1000000) return false
            break
          case '1m-2m':
            if (price < 1000000 || price >= 2000000) return false
            break
          case '2m-5m':
            if (price < 2000000 || price >= 5000000) return false
            break
          case 'over-5m':
            if (price < 5000000) return false
            break
        }
      }

      // Bedroom filter
      if (bedroomFilter !== 'all') {
        const beds = property.bedrooms
        switch (bedroomFilter) {
          case '1':
            if (beds !== 1) return false
            break
          case '2':
            if (beds !== 2) return false
            break
          case '3':
            if (beds !== 3) return false
            break
          case '4+':
            if (beds < 4) return false
            break
        }
      }

      return true
    })
  }, [searchQuery, statusFilter, typeFilter, priceFilter, bedroomFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setTypeFilter('all')
    setPriceFilter('all')
    setBedroomFilter('all')
  }

  const hasActiveFilters = statusFilter !== 'all' || typeFilter !== 'all' || priceFilter !== 'all' || bedroomFilter !== 'all' || searchQuery

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Browse Properties
            </h1>
            <p className="text-xl text-gray-600">
              Discover your perfect property from our curated collection of premium listings.
            </p>
          </motion.div>

          {/* Search and Filters */}
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search by location, property name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12"
                />
              </div>
              <Button
                variant="outline"
                className="lg:hidden gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className={`grid grid-cols-2 lg:flex gap-4 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-[140px] h-12">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="for-sale">For Sale</SelectItem>
                    <SelectItem value="for-rent">For Rent</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full lg:w-[140px] h-12">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="vacation">Vacation</SelectItem>
                    <SelectItem value="investment">Investment</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="w-full lg:w-[160px] h-12">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under-1m">Under $1M</SelectItem>
                    <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                    <SelectItem value="2m-5m">$2M - $5M</SelectItem>
                    <SelectItem value="over-5m">Over $5M</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={bedroomFilter} onValueChange={setBedroomFilter}>
                  <SelectTrigger className="w-full lg:w-[130px] h-12">
                    <SelectValue placeholder="Bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Beds</SelectItem>
                    <SelectItem value="1">1 Bedroom</SelectItem>
                    <SelectItem value="2">2 Bedrooms</SelectItem>
                    <SelectItem value="3">3 Bedrooms</SelectItem>
                    <SelectItem value="4+">4+ Bedrooms</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600">
                  Showing {filteredProperties.length} of {properties.length} properties
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50">
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredProperties.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or search query</p>
              <Button onClick={clearFilters}>Clear All Filters</Button>
            </motion.div>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
