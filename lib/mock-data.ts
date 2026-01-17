export interface Property {
  id: string
  title: string
  description: string
  price: number
  location: string
  address: string
  bedrooms: number
  bathrooms: number
  sqft: number
  type: 'residential' | 'commercial' | 'luxury' | 'vacation' | 'investment'
  status: 'for-sale' | 'for-rent' | 'sold'
  images: string[]
  features: string[]
  agent: Agent
  views: number
  createdAt: string
  yearBuilt: number
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  role: string
  properties: number
  sales: number
}

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  interestedIn: string[]
  status: 'active' | 'pending' | 'closed'
}

export interface Transaction {
  id: string
  propertyId: string
  propertyTitle: string
  type: 'sale' | 'rent'
  amount: number
  commission: number
  date: string
  status: 'completed' | 'pending' | 'cancelled'
}

export interface Document {
  id: string
  name: string
  type: 'contract' | 'deed' | 'inspection' | 'insurance' | 'other'
  propertyId: string
  propertyTitle: string
  uploadedAt: string
  size: string
}

// High-quality property images from Unsplash
const propertyImages = [
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop',
]

const avatarImages = [
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
]

export const agents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Sarah Johnson',
    email: 'sarah@realestatepro.com',
    phone: '+1 (555) 123-4567',
    avatar: avatarImages[1],
    role: 'Senior Agent',
    properties: 24,
    sales: 156
  },
  {
    id: 'agent-2',
    name: 'Michael Chen',
    email: 'michael@realestatepro.com',
    phone: '+1 (555) 234-5678',
    avatar: avatarImages[0],
    role: 'Luxury Specialist',
    properties: 18,
    sales: 89
  },
  {
    id: 'agent-3',
    name: 'Emily Rodriguez',
    email: 'emily@realestatepro.com',
    phone: '+1 (555) 345-6789',
    avatar: avatarImages[4],
    role: 'Property Manager',
    properties: 32,
    sales: 201
  },
]

export const properties: Property[] = [
  {
    id: 'prop-1',
    title: 'Modern Downtown Loft',
    description: 'Stunning modern loft in the heart of the financial district. Features floor-to-ceiling windows, exposed brick, and premium finishes throughout. Perfect for professionals seeking urban luxury living.',
    price: 1250000,
    location: 'Financial District, NYC',
    address: '123 Wall Street, New York, NY 10005',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1850,
    type: 'commercial',
    status: 'for-sale',
    images: [propertyImages[0], propertyImages[1], propertyImages[2]],
    features: ['City View', 'Concierge', 'Gym', 'Rooftop Access', 'Smart Home'],
    agent: agents[0],
    views: 1247,
    createdAt: '2024-01-15',
    yearBuilt: 2019
  },
  {
    id: 'prop-2',
    title: 'Lakeside Villa',
    description: 'Breathtaking lakeside villa with panoramic water views. This luxury property features a private dock, infinity pool, and meticulously landscaped gardens. The epitome of waterfront living.',
    price: 2850000,
    location: 'Lake Tahoe, CA',
    address: '456 Lakeshore Drive, Lake Tahoe, CA 96150',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    type: 'luxury',
    status: 'for-sale',
    images: [propertyImages[3], propertyImages[4], propertyImages[5]],
    features: ['Lake View', 'Private Dock', 'Infinity Pool', 'Wine Cellar', 'Guest House'],
    agent: agents[1],
    views: 892,
    createdAt: '2024-02-20',
    yearBuilt: 2021
  },
  {
    id: 'prop-3',
    title: 'Urban Penthouse',
    description: 'Exclusive penthouse in the prestigious Soho district. Features wraparound terrace, private elevator, and designer interiors. Unparalleled luxury in the heart of London.',
    price: 3500000,
    location: 'Soho, London',
    address: '789 Oxford Street, London W1D 2HG',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1400,
    type: 'residential',
    status: 'for-rent',
    images: [propertyImages[6], propertyImages[7], propertyImages[8]],
    features: ['Terrace', 'Private Elevator', 'Concierge', 'Parking', 'Security'],
    agent: agents[2],
    views: 654,
    createdAt: '2024-03-10',
    yearBuilt: 2022
  },
  {
    id: 'prop-4',
    title: 'Smart City Studio',
    description: 'Ultra-modern studio apartment with cutting-edge smart home technology. Located in trendy SoHo with easy access to galleries, restaurants, and nightlife.',
    price: 1450000,
    location: 'SoHo, New York City',
    address: '321 Broadway, New York, NY 10013',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2250,
    type: 'commercial',
    status: 'for-sale',
    images: [propertyImages[9], propertyImages[10], propertyImages[11]],
    features: ['Smart Home', 'High Ceilings', 'Hardwood Floors', 'Doorman', 'Laundry'],
    agent: agents[0],
    views: 1089,
    createdAt: '2024-01-28',
    yearBuilt: 2020
  },
  {
    id: 'prop-5',
    title: 'Luxury Waterfront Apartment',
    description: 'Elegant waterfront apartment with stunning ocean views. Features marble bathrooms, chef\'s kitchen, and resort-style amenities.',
    price: 2200000,
    location: 'Miami Beach, FL',
    address: '555 Ocean Drive, Miami Beach, FL 33139',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2100,
    type: 'luxury',
    status: 'for-rent',
    images: [propertyImages[1], propertyImages[2], propertyImages[3]],
    features: ['Ocean View', 'Beach Access', 'Pool', 'Spa', 'Valet Parking'],
    agent: agents[1],
    views: 2341,
    createdAt: '2024-02-05',
    yearBuilt: 2023
  },
  {
    id: 'prop-6',
    title: 'Contemporary Family Townhouse',
    description: 'Spacious townhouse perfect for families. Features backyard garden, home office, and proximity to top-rated schools.',
    price: 1980000,
    location: 'Park Slope, Brooklyn',
    address: '234 Prospect Park West, Brooklyn, NY 11215',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    type: 'residential',
    status: 'for-sale',
    images: [propertyImages[4], propertyImages[5], propertyImages[6]],
    features: ['Garden', 'Home Office', 'Garage', 'Fireplace', 'Basement'],
    agent: agents[2],
    views: 756,
    createdAt: '2024-03-18',
    yearBuilt: 2018
  },
  {
    id: 'prop-7',
    title: 'Executive Business Condo',
    description: 'Premium condo in Chicago\'s prestigious downtown area. Ideal for executives seeking convenience and sophistication.',
    price: 1150000,
    location: 'Downtown Chicago, IL',
    address: '888 Michigan Avenue, Chicago, IL 60611',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1600,
    type: 'commercial',
    status: 'for-sale',
    images: [propertyImages[7], propertyImages[8], propertyImages[9]],
    features: ['Lake View', 'Gym', 'Business Center', 'Doorman', 'Parking'],
    agent: agents[0],
    views: 445,
    createdAt: '2024-01-22',
    yearBuilt: 2017
  },
  {
    id: 'prop-8',
    title: 'Suburban Smart Home',
    description: 'State-of-the-art smart home in Silicon Valley. Solar-powered with Tesla charging, home automation, and sustainable features.',
    price: 4250000,
    location: 'Palo Alto, CA',
    address: '1234 Innovation Way, Palo Alto, CA 94301',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3750,
    type: 'luxury',
    status: 'for-sale',
    images: [propertyImages[10], propertyImages[11], propertyImages[0]],
    features: ['Solar Panels', 'EV Charging', 'Home Theater', 'Pool', 'Smart Home'],
    agent: agents[1],
    views: 1567,
    createdAt: '2024-02-28',
    yearBuilt: 2024
  },
  {
    id: 'prop-9',
    title: 'Marina Heights Residences',
    description: 'Exclusive waterfront living with marina access. Premium finishes and world-class amenities.',
    price: 1890000,
    location: 'Dubai Marina, UAE',
    address: '42 Marina Walk, Dubai Marina, UAE',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1950,
    type: 'vacation',
    status: 'for-sale',
    images: [propertyImages[2], propertyImages[3], propertyImages[4]],
    features: ['Marina View', 'Private Beach', 'Gym', 'Concierge', 'Infinity Pool'],
    agent: agents[2],
    views: 2890,
    createdAt: '2024-03-05',
    yearBuilt: 2022
  },
  {
    id: 'prop-10',
    title: 'Palm Jumeirah Beach Villa',
    description: 'Stunning beach villa on the iconic Palm Jumeirah. Private beach, panoramic sea views, and unrivaled luxury.',
    price: 5500000,
    location: 'Palm Jumeirah, Dubai',
    address: 'Frond A, Palm Jumeirah, Dubai, UAE',
    bedrooms: 6,
    bathrooms: 5,
    sqft: 4500,
    type: 'luxury',
    status: 'for-sale',
    images: [propertyImages[5], propertyImages[6], propertyImages[7]],
    features: ['Private Beach', 'Infinity Pool', 'Home Cinema', 'Staff Quarters', 'Garage'],
    agent: agents[1],
    views: 3456,
    createdAt: '2024-01-10',
    yearBuilt: 2021
  },
  {
    id: 'prop-11',
    title: 'Modern Garden Residence',
    description: 'Beautiful modern home with expansive gardens and outdoor entertainment areas. Perfect blend of indoor-outdoor living.',
    price: 985000,
    location: 'Austin, TX',
    address: '567 Hill Country Blvd, Austin, TX 78746',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2050,
    type: 'residential',
    status: 'for-sale',
    images: [propertyImages[8], propertyImages[9], propertyImages[10]],
    features: ['Large Garden', 'Outdoor Kitchen', 'Pool', 'Fire Pit', 'Workshop'],
    agent: agents[0],
    views: 678,
    createdAt: '2024-02-12',
    yearBuilt: 2019
  },
  {
    id: 'prop-12',
    title: 'Riverside Luxury Condo',
    description: 'Elegant riverside condo with stunning Thames views. Walking distance to top attractions and business centers.',
    price: 2450000,
    location: 'Canary Wharf, London',
    address: '15 Riverside Tower, London E14 5AB',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1900,
    type: 'vacation',
    status: 'for-rent',
    images: [propertyImages[11], propertyImages[0], propertyImages[1]],
    features: ['River View', 'Gym', 'Concierge', 'Parking', 'Balcony'],
    agent: agents[2],
    views: 934,
    createdAt: '2024-03-22',
    yearBuilt: 2020
  },
]

export const clients: Client[] = [
  {
    id: 'client-1',
    name: 'Robert Williams',
    email: 'robert@email.com',
    phone: '+1 (555) 111-2222',
    avatar: avatarImages[2],
    interestedIn: ['prop-1', 'prop-4'],
    status: 'active'
  },
  {
    id: 'client-2',
    name: 'Jennifer Davis',
    email: 'jennifer@email.com',
    phone: '+1 (555) 333-4444',
    avatar: avatarImages[4],
    interestedIn: ['prop-2', 'prop-8'],
    status: 'pending'
  },
  {
    id: 'client-3',
    name: 'David Kim',
    email: 'david@email.com',
    phone: '+1 (555) 555-6666',
    avatar: avatarImages[3],
    interestedIn: ['prop-5', 'prop-9'],
    status: 'active'
  },
]

export const transactions: Transaction[] = [
  {
    id: 'trans-1',
    propertyId: 'prop-1',
    propertyTitle: 'Modern Downtown Loft',
    type: 'sale',
    amount: 1250000,
    commission: 37500,
    date: '2024-01-20',
    status: 'completed'
  },
  {
    id: 'trans-2',
    propertyId: 'prop-3',
    propertyTitle: 'Urban Penthouse',
    type: 'rent',
    amount: 8500,
    commission: 8500,
    date: '2024-02-15',
    status: 'completed'
  },
  {
    id: 'trans-3',
    propertyId: 'prop-6',
    propertyTitle: 'Contemporary Family Townhouse',
    type: 'sale',
    amount: 1980000,
    commission: 59400,
    date: '2024-03-01',
    status: 'pending'
  },
  {
    id: 'trans-4',
    propertyId: 'prop-10',
    propertyTitle: 'Palm Jumeirah Beach Villa',
    type: 'sale',
    amount: 5500000,
    commission: 165000,
    date: '2024-03-10',
    status: 'completed'
  },
]

export const documents: Document[] = [
  {
    id: 'doc-1',
    name: 'Purchase Agreement - Modern Downtown Loft',
    type: 'contract',
    propertyId: 'prop-1',
    propertyTitle: 'Modern Downtown Loft',
    uploadedAt: '2024-01-18',
    size: '2.4 MB'
  },
  {
    id: 'doc-2',
    name: 'Property Deed - Lakeside Villa',
    type: 'deed',
    propertyId: 'prop-2',
    propertyTitle: 'Lakeside Villa',
    uploadedAt: '2024-02-22',
    size: '1.8 MB'
  },
  {
    id: 'doc-3',
    name: 'Home Inspection Report - Urban Penthouse',
    type: 'inspection',
    propertyId: 'prop-3',
    propertyTitle: 'Urban Penthouse',
    uploadedAt: '2024-03-05',
    size: '5.2 MB'
  },
  {
    id: 'doc-4',
    name: 'Insurance Policy - Palm Jumeirah Villa',
    type: 'insurance',
    propertyId: 'prop-10',
    propertyTitle: 'Palm Jumeirah Beach Villa',
    uploadedAt: '2024-01-12',
    size: '1.1 MB'
  },
]

// Analytics data
export const monthlyAnalytics = [
  { month: 'Jan', views: 12500, sales: 8, revenue: 2850000 },
  { month: 'Feb', views: 15200, sales: 12, revenue: 4120000 },
  { month: 'Mar', views: 18900, sales: 15, revenue: 5890000 },
  { month: 'Apr', views: 22100, sales: 18, revenue: 7250000 },
  { month: 'May', views: 25800, sales: 22, revenue: 8900000 },
  { month: 'Jun', views: 28400, sales: 25, revenue: 9750000 },
  { month: 'Jul', views: 31200, sales: 28, revenue: 11200000 },
  { month: 'Aug', views: 29800, sales: 24, revenue: 9800000 },
  { month: 'Sep', views: 27500, sales: 21, revenue: 8400000 },
  { month: 'Oct', views: 30100, sales: 26, revenue: 10500000 },
  { month: 'Nov', views: 32800, sales: 30, revenue: 12100000 },
  { month: 'Dec', views: 35500, sales: 35, revenue: 14200000 },
]

export const propertyTypeDistribution = [
  { name: 'Residential', value: 35, color: '#16a34a' },
  { name: 'Commercial', value: 25, color: '#dc2626' },
  { name: 'Luxury', value: 20, color: '#2563eb' },
  { name: 'Vacation', value: 12, color: '#9333ea' },
  { name: 'Investment', value: 8, color: '#f59e0b' },
]

export const marketValueTrends = [
  { month: 'Jan', avgPrice: 420000, medianPrice: 385000 },
  { month: 'Feb', avgPrice: 445000, medianPrice: 410000 },
  { month: 'Mar', avgPrice: 480000, medianPrice: 440000 },
  { month: 'Apr', avgPrice: 520000, medianPrice: 475000 },
  { month: 'May', avgPrice: 565000, medianPrice: 520000 },
  { month: 'Jun', avgPrice: 610000, medianPrice: 565000 },
  { month: 'Jul', avgPrice: 705000, medianPrice: 650000 },
  { month: 'Aug', avgPrice: 680000, medianPrice: 625000 },
  { month: 'Sep', avgPrice: 650000, medianPrice: 600000 },
  { month: 'Oct', avgPrice: 690000, medianPrice: 635000 },
  { month: 'Nov', avgPrice: 720000, medianPrice: 665000 },
  { month: 'Dec', avgPrice: 750000, medianPrice: 695000 },
]

export const testimonials = [
  {
    id: 1,
    name: 'Frederick Ryan',
    role: 'Palm Jumeirah',
    avatar: avatarImages[0],
    rating: 5,
    text: 'Working with this team was the best decision I made during my property search. They understood exactly what I wanted, guided me through every step, and made the whole process stress-free. I\'m now living in my dream home — thank you!'
  },
  {
    id: 2,
    name: 'Amanda Sterling',
    role: 'Dubai Marina',
    avatar: avatarImages[1],
    rating: 5,
    text: 'From the first call to the final handover, the process was smooth and stress-free. They didn\'t just sell me a house; they helped me find a home. The team truly understood my needs and delivered beyond my expectations.'
  },
  {
    id: 3,
    name: 'Marcus Thompson',
    role: 'Downtown NYC',
    avatar: avatarImages[2],
    rating: 5,
    text: 'Exceptional service from start to finish. The team\'s knowledge of the luxury market is unparalleled. They found me the perfect penthouse in record time and negotiated an incredible deal.'
  },
]

export const companyStats = {
  propertiesSold: 500,
  yearsExperience: 10,
  happyClients: 300,
  activeListings: 1024,
}
