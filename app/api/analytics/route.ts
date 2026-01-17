import { NextResponse } from 'next/server'
import { monthlyAnalytics, propertyTypeDistribution, marketValueTrends } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export async function GET() {
  await delay(400)
  
  return NextResponse.json({
    success: true,
    data: {
      monthly: monthlyAnalytics,
      propertyTypes: propertyTypeDistribution,
      marketTrends: marketValueTrends,
      summary: {
        totalViews: 310500,
        totalSales: 244,
        avgCommission: 3.2,
        viewsGrowth: 12,
        salesGrowth: 8,
        commissionChange: -0.3
      }
    }
  })
}
