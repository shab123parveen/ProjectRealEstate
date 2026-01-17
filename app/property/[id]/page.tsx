'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Maximize, Calendar, Eye, ArrowLeft, Heart, Share2, Phone, Mail, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'
import { properties } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface PropertyPageProps {
  params: Promise<{ id: string }>
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  const resolvedParams = use(params)
  const property = properties.find(p => p.id === resolvedParams.id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showContactModal, setShowContactModal] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const { toast } = useToast()

  if (!property) {
    return (
      <div className="min-h-screen bg-white">
        <PublicHeader />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <Link href="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
        <PublicFooter />
      </div>
    )
  }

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

  const handleBookVisit = () => {
    setShowContactModal(true)
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowContactModal(false)
    toast({
      title: 'Request Submitted',
      description: 'Our agent will contact you within 24 hours.',
      variant: 'success'
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast({
      title: 'Link Copied',
      description: 'Property link has been copied to clipboard.',
    })
  }

  const handleFavorite = () => {
    setIsFavorite(!isFavorite)
    toast({
      title: isFavorite ? 'Removed from Favorites' : 'Added to Favorites',
      description: isFavorite ? 'Property removed from your saved list.' : 'Property saved to your favorites.',
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <main className="pt-24">
        {/* Back Button */}
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <Link href="/properties" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
        </div>

        {/* Image Gallery */}
        <section className="container mx-auto px-4 lg:px-8 mb-8">
          <div className="grid lg:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-2 relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={property.images[selectedImage]}
                alt={property.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4">
                <Badge variant={statusColors[property.status]} className="text-sm px-3 py-1">
                  {statusLabels[property.status]}
                </Badge>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={handleFavorite}
                  className={`w-10 h-10 rounded-full ${isFavorite ? 'bg-red-500' : 'bg-white/90'} backdrop-blur-sm flex items-center justify-center transition-colors`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white text-white' : 'text-gray-700'}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center"
                >
                  <Share2 className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </motion.div>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
              {property.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${selectedImage === index ? 'border-green-500' : 'border-transparent'}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image}
                    alt={`${property.title} ${index + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Property Details */}
        <section className="container mx-auto px-4 lg:px-8 pb-20">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-5 h-5" />
                      <span>{property.address}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-600">
                      {formatPrice(property.price)}
                    </div>
                    {property.status === 'for-rent' && (
                      <span className="text-gray-500">/month</span>
                    )}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-6 py-6 border-y border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Bed className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{property.bedrooms}</div>
                      <div className="text-sm text-gray-500">Bedrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Bath className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{property.bathrooms}</div>
                      <div className="text-sm text-gray-500">Bathrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Maximize className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{property.sqft.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">Sq. Ft.</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{property.yearBuilt}</div>
                      <div className="text-sm text-gray-500">Year Built</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{property.views.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">Views</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </motion.div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Location</h2>
                <div className="aspect-[2/1] rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p className="font-medium">{property.location}</p>
                    <p className="text-sm">{property.address}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Listed By</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={property.agent.avatar}
                      alt={property.agent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{property.agent.name}</h4>
                    <p className="text-sm text-green-600">{property.agent.role}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-3 text-gray-600 hover:text-gray-900">
                    <Phone className="w-5 h-5" />
                    <span>{property.agent.phone}</span>
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-3 text-gray-600 hover:text-gray-900">
                    <Mail className="w-5 h-5" />
                    <span>{property.agent.email}</span>
                  </a>
                </div>

                <div className="space-y-3">
                  <Button className="w-full" onClick={handleBookVisit}>
                    Book a Visit
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => setShowContactModal(true)}>
                    Contact Agent
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Modal */}
      <Dialog open={showContactModal} onOpenChange={setShowContactModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact Agent</DialogTitle>
            <DialogDescription>
              Fill out the form below and our agent will get back to you within 24 hours.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" required />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="+1 (555) 000-0000" required />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                className="flex min-h-[100px] w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:border-transparent"
                placeholder="I'm interested in this property..."
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <PublicFooter />
    </div>
  )
}
