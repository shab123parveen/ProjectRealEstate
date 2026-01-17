import { NextResponse } from 'next/server'
import { clients } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export async function GET() {
  await delay(300)
  
  return NextResponse.json({
    success: true,
    data: clients,
    total: clients.length
  })
}
