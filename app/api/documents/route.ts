import { NextResponse } from 'next/server'
import { documents } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export async function GET() {
  await delay(300)
  
  return NextResponse.json({
    success: true,
    data: documents,
    total: documents.length
  })
}

export async function POST(request: Request) {
  await delay(500)
  
  const body = await request.json()
  
  return NextResponse.json({
    success: true,
    message: 'Document uploaded successfully',
    data: body
  })
}
