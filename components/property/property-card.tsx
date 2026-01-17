'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Maximize, ArrowUpRight } from 'lucide-react'
import { Property } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface PropertyCardProps {
  property: Property
  index?: number
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const statusColors = {
    'for-sale': 'success',
    'for-rent': 'info',
    'sold': 'secondary',
  } as const

  const statusLabels = {
    'for-sale': 'For Sale',
    'for-rent': 'For Rent',
    'sold': 'Sold',
  }

  const typeLabels = {
    residential: 'Residential',
    commercial: 'Commercial',
    luxury: 'Luxury',
    vacation: 'Vacation',
    investment: 'Investment',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/property/${property.id}`}>
        <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant={statusColors[property.status]}>
                {statusLabels[property.status]}
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-5 h-5 text-gray-900" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                <MapPin className="w-3.5 h-3.5 text-white" />
                <span className="text-white text-xs font-medium">{property.location.split(',')[0]}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-green-600 transition-colors line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
              <MapPin className="w-4 h-4" />
              <span className="line-clamp-1">{property.location}</span>
            </div>

            {/* Features */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                <Bed className="w-4 h-4" />
                <span>{property.bedrooms} Beds</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                <Bath className="w-4 h-4" />
                <span>{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                <Maximize className="w-4 h-4" />
                <span>{property.sqft.toLocaleString()} sq.ft.</span>
              </div>
            </div>

            {/* Price and Type */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-xl font-bold text-gray-900">
                {formatPrice(property.price)}
              </span>
              <span className="text-xs text-gray-500">
                {typeLabels[property.type]}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
