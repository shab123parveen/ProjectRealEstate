import { NextResponse } from 'next/server'
import { transactions } from '@/lib/mock-data'
import { delay } from '@/lib/utils'

export async function GET() {
  await delay(350)
  
  const totalCommissions = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.commission, 0)
  
  const pendingCommissions = transactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.commission, 0)
  
  const monthlyRevenue = [
    { month: 'Jan', revenue: 285000, commissions: 8550 },
    { month: 'Feb', revenue: 412000, commissions: 12360 },
    { month: 'Mar', revenue: 589000, commissions: 17670 },
    { month: 'Apr', revenue: 725000, commissions: 21750 },
    { month: 'May', revenue: 890000, commissions: 26700 },
    { month: 'Jun', revenue: 975000, commissions: 29250 },
    { month: 'Jul', revenue: 1120000, commissions: 33600 },
    { month: 'Aug', revenue: 980000, commissions: 29400 },
    { month: 'Sep', revenue: 840000, commissions: 25200 },
    { month: 'Oct', revenue: 1050000, commissions: 31500 },
    { month: 'Nov', revenue: 1210000, commissions: 36300 },
    { month: 'Dec', revenue: 1420000, commissions: 42600 },
  ]
  
  return NextResponse.json({
    success: true,
    data: {
      transactions,
      totalCommissions,
      pendingCommissions,
      monthlyRevenue,
      payoutSummary: {
        nextPayout: 42600,
        payoutDate: '2024-01-15',
        ytdEarnings: 314880,
        pendingPayouts: pendingCommissions
      }
    }
  })
}
