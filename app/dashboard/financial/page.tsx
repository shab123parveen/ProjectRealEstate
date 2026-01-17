'use client'

import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, CreditCard, Wallet, ArrowUpRight, ArrowDownRight, Calendar, Download } from 'lucide-react'
import { DashboardHeader } from '@/components/layout/dashboard-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { transactions } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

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

export default function FinancialPage() {
  const totalCommissions = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.commission, 0)
  
  const pendingCommissions = transactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.commission, 0)

  const stats = [
    {
      title: 'Total Revenue',
      value: '$10.5M',
      change: '+23.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Total Commissions',
      value: formatPrice(totalCommissions),
      change: '+18.2%',
      trend: 'up',
      icon: Wallet,
      color: 'blue'
    },
    {
      title: 'Pending Payouts',
      value: formatPrice(pendingCommissions),
      change: '-5.1%',
      trend: 'down',
      icon: CreditCard,
      color: 'orange'
    },
    {
      title: 'Avg. Deal Size',
      value: '$2.8M',
      change: '+12.4%',
      trend: 'up',
      icon: TrendingUp,
      color: 'purple'
    }
  ]

  const colorMap: Record<string, string> = {
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader 
        title="Financial Overview"
        subtitle="Track revenue, commissions, and payouts"
      />

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">{stat.title}</span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[stat.color]}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="flex items-center gap-1 text-sm">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-500'}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500">vs last year</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Revenue & Commissions</CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyRevenue}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorCommissions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `$${(value / 1000)}k`} />
                    <Tooltip
                      formatter={(value) => [`$${(value as number)?.toLocaleString() ?? '0'}`, '']}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      strokeWidth={2}
                      fill="url(#colorRevenue)"
                      name="Revenue"
                    />
                    <Area
                      type="monotone"
                      dataKey="commissions"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fill="url(#colorCommissions)"
                      name="Commissions"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          transaction.type === 'sale' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          <DollarSign className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{transaction.propertyTitle}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {transaction.date}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{formatPrice(transaction.commission)}</p>
                        <Badge 
                          variant={transaction.status === 'completed' ? 'success' : transaction.status === 'pending' ? 'warning' : 'destructive'}
                          className="text-xs"
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payout Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Payout Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
                  <p className="text-green-100 text-sm mb-1">Next Payout</p>
                  <p className="text-4xl font-bold mb-2">$42,600</p>
                  <p className="text-green-100 text-sm">Scheduled for January 15, 2024</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">YTD Earnings</span>
                    <span className="font-semibold text-gray-900">$314,880</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">Pending Payouts</span>
                    <span className="font-semibold text-orange-500">{formatPrice(pendingCommissions)}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">Processing</span>
                    <span className="font-semibold text-blue-500">$12,400</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-gray-600">Available Balance</span>
                    <span className="font-semibold text-green-600">{formatPrice(totalCommissions)}</span>
                  </div>
                </div>

                <Button className="w-full">Request Payout</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Monthly Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Monthly Commission Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `$${(value / 1000)}k`} />
                    <Tooltip
                      formatter={(value) => [`$${(value as number)?.toLocaleString() ?? '0'}`, 'Commission']}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Bar dataKey="commissions" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
