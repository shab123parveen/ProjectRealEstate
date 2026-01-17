import { NextResponse } from 'next/server'
import { properties } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export async function GET() {
  // Simulate API delay
  await delay(300)
  
  return NextResponse.json({
    success: true,
    data: properties,
    total: properties.length
  })
}

export async function POST(request: Request) {
  await delay(500)
  
  const body = await request.json()
  
  return NextResponse.json({
    success: true,
    message: 'Property created successfully',
    data: body
  })
}
