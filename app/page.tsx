'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Search, MapPin, Home, DollarSign, Bed, Star, ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PropertyCard } from '@/components/property/property-card'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { properties, testimonials, companyStats } from '@/lib/mock-data'
import { PublicHeader } from '@/components/layout/public-header'
import { PublicFooter } from '@/components/layout/public-footer'

export default function HomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const featuredProperties = properties.slice(0, 4)

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      
      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-24 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="py-12 lg:py-0"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                      <Image
                        src={`https://images.unsplash.com/photo-150${i}003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face`}
                        alt=""
                        width={32}
                        height={32}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600 font-medium">12K+ people trust us</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Step Into a World of{' '}
                <span className="text-green-600">Premium Real Estate</span>
              </h1>

              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                From luxury villas to modern apartments, explore handpicked properties that match your lifestyle and investment goals.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/properties">
                  <Button variant="orange" size="lg" className="gap-2">
                    Explore Properties
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Get Consultation
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=900&fit=crop"
                  alt="Luxury Property"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Search Bar Overlay */}
              <div className="absolute -bottom-8 left-4 right-4 lg:left-8 lg:right-8 bg-white rounded-2xl shadow-xl p-4 lg:p-6">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="col-span-2 lg:col-span-1">
                    <Select defaultValue="apartment">
                      <SelectTrigger className="border-0 bg-gray-50">
                        <div className="flex items-center gap-2">
                          <Home className="w-4 h-4 text-gray-400" />
                          <SelectValue placeholder="Type" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="house">House</SelectItem>
                        <SelectItem value="villa">Villa</SelectItem>
                        <SelectItem value="condo">Condo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Select defaultValue="2">
                      <SelectTrigger className="border-0 bg-gray-50">
                        <div className="flex items-center gap-2">
                          <Bed className="w-4 h-4 text-gray-400" />
                          <SelectValue placeholder="Beds" />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Bed</SelectItem>
                        <SelectItem value="2">2 Beds</SelectItem>
                        <SelectItem value="3">3 Beds</SelectItem>
                        <SelectItem value="4">4+ Beds</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        placeholder="Dubai, UAE" 
                        className="border-0 bg-gray-50 pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        placeholder="1,000,000" 
                        className="border-0 bg-gray-50 pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <Button className="w-full gap-2">
                      <Search className="w-4 h-4" />
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="py-24 mt-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Handpicked Listings,<br />Just for You
            </h2>
            <p className="text-gray-600 max-w-xl">
              Browse our curated collection of the finest homes and investment opportunities in the market.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button variant="outline" size="lg" className="gap-2">
                View All Properties
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">About Us</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We are more than just a real estate agency — we are your trusted partner in finding the perfect property. With years of experience in the market, our team blends local expertise with international standards to deliver exceptional results. From luxury villas to high-rise apartments, we handpick every listing to match your lifestyle and investment goals.
              </p>
              <Link href="/about">
                <Button variant="outline" className="gap-2">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter end={companyStats.happyClients} suffix="+" />
                </div>
                <p className="text-gray-500 text-sm">Happy families moved into their dream homes</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter end={companyStats.propertiesSold} suffix="+" />
                </div>
                <p className="text-gray-500 text-sm">Properties sold across the market</p>
              </div>
              <div className="col-span-2 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter end={companyStats.yearsExperience} suffix="+ years" />
                </div>
                <p className="text-gray-500 text-sm">Trusted market experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Projects Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Signature Projects</h2>
              <p className="text-gray-600 max-w-xl">
                Explore our exclusive developments, each crafted with world-class design, premium locations, and unmatched quality.
              </p>
            </div>
            <Link href="/properties">
              <Button variant="outline" className="gap-2">
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {properties.slice(4, 7).map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/property/${property.id}`}>
                  <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-xl font-semibold mb-1">{property.title}</h3>
                      <p className="text-white/80 text-sm">{property.description.slice(0, 60)}...</p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
              <p className="text-gray-600 mb-8">
                Real stories from happy homeowners and investors who found their perfect property with us.
              </p>

              <div className="flex items-center gap-2 mb-8">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-gray-600 font-medium">4.9</span>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8">
                <Quote className="w-10 h-10 text-orange-500 mb-4" />
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  &ldquo;{testimonials[testimonialIndex].text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image
                      src={testimonials[testimonialIndex].avatar}
                      alt={testimonials[testimonialIndex].name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonials[testimonialIndex].name}</p>
                      <p className="text-sm text-gray-500">{testimonials[testimonialIndex].role}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden hidden lg:block"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=800&fit=crop"
                alt="Happy Client"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-green-600">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-green-100 mb-8 max-w-xl mx-auto">
              Let our experts guide you through the process. Schedule a free consultation today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/properties">
                <Button variant="secondary" size="lg" className="gap-2 bg-white text-green-600 hover:bg-gray-100">
                  Browse Properties
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
